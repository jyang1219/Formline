/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const xp=2;const Ke="srgb",Hi="srgb-linear",ns="linear",ie="srgb";const _a="300 es";class ki{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const r=this._listeners[t];if(r!==void 0){const s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}}const Re=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ls=Math.PI/180,na=180/Math.PI;function gr(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Re[i&255]+Re[i>>8&255]+Re[i>>16&255]+Re[i>>24&255]+"-"+Re[t&255]+Re[t>>8&255]+"-"+Re[t>>16&15|64]+Re[t>>24&255]+"-"+Re[e&63|128]+Re[e>>8&255]+"-"+Re[e>>16&255]+Re[e>>24&255]+Re[n&255]+Re[n>>8&255]+Re[n>>16&255]+Re[n>>24&255]).toLowerCase()}function Be(i,t,e){return Math.max(t,Math.min(e,i))}function ic(i,t){return(i%t+t)%t}function us(i,t,e){return(1-e)*i+e*t}function Yi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Oe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class Qt{constructor(t=0,e=0){Qt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*r+t.x,this.y=s*r+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class kt{constructor(t,e,n,r,s,o,a,c,f){kt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,c,f)}set(t,e,n,r,s,o,a,c,f){const p=this.elements;return p[0]=t,p[1]=r,p[2]=a,p[3]=e,p[4]=s,p[5]=c,p[6]=n,p[7]=o,p[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[3],c=n[6],f=n[1],p=n[4],h=n[7],u=n[2],m=n[5],g=n[8],_=r[0],d=r[3],l=r[6],E=r[1],M=r[4],y=r[7],R=r[2],w=r[5],T=r[8];return s[0]=o*_+a*E+c*R,s[3]=o*d+a*M+c*w,s[6]=o*l+a*y+c*T,s[1]=f*_+p*E+h*R,s[4]=f*d+p*M+h*w,s[7]=f*l+p*y+h*T,s[2]=u*_+m*E+g*R,s[5]=u*d+m*M+g*w,s[8]=u*l+m*y+g*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],f=t[7],p=t[8];return e*o*p-e*a*f-n*s*p+n*a*c+r*s*f-r*o*c}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],f=t[7],p=t[8],h=p*o-a*f,u=a*c-p*s,m=f*s-o*c,g=e*h+n*u+r*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=h*_,t[1]=(r*f-p*n)*_,t[2]=(a*n-r*o)*_,t[3]=u*_,t[4]=(p*e-r*c)*_,t[5]=(r*s-a*e)*_,t[6]=m*_,t[7]=(n*c-f*e)*_,t[8]=(o*e-n*s)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,o,a){const c=Math.cos(s),f=Math.sin(s);return this.set(n*c,n*f,-n*(c*o+f*a)+o+t,-r*f,r*c,-r*(-f*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(fs.makeScale(t,e)),this}rotate(t){return this.premultiply(fs.makeRotation(-t)),this}translate(t,e){return this.premultiply(fs.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const fs=new kt;function Co(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Qr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function rc(){const i=Qr("canvas");return i.style.display="block",i}const ga={};function lr(i){i in ga||(ga[i]=!0,console.warn(i))}function sc(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function ac(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function oc(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Zt={enabled:!0,workingColorSpace:Hi,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ie&&(i.r=Pn(i.r),i.g=Pn(i.g),i.b=Pn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ie&&(i.r=Oi(i.r),i.g=Oi(i.g),i.b=Oi(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===""?ns:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Pn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Oi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const va=[.64,.33,.3,.6,.15,.06],xa=[.2126,.7152,.0722],Ma=[.3127,.329],Sa=new kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ya=new kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Zt.define({[Hi]:{primaries:va,whitePoint:Ma,transfer:ns,toXYZ:Sa,fromXYZ:ya,luminanceCoefficients:xa,workingColorSpaceConfig:{unpackColorSpace:Ke},outputColorSpaceConfig:{drawingBufferColorSpace:Ke}},[Ke]:{primaries:va,whitePoint:Ma,transfer:ie,toXYZ:Sa,fromXYZ:ya,luminanceCoefficients:xa,outputColorSpaceConfig:{drawingBufferColorSpace:Ke}}});let gi;class cc{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{gi===void 0&&(gi=Qr("canvas")),gi.width=t.width,gi.height=t.height;const n=gi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=gi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Qr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Pn(s[o]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Pn(e[n]/255)*255):e[n]=Pn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let lc=0;class Po{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:lc++}),this.uuid=gr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(hs(r[o].image)):s.push(hs(r[o]))}else s=hs(r);n.url=s}return e||(t.images[this.uuid]=n),n}}function hs(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?cc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let uc=0;class Ue extends ki{constructor(t=Ue.DEFAULT_IMAGE,e=Ue.DEFAULT_MAPPING,n=1001,r=1001,s=1006,o=1008,a=1023,c=1009,f=Ue.DEFAULT_ANISOTROPY,p=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:uc++}),this.uuid=gr(),this.name="",this.source=new Po(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=f,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Qt(0,0),this.repeat=new Qt(1,1),this.center=new Qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1e3:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1e3:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ue.DEFAULT_IMAGE=null;Ue.DEFAULT_MAPPING=300;Ue.DEFAULT_ANISOTROPY=1;class pe{constructor(t=0,e=0,n=0,r=1){pe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s;const c=t.elements,f=c[0],p=c[4],h=c[8],u=c[1],m=c[5],g=c[9],_=c[2],d=c[6],l=c[10];if(Math.abs(p-u)<.01&&Math.abs(h-_)<.01&&Math.abs(g-d)<.01){if(Math.abs(p+u)<.1&&Math.abs(h+_)<.1&&Math.abs(g+d)<.1&&Math.abs(f+m+l-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(f+1)/2,y=(m+1)/2,R=(l+1)/2,w=(p+u)/4,T=(h+_)/4,A=(g+d)/4;return M>y&&M>R?M<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(M),r=w/n,s=T/n):y>R?y<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),n=w/r,s=A/r):R<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(R),n=T/s,r=A/s),this.set(n,r,s,e),this}let E=Math.sqrt((d-g)*(d-g)+(h-_)*(h-_)+(u-p)*(u-p));return Math.abs(E)<.001&&(E=1),this.x=(d-g)/E,this.y=(h-_)/E,this.z=(u-p)/E,this.w=Math.acos((f+m+l-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class fc extends ki{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new pe(0,0,t,e),this.scissorTest=!1,this.viewport=new pe(0,0,t,e);const r={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new Ue(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,r=t.textures.length;n<r;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Po(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class pi extends fc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Do extends Ue{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class hc extends Ue{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class vr{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,o,a){let c=n[r+0],f=n[r+1],p=n[r+2],h=n[r+3];const u=s[o+0],m=s[o+1],g=s[o+2],_=s[o+3];if(a===0){t[e+0]=c,t[e+1]=f,t[e+2]=p,t[e+3]=h;return}if(a===1){t[e+0]=u,t[e+1]=m,t[e+2]=g,t[e+3]=_;return}if(h!==_||c!==u||f!==m||p!==g){let d=1-a;const l=c*u+f*m+p*g+h*_,E=l>=0?1:-1,M=1-l*l;if(M>Number.EPSILON){const R=Math.sqrt(M),w=Math.atan2(R,l*E);d=Math.sin(d*w)/R,a=Math.sin(a*w)/R}const y=a*E;if(c=c*d+u*y,f=f*d+m*y,p=p*d+g*y,h=h*d+_*y,d===1-a){const R=1/Math.sqrt(c*c+f*f+p*p+h*h);c*=R,f*=R,p*=R,h*=R}}t[e]=c,t[e+1]=f,t[e+2]=p,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,r,s,o){const a=n[r],c=n[r+1],f=n[r+2],p=n[r+3],h=s[o],u=s[o+1],m=s[o+2],g=s[o+3];return t[e]=a*g+p*h+c*m-f*u,t[e+1]=c*g+p*u+f*h-a*m,t[e+2]=f*g+p*m+a*u-c*h,t[e+3]=p*g-a*h-c*u-f*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,c=Math.sin,f=a(n/2),p=a(r/2),h=a(s/2),u=c(n/2),m=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=u*p*h+f*m*g,this._y=f*m*h-u*p*g,this._z=f*p*g+u*m*h,this._w=f*p*h-u*m*g;break;case"YXZ":this._x=u*p*h+f*m*g,this._y=f*m*h-u*p*g,this._z=f*p*g-u*m*h,this._w=f*p*h+u*m*g;break;case"ZXY":this._x=u*p*h-f*m*g,this._y=f*m*h+u*p*g,this._z=f*p*g+u*m*h,this._w=f*p*h-u*m*g;break;case"ZYX":this._x=u*p*h-f*m*g,this._y=f*m*h+u*p*g,this._z=f*p*g-u*m*h,this._w=f*p*h+u*m*g;break;case"YZX":this._x=u*p*h+f*m*g,this._y=f*m*h+u*p*g,this._z=f*p*g-u*m*h,this._w=f*p*h-u*m*g;break;case"XZY":this._x=u*p*h-f*m*g,this._y=f*m*h-u*p*g,this._z=f*p*g+u*m*h,this._w=f*p*h+u*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],r=e[4],s=e[8],o=e[1],a=e[5],c=e[9],f=e[2],p=e[6],h=e[10],u=n+a+h;if(u>0){const m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(p-c)*m,this._y=(s-f)*m,this._z=(o-r)*m}else if(n>a&&n>h){const m=2*Math.sqrt(1+n-a-h);this._w=(p-c)/m,this._x=.25*m,this._y=(r+o)/m,this._z=(s+f)/m}else if(a>h){const m=2*Math.sqrt(1+a-n-h);this._w=(s-f)/m,this._x=(r+o)/m,this._y=.25*m,this._z=(c+p)/m}else{const m=2*Math.sqrt(1+h-n-a);this._w=(o-r)/m,this._x=(s+f)/m,this._y=(c+p)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Be(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,r=t._y,s=t._z,o=t._w,a=e._x,c=e._y,f=e._z,p=e._w;return this._x=n*p+o*a+r*f-s*c,this._y=r*p+o*c+s*a-n*f,this._z=s*p+o*f+n*c-r*a,this._w=o*p-n*a-r*c-s*f,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,r=this._y,s=this._z,o=this._w;let a=o*t._w+n*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;const c=1-a*a;if(c<=Number.EPSILON){const m=1-e;return this._w=m*o+e*this._w,this._x=m*n+e*this._x,this._y=m*r+e*this._y,this._z=m*s+e*this._z,this.normalize(),this}const f=Math.sqrt(c),p=Math.atan2(f,a),h=Math.sin((1-e)*p)/f,u=Math.sin(e*p)/f;return this._w=o*h+this._w*u,this._x=n*h+this._x*u,this._y=r*h+this._y*u,this._z=s*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class lt{constructor(t=0,e=0,n=0){lt.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ea.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ea.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,r=this.z,s=t.x,o=t.y,a=t.z,c=t.w,f=2*(o*r-a*n),p=2*(a*e-s*r),h=2*(s*n-o*e);return this.x=e+c*f+o*h-a*p,this.y=n+c*p+a*f-s*h,this.z=r+c*h+s*p-o*f,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,r=t.y,s=t.z,o=e.x,a=e.y,c=e.z;return this.x=r*c-s*a,this.y=s*o-n*c,this.z=n*a-r*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ds.copy(this).projectOnVector(t),this.sub(ds)}reflect(t){return this.sub(ds.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ds=new lt,Ea=new vr;class xr{constructor(t=new lt(1/0,1/0,1/0),e=new lt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(nn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(nn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=nn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,nn):nn.fromBufferAttribute(s,o),nn.applyMatrix4(t.matrixWorld),this.expandByPoint(nn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Er.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Er.copy(n.boundingBox)),Er.applyMatrix4(t.matrixWorld),this.union(Er)}const r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,nn),nn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter($i),Tr.subVectors(this.max,$i),vi.subVectors(t.a,$i),xi.subVectors(t.b,$i),Mi.subVectors(t.c,$i),Nn.subVectors(xi,vi),On.subVectors(Mi,xi),Kn.subVectors(vi,Mi);let e=[0,-Nn.z,Nn.y,0,-On.z,On.y,0,-Kn.z,Kn.y,Nn.z,0,-Nn.x,On.z,0,-On.x,Kn.z,0,-Kn.x,-Nn.y,Nn.x,0,-On.y,On.x,0,-Kn.y,Kn.x,0];return!ps(e,vi,xi,Mi,Tr)||(e=[1,0,0,0,1,0,0,0,1],!ps(e,vi,xi,Mi,Tr))?!1:(br.crossVectors(Nn,On),e=[br.x,br.y,br.z],ps(e,vi,xi,Mi,Tr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,nn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(nn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Mn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Mn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Mn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Mn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Mn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Mn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Mn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Mn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Mn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Mn=[new lt,new lt,new lt,new lt,new lt,new lt,new lt,new lt],nn=new lt,Er=new xr,vi=new lt,xi=new lt,Mi=new lt,Nn=new lt,On=new lt,Kn=new lt,$i=new lt,Tr=new lt,br=new lt,jn=new lt;function ps(i,t,e,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){jn.fromArray(i,s);const a=r.x*Math.abs(jn.x)+r.y*Math.abs(jn.y)+r.z*Math.abs(jn.z),c=t.dot(jn),f=e.dot(jn),p=n.dot(jn);if(Math.max(-Math.max(c,f,p),Math.min(c,f,p))>a)return!1}return!0}const dc=new xr,Zi=new lt,ms=new lt;class fa{constructor(t=new lt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):dc.setFromPoints(t).getCenter(n);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Zi.subVectors(t,this.center);const e=Zi.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(Zi,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ms.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Zi.copy(t.center).add(ms)),this.expandByPoint(Zi.copy(t.center).sub(ms))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Sn=new lt,_s=new lt,Ar=new lt,Bn=new lt,gs=new lt,wr=new lt,vs=new lt;class Lo{constructor(t=new lt,e=new lt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Sn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Sn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Sn.copy(this.origin).addScaledVector(this.direction,e),Sn.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){_s.copy(t).add(e).multiplyScalar(.5),Ar.copy(e).sub(t).normalize(),Bn.copy(this.origin).sub(_s);const s=t.distanceTo(e)*.5,o=-this.direction.dot(Ar),a=Bn.dot(this.direction),c=-Bn.dot(Ar),f=Bn.lengthSq(),p=Math.abs(1-o*o);let h,u,m,g;if(p>0)if(h=o*c-a,u=o*a-c,g=s*p,h>=0)if(u>=-g)if(u<=g){const _=1/p;h*=_,u*=_,m=h*(h+o*u+2*a)+u*(o*h+u+2*c)+f}else u=s,h=Math.max(0,-(o*u+a)),m=-h*h+u*(u+2*c)+f;else u=-s,h=Math.max(0,-(o*u+a)),m=-h*h+u*(u+2*c)+f;else u<=-g?(h=Math.max(0,-(-o*s+a)),u=h>0?-s:Math.min(Math.max(-s,-c),s),m=-h*h+u*(u+2*c)+f):u<=g?(h=0,u=Math.min(Math.max(-s,-c),s),m=u*(u+2*c)+f):(h=Math.max(0,-(o*s+a)),u=h>0?s:Math.min(Math.max(-s,-c),s),m=-h*h+u*(u+2*c)+f);else u=o>0?-s:s,h=Math.max(0,-(o*u+a)),m=-h*h+u*(u+2*c)+f;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(_s).addScaledVector(Ar,u),m}intersectSphere(t,e){Sn.subVectors(t.center,this.origin);const n=Sn.dot(this.direction),r=Sn.dot(Sn)-n*n,s=t.radius*t.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,o,a,c;const f=1/this.direction.x,p=1/this.direction.y,h=1/this.direction.z,u=this.origin;return f>=0?(n=(t.min.x-u.x)*f,r=(t.max.x-u.x)*f):(n=(t.max.x-u.x)*f,r=(t.min.x-u.x)*f),p>=0?(s=(t.min.y-u.y)*p,o=(t.max.y-u.y)*p):(s=(t.max.y-u.y)*p,o=(t.min.y-u.y)*p),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(t.min.z-u.z)*h,c=(t.max.z-u.z)*h):(a=(t.max.z-u.z)*h,c=(t.min.z-u.z)*h),n>c||a>r)||((a>n||n!==n)&&(n=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,Sn)!==null}intersectTriangle(t,e,n,r,s){gs.subVectors(e,t),wr.subVectors(n,t),vs.crossVectors(gs,wr);let o=this.direction.dot(vs),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Bn.subVectors(this.origin,t);const c=a*this.direction.dot(wr.crossVectors(Bn,wr));if(c<0)return null;const f=a*this.direction.dot(gs.cross(Bn));if(f<0||c+f>o)return null;const p=-a*Bn.dot(vs);return p<0?null:this.at(p/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ne{constructor(t,e,n,r,s,o,a,c,f,p,h,u,m,g,_,d){ne.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,c,f,p,h,u,m,g,_,d)}set(t,e,n,r,s,o,a,c,f,p,h,u,m,g,_,d){const l=this.elements;return l[0]=t,l[4]=e,l[8]=n,l[12]=r,l[1]=s,l[5]=o,l[9]=a,l[13]=c,l[2]=f,l[6]=p,l[10]=h,l[14]=u,l[3]=m,l[7]=g,l[11]=_,l[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ne().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,r=1/Si.setFromMatrixColumn(t,0).length(),s=1/Si.setFromMatrixColumn(t,1).length(),o=1/Si.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,r=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(r),f=Math.sin(r),p=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){const u=o*p,m=o*h,g=a*p,_=a*h;e[0]=c*p,e[4]=-c*h,e[8]=f,e[1]=m+g*f,e[5]=u-_*f,e[9]=-a*c,e[2]=_-u*f,e[6]=g+m*f,e[10]=o*c}else if(t.order==="YXZ"){const u=c*p,m=c*h,g=f*p,_=f*h;e[0]=u+_*a,e[4]=g*a-m,e[8]=o*f,e[1]=o*h,e[5]=o*p,e[9]=-a,e[2]=m*a-g,e[6]=_+u*a,e[10]=o*c}else if(t.order==="ZXY"){const u=c*p,m=c*h,g=f*p,_=f*h;e[0]=u-_*a,e[4]=-o*h,e[8]=g+m*a,e[1]=m+g*a,e[5]=o*p,e[9]=_-u*a,e[2]=-o*f,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const u=o*p,m=o*h,g=a*p,_=a*h;e[0]=c*p,e[4]=g*f-m,e[8]=u*f+_,e[1]=c*h,e[5]=_*f+u,e[9]=m*f-g,e[2]=-f,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const u=o*c,m=o*f,g=a*c,_=a*f;e[0]=c*p,e[4]=_-u*h,e[8]=g*h+m,e[1]=h,e[5]=o*p,e[9]=-a*p,e[2]=-f*p,e[6]=m*h+g,e[10]=u-_*h}else if(t.order==="XZY"){const u=o*c,m=o*f,g=a*c,_=a*f;e[0]=c*p,e[4]=-h,e[8]=f*p,e[1]=u*h+_,e[5]=o*p,e[9]=m*h-g,e[2]=g*h-m,e[6]=a*p,e[10]=_*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(pc,t,mc)}lookAt(t,e,n){const r=this.elements;return He.subVectors(t,e),He.lengthSq()===0&&(He.z=1),He.normalize(),zn.crossVectors(n,He),zn.lengthSq()===0&&(Math.abs(n.z)===1?He.x+=1e-4:He.z+=1e-4,He.normalize(),zn.crossVectors(n,He)),zn.normalize(),Rr.crossVectors(He,zn),r[0]=zn.x,r[4]=Rr.x,r[8]=He.x,r[1]=zn.y,r[5]=Rr.y,r[9]=He.y,r[2]=zn.z,r[6]=Rr.z,r[10]=He.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[4],c=n[8],f=n[12],p=n[1],h=n[5],u=n[9],m=n[13],g=n[2],_=n[6],d=n[10],l=n[14],E=n[3],M=n[7],y=n[11],R=n[15],w=r[0],T=r[4],A=r[8],S=r[12],v=r[1],b=r[5],L=r[9],C=r[13],I=r[2],O=r[6],F=r[10],B=r[14],z=r[3],G=r[7],J=r[11],rt=r[15];return s[0]=o*w+a*v+c*I+f*z,s[4]=o*T+a*b+c*O+f*G,s[8]=o*A+a*L+c*F+f*J,s[12]=o*S+a*C+c*B+f*rt,s[1]=p*w+h*v+u*I+m*z,s[5]=p*T+h*b+u*O+m*G,s[9]=p*A+h*L+u*F+m*J,s[13]=p*S+h*C+u*B+m*rt,s[2]=g*w+_*v+d*I+l*z,s[6]=g*T+_*b+d*O+l*G,s[10]=g*A+_*L+d*F+l*J,s[14]=g*S+_*C+d*B+l*rt,s[3]=E*w+M*v+y*I+R*z,s[7]=E*T+M*b+y*O+R*G,s[11]=E*A+M*L+y*F+R*J,s[15]=E*S+M*C+y*B+R*rt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],o=t[1],a=t[5],c=t[9],f=t[13],p=t[2],h=t[6],u=t[10],m=t[14],g=t[3],_=t[7],d=t[11],l=t[15];return g*(+s*c*h-r*f*h-s*a*u+n*f*u+r*a*m-n*c*m)+_*(+e*c*m-e*f*u+s*o*u-r*o*m+r*f*p-s*c*p)+d*(+e*f*h-e*a*m-s*o*h+n*o*m+s*a*p-n*f*p)+l*(-r*a*p-e*c*h+e*a*u+r*o*h-n*o*u+n*c*p)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],f=t[7],p=t[8],h=t[9],u=t[10],m=t[11],g=t[12],_=t[13],d=t[14],l=t[15],E=h*d*f-_*u*f+_*c*m-a*d*m-h*c*l+a*u*l,M=g*u*f-p*d*f-g*c*m+o*d*m+p*c*l-o*u*l,y=p*_*f-g*h*f+g*a*m-o*_*m-p*a*l+o*h*l,R=g*h*c-p*_*c-g*a*u+o*_*u+p*a*d-o*h*d,w=e*E+n*M+r*y+s*R;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/w;return t[0]=E*T,t[1]=(_*u*s-h*d*s-_*r*m+n*d*m+h*r*l-n*u*l)*T,t[2]=(a*d*s-_*c*s+_*r*f-n*d*f-a*r*l+n*c*l)*T,t[3]=(h*c*s-a*u*s-h*r*f+n*u*f+a*r*m-n*c*m)*T,t[4]=M*T,t[5]=(p*d*s-g*u*s+g*r*m-e*d*m-p*r*l+e*u*l)*T,t[6]=(g*c*s-o*d*s-g*r*f+e*d*f+o*r*l-e*c*l)*T,t[7]=(o*u*s-p*c*s+p*r*f-e*u*f-o*r*m+e*c*m)*T,t[8]=y*T,t[9]=(g*h*s-p*_*s-g*n*m+e*_*m+p*n*l-e*h*l)*T,t[10]=(o*_*s-g*a*s+g*n*f-e*_*f-o*n*l+e*a*l)*T,t[11]=(p*a*s-o*h*s-p*n*f+e*h*f+o*n*m-e*a*m)*T,t[12]=R*T,t[13]=(p*_*r-g*h*r+g*n*u-e*_*u-p*n*d+e*h*d)*T,t[14]=(g*a*r-o*_*r-g*n*c+e*_*c+o*n*d-e*a*d)*T,t[15]=(o*h*r-p*a*r+p*n*c-e*h*c-o*n*u+e*a*u)*T,this}scale(t){const e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),r=Math.sin(e),s=1-n,o=t.x,a=t.y,c=t.z,f=s*o,p=s*a;return this.set(f*o+n,f*a-r*c,f*c+r*a,0,f*a+r*c,p*a+n,p*c-r*o,0,f*c-r*a,p*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,o){return this.set(1,n,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){const r=this.elements,s=e._x,o=e._y,a=e._z,c=e._w,f=s+s,p=o+o,h=a+a,u=s*f,m=s*p,g=s*h,_=o*p,d=o*h,l=a*h,E=c*f,M=c*p,y=c*h,R=n.x,w=n.y,T=n.z;return r[0]=(1-(_+l))*R,r[1]=(m+y)*R,r[2]=(g-M)*R,r[3]=0,r[4]=(m-y)*w,r[5]=(1-(u+l))*w,r[6]=(d+E)*w,r[7]=0,r[8]=(g+M)*T,r[9]=(d-E)*T,r[10]=(1-(u+_))*T,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){const r=this.elements;let s=Si.set(r[0],r[1],r[2]).length();const o=Si.set(r[4],r[5],r[6]).length(),a=Si.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],rn.copy(this);const f=1/s,p=1/o,h=1/a;return rn.elements[0]*=f,rn.elements[1]*=f,rn.elements[2]*=f,rn.elements[4]*=p,rn.elements[5]*=p,rn.elements[6]*=p,rn.elements[8]*=h,rn.elements[9]*=h,rn.elements[10]*=h,e.setFromRotationMatrix(rn),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,r,s,o,a=2e3){const c=this.elements,f=2*s/(e-t),p=2*s/(n-r),h=(e+t)/(e-t),u=(n+r)/(n-r);let m,g;if(a===2e3)m=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===2001)m=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=p,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,r,s,o,a=2e3){const c=this.elements,f=1/(e-t),p=1/(n-r),h=1/(o-s),u=(e+t)*f,m=(n+r)*p;let g,_;if(a===2e3)g=(o+s)*h,_=-2*h;else if(a===2001)g=s*h,_=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*f,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*p,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Si=new lt,rn=new ne,pc=new lt(0,0,0),mc=new lt(1,1,1),zn=new lt,Rr=new lt,He=new lt,Ta=new ne,ba=new vr;class gn{constructor(t=0,e=0,n=0,r=gn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const r=t.elements,s=r[0],o=r[4],a=r[8],c=r[1],f=r[5],p=r[9],h=r[2],u=r[6],m=r[10];switch(e){case"XYZ":this._y=Math.asin(Be(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-p,m),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,f),this._z=0);break;case"YXZ":this._x=Math.asin(-Be(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,f)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Be(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-o,f)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Be(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,f));break;case"YZX":this._z=Math.asin(Be(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-p,f),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Be(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,f),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-p,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ta.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ta,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ba.setFromEuler(this),this.setFromQuaternion(ba,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}gn.DEFAULT_ORDER="XYZ";class ha{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let _c=0;const Aa=new lt,yi=new vr,yn=new ne,Cr=new lt,Ki=new lt,gc=new lt,vc=new vr,wa=new lt(1,0,0),Ra=new lt(0,1,0),Ca=new lt(0,0,1),Pa={type:"added"},xc={type:"removed"},Ei={type:"childadded",child:null},xs={type:"childremoved",child:null};class we extends ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_c++}),this.uuid=gr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=we.DEFAULT_UP.clone();const t=new lt,e=new gn,n=new vr,r=new lt(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ne},normalMatrix:{value:new kt}}),this.matrix=new ne,this.matrixWorld=new ne,this.matrixAutoUpdate=we.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=we.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ha,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return yi.setFromAxisAngle(t,e),this.quaternion.multiply(yi),this}rotateOnWorldAxis(t,e){return yi.setFromAxisAngle(t,e),this.quaternion.premultiply(yi),this}rotateX(t){return this.rotateOnAxis(wa,t)}rotateY(t){return this.rotateOnAxis(Ra,t)}rotateZ(t){return this.rotateOnAxis(Ca,t)}translateOnAxis(t,e){return Aa.copy(t).applyQuaternion(this.quaternion),this.position.add(Aa.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(wa,t)}translateY(t){return this.translateOnAxis(Ra,t)}translateZ(t){return this.translateOnAxis(Ca,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(yn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Cr.copy(t):Cr.set(t,e,n);const r=this.parent;this.updateWorldMatrix(!0,!1),Ki.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yn.lookAt(Ki,Cr,this.up):yn.lookAt(Cr,Ki,this.up),this.quaternion.setFromRotationMatrix(yn),r&&(yn.extractRotation(r.matrixWorld),yi.setFromRotationMatrix(yn),this.quaternion.premultiply(yi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Pa),Ei.child=t,this.dispatchEvent(Ei),Ei.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(xc),xs.child=t,this.dispatchEvent(xs),xs.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),yn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),yn.multiply(t.parent.matrixWorld)),t.applyMatrix4(yn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Pa),Ei.child=t,this.dispatchEvent(Ei),Ei.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ki,t,gc),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ki,vc,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let f=0,p=c.length;f<p;f++){const h=c[f];s(t.shapes,h)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,f=this.material.length;c<f;c++)a.push(s(t.materials,this.material[c]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];r.animations.push(s(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),f=o(t.textures),p=o(t.images),h=o(t.shapes),u=o(t.skeletons),m=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),f.length>0&&(n.textures=f),p.length>0&&(n.images=p),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){const c=[];for(const f in a){const p=a[f];delete p.metadata,c.push(p)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const r=t.children[n];this.add(r.clone())}return this}}we.DEFAULT_UP=new lt(0,1,0);we.DEFAULT_MATRIX_AUTO_UPDATE=!0;we.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const sn=new lt,En=new lt,Ms=new lt,Tn=new lt,Ti=new lt,bi=new lt,Da=new lt,Ss=new lt,ys=new lt,Es=new lt,Ts=new pe,bs=new pe,As=new pe;class cn{constructor(t=new lt,e=new lt,n=new lt){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),sn.subVectors(t,e),r.cross(sn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){sn.subVectors(r,e),En.subVectors(n,e),Ms.subVectors(t,e);const o=sn.dot(sn),a=sn.dot(En),c=sn.dot(Ms),f=En.dot(En),p=En.dot(Ms),h=o*f-a*a;if(h===0)return s.set(0,0,0),null;const u=1/h,m=(f*c-a*p)*u,g=(o*p-a*c)*u;return s.set(1-m-g,g,m)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,Tn)===null?!1:Tn.x>=0&&Tn.y>=0&&Tn.x+Tn.y<=1}static getInterpolation(t,e,n,r,s,o,a,c){return this.getBarycoord(t,e,n,r,Tn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Tn.x),c.addScaledVector(o,Tn.y),c.addScaledVector(a,Tn.z),c)}static getInterpolatedAttribute(t,e,n,r,s,o){return Ts.setScalar(0),bs.setScalar(0),As.setScalar(0),Ts.fromBufferAttribute(t,e),bs.fromBufferAttribute(t,n),As.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(Ts,s.x),o.addScaledVector(bs,s.y),o.addScaledVector(As,s.z),o}static isFrontFacing(t,e,n,r){return sn.subVectors(n,e),En.subVectors(t,e),sn.cross(En).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return sn.subVectors(this.c,this.b),En.subVectors(this.a,this.b),sn.cross(En).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return cn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return cn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return cn.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return cn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return cn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,r=this.b,s=this.c;let o,a;Ti.subVectors(r,n),bi.subVectors(s,n),Ss.subVectors(t,n);const c=Ti.dot(Ss),f=bi.dot(Ss);if(c<=0&&f<=0)return e.copy(n);ys.subVectors(t,r);const p=Ti.dot(ys),h=bi.dot(ys);if(p>=0&&h<=p)return e.copy(r);const u=c*h-p*f;if(u<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(Ti,o);Es.subVectors(t,s);const m=Ti.dot(Es),g=bi.dot(Es);if(g>=0&&m<=g)return e.copy(s);const _=m*f-c*g;if(_<=0&&f>=0&&g<=0)return a=f/(f-g),e.copy(n).addScaledVector(bi,a);const d=p*g-m*h;if(d<=0&&h-p>=0&&m-g>=0)return Da.subVectors(s,r),a=(h-p)/(h-p+(m-g)),e.copy(r).addScaledVector(Da,a);const l=1/(d+_+u);return o=_*l,a=u*l,e.copy(n).addScaledVector(Ti,o).addScaledVector(bi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Uo={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gn={h:0,s:0,l:0},Pr={h:0,s:0,l:0};function ws(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class jt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Zt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,r=Zt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Zt.toWorkingColorSpace(this,r),this}setHSL(t,e,n,r=Zt.workingColorSpace){if(t=ic(t,1),e=Be(e,0,1),n=Be(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=ws(o,s,t+1/3),this.g=ws(o,s,t),this.b=ws(o,s,t-1/3)}return Zt.toWorkingColorSpace(this,r),this}setStyle(t,e=Ke){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ke){const n=Uo[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Pn(t.r),this.g=Pn(t.g),this.b=Pn(t.b),this}copyLinearToSRGB(t){return this.r=Oi(t.r),this.g=Oi(t.g),this.b=Oi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ke){return Zt.fromWorkingColorSpace(Ce.copy(this),t),Math.round(Be(Ce.r*255,0,255))*65536+Math.round(Be(Ce.g*255,0,255))*256+Math.round(Be(Ce.b*255,0,255))}getHexString(t=Ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Zt.workingColorSpace){Zt.fromWorkingColorSpace(Ce.copy(this),e);const n=Ce.r,r=Ce.g,s=Ce.b,o=Math.max(n,r,s),a=Math.min(n,r,s);let c,f;const p=(a+o)/2;if(a===o)c=0,f=0;else{const h=o-a;switch(f=p<=.5?h/(o+a):h/(2-o-a),o){case n:c=(r-s)/h+(r<s?6:0);break;case r:c=(s-n)/h+2;break;case s:c=(n-r)/h+4;break}c/=6}return t.h=c,t.s=f,t.l=p,t}getRGB(t,e=Zt.workingColorSpace){return Zt.fromWorkingColorSpace(Ce.copy(this),e),t.r=Ce.r,t.g=Ce.g,t.b=Ce.b,t}getStyle(t=Ke){Zt.fromWorkingColorSpace(Ce.copy(this),t);const e=Ce.r,n=Ce.g,r=Ce.b;return t!==Ke?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(Gn),this.setHSL(Gn.h+t,Gn.s+e,Gn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Gn),t.getHSL(Pr);const n=us(Gn.h,Pr.h,e),r=us(Gn.s,Pr.s,e),s=us(Gn.l,Pr.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ce=new jt;jt.NAMES=Uo;let Mc=0;class Mr extends ki{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mc++}),this.uuid=gr(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new jt(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const o=[];for(const a in s){const c=s[a];delete c.metadata,o.push(c)}return o}if(e){const s=r(t.textures),o=r(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Io extends Mr{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ge=new lt,Dr=new Qt;class Ie{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Dr.fromBufferAttribute(this,e),Dr.applyMatrix3(t),this.setXY(e,Dr.x,Dr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.applyMatrix3(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.applyMatrix4(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.applyNormalMatrix(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.transformDirection(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Yi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Oe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Yi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Yi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Yi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Yi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array),r=Oe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array),r=Oe(r,this.array),s=Oe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==35044&&(t.usage=this.usage),t}}class is extends Ie{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Fo extends Ie{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class _n extends Ie{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Sc=0;const Ze=new ne,Rs=new we,Ai=new lt,ke=new xr,ji=new xr,Ee=new lt;class vn extends ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sc++}),this.uuid=gr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Co(t)?Fo:is)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new kt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ze.makeRotationFromQuaternion(t),this.applyMatrix4(Ze),this}rotateX(t){return Ze.makeRotationX(t),this.applyMatrix4(Ze),this}rotateY(t){return Ze.makeRotationY(t),this.applyMatrix4(Ze),this}rotateZ(t){return Ze.makeRotationZ(t),this.applyMatrix4(Ze),this}translate(t,e,n){return Ze.makeTranslation(t,e,n),this.applyMatrix4(Ze),this}scale(t,e,n){return Ze.makeScale(t,e,n),this.applyMatrix4(Ze),this}lookAt(t){return Rs.lookAt(t),Rs.updateMatrix(),this.applyMatrix4(Rs.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ai).negate(),this.translate(Ai.x,Ai.y,Ai.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let r=0,s=t.length;r<s;r++){const o=t[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new _n(n,3))}else{for(let n=0,r=e.count;n<r;n++){const s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new lt(-1/0,-1/0,-1/0),new lt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){const s=e[n];ke.setFromBufferAttribute(s),this.morphTargetsRelative?(Ee.addVectors(this.boundingBox.min,ke.min),this.boundingBox.expandByPoint(Ee),Ee.addVectors(this.boundingBox.max,ke.max),this.boundingBox.expandByPoint(Ee)):(this.boundingBox.expandByPoint(ke.min),this.boundingBox.expandByPoint(ke.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fa);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new lt,1/0);return}if(t){const n=this.boundingSphere.center;if(ke.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];ji.setFromBufferAttribute(a),this.morphTargetsRelative?(Ee.addVectors(ke.min,ji.min),ke.expandByPoint(Ee),Ee.addVectors(ke.max,ji.max),ke.expandByPoint(Ee)):(ke.expandByPoint(ji.min),ke.expandByPoint(ji.max))}ke.getCenter(n);let r=0;for(let s=0,o=t.count;s<o;s++)Ee.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(Ee));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],c=this.morphTargetsRelative;for(let f=0,p=a.count;f<p;f++)Ee.fromBufferAttribute(a,f),c&&(Ai.fromBufferAttribute(t,f),Ee.add(Ai)),r=Math.max(r,n.distanceToSquared(Ee))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ie(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let A=0;A<n.count;A++)a[A]=new lt,c[A]=new lt;const f=new lt,p=new lt,h=new lt,u=new Qt,m=new Qt,g=new Qt,_=new lt,d=new lt;function l(A,S,v){f.fromBufferAttribute(n,A),p.fromBufferAttribute(n,S),h.fromBufferAttribute(n,v),u.fromBufferAttribute(s,A),m.fromBufferAttribute(s,S),g.fromBufferAttribute(s,v),p.sub(f),h.sub(f),m.sub(u),g.sub(u);const b=1/(m.x*g.y-g.x*m.y);isFinite(b)&&(_.copy(p).multiplyScalar(g.y).addScaledVector(h,-m.y).multiplyScalar(b),d.copy(h).multiplyScalar(m.x).addScaledVector(p,-g.x).multiplyScalar(b),a[A].add(_),a[S].add(_),a[v].add(_),c[A].add(d),c[S].add(d),c[v].add(d))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let A=0,S=E.length;A<S;++A){const v=E[A],b=v.start,L=v.count;for(let C=b,I=b+L;C<I;C+=3)l(t.getX(C+0),t.getX(C+1),t.getX(C+2))}const M=new lt,y=new lt,R=new lt,w=new lt;function T(A){R.fromBufferAttribute(r,A),w.copy(R);const S=a[A];M.copy(S),M.sub(R.multiplyScalar(R.dot(S))).normalize(),y.crossVectors(w,S);const b=y.dot(c[A])<0?-1:1;o.setXYZW(A,M.x,M.y,M.z,b)}for(let A=0,S=E.length;A<S;++A){const v=E[A],b=v.start,L=v.count;for(let C=b,I=b+L;C<I;C+=3)T(t.getX(C+0)),T(t.getX(C+1)),T(t.getX(C+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ie(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,m=n.count;u<m;u++)n.setXYZ(u,0,0,0);const r=new lt,s=new lt,o=new lt,a=new lt,c=new lt,f=new lt,p=new lt,h=new lt;if(t)for(let u=0,m=t.count;u<m;u+=3){const g=t.getX(u+0),_=t.getX(u+1),d=t.getX(u+2);r.fromBufferAttribute(e,g),s.fromBufferAttribute(e,_),o.fromBufferAttribute(e,d),p.subVectors(o,s),h.subVectors(r,s),p.cross(h),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),f.fromBufferAttribute(n,d),a.add(p),c.add(p),f.add(p),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(d,f.x,f.y,f.z)}else for(let u=0,m=e.count;u<m;u+=3)r.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),p.subVectors(o,s),h.subVectors(r,s),p.cross(h),n.setXYZ(u+0,p.x,p.y,p.z),n.setXYZ(u+1,p.x,p.y,p.z),n.setXYZ(u+2,p.x,p.y,p.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ee.fromBufferAttribute(t,e),Ee.normalize(),t.setXYZ(e,Ee.x,Ee.y,Ee.z)}toNonIndexed(){function t(a,c){const f=a.array,p=a.itemSize,h=a.normalized,u=new f.constructor(c.length*p);let m=0,g=0;for(let _=0,d=c.length;_<d;_++){a.isInterleavedBufferAttribute?m=c[_]*a.data.stride+a.offset:m=c[_]*p;for(let l=0;l<p;l++)u[g++]=f[m++]}return new Ie(u,p,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new vn,n=this.index.array,r=this.attributes;for(const a in r){const c=r[a],f=t(c,n);e.setAttribute(a,f)}const s=this.morphAttributes;for(const a in s){const c=[],f=s[a];for(let p=0,h=f.length;p<h;p++){const u=f[p],m=t(u,n);c.push(m)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const f=o[a];e.addGroup(f.start,f.count,f.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const f in c)c[f]!==void 0&&(t[f]=c[f]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const f=n[c];t.data.attributes[c]=f.toJSON(t.data)}const r={};let s=!1;for(const c in this.morphAttributes){const f=this.morphAttributes[c],p=[];for(let h=0,u=f.length;h<u;h++){const m=f[h];p.push(m.toJSON(t.data))}p.length>0&&(r[c]=p,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const r=t.attributes;for(const f in r){const p=r[f];this.setAttribute(f,p.clone(e))}const s=t.morphAttributes;for(const f in s){const p=[],h=s[f];for(let u=0,m=h.length;u<m;u++)p.push(h[u].clone(e));this.morphAttributes[f]=p}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let f=0,p=o.length;f<p;f++){const h=o[f];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const La=new ne,Jn=new Lo,Lr=new fa,Ua=new lt,Ur=new lt,Ir=new lt,Fr=new lt,Cs=new lt,Nr=new lt,Ia=new lt,Or=new lt;class un extends we{constructor(t=new vn,e=new Io){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(r,t);const a=this.morphTargetInfluences;if(s&&a){Nr.set(0,0,0);for(let c=0,f=s.length;c<f;c++){const p=a[c],h=s[c];p!==0&&(Cs.fromBufferAttribute(h,t),o?Nr.addScaledVector(Cs,p):Nr.addScaledVector(Cs.sub(e),p))}e.add(Nr)}return e}raycast(t,e){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Lr.copy(n.boundingSphere),Lr.applyMatrix4(s),Jn.copy(t.ray).recast(t.near),!(Lr.containsPoint(Jn.origin)===!1&&(Jn.intersectSphere(Lr,Ua)===null||Jn.origin.distanceToSquared(Ua)>(t.far-t.near)**2))&&(La.copy(s).invert(),Jn.copy(t.ray).applyMatrix4(La),!(n.boundingBox!==null&&Jn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Jn)))}_computeIntersections(t,e,n){let r;const s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,f=s.attributes.uv,p=s.attributes.uv1,h=s.attributes.normal,u=s.groups,m=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){const d=u[g],l=o[d.materialIndex],E=Math.max(d.start,m.start),M=Math.min(a.count,Math.min(d.start+d.count,m.start+m.count));for(let y=E,R=M;y<R;y+=3){const w=a.getX(y),T=a.getX(y+1),A=a.getX(y+2);r=Br(this,l,t,n,f,p,h,w,T,A),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=d.materialIndex,e.push(r))}}else{const g=Math.max(0,m.start),_=Math.min(a.count,m.start+m.count);for(let d=g,l=_;d<l;d+=3){const E=a.getX(d),M=a.getX(d+1),y=a.getX(d+2);r=Br(this,o,t,n,f,p,h,E,M,y),r&&(r.faceIndex=Math.floor(d/3),e.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){const d=u[g],l=o[d.materialIndex],E=Math.max(d.start,m.start),M=Math.min(c.count,Math.min(d.start+d.count,m.start+m.count));for(let y=E,R=M;y<R;y+=3){const w=y,T=y+1,A=y+2;r=Br(this,l,t,n,f,p,h,w,T,A),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=d.materialIndex,e.push(r))}}else{const g=Math.max(0,m.start),_=Math.min(c.count,m.start+m.count);for(let d=g,l=_;d<l;d+=3){const E=d,M=d+1,y=d+2;r=Br(this,o,t,n,f,p,h,E,M,y),r&&(r.faceIndex=Math.floor(d/3),e.push(r))}}}}function yc(i,t,e,n,r,s,o,a){let c;if(t.side===1?c=n.intersectTriangle(o,s,r,!0,a):c=n.intersectTriangle(r,s,o,t.side===0,a),c===null)return null;Or.copy(a),Or.applyMatrix4(i.matrixWorld);const f=e.ray.origin.distanceTo(Or);return f<e.near||f>e.far?null:{distance:f,point:Or.clone(),object:i}}function Br(i,t,e,n,r,s,o,a,c,f){i.getVertexPosition(a,Ur),i.getVertexPosition(c,Ir),i.getVertexPosition(f,Fr);const p=yc(i,t,e,n,Ur,Ir,Fr,Ia);if(p){const h=new lt;cn.getBarycoord(Ia,Ur,Ir,Fr,h),r&&(p.uv=cn.getInterpolatedAttribute(r,a,c,f,h,new Qt)),s&&(p.uv1=cn.getInterpolatedAttribute(s,a,c,f,h,new Qt)),o&&(p.normal=cn.getInterpolatedAttribute(o,a,c,f,h,new lt),p.normal.dot(n.direction)>0&&p.normal.multiplyScalar(-1));const u={a,b:c,c:f,normal:new lt,materialIndex:0};cn.getNormal(Ur,Ir,Fr,u.normal),p.face=u,p.barycoord=h}return p}class Sr extends vn{constructor(t=1,e=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const c=[],f=[],p=[],h=[];let u=0,m=0;g("z","y","x",-1,-1,n,e,t,o,s,0),g("z","y","x",1,-1,n,e,-t,o,s,1),g("x","z","y",1,1,t,n,e,r,o,2),g("x","z","y",1,-1,t,n,-e,r,o,3),g("x","y","z",1,-1,t,e,n,r,s,4),g("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new _n(f,3)),this.setAttribute("normal",new _n(p,3)),this.setAttribute("uv",new _n(h,2));function g(_,d,l,E,M,y,R,w,T,A,S){const v=y/T,b=R/A,L=y/2,C=R/2,I=w/2,O=T+1,F=A+1;let B=0,z=0;const G=new lt;for(let J=0;J<F;J++){const rt=J*b-C;for(let gt=0;gt<O;gt++){const St=gt*v-L;G[_]=St*E,G[d]=rt*M,G[l]=I,f.push(G.x,G.y,G.z),G[_]=0,G[d]=0,G[l]=w>0?1:-1,p.push(G.x,G.y,G.z),h.push(gt/T),h.push(1-J/A),B+=1}}for(let J=0;J<A;J++)for(let rt=0;rt<T;rt++){const gt=u+rt+O*J,St=u+rt+O*(J+1),q=u+(rt+1)+O*(J+1),Q=u+(rt+1)+O*J;c.push(gt,St,Q),c.push(St,q,Q),z+=6}a.addGroup(m,z,S),m+=z,u+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Sr(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Gi(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const r=i[e][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone():Array.isArray(r)?t[e][n]=r.slice():t[e][n]=r}}return t}function De(i){const t={};for(let e=0;e<i.length;e++){const n=Gi(i[e]);for(const r in n)t[r]=n[r]}return t}function Ec(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function No(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Zt.workingColorSpace}const Tc={clone:Gi,merge:De};var bc=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ac=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Zn extends Mr{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bc,this.fragmentShader=Ac,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Gi(t.uniforms),this.uniformsGroups=Ec(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Oo extends we{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ne,this.projectionMatrix=new ne,this.projectionMatrixInverse=new ne,this.coordinateSystem=2e3}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Vn=new lt,Fa=new Qt,Na=new Qt;class on extends Oo{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=na*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ls*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return na*2*Math.atan(Math.tan(ls*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Vn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Vn.x,Vn.y).multiplyScalar(-t/Vn.z),Vn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Vn.x,Vn.y).multiplyScalar(-t/Vn.z)}getViewSize(t,e){return this.getViewBounds(t,Fa,Na),e.subVectors(Na,Fa)}setViewOffset(t,e,n,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ls*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,f=o.fullHeight;s+=o.offsetX*r/c,e-=o.offsetY*n/f,r*=o.width/c,n*=o.height/f}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const wi=-90,Ri=1;class wc extends we{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new on(wi,Ri,t,e);r.layers=this.layers,this.add(r);const s=new on(wi,Ri,t,e);s.layers=this.layers,this.add(s);const o=new on(wi,Ri,t,e);o.layers=this.layers,this.add(o);const a=new on(wi,Ri,t,e);a.layers=this.layers,this.add(a);const c=new on(wi,Ri,t,e);c.layers=this.layers,this.add(c);const f=new on(wi,Ri,t,e);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,r,s,o,a,c]=e;for(const f of e)this.remove(f);if(t===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const f of e)this.add(f),f.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,c,f,p]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,r),t.render(e,s),t.setRenderTarget(n,1,r),t.render(e,o),t.setRenderTarget(n,2,r),t.render(e,a),t.setRenderTarget(n,3,r),t.render(e,c),t.setRenderTarget(n,4,r),t.render(e,f),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,r),t.render(e,p),t.setRenderTarget(h,u,m),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Bo extends Ue{constructor(t,e,n,r,s,o,a,c,f,p){t=t!==void 0?t:[],e=e!==void 0?e:301,super(t,e,n,r,s,o,a,c,f,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Rc extends pi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new Bo(r,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:1006}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Sr(5,5,5),s=new Zn({name:"CubemapFromEquirect",uniforms:Gi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=e;const o=new un(r,s),a=e.minFilter;return e.minFilter===1008&&(e.minFilter=1006),new wc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,r){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,r);t.setRenderTarget(s)}}const Ps=new lt,Cc=new lt,Pc=new kt;class si{constructor(t=new lt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const r=Ps.subVectors(n,e).cross(Cc.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Ps),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Pc.getNormalMatrix(t),r=this.coplanarPoint(Ps).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Qn=new fa,zr=new lt;class da{constructor(t=new si,e=new si,n=new si,r=new si,s=new si,o=new si){this.planes=[t,e,n,r,s,o]}set(t,e,n,r,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=2e3){const n=this.planes,r=t.elements,s=r[0],o=r[1],a=r[2],c=r[3],f=r[4],p=r[5],h=r[6],u=r[7],m=r[8],g=r[9],_=r[10],d=r[11],l=r[12],E=r[13],M=r[14],y=r[15];if(n[0].setComponents(c-s,u-f,d-m,y-l).normalize(),n[1].setComponents(c+s,u+f,d+m,y+l).normalize(),n[2].setComponents(c+o,u+p,d+g,y+E).normalize(),n[3].setComponents(c-o,u-p,d-g,y-E).normalize(),n[4].setComponents(c-a,u-h,d-_,y-M).normalize(),e===2e3)n[5].setComponents(c+a,u+h,d+_,y+M).normalize();else if(e===2001)n[5].setComponents(a,h,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Qn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Qn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Qn)}intersectsSprite(t){return Qn.center.set(0,0,0),Qn.radius=.7071067811865476,Qn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Qn)}intersectsSphere(t){const e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const r=e[n];if(zr.x=r.normal.x>0?t.max.x:t.min.x,zr.y=r.normal.y>0?t.max.y:t.min.y,zr.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(zr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function zo(){let i=null,t=!1,e=null,n=null;function r(s,o){e(s,o),n=i.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function Dc(i){const t=new WeakMap;function e(a,c){const f=a.array,p=a.usage,h=f.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,f,p),a.onUploadCallback();let m;if(f instanceof Float32Array)m=i.FLOAT;else if(f instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)m=i.SHORT;else if(f instanceof Uint32Array)m=i.UNSIGNED_INT;else if(f instanceof Int32Array)m=i.INT;else if(f instanceof Int8Array)m=i.BYTE;else if(f instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:u,type:m,bytesPerElement:f.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,f){const p=c.array,h=c.updateRanges;if(i.bindBuffer(f,a),h.length===0)i.bufferSubData(f,0,p);else{h.sort((m,g)=>m.start-g.start);let u=0;for(let m=1;m<h.length;m++){const g=h[u],_=h[m];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,h[u]=_)}h.length=u+1;for(let m=0,g=h.length;m<g;m++){const _=h[m];i.bufferSubData(f,_.start*p.BYTES_PER_ELEMENT,p,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const p=t.get(a);(!p||p.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const f=t.get(a);if(f===void 0)t.set(a,e(a,c));else if(f.version<a.version){if(f.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,a,c),f.version=a.version}}return{get:r,remove:s,update:o}}class rs extends vn{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};const s=t/2,o=e/2,a=Math.floor(n),c=Math.floor(r),f=a+1,p=c+1,h=t/a,u=e/c,m=[],g=[],_=[],d=[];for(let l=0;l<p;l++){const E=l*u-o;for(let M=0;M<f;M++){const y=M*h-s;g.push(y,-E,0),_.push(0,0,1),d.push(M/a),d.push(1-l/c)}}for(let l=0;l<c;l++)for(let E=0;E<a;E++){const M=E+f*l,y=E+f*(l+1),R=E+1+f*(l+1),w=E+1+f*l;m.push(M,y,w),m.push(y,R,w)}this.setIndex(m),this.setAttribute("position",new _n(g,3)),this.setAttribute("normal",new _n(_,3)),this.setAttribute("uv",new _n(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rs(t.width,t.height,t.widthSegments,t.heightSegments)}}var Lc=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Uc=`#ifdef USE_ALPHAHASH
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
#endif`,Ic=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fc=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nc=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Oc=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bc=`#ifdef USE_AOMAP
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
#endif`,zc=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gc=`#ifdef USE_BATCHING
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
#endif`,Vc=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hc=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,kc=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wc=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xc=`#ifdef USE_IRIDESCENCE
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
#endif`,qc=`#ifdef USE_BUMPMAP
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
#endif`,Yc=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$c=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Kc=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jc=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Jc=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Qc=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,tl=`#if defined( USE_COLOR_ALPHA )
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
#endif`,el=`#define PI 3.141592653589793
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
} // validated`,nl=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,il=`vec3 transformedNormal = objectNormal;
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
#endif`,rl=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sl=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,al=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ol=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cl="gl_FragColor = linearToOutputTexel( gl_FragColor );",ll=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ul=`#ifdef USE_ENVMAP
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
#endif`,fl=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,hl=`#ifdef USE_ENVMAP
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
#endif`,dl=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pl=`#ifdef USE_ENVMAP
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
#endif`,ml=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_l=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gl=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vl=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xl=`#ifdef USE_GRADIENTMAP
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
}`,Ml=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sl=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,El=`uniform bool receiveShadow;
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
#endif`,Tl=`#ifdef USE_ENVMAP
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
#endif`,bl=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Al=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wl=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Rl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cl=`PhysicalMaterial material;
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
#endif`,Pl=`struct PhysicalMaterial {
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
}`,Dl=`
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
#endif`,Ll=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ul=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Il=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Fl=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nl=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ol=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bl=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zl=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gl=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Vl=`#if defined( USE_POINTS_UV )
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
#endif`,Hl=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,kl=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wl=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xl=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ql=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yl=`#ifdef USE_MORPHTARGETS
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
#endif`,$l=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zl=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Kl=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,jl=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jl=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ql=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,tu=`#ifdef USE_NORMALMAP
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
#endif`,eu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,nu=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,iu=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ru=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,su=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,au=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ou=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cu=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,uu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,du=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mu=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_u=`float getShadowMask() {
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
}`,gu=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vu=`#ifdef USE_SKINNING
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
#endif`,xu=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Mu=`#ifdef USE_SKINNING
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
#endif`,Su=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yu=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Eu=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Tu=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,bu=`#ifdef USE_TRANSMISSION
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
#endif`,Au=`#ifdef USE_TRANSMISSION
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
#endif`,wu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ru=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pu=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Du=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Lu=`uniform sampler2D t2D;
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
}`,Uu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Iu=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Fu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nu=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ou=`#include <common>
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
}`,Bu=`#if DEPTH_PACKING == 3200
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
}`,zu=`#define DISTANCE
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
}`,Gu=`#define DISTANCE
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
}`,Vu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hu=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ku=`uniform float scale;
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
}`,Wu=`uniform vec3 diffuse;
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
}`,Xu=`#include <common>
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
}`,qu=`uniform vec3 diffuse;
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
}`,Yu=`#define LAMBERT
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
}`,$u=`#define LAMBERT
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
}`,Zu=`#define MATCAP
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
}`,Ku=`#define MATCAP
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
}`,ju=`#define NORMAL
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
}`,Ju=`#define NORMAL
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
}`,Qu=`#define PHONG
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
}`,tf=`#define PHONG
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
}`,ef=`#define STANDARD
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
}`,nf=`#define STANDARD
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
}`,rf=`#define TOON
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
}`,sf=`#define TOON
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
}`,af=`uniform float size;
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
}`,of=`uniform vec3 diffuse;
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
}`,cf=`#include <common>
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
}`,lf=`uniform vec3 color;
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
}`,uf=`uniform float rotation;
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
}`,ff=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:Lc,alphahash_pars_fragment:Uc,alphamap_fragment:Ic,alphamap_pars_fragment:Fc,alphatest_fragment:Nc,alphatest_pars_fragment:Oc,aomap_fragment:Bc,aomap_pars_fragment:zc,batching_pars_vertex:Gc,batching_vertex:Vc,begin_vertex:Hc,beginnormal_vertex:kc,bsdfs:Wc,iridescence_fragment:Xc,bumpmap_pars_fragment:qc,clipping_planes_fragment:Yc,clipping_planes_pars_fragment:$c,clipping_planes_pars_vertex:Zc,clipping_planes_vertex:Kc,color_fragment:jc,color_pars_fragment:Jc,color_pars_vertex:Qc,color_vertex:tl,common:el,cube_uv_reflection_fragment:nl,defaultnormal_vertex:il,displacementmap_pars_vertex:rl,displacementmap_vertex:sl,emissivemap_fragment:al,emissivemap_pars_fragment:ol,colorspace_fragment:cl,colorspace_pars_fragment:ll,envmap_fragment:ul,envmap_common_pars_fragment:fl,envmap_pars_fragment:hl,envmap_pars_vertex:dl,envmap_physical_pars_fragment:Tl,envmap_vertex:pl,fog_vertex:ml,fog_pars_vertex:_l,fog_fragment:gl,fog_pars_fragment:vl,gradientmap_pars_fragment:xl,lightmap_pars_fragment:Ml,lights_lambert_fragment:Sl,lights_lambert_pars_fragment:yl,lights_pars_begin:El,lights_toon_fragment:bl,lights_toon_pars_fragment:Al,lights_phong_fragment:wl,lights_phong_pars_fragment:Rl,lights_physical_fragment:Cl,lights_physical_pars_fragment:Pl,lights_fragment_begin:Dl,lights_fragment_maps:Ll,lights_fragment_end:Ul,logdepthbuf_fragment:Il,logdepthbuf_pars_fragment:Fl,logdepthbuf_pars_vertex:Nl,logdepthbuf_vertex:Ol,map_fragment:Bl,map_pars_fragment:zl,map_particle_fragment:Gl,map_particle_pars_fragment:Vl,metalnessmap_fragment:Hl,metalnessmap_pars_fragment:kl,morphinstance_vertex:Wl,morphcolor_vertex:Xl,morphnormal_vertex:ql,morphtarget_pars_vertex:Yl,morphtarget_vertex:$l,normal_fragment_begin:Zl,normal_fragment_maps:Kl,normal_pars_fragment:jl,normal_pars_vertex:Jl,normal_vertex:Ql,normalmap_pars_fragment:tu,clearcoat_normal_fragment_begin:eu,clearcoat_normal_fragment_maps:nu,clearcoat_pars_fragment:iu,iridescence_pars_fragment:ru,opaque_fragment:su,packing:au,premultiplied_alpha_fragment:ou,project_vertex:cu,dithering_fragment:lu,dithering_pars_fragment:uu,roughnessmap_fragment:fu,roughnessmap_pars_fragment:hu,shadowmap_pars_fragment:du,shadowmap_pars_vertex:pu,shadowmap_vertex:mu,shadowmask_pars_fragment:_u,skinbase_vertex:gu,skinning_pars_vertex:vu,skinning_vertex:xu,skinnormal_vertex:Mu,specularmap_fragment:Su,specularmap_pars_fragment:yu,tonemapping_fragment:Eu,tonemapping_pars_fragment:Tu,transmission_fragment:bu,transmission_pars_fragment:Au,uv_pars_fragment:wu,uv_pars_vertex:Ru,uv_vertex:Cu,worldpos_vertex:Pu,background_vert:Du,background_frag:Lu,backgroundCube_vert:Uu,backgroundCube_frag:Iu,cube_vert:Fu,cube_frag:Nu,depth_vert:Ou,depth_frag:Bu,distanceRGBA_vert:zu,distanceRGBA_frag:Gu,equirect_vert:Vu,equirect_frag:Hu,linedashed_vert:ku,linedashed_frag:Wu,meshbasic_vert:Xu,meshbasic_frag:qu,meshlambert_vert:Yu,meshlambert_frag:$u,meshmatcap_vert:Zu,meshmatcap_frag:Ku,meshnormal_vert:ju,meshnormal_frag:Ju,meshphong_vert:Qu,meshphong_frag:tf,meshphysical_vert:ef,meshphysical_frag:nf,meshtoon_vert:rf,meshtoon_frag:sf,points_vert:af,points_frag:of,shadow_vert:cf,shadow_frag:lf,sprite_vert:uf,sprite_frag:ff},Dt={common:{diffuse:{value:new jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new kt}},envmap:{envMap:{value:null},envMapRotation:{value:new kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new kt},normalScale:{value:new Qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0},uvTransform:{value:new kt}},sprite:{diffuse:{value:new jt(16777215)},opacity:{value:1},center:{value:new Qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}}},hn={basic:{uniforms:De([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:De([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new jt(0)}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:De([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new jt(0)},specular:{value:new jt(1118481)},shininess:{value:30}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:De([Dt.common,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.roughnessmap,Dt.metalnessmap,Dt.fog,Dt.lights,{emissive:{value:new jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:De([Dt.common,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.gradientmap,Dt.fog,Dt.lights,{emissive:{value:new jt(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:De([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:De([Dt.points,Dt.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:De([Dt.common,Dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:De([Dt.common,Dt.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:De([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:De([Dt.sprite,Dt.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new kt}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distanceRGBA:{uniforms:De([Dt.common,Dt.displacementmap,{referencePosition:{value:new lt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distanceRGBA_vert,fragmentShader:qt.distanceRGBA_frag},shadow:{uniforms:De([Dt.lights,Dt.fog,{color:{value:new jt(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};hn.physical={uniforms:De([hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new kt},clearcoatNormalScale:{value:new Qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new kt},sheen:{value:0},sheenColor:{value:new jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new kt},transmissionSamplerSize:{value:new Qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new kt},attenuationDistance:{value:0},attenuationColor:{value:new jt(0)},specularColor:{value:new jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new kt},anisotropyVector:{value:new Qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new kt}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};const Gr={r:0,b:0,g:0},ti=new gn,hf=new ne;function df(i,t,e,n,r,s,o){const a=new jt(0);let c=s===!0?0:1,f,p,h=null,u=0,m=null;function g(E){let M=E.isScene===!0?E.background:null;return M&&M.isTexture&&(M=(E.backgroundBlurriness>0?e:t).get(M)),M}function _(E){let M=!1;const y=g(E);y===null?l(a,c):y&&y.isColor&&(l(y,1),M=!0);const R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function d(E,M){const y=g(M);y&&(y.isCubeTexture||y.mapping===306)?(p===void 0&&(p=new un(new Sr(1,1,1),new Zn({name:"BackgroundCubeMaterial",uniforms:Gi(hn.backgroundCube.uniforms),vertexShader:hn.backgroundCube.vertexShader,fragmentShader:hn.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(R,w,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(p)),ti.copy(M.backgroundRotation),ti.x*=-1,ti.y*=-1,ti.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ti.y*=-1,ti.z*=-1),p.material.uniforms.envMap.value=y,p.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(hf.makeRotationFromEuler(ti)),p.material.toneMapped=Zt.getTransfer(y.colorSpace)!==ie,(h!==y||u!==y.version||m!==i.toneMapping)&&(p.material.needsUpdate=!0,h=y,u=y.version,m=i.toneMapping),p.layers.enableAll(),E.unshift(p,p.geometry,p.material,0,0,null)):y&&y.isTexture&&(f===void 0&&(f=new un(new rs(2,2),new Zn({name:"BackgroundMaterial",uniforms:Gi(hn.background.uniforms),vertexShader:hn.background.vertexShader,fragmentShader:hn.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(f)),f.material.uniforms.t2D.value=y,f.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,f.material.toneMapped=Zt.getTransfer(y.colorSpace)!==ie,y.matrixAutoUpdate===!0&&y.updateMatrix(),f.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||m!==i.toneMapping)&&(f.material.needsUpdate=!0,h=y,u=y.version,m=i.toneMapping),f.layers.enableAll(),E.unshift(f,f.geometry,f.material,0,0,null))}function l(E,M){E.getRGB(Gr,No(i)),n.buffers.color.setClear(Gr.r,Gr.g,Gr.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(E,M=1){a.set(E),c=M,l(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(E){c=E,l(a,c)},render:_,addToRenderList:d}}function pf(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=u(null);let s=r,o=!1;function a(v,b,L,C,I){let O=!1;const F=h(C,L,b);s!==F&&(s=F,f(s.object)),O=m(v,C,L,I),O&&g(v,C,L,I),I!==null&&t.update(I,i.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,y(v,b,L,C),I!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function c(){return i.createVertexArray()}function f(v){return i.bindVertexArray(v)}function p(v){return i.deleteVertexArray(v)}function h(v,b,L){const C=L.wireframe===!0;let I=n[v.id];I===void 0&&(I={},n[v.id]=I);let O=I[b.id];O===void 0&&(O={},I[b.id]=O);let F=O[C];return F===void 0&&(F=u(c()),O[C]=F),F}function u(v){const b=[],L=[],C=[];for(let I=0;I<e;I++)b[I]=0,L[I]=0,C[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:L,attributeDivisors:C,object:v,attributes:{},index:null}}function m(v,b,L,C){const I=s.attributes,O=b.attributes;let F=0;const B=L.getAttributes();for(const z in B)if(B[z].location>=0){const J=I[z];let rt=O[z];if(rt===void 0&&(z==="instanceMatrix"&&v.instanceMatrix&&(rt=v.instanceMatrix),z==="instanceColor"&&v.instanceColor&&(rt=v.instanceColor)),J===void 0||J.attribute!==rt||rt&&J.data!==rt.data)return!0;F++}return s.attributesNum!==F||s.index!==C}function g(v,b,L,C){const I={},O=b.attributes;let F=0;const B=L.getAttributes();for(const z in B)if(B[z].location>=0){let J=O[z];J===void 0&&(z==="instanceMatrix"&&v.instanceMatrix&&(J=v.instanceMatrix),z==="instanceColor"&&v.instanceColor&&(J=v.instanceColor));const rt={};rt.attribute=J,J&&J.data&&(rt.data=J.data),I[z]=rt,F++}s.attributes=I,s.attributesNum=F,s.index=C}function _(){const v=s.newAttributes;for(let b=0,L=v.length;b<L;b++)v[b]=0}function d(v){l(v,0)}function l(v,b){const L=s.newAttributes,C=s.enabledAttributes,I=s.attributeDivisors;L[v]=1,C[v]===0&&(i.enableVertexAttribArray(v),C[v]=1),I[v]!==b&&(i.vertexAttribDivisor(v,b),I[v]=b)}function E(){const v=s.newAttributes,b=s.enabledAttributes;for(let L=0,C=b.length;L<C;L++)b[L]!==v[L]&&(i.disableVertexAttribArray(L),b[L]=0)}function M(v,b,L,C,I,O,F){F===!0?i.vertexAttribIPointer(v,b,L,I,O):i.vertexAttribPointer(v,b,L,C,I,O)}function y(v,b,L,C){_();const I=C.attributes,O=L.getAttributes(),F=b.defaultAttributeValues;for(const B in O){const z=O[B];if(z.location>=0){let G=I[B];if(G===void 0&&(B==="instanceMatrix"&&v.instanceMatrix&&(G=v.instanceMatrix),B==="instanceColor"&&v.instanceColor&&(G=v.instanceColor)),G!==void 0){const J=G.normalized,rt=G.itemSize,gt=t.get(G);if(gt===void 0)continue;const St=gt.buffer,q=gt.type,Q=gt.bytesPerElement,et=q===i.INT||q===i.UNSIGNED_INT||G.gpuType===1013;if(G.isInterleavedBufferAttribute){const H=G.data,$=H.stride,tt=G.offset;if(H.isInstancedInterleavedBuffer){for(let it=0;it<z.locationSize;it++)l(z.location+it,H.meshPerAttribute);v.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let it=0;it<z.locationSize;it++)d(z.location+it);i.bindBuffer(i.ARRAY_BUFFER,St);for(let it=0;it<z.locationSize;it++)M(z.location+it,rt/z.locationSize,q,J,$*Q,(tt+rt/z.locationSize*it)*Q,et)}else{if(G.isInstancedBufferAttribute){for(let H=0;H<z.locationSize;H++)l(z.location+H,G.meshPerAttribute);v.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let H=0;H<z.locationSize;H++)d(z.location+H);i.bindBuffer(i.ARRAY_BUFFER,St);for(let H=0;H<z.locationSize;H++)M(z.location+H,rt/z.locationSize,q,J,rt*Q,rt/z.locationSize*H*Q,et)}}else if(F!==void 0){const J=F[B];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(z.location,J);break;case 3:i.vertexAttrib3fv(z.location,J);break;case 4:i.vertexAttrib4fv(z.location,J);break;default:i.vertexAttrib1fv(z.location,J)}}}}E()}function R(){A();for(const v in n){const b=n[v];for(const L in b){const C=b[L];for(const I in C)p(C[I].object),delete C[I];delete b[L]}delete n[v]}}function w(v){if(n[v.id]===void 0)return;const b=n[v.id];for(const L in b){const C=b[L];for(const I in C)p(C[I].object),delete C[I];delete b[L]}delete n[v.id]}function T(v){for(const b in n){const L=n[b];if(L[v.id]===void 0)continue;const C=L[v.id];for(const I in C)p(C[I].object),delete C[I];delete L[v.id]}}function A(){S(),o=!0,s!==r&&(s=r,f(s.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:A,resetDefaultState:S,dispose:R,releaseStatesOfGeometry:w,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:d,disableUnusedAttributes:E}}function mf(i,t,e){let n;function r(f){n=f}function s(f,p){i.drawArrays(n,f,p),e.update(p,n,1)}function o(f,p,h){h!==0&&(i.drawArraysInstanced(n,f,p,h),e.update(p,n,h))}function a(f,p,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,f,0,p,0,h);let m=0;for(let g=0;g<h;g++)m+=p[g];e.update(m,n,1)}function c(f,p,h,u){if(h===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<f.length;g++)o(f[g],p[g],u[g]);else{m.multiDrawArraysInstancedWEBGL(n,f,0,p,0,u,0,h);let g=0;for(let _=0;_<h;_++)g+=p[_]*u[_];e.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function _f(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(T){return!(T!==1023&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const A=T===1016&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==1009&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==1015&&!A)}function c(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=e.precision!==void 0?e.precision:"highp";const p=c(f);p!==f&&(console.warn("THREE.WebGLRenderer:",f,"not supported, using",p,"instead."),f=p);const h=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),l=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:f,logarithmicDepthBuffer:h,reverseDepthBuffer:u,maxTextures:m,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:d,maxAttributes:l,maxVertexUniforms:E,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:R,maxSamples:w}}function gf(i){const t=this;let e=null,n=0,r=!1,s=!1;const o=new si,a=new kt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const m=h.length!==0||u||n!==0||r;return r=u,n=h.length,m},this.beginShadows=function(){s=!0,p(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){e=p(h,u,0)},this.setState=function(h,u,m){const g=h.clippingPlanes,_=h.clipIntersection,d=h.clipShadows,l=i.get(h);if(!r||g===null||g.length===0||s&&!d)s?p(null):f();else{const E=s?0:n,M=E*4;let y=l.clippingState||null;c.value=y,y=p(g,u,M,m);for(let R=0;R!==M;++R)y[R]=e[R];l.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=E}};function f(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function p(h,u,m,g){const _=h!==null?h.length:0;let d=null;if(_!==0){if(d=c.value,g!==!0||d===null){const l=m+_*4,E=u.matrixWorldInverse;a.getNormalMatrix(E),(d===null||d.length<l)&&(d=new Float32Array(l));for(let M=0,y=m;M!==_;++M,y+=4)o.copy(h[M]).applyMatrix4(E,a),o.normal.toArray(d,y),d[y+3]=o.constant}c.value=d,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,d}}function vf(i){let t=new WeakMap;function e(o,a){return a===303?o.mapping=301:a===304&&(o.mapping=302),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===303||a===304)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const f=new Rc(c.height);return f.fromEquirectangularTexture(i,o),t.set(o,f),o.addEventListener("dispose",r),e(f.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}class Go extends Oo{constructor(t=-1,e=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-t,o=n+t,a=r+e,c=r-e;if(this.view!==null&&this.view.enabled){const f=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=f*this.view.offsetX,o=s+f*this.view.width,a-=p*this.view.offsetY,c=a-p*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Ii=4,Oa=[.125,.215,.35,.446,.526,.582],ui=20,Ds=new Go,Ba=new jt;let Ls=null,Us=0,Is=0,Fs=!1;const ai=(1+Math.sqrt(5))/2,Ci=1/ai,za=[new lt(-ai,Ci,0),new lt(ai,Ci,0),new lt(-Ci,0,ai),new lt(Ci,0,ai),new lt(0,ai,-Ci),new lt(0,ai,Ci),new lt(-1,1,-1),new lt(1,1,-1),new lt(-1,1,1),new lt(1,1,1)];class Ga{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,r=100){Ls=this._renderer.getRenderTarget(),Us=this._renderer.getActiveCubeFace(),Is=this._renderer.getActiveMipmapLevel(),Fs=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,r,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ka(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ha(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ls,Us,Is),this._renderer.xr.enabled=Fs,t.scissorTest=!1,Vr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===301||t.mapping===302?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ls=this._renderer.getRenderTarget(),Us=this._renderer.getActiveCubeFace(),Is=this._renderer.getActiveMipmapLevel(),Fs=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:1006,minFilter:1006,generateMipmaps:!1,type:1016,format:1023,colorSpace:Hi,depthBuffer:!1},r=Va(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Va(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=xf(s)),this._blurMaterial=Mf(s,t,e)}return r}_compileMaterial(t){const e=new un(this._lodPlanes[0],t);this._renderer.compile(e,Ds)}_sceneToCubeUV(t,e,n,r){const a=new on(90,1,e,n),c=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],p=this._renderer,h=p.autoClear,u=p.toneMapping;p.getClearColor(Ba),p.toneMapping=0,p.autoClear=!1;const m=new Io({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),g=new un(new Sr,m);let _=!1;const d=t.background;d?d.isColor&&(m.color.copy(d),t.background=null,_=!0):(m.color.copy(Ba),_=!0);for(let l=0;l<6;l++){const E=l%3;E===0?(a.up.set(0,c[l],0),a.lookAt(f[l],0,0)):E===1?(a.up.set(0,0,c[l]),a.lookAt(0,f[l],0)):(a.up.set(0,c[l],0),a.lookAt(0,0,f[l]));const M=this._cubeSize;Vr(r,E*M,l>2?M:0,M,M),p.setRenderTarget(r),_&&p.render(g,a),p.render(t,a)}g.geometry.dispose(),g.material.dispose(),p.toneMapping=u,p.autoClear=h,t.background=d}_textureToCubeUV(t,e){const n=this._renderer,r=t.mapping===301||t.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=ka()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ha());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new un(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const c=this._cubeSize;Vr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Ds)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=za[(r-s-1)%za.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,r,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,r,"latitudinal",s),this._halfBlur(o,t,n,n,r,"longitudinal",s)}_halfBlur(t,e,n,r,s,o,a){const c=this._renderer,f=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const p=3,h=new un(this._lodPlanes[r],f),u=f.uniforms,m=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*ui-1),_=s/g,d=isFinite(s)?1+Math.floor(p*_):ui;d>ui&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${ui}`);const l=[];let E=0;for(let T=0;T<ui;++T){const A=T/_,S=Math.exp(-A*A/2);l.push(S),T===0?E+=S:T<d&&(E+=2*S)}for(let T=0;T<l.length;T++)l[T]=l[T]/E;u.envMap.value=t.texture,u.samples.value=d,u.weights.value=l,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:M}=this;u.dTheta.value=g,u.mipInt.value=M-n;const y=this._sizeLods[r],R=3*y*(r>M-Ii?r-M+Ii:0),w=4*(this._cubeSize-y);Vr(e,R,w,3*y,2*y),c.setRenderTarget(e),c.render(h,Ds)}}function xf(i){const t=[],e=[],n=[];let r=i;const s=i-Ii+1+Oa.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);e.push(a);let c=1/a;o>i-Ii?c=Oa[o-i+Ii-1]:o===0&&(c=0),n.push(c);const f=1/(a-2),p=-f,h=1+f,u=[p,p,h,p,h,h,p,p,h,h,p,h],m=6,g=6,_=3,d=2,l=1,E=new Float32Array(_*g*m),M=new Float32Array(d*g*m),y=new Float32Array(l*g*m);for(let w=0;w<m;w++){const T=w%3*2/3-1,A=w>2?0:-1,S=[T,A,0,T+2/3,A,0,T+2/3,A+1,0,T,A,0,T+2/3,A+1,0,T,A+1,0];E.set(S,_*g*w),M.set(u,d*g*w);const v=[w,w,w,w,w,w];y.set(v,l*g*w)}const R=new vn;R.setAttribute("position",new Ie(E,_)),R.setAttribute("uv",new Ie(M,d)),R.setAttribute("faceIndex",new Ie(y,l)),t.push(R),r>Ii&&r--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Va(i,t,e){const n=new pi(i,t,e);return n.texture.mapping=306,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Vr(i,t,e,n,r){i.viewport.set(t,e,n,r),i.scissor.set(t,e,n,r)}function Mf(i,t,e){const n=new Float32Array(ui),r=new lt(0,1,0);return new Zn({name:"SphericalGaussianBlur",defines:{n:ui,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:pa(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Ha(){return new Zn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:pa(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function ka(){return new Zn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:pa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function pa(){return`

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
	`}function Sf(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,f=c===303||c===304,p=c===301||c===302;if(f||p){let h=t.get(a);const u=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new Ga(i)),h=f?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const m=a.image;return f&&m&&m.height>0||p&&m&&r(m)?(e===null&&(e=new Ga(i)),h=f?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function r(a){let c=0;const f=6;for(let p=0;p<f;p++)a[p]!==void 0&&c++;return c===f}function s(a){const c=a.target;c.removeEventListener("dispose",s);const f=t.get(c);f!==void 0&&(t.delete(c),f.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function yf(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const r=e(n);return r===null&&lr("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Ef(i,t,e,n){const r={},s=new WeakMap;function o(h){const u=h.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);for(const g in u.morphAttributes){const _=u.morphAttributes[g];for(let d=0,l=_.length;d<l;d++)t.remove(_[d])}u.removeEventListener("dispose",o),delete r[u.id];const m=s.get(u);m&&(t.remove(m),s.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(h,u){return r[u.id]===!0||(u.addEventListener("dispose",o),r[u.id]=!0,e.memory.geometries++),u}function c(h){const u=h.attributes;for(const g in u)t.update(u[g],i.ARRAY_BUFFER);const m=h.morphAttributes;for(const g in m){const _=m[g];for(let d=0,l=_.length;d<l;d++)t.update(_[d],i.ARRAY_BUFFER)}}function f(h){const u=[],m=h.index,g=h.attributes.position;let _=0;if(m!==null){const E=m.array;_=m.version;for(let M=0,y=E.length;M<y;M+=3){const R=E[M+0],w=E[M+1],T=E[M+2];u.push(R,w,w,T,T,R)}}else if(g!==void 0){const E=g.array;_=g.version;for(let M=0,y=E.length/3-1;M<y;M+=3){const R=M+0,w=M+1,T=M+2;u.push(R,w,w,T,T,R)}}else return;const d=new(Co(u)?Fo:is)(u,1);d.version=_;const l=s.get(h);l&&t.remove(l),s.set(h,d)}function p(h){const u=s.get(h);if(u){const m=h.index;m!==null&&u.version<m.version&&f(h)}else f(h);return s.get(h)}return{get:a,update:c,getWireframeAttribute:p}}function Tf(i,t,e){let n;function r(u){n=u}let s,o;function a(u){s=u.type,o=u.bytesPerElement}function c(u,m){i.drawElements(n,m,s,u*o),e.update(m,n,1)}function f(u,m,g){g!==0&&(i.drawElementsInstanced(n,m,s,u*o,g),e.update(m,n,g))}function p(u,m,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,s,u,0,g);let d=0;for(let l=0;l<g;l++)d+=m[l];e.update(d,n,1)}function h(u,m,g,_){if(g===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let l=0;l<u.length;l++)f(u[l]/o,m[l],_[l]);else{d.multiDrawElementsInstancedWEBGL(n,m,0,s,u,0,_,0,g);let l=0;for(let E=0;E<g;E++)l+=m[E]*_[E];e.update(l,n,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=f,this.renderMultiDraw=p,this.renderMultiDrawInstances=h}function bf(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(s/3);break;case i.LINES:e.lines+=a*(s/2);break;case i.LINE_STRIP:e.lines+=a*(s-1);break;case i.LINE_LOOP:e.lines+=a*s;break;case i.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function Af(i,t,e){const n=new WeakMap,r=new pe;function s(o,a,c){const f=o.morphTargetInfluences,p=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=p!==void 0?p.length:0;let u=n.get(a);if(u===void 0||u.count!==h){let S=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",S)};u!==void 0&&u.texture.dispose();const m=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],l=a.morphAttributes.normal||[],E=a.morphAttributes.color||[];let M=0;m===!0&&(M=1),g===!0&&(M=2),_===!0&&(M=3);let y=a.attributes.position.count*M,R=1;y>t.maxTextureSize&&(R=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);const w=new Float32Array(y*R*4*h),T=new Do(w,y,R,h);T.type=1015,T.needsUpdate=!0;const A=M*4;for(let v=0;v<h;v++){const b=d[v],L=l[v],C=E[v],I=y*R*4*v;for(let O=0;O<b.count;O++){const F=O*A;m===!0&&(r.fromBufferAttribute(b,O),w[I+F+0]=r.x,w[I+F+1]=r.y,w[I+F+2]=r.z,w[I+F+3]=0),g===!0&&(r.fromBufferAttribute(L,O),w[I+F+4]=r.x,w[I+F+5]=r.y,w[I+F+6]=r.z,w[I+F+7]=0),_===!0&&(r.fromBufferAttribute(C,O),w[I+F+8]=r.x,w[I+F+9]=r.y,w[I+F+10]=r.z,w[I+F+11]=C.itemSize===4?r.w:1)}}u={count:h,texture:T,size:new Qt(y,R)},n.set(a,u),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let m=0;for(let _=0;_<f.length;_++)m+=f[_];const g=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",f)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:s}}function wf(i,t,e,n){let r=new WeakMap;function s(c){const f=n.render.frame,p=c.geometry,h=t.get(c,p);if(r.get(h)!==f&&(t.update(h),r.set(h,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==f&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){const u=c.skeleton;r.get(u)!==f&&(u.update(),r.set(u,f))}return h}function o(){r=new WeakMap}function a(c){const f=c.target;f.removeEventListener("dispose",a),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:s,dispose:o}}class Vo extends Ue{constructor(t,e,n,r,s,o,a,c,f,p=1026){if(p!==1026&&p!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&p===1026&&(n=1014),n===void 0&&p===1027&&(n=1020),super(null,r,s,o,a,c,p,n,f),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:1003,this.minFilter=c!==void 0?c:1003,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Ho=new Ue,Wa=new Vo(1,1),ko=new Do,Wo=new hc,Xo=new Bo,Xa=[],qa=[],Ya=new Float32Array(16),$a=new Float32Array(9),Za=new Float32Array(4);function Wi(i,t,e){const n=i[0];if(n<=0||n>0)return i;const r=t*e;let s=Xa[r];if(s===void 0&&(s=new Float32Array(r),Xa[r]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(s,a)}return s}function Se(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ye(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ss(i,t){let e=qa[t];e===void 0&&(e=new Int32Array(t),qa[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Rf(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Cf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;i.uniform2fv(this.addr,t),ye(e,t)}}function Pf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Se(e,t))return;i.uniform3fv(this.addr,t),ye(e,t)}}function Df(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;i.uniform4fv(this.addr,t),ye(e,t)}}function Lf(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Se(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ye(e,t)}else{if(Se(e,n))return;Za.set(n),i.uniformMatrix2fv(this.addr,!1,Za),ye(e,n)}}function Uf(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Se(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ye(e,t)}else{if(Se(e,n))return;$a.set(n),i.uniformMatrix3fv(this.addr,!1,$a),ye(e,n)}}function If(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Se(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ye(e,t)}else{if(Se(e,n))return;Ya.set(n),i.uniformMatrix4fv(this.addr,!1,Ya),ye(e,n)}}function Ff(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Nf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;i.uniform2iv(this.addr,t),ye(e,t)}}function Of(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Se(e,t))return;i.uniform3iv(this.addr,t),ye(e,t)}}function Bf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;i.uniform4iv(this.addr,t),ye(e,t)}}function zf(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Gf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;i.uniform2uiv(this.addr,t),ye(e,t)}}function Vf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Se(e,t))return;i.uniform3uiv(this.addr,t),ye(e,t)}}function Hf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;i.uniform4uiv(this.addr,t),ye(e,t)}}function kf(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Wa.compareFunction=515,s=Wa):s=Ho,e.setTexture2D(t||s,r)}function Wf(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||Wo,r)}function Xf(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTextureCube(t||Xo,r)}function qf(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||ko,r)}function Yf(i){switch(i){case 5126:return Rf;case 35664:return Cf;case 35665:return Pf;case 35666:return Df;case 35674:return Lf;case 35675:return Uf;case 35676:return If;case 5124:case 35670:return Ff;case 35667:case 35671:return Nf;case 35668:case 35672:return Of;case 35669:case 35673:return Bf;case 5125:return zf;case 36294:return Gf;case 36295:return Vf;case 36296:return Hf;case 35678:case 36198:case 36298:case 36306:case 35682:return kf;case 35679:case 36299:case 36307:return Wf;case 35680:case 36300:case 36308:case 36293:return Xf;case 36289:case 36303:case 36311:case 36292:return qf}}function $f(i,t){i.uniform1fv(this.addr,t)}function Zf(i,t){const e=Wi(t,this.size,2);i.uniform2fv(this.addr,e)}function Kf(i,t){const e=Wi(t,this.size,3);i.uniform3fv(this.addr,e)}function jf(i,t){const e=Wi(t,this.size,4);i.uniform4fv(this.addr,e)}function Jf(i,t){const e=Wi(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Qf(i,t){const e=Wi(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function th(i,t){const e=Wi(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function eh(i,t){i.uniform1iv(this.addr,t)}function nh(i,t){i.uniform2iv(this.addr,t)}function ih(i,t){i.uniform3iv(this.addr,t)}function rh(i,t){i.uniform4iv(this.addr,t)}function sh(i,t){i.uniform1uiv(this.addr,t)}function ah(i,t){i.uniform2uiv(this.addr,t)}function oh(i,t){i.uniform3uiv(this.addr,t)}function ch(i,t){i.uniform4uiv(this.addr,t)}function lh(i,t,e){const n=this.cache,r=t.length,s=ss(e,r);Se(n,s)||(i.uniform1iv(this.addr,s),ye(n,s));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||Ho,s[o])}function uh(i,t,e){const n=this.cache,r=t.length,s=ss(e,r);Se(n,s)||(i.uniform1iv(this.addr,s),ye(n,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||Wo,s[o])}function fh(i,t,e){const n=this.cache,r=t.length,s=ss(e,r);Se(n,s)||(i.uniform1iv(this.addr,s),ye(n,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||Xo,s[o])}function hh(i,t,e){const n=this.cache,r=t.length,s=ss(e,r);Se(n,s)||(i.uniform1iv(this.addr,s),ye(n,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||ko,s[o])}function dh(i){switch(i){case 5126:return $f;case 35664:return Zf;case 35665:return Kf;case 35666:return jf;case 35674:return Jf;case 35675:return Qf;case 35676:return th;case 5124:case 35670:return eh;case 35667:case 35671:return nh;case 35668:case 35672:return ih;case 35669:case 35673:return rh;case 5125:return sh;case 36294:return ah;case 36295:return oh;case 36296:return ch;case 35678:case 36198:case 36298:case 36306:case 35682:return lh;case 35679:case 36299:case 36307:return uh;case 35680:case 36300:case 36308:case 36293:return fh;case 36289:case 36303:case 36311:case 36292:return hh}}class ph{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Yf(e.type)}}class mh{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=dh(e.type)}}class _h{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(t,e[a.id],n)}}}const Ns=/(\w+)(\])?(\[|\.)?/g;function Ka(i,t){i.seq.push(t),i.map[t.id]=t}function gh(i,t,e){const n=i.name,r=n.length;for(Ns.lastIndex=0;;){const s=Ns.exec(n),o=Ns.lastIndex;let a=s[1];const c=s[2]==="]",f=s[3];if(c&&(a=a|0),f===void 0||f==="["&&o+2===r){Ka(e,f===void 0?new ph(a,i,t):new mh(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new _h(a),Ka(e,h)),e=h}}}class Yr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=t.getActiveUniform(e,r),o=t.getUniformLocation(e,s.name);gh(s,o,this)}}setValue(t,e,n,r){const s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){const r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,o=e.length;s!==o;++s){const a=e[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,r)}}static seqWithValue(t,e){const n=[];for(let r=0,s=t.length;r!==s;++r){const o=t[r];o.id in e&&n.push(o)}return n}}function ja(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const vh=37297;let xh=0;function Mh(i,t){const e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Ja=new kt;function Sh(i){Zt._getMatrix(Ja,Zt.workingColorSpace,i);const t=`mat3( ${Ja.elements.map(e=>e.toFixed(4))} )`;switch(Zt.getTransfer(i)){case ns:return[t,"LinearTransferOETF"];case ie:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Qa(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=i.getShaderInfoLog(t).trim();if(n&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const o=parseInt(s[1]);return e.toUpperCase()+`

`+r+`

`+Mh(i.getShaderSource(t),o)}else return r}function yh(i,t){const e=Sh(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Eh(i,t){let e;switch(t){case 1:e="Linear";break;case 2:e="Reinhard";break;case 3:e="Cineon";break;case 4:e="ACESFilmic";break;case 6:e="AgX";break;case 7:e="Neutral";break;case 5:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Hr=new lt;function Th(){Zt.getLuminanceCoefficients(Hr);const i=Hr.x.toFixed(4),t=Hr.y.toFixed(4),e=Hr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function bh(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ur).join(`
`)}function Ah(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function wh(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(t,r),o=s.name;let a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ur(i){return i!==""}function to(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function eo(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Rh=/^[ \t]*#include +<([\w\d./]+)>/gm;function ia(i){return i.replace(Rh,Ph)}const Ch=new Map;function Ph(i,t){let e=qt[t];if(e===void 0){const n=Ch.get(t);if(n!==void 0)e=qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ia(e)}const Dh=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function no(i){return i.replace(Dh,Lh)}function Lh(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function io(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Uh(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===1?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===2?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===3&&(t="SHADOWMAP_TYPE_VSM"),t}function Ih(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case 301:case 302:t="ENVMAP_TYPE_CUBE";break;case 306:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Fh(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case 302:t="ENVMAP_MODE_REFRACTION";break}return t}function Nh(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case 0:t="ENVMAP_BLENDING_MULTIPLY";break;case 1:t="ENVMAP_BLENDING_MIX";break;case 2:t="ENVMAP_BLENDING_ADD";break}return t}function Oh(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Bh(i,t,e,n){const r=i.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=Uh(e),f=Ih(e),p=Fh(e),h=Nh(e),u=Oh(e),m=bh(e),g=Ah(s),_=r.createProgram();let d,l,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ur).join(`
`),d.length>0&&(d+=`
`),l=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ur).join(`
`),l.length>0&&(l+=`
`)):(d=[io(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+p:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ur).join(`
`),l=[io(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.envMap?"#define "+p:"",e.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==0?"#define TONE_MAPPING":"",e.toneMapping!==0?qt.tonemapping_pars_fragment:"",e.toneMapping!==0?Eh("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,yh("linearToOutputTexel",e.outputColorSpace),Th(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ur).join(`
`)),o=ia(o),o=to(o,e),o=eo(o,e),a=ia(a),a=to(a,e),a=eo(a,e),o=no(o),a=no(a),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,d=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,l=["#define varying in",e.glslVersion===_a?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===_a?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+l);const M=E+d+o,y=E+l+a,R=ja(r,r.VERTEX_SHADER,M),w=ja(r,r.FRAGMENT_SHADER,y);r.attachShader(_,R),r.attachShader(_,w),e.index0AttributeName!==void 0?r.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function T(b){if(i.debug.checkShaderErrors){const L=r.getProgramInfoLog(_).trim(),C=r.getShaderInfoLog(R).trim(),I=r.getShaderInfoLog(w).trim();let O=!0,F=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,_,R,w);else{const B=Qa(r,R,"vertex"),z=Qa(r,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+L+`
`+B+`
`+z)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(C===""||I==="")&&(F=!1);F&&(b.diagnostics={runnable:O,programLog:L,vertexShader:{log:C,prefix:d},fragmentShader:{log:I,prefix:l}})}r.deleteShader(R),r.deleteShader(w),A=new Yr(r,_),S=wh(r,_)}let A;this.getUniforms=function(){return A===void 0&&T(this),A};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=r.getProgramParameter(_,vh)),v},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=xh++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=w,this}let zh=0;class Gh{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Vh(t),e.set(t,n)),n}}class Vh{constructor(t){this.id=zh++,this.code=t,this.usedTimes=0}}function Hh(i,t,e,n,r,s,o){const a=new ha,c=new Gh,f=new Set,p=[],h=r.logarithmicDepthBuffer,u=r.vertexTextures;let m=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return f.add(S),S===0?"uv":`uv${S}`}function d(S,v,b,L,C){const I=L.fog,O=C.geometry,F=S.isMeshStandardMaterial?L.environment:null,B=(S.isMeshStandardMaterial?e:t).get(S.envMap||F),z=B&&B.mapping===306?B.image.height:null,G=g[S.type];S.precision!==null&&(m=r.getMaxPrecision(S.precision),m!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",m,"instead."));const J=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,rt=J!==void 0?J.length:0;let gt=0;O.morphAttributes.position!==void 0&&(gt=1),O.morphAttributes.normal!==void 0&&(gt=2),O.morphAttributes.color!==void 0&&(gt=3);let St,q,Q,et;if(G){const Wt=hn[G];St=Wt.vertexShader,q=Wt.fragmentShader}else St=S.vertexShader,q=S.fragmentShader,c.update(S),Q=c.getVertexShaderID(S),et=c.getFragmentShaderID(S);const H=i.getRenderTarget(),$=i.state.buffers.depth.getReversed(),tt=C.isInstancedMesh===!0,it=C.isBatchedMesh===!0,pt=!!S.map,dt=!!S.matcap,V=!!B,U=!!S.aoMap,xt=!!S.lightMap,ht=!!S.bumpMap,ut=!!S.normalMap,mt=!!S.displacementMap,yt=!!S.emissiveMap,ft=!!S.metalnessMap,D=!!S.roughnessMap,x=S.anisotropy>0,N=S.clearcoat>0,k=S.dispersion>0,W=S.iridescence>0,Y=S.sheen>0,_t=S.transmission>0,Z=x&&!!S.anisotropyMap,nt=N&&!!S.clearcoatMap,Et=N&&!!S.clearcoatNormalMap,st=N&&!!S.clearcoatRoughnessMap,Mt=W&&!!S.iridescenceMap,bt=W&&!!S.iridescenceThicknessMap,Pt=Y&&!!S.sheenColorMap,Tt=Y&&!!S.sheenRoughnessMap,zt=!!S.specularMap,Ut=!!S.specularColorMap,Yt=!!S.specularIntensityMap,X=_t&&!!S.transmissionMap,At=_t&&!!S.thicknessMap,ct=!!S.gradientMap,vt=!!S.alphaMap,Rt=S.alphaTest>0,Ct=!!S.alphaHash,Gt=!!S.extensions;let Jt=0;S.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Jt=i.toneMapping);const re={shaderID:G,shaderType:S.type,shaderName:S.name,vertexShader:St,fragmentShader:q,defines:S.defines,customVertexShaderID:Q,customFragmentShaderID:et,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:m,batching:it,batchingColor:it&&C._colorsTexture!==null,instancing:tt,instancingColor:tt&&C.instanceColor!==null,instancingMorph:tt&&C.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:H===null?i.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:Hi,alphaToCoverage:!!S.alphaToCoverage,map:pt,matcap:dt,envMap:V,envMapMode:V&&B.mapping,envMapCubeUVHeight:z,aoMap:U,lightMap:xt,bumpMap:ht,normalMap:ut,displacementMap:u&&mt,emissiveMap:yt,normalMapObjectSpace:ut&&S.normalMapType===1,normalMapTangentSpace:ut&&S.normalMapType===0,metalnessMap:ft,roughnessMap:D,anisotropy:x,anisotropyMap:Z,clearcoat:N,clearcoatMap:nt,clearcoatNormalMap:Et,clearcoatRoughnessMap:st,dispersion:k,iridescence:W,iridescenceMap:Mt,iridescenceThicknessMap:bt,sheen:Y,sheenColorMap:Pt,sheenRoughnessMap:Tt,specularMap:zt,specularColorMap:Ut,specularIntensityMap:Yt,transmission:_t,transmissionMap:X,thicknessMap:At,gradientMap:ct,opaque:S.transparent===!1&&S.blending===1&&S.alphaToCoverage===!1,alphaMap:vt,alphaTest:Rt,alphaHash:Ct,combine:S.combine,mapUv:pt&&_(S.map.channel),aoMapUv:U&&_(S.aoMap.channel),lightMapUv:xt&&_(S.lightMap.channel),bumpMapUv:ht&&_(S.bumpMap.channel),normalMapUv:ut&&_(S.normalMap.channel),displacementMapUv:mt&&_(S.displacementMap.channel),emissiveMapUv:yt&&_(S.emissiveMap.channel),metalnessMapUv:ft&&_(S.metalnessMap.channel),roughnessMapUv:D&&_(S.roughnessMap.channel),anisotropyMapUv:Z&&_(S.anisotropyMap.channel),clearcoatMapUv:nt&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:Et&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:st&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Mt&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:bt&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:Pt&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:Tt&&_(S.sheenRoughnessMap.channel),specularMapUv:zt&&_(S.specularMap.channel),specularColorMapUv:Ut&&_(S.specularColorMap.channel),specularIntensityMapUv:Yt&&_(S.specularIntensityMap.channel),transmissionMapUv:X&&_(S.transmissionMap.channel),thicknessMapUv:At&&_(S.thicknessMap.channel),alphaMapUv:vt&&_(S.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(ut||x),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!O.attributes.uv&&(pt||vt),fog:!!I,useFog:S.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:$,skinning:C.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:gt,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&b.length>0,shadowMapType:i.shadowMap.type,toneMapping:Jt,decodeVideoTexture:pt&&S.map.isVideoTexture===!0&&Zt.getTransfer(S.map.colorSpace)===ie,decodeVideoTextureEmissive:yt&&S.emissiveMap.isVideoTexture===!0&&Zt.getTransfer(S.emissiveMap.colorSpace)===ie,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===2,flipSided:S.side===1,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Gt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&S.extensions.multiDraw===!0||it)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return re.vertexUv1s=f.has(1),re.vertexUv2s=f.has(2),re.vertexUv3s=f.has(3),f.clear(),re}function l(S){const v=[];if(S.shaderID?v.push(S.shaderID):(v.push(S.customVertexShaderID),v.push(S.customFragmentShaderID)),S.defines!==void 0)for(const b in S.defines)v.push(b),v.push(S.defines[b]);return S.isRawShaderMaterial===!1&&(E(v,S),M(v,S),v.push(i.outputColorSpace)),v.push(S.customProgramCacheKey),v.join()}function E(S,v){S.push(v.precision),S.push(v.outputColorSpace),S.push(v.envMapMode),S.push(v.envMapCubeUVHeight),S.push(v.mapUv),S.push(v.alphaMapUv),S.push(v.lightMapUv),S.push(v.aoMapUv),S.push(v.bumpMapUv),S.push(v.normalMapUv),S.push(v.displacementMapUv),S.push(v.emissiveMapUv),S.push(v.metalnessMapUv),S.push(v.roughnessMapUv),S.push(v.anisotropyMapUv),S.push(v.clearcoatMapUv),S.push(v.clearcoatNormalMapUv),S.push(v.clearcoatRoughnessMapUv),S.push(v.iridescenceMapUv),S.push(v.iridescenceThicknessMapUv),S.push(v.sheenColorMapUv),S.push(v.sheenRoughnessMapUv),S.push(v.specularMapUv),S.push(v.specularColorMapUv),S.push(v.specularIntensityMapUv),S.push(v.transmissionMapUv),S.push(v.thicknessMapUv),S.push(v.combine),S.push(v.fogExp2),S.push(v.sizeAttenuation),S.push(v.morphTargetsCount),S.push(v.morphAttributeCount),S.push(v.numDirLights),S.push(v.numPointLights),S.push(v.numSpotLights),S.push(v.numSpotLightMaps),S.push(v.numHemiLights),S.push(v.numRectAreaLights),S.push(v.numDirLightShadows),S.push(v.numPointLightShadows),S.push(v.numSpotLightShadows),S.push(v.numSpotLightShadowsWithMaps),S.push(v.numLightProbes),S.push(v.shadowMapType),S.push(v.toneMapping),S.push(v.numClippingPlanes),S.push(v.numClipIntersection),S.push(v.depthPacking)}function M(S,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),S.push(a.mask)}function y(S){const v=g[S.type];let b;if(v){const L=hn[v];b=Tc.clone(L.uniforms)}else b=S.uniforms;return b}function R(S,v){let b;for(let L=0,C=p.length;L<C;L++){const I=p[L];if(I.cacheKey===v){b=I,++b.usedTimes;break}}return b===void 0&&(b=new Bh(i,v,S,s),p.push(b)),b}function w(S){if(--S.usedTimes===0){const v=p.indexOf(S);p[v]=p[p.length-1],p.pop(),S.destroy()}}function T(S){c.remove(S)}function A(){c.dispose()}return{getParameters:d,getProgramCacheKey:l,getUniforms:y,acquireProgram:R,releaseProgram:w,releaseShaderCache:T,programs:p,dispose:A}}function kh(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,c){i.get(o)[a]=c}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function Wh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function ro(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function so(){const i=[];let t=0;const e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function o(h,u,m,g,_,d){let l=i[t];return l===void 0?(l={id:h.id,object:h,geometry:u,material:m,groupOrder:g,renderOrder:h.renderOrder,z:_,group:d},i[t]=l):(l.id=h.id,l.object=h,l.geometry=u,l.material=m,l.groupOrder=g,l.renderOrder=h.renderOrder,l.z=_,l.group=d),t++,l}function a(h,u,m,g,_,d){const l=o(h,u,m,g,_,d);m.transmission>0?n.push(l):m.transparent===!0?r.push(l):e.push(l)}function c(h,u,m,g,_,d){const l=o(h,u,m,g,_,d);m.transmission>0?n.unshift(l):m.transparent===!0?r.unshift(l):e.unshift(l)}function f(h,u){e.length>1&&e.sort(h||Wh),n.length>1&&n.sort(u||ro),r.length>1&&r.sort(u||ro)}function p(){for(let h=t,u=i.length;h<u;h++){const m=i[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:a,unshift:c,finish:p,sort:f}}function Xh(){let i=new WeakMap;function t(n,r){const s=i.get(n);let o;return s===void 0?(o=new so,i.set(n,[o])):r>=s.length?(o=new so,s.push(o)):o=s[r],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function qh(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new lt,color:new jt};break;case"SpotLight":e={position:new lt,direction:new lt,color:new jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new lt,color:new jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new lt,skyColor:new jt,groundColor:new jt};break;case"RectAreaLight":e={color:new jt,position:new lt,halfWidth:new lt,halfHeight:new lt};break}return i[t.id]=e,e}}}function Yh(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let $h=0;function Zh(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Kh(i){const t=new qh,e=Yh(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)n.probe.push(new lt);const r=new lt,s=new ne,o=new ne;function a(f){let p=0,h=0,u=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let m=0,g=0,_=0,d=0,l=0,E=0,M=0,y=0,R=0,w=0,T=0;f.sort(Zh);for(let S=0,v=f.length;S<v;S++){const b=f[S],L=b.color,C=b.intensity,I=b.distance,O=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)p+=L.r*C,h+=L.g*C,u+=L.b*C;else if(b.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(b.sh.coefficients[F],C);T++}else if(b.isDirectionalLight){const F=t.get(b);if(F.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){const B=b.shadow,z=e.get(b);z.shadowIntensity=B.intensity,z.shadowBias=B.bias,z.shadowNormalBias=B.normalBias,z.shadowRadius=B.radius,z.shadowMapSize=B.mapSize,n.directionalShadow[m]=z,n.directionalShadowMap[m]=O,n.directionalShadowMatrix[m]=b.shadow.matrix,E++}n.directional[m]=F,m++}else if(b.isSpotLight){const F=t.get(b);F.position.setFromMatrixPosition(b.matrixWorld),F.color.copy(L).multiplyScalar(C),F.distance=I,F.coneCos=Math.cos(b.angle),F.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),F.decay=b.decay,n.spot[_]=F;const B=b.shadow;if(b.map&&(n.spotLightMap[R]=b.map,R++,B.updateMatrices(b),b.castShadow&&w++),n.spotLightMatrix[_]=B.matrix,b.castShadow){const z=e.get(b);z.shadowIntensity=B.intensity,z.shadowBias=B.bias,z.shadowNormalBias=B.normalBias,z.shadowRadius=B.radius,z.shadowMapSize=B.mapSize,n.spotShadow[_]=z,n.spotShadowMap[_]=O,y++}_++}else if(b.isRectAreaLight){const F=t.get(b);F.color.copy(L).multiplyScalar(C),F.halfWidth.set(b.width*.5,0,0),F.halfHeight.set(0,b.height*.5,0),n.rectArea[d]=F,d++}else if(b.isPointLight){const F=t.get(b);if(F.color.copy(b.color).multiplyScalar(b.intensity),F.distance=b.distance,F.decay=b.decay,b.castShadow){const B=b.shadow,z=e.get(b);z.shadowIntensity=B.intensity,z.shadowBias=B.bias,z.shadowNormalBias=B.normalBias,z.shadowRadius=B.radius,z.shadowMapSize=B.mapSize,z.shadowCameraNear=B.camera.near,z.shadowCameraFar=B.camera.far,n.pointShadow[g]=z,n.pointShadowMap[g]=O,n.pointShadowMatrix[g]=b.shadow.matrix,M++}n.point[g]=F,g++}else if(b.isHemisphereLight){const F=t.get(b);F.skyColor.copy(b.color).multiplyScalar(C),F.groundColor.copy(b.groundColor).multiplyScalar(C),n.hemi[l]=F,l++}}d>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Dt.LTC_FLOAT_1,n.rectAreaLTC2=Dt.LTC_FLOAT_2):(n.rectAreaLTC1=Dt.LTC_HALF_1,n.rectAreaLTC2=Dt.LTC_HALF_2)),n.ambient[0]=p,n.ambient[1]=h,n.ambient[2]=u;const A=n.hash;(A.directionalLength!==m||A.pointLength!==g||A.spotLength!==_||A.rectAreaLength!==d||A.hemiLength!==l||A.numDirectionalShadows!==E||A.numPointShadows!==M||A.numSpotShadows!==y||A.numSpotMaps!==R||A.numLightProbes!==T)&&(n.directional.length=m,n.spot.length=_,n.rectArea.length=d,n.point.length=g,n.hemi.length=l,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=y+R-w,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=T,A.directionalLength=m,A.pointLength=g,A.spotLength=_,A.rectAreaLength=d,A.hemiLength=l,A.numDirectionalShadows=E,A.numPointShadows=M,A.numSpotShadows=y,A.numSpotMaps=R,A.numLightProbes=T,n.version=$h++)}function c(f,p){let h=0,u=0,m=0,g=0,_=0;const d=p.matrixWorldInverse;for(let l=0,E=f.length;l<E;l++){const M=f[l];if(M.isDirectionalLight){const y=n.directional[h];y.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(d),h++}else if(M.isSpotLight){const y=n.spot[m];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(d),y.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(d),m++}else if(M.isRectAreaLight){const y=n.rectArea[g];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(d),o.identity(),s.copy(M.matrixWorld),s.premultiply(d),o.extractRotation(s),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){const y=n.point[u];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(d),u++}else if(M.isHemisphereLight){const y=n.hemi[_];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(d),_++}}}return{setup:a,setupView:c,state:n}}function ao(i){const t=new Kh(i),e=[],n=[];function r(p){f.camera=p,e.length=0,n.length=0}function s(p){e.push(p)}function o(p){n.push(p)}function a(){t.setup(e)}function c(p){t.setupView(e,p)}const f={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:f,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function jh(i){let t=new WeakMap;function e(r,s=0){const o=t.get(r);let a;return o===void 0?(a=new ao(i),t.set(r,[a])):s>=o.length?(a=new ao(i),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class Jh extends Mr{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Qh extends Mr{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const td=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ed=`uniform sampler2D shadow_pass;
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
}`;function nd(i,t,e){let n=new da;const r=new Qt,s=new Qt,o=new pe,a=new Jh({depthPacking:3201}),c=new Qh,f={},p=e.maxTextureSize,h={0:1,1:0,2:2},u=new Zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Qt},radius:{value:4}},vertexShader:td,fragmentShader:ed}),m=u.clone();m.defines.HORIZONTAL_PASS=1;const g=new vn;g.setAttribute("position",new Ie(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new un(g,u),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let l=this.type;this.render=function(w,T,A){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||w.length===0)return;const S=i.getRenderTarget(),v=i.getActiveCubeFace(),b=i.getActiveMipmapLevel(),L=i.state;L.setBlending(0),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const C=l!==3&&this.type===3,I=l===3&&this.type!==3;for(let O=0,F=w.length;O<F;O++){const B=w[O],z=B.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",B,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;r.copy(z.mapSize);const G=z.getFrameExtents();if(r.multiply(G),s.copy(z.mapSize),(r.x>p||r.y>p)&&(r.x>p&&(s.x=Math.floor(p/G.x),r.x=s.x*G.x,z.mapSize.x=s.x),r.y>p&&(s.y=Math.floor(p/G.y),r.y=s.y*G.y,z.mapSize.y=s.y)),z.map===null||C===!0||I===!0){const rt=this.type!==3?{minFilter:1003,magFilter:1003}:{};z.map!==null&&z.map.dispose(),z.map=new pi(r.x,r.y,rt),z.map.texture.name=B.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();const J=z.getViewportCount();for(let rt=0;rt<J;rt++){const gt=z.getViewport(rt);o.set(s.x*gt.x,s.y*gt.y,s.x*gt.z,s.y*gt.w),L.viewport(o),z.updateMatrices(B,rt),n=z.getFrustum(),y(T,A,z.camera,B,this.type)}z.isPointLightShadow!==!0&&this.type===3&&E(z,A),z.needsUpdate=!1}l=this.type,d.needsUpdate=!1,i.setRenderTarget(S,v,b)};function E(w,T){const A=t.update(_);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new pi(r.x,r.y)),u.uniforms.shadow_pass.value=w.map.texture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(T,null,A,u,_,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value=w.mapSize,m.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(T,null,A,m,_,null)}function M(w,T,A,S){let v=null;const b=A.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(b!==void 0)v=b;else if(v=A.isPointLight===!0?c:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const L=v.uuid,C=T.uuid;let I=f[L];I===void 0&&(I={},f[L]=I);let O=I[C];O===void 0&&(O=v.clone(),I[C]=O,T.addEventListener("dispose",R)),v=O}if(v.visible=T.visible,v.wireframe=T.wireframe,S===3?v.side=T.shadowSide!==null?T.shadowSide:T.side:v.side=T.shadowSide!==null?T.shadowSide:h[T.side],v.alphaMap=T.alphaMap,v.alphaTest=T.alphaTest,v.map=T.map,v.clipShadows=T.clipShadows,v.clippingPlanes=T.clippingPlanes,v.clipIntersection=T.clipIntersection,v.displacementMap=T.displacementMap,v.displacementScale=T.displacementScale,v.displacementBias=T.displacementBias,v.wireframeLinewidth=T.wireframeLinewidth,v.linewidth=T.linewidth,A.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const L=i.properties.get(v);L.light=A}return v}function y(w,T,A,S,v){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&v===3)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,w.matrixWorld);const C=t.update(w),I=w.material;if(Array.isArray(I)){const O=C.groups;for(let F=0,B=O.length;F<B;F++){const z=O[F],G=I[z.materialIndex];if(G&&G.visible){const J=M(w,G,S,v);w.onBeforeShadow(i,w,T,A,C,J,z),i.renderBufferDirect(A,null,C,J,w,z),w.onAfterShadow(i,w,T,A,C,J,z)}}}else if(I.visible){const O=M(w,I,S,v);w.onBeforeShadow(i,w,T,A,C,O,null),i.renderBufferDirect(A,null,C,O,w,null),w.onAfterShadow(i,w,T,A,C,O,null)}}const L=w.children;for(let C=0,I=L.length;C<I;C++)y(L[C],T,A,S,v)}function R(w){w.target.removeEventListener("dispose",R);for(const A in f){const S=f[A],v=w.target.uuid;v in S&&(S[v].dispose(),delete S[v])}}}const id={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3};function rd(i,t){function e(){let X=!1;const At=new pe;let ct=null;const vt=new pe(0,0,0,0);return{setMask:function(Rt){ct!==Rt&&!X&&(i.colorMask(Rt,Rt,Rt,Rt),ct=Rt)},setLocked:function(Rt){X=Rt},setClear:function(Rt,Ct,Gt,Jt,re){re===!0&&(Rt*=Jt,Ct*=Jt,Gt*=Jt),At.set(Rt,Ct,Gt,Jt),vt.equals(At)===!1&&(i.clearColor(Rt,Ct,Gt,Jt),vt.copy(At))},reset:function(){X=!1,ct=null,vt.set(-1,0,0,0)}}}function n(){let X=!1,At=!1,ct=null,vt=null,Rt=null;return{setReversed:function(Ct){if(At!==Ct){const Gt=t.get("EXT_clip_control");At?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT);const Jt=Rt;Rt=null,this.setClear(Jt)}At=Ct},getReversed:function(){return At},setTest:function(Ct){Ct?H(i.DEPTH_TEST):$(i.DEPTH_TEST)},setMask:function(Ct){ct!==Ct&&!X&&(i.depthMask(Ct),ct=Ct)},setFunc:function(Ct){if(At&&(Ct=id[Ct]),vt!==Ct){switch(Ct){case 0:i.depthFunc(i.NEVER);break;case 1:i.depthFunc(i.ALWAYS);break;case 2:i.depthFunc(i.LESS);break;case 3:i.depthFunc(i.LEQUAL);break;case 4:i.depthFunc(i.EQUAL);break;case 5:i.depthFunc(i.GEQUAL);break;case 6:i.depthFunc(i.GREATER);break;case 7:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}vt=Ct}},setLocked:function(Ct){X=Ct},setClear:function(Ct){Rt!==Ct&&(At&&(Ct=1-Ct),i.clearDepth(Ct),Rt=Ct)},reset:function(){X=!1,ct=null,vt=null,Rt=null,At=!1}}}function r(){let X=!1,At=null,ct=null,vt=null,Rt=null,Ct=null,Gt=null,Jt=null,re=null;return{setTest:function(Wt){X||(Wt?H(i.STENCIL_TEST):$(i.STENCIL_TEST))},setMask:function(Wt){At!==Wt&&!X&&(i.stencilMask(Wt),At=Wt)},setFunc:function(Wt,he,xe){(ct!==Wt||vt!==he||Rt!==xe)&&(i.stencilFunc(Wt,he,xe),ct=Wt,vt=he,Rt=xe)},setOp:function(Wt,he,xe){(Ct!==Wt||Gt!==he||Jt!==xe)&&(i.stencilOp(Wt,he,xe),Ct=Wt,Gt=he,Jt=xe)},setLocked:function(Wt){X=Wt},setClear:function(Wt){re!==Wt&&(i.clearStencil(Wt),re=Wt)},reset:function(){X=!1,At=null,ct=null,vt=null,Rt=null,Ct=null,Gt=null,Jt=null,re=null}}}const s=new e,o=new n,a=new r,c=new WeakMap,f=new WeakMap;let p={},h={},u=new WeakMap,m=[],g=null,_=!1,d=null,l=null,E=null,M=null,y=null,R=null,w=null,T=new jt(0,0,0),A=0,S=!1,v=null,b=null,L=null,C=null,I=null;const O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,B=0;const z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(z)[1]),F=B>=1):z.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),F=B>=2);let G=null,J={};const rt=i.getParameter(i.SCISSOR_BOX),gt=i.getParameter(i.VIEWPORT),St=new pe().fromArray(rt),q=new pe().fromArray(gt);function Q(X,At,ct,vt){const Rt=new Uint8Array(4),Ct=i.createTexture();i.bindTexture(X,Ct),i.texParameteri(X,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(X,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Gt=0;Gt<ct;Gt++)X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?i.texImage3D(At,0,i.RGBA,1,1,vt,0,i.RGBA,i.UNSIGNED_BYTE,Rt):i.texImage2D(At+Gt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Rt);return Ct}const et={};et[i.TEXTURE_2D]=Q(i.TEXTURE_2D,i.TEXTURE_2D,1),et[i.TEXTURE_CUBE_MAP]=Q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),et[i.TEXTURE_2D_ARRAY]=Q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),et[i.TEXTURE_3D]=Q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),H(i.DEPTH_TEST),o.setFunc(3),ht(!1),ut(1),H(i.CULL_FACE),U(0);function H(X){p[X]!==!0&&(i.enable(X),p[X]=!0)}function $(X){p[X]!==!1&&(i.disable(X),p[X]=!1)}function tt(X,At){return h[X]!==At?(i.bindFramebuffer(X,At),h[X]=At,X===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=At),X===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=At),!0):!1}function it(X,At){let ct=m,vt=!1;if(X){ct=u.get(At),ct===void 0&&(ct=[],u.set(At,ct));const Rt=X.textures;if(ct.length!==Rt.length||ct[0]!==i.COLOR_ATTACHMENT0){for(let Ct=0,Gt=Rt.length;Ct<Gt;Ct++)ct[Ct]=i.COLOR_ATTACHMENT0+Ct;ct.length=Rt.length,vt=!0}}else ct[0]!==i.BACK&&(ct[0]=i.BACK,vt=!0);vt&&i.drawBuffers(ct)}function pt(X){return g!==X?(i.useProgram(X),g=X,!0):!1}const dt={100:i.FUNC_ADD,101:i.FUNC_SUBTRACT,102:i.FUNC_REVERSE_SUBTRACT};dt[103]=i.MIN,dt[104]=i.MAX;const V={200:i.ZERO,201:i.ONE,202:i.SRC_COLOR,204:i.SRC_ALPHA,210:i.SRC_ALPHA_SATURATE,208:i.DST_COLOR,206:i.DST_ALPHA,203:i.ONE_MINUS_SRC_COLOR,205:i.ONE_MINUS_SRC_ALPHA,209:i.ONE_MINUS_DST_COLOR,207:i.ONE_MINUS_DST_ALPHA,211:i.CONSTANT_COLOR,212:i.ONE_MINUS_CONSTANT_COLOR,213:i.CONSTANT_ALPHA,214:i.ONE_MINUS_CONSTANT_ALPHA};function U(X,At,ct,vt,Rt,Ct,Gt,Jt,re,Wt){if(X===0){_===!0&&($(i.BLEND),_=!1);return}if(_===!1&&(H(i.BLEND),_=!0),X!==5){if(X!==d||Wt!==S){if((l!==100||y!==100)&&(i.blendEquation(i.FUNC_ADD),l=100,y=100),Wt)switch(X){case 1:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFunc(i.ONE,i.ONE);break;case 3:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case 4:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case 1:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case 3:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case 4:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}E=null,M=null,R=null,w=null,T.set(0,0,0),A=0,d=X,S=Wt}return}Rt=Rt||At,Ct=Ct||ct,Gt=Gt||vt,(At!==l||Rt!==y)&&(i.blendEquationSeparate(dt[At],dt[Rt]),l=At,y=Rt),(ct!==E||vt!==M||Ct!==R||Gt!==w)&&(i.blendFuncSeparate(V[ct],V[vt],V[Ct],V[Gt]),E=ct,M=vt,R=Ct,w=Gt),(Jt.equals(T)===!1||re!==A)&&(i.blendColor(Jt.r,Jt.g,Jt.b,re),T.copy(Jt),A=re),d=X,S=!1}function xt(X,At){X.side===2?$(i.CULL_FACE):H(i.CULL_FACE);let ct=X.side===1;At&&(ct=!ct),ht(ct),X.blending===1&&X.transparent===!1?U(0):U(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),s.setMask(X.colorWrite);const vt=X.stencilWrite;a.setTest(vt),vt&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),yt(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?H(i.SAMPLE_ALPHA_TO_COVERAGE):$(i.SAMPLE_ALPHA_TO_COVERAGE)}function ht(X){v!==X&&(X?i.frontFace(i.CW):i.frontFace(i.CCW),v=X)}function ut(X){X!==0?(H(i.CULL_FACE),X!==b&&(X===1?i.cullFace(i.BACK):X===2?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):$(i.CULL_FACE),b=X}function mt(X){X!==L&&(F&&i.lineWidth(X),L=X)}function yt(X,At,ct){X?(H(i.POLYGON_OFFSET_FILL),(C!==At||I!==ct)&&(i.polygonOffset(At,ct),C=At,I=ct)):$(i.POLYGON_OFFSET_FILL)}function ft(X){X?H(i.SCISSOR_TEST):$(i.SCISSOR_TEST)}function D(X){X===void 0&&(X=i.TEXTURE0+O-1),G!==X&&(i.activeTexture(X),G=X)}function x(X,At,ct){ct===void 0&&(G===null?ct=i.TEXTURE0+O-1:ct=G);let vt=J[ct];vt===void 0&&(vt={type:void 0,texture:void 0},J[ct]=vt),(vt.type!==X||vt.texture!==At)&&(G!==ct&&(i.activeTexture(ct),G=ct),i.bindTexture(X,At||et[X]),vt.type=X,vt.texture=At)}function N(){const X=J[G];X!==void 0&&X.type!==void 0&&(i.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function k(){try{i.compressedTexImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function W(){try{i.compressedTexImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Y(){try{i.texSubImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function _t(){try{i.texSubImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Z(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function nt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Et(){try{i.texStorage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function st(){try{i.texStorage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Mt(){try{i.texImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function bt(){try{i.texImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Pt(X){St.equals(X)===!1&&(i.scissor(X.x,X.y,X.z,X.w),St.copy(X))}function Tt(X){q.equals(X)===!1&&(i.viewport(X.x,X.y,X.z,X.w),q.copy(X))}function zt(X,At){let ct=f.get(At);ct===void 0&&(ct=new WeakMap,f.set(At,ct));let vt=ct.get(X);vt===void 0&&(vt=i.getUniformBlockIndex(At,X.name),ct.set(X,vt))}function Ut(X,At){const vt=f.get(At).get(X);c.get(At)!==vt&&(i.uniformBlockBinding(At,vt,X.__bindingPointIndex),c.set(At,vt))}function Yt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),p={},G=null,J={},h={},u=new WeakMap,m=[],g=null,_=!1,d=null,l=null,E=null,M=null,y=null,R=null,w=null,T=new jt(0,0,0),A=0,S=!1,v=null,b=null,L=null,C=null,I=null,St.set(0,0,i.canvas.width,i.canvas.height),q.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:H,disable:$,bindFramebuffer:tt,drawBuffers:it,useProgram:pt,setBlending:U,setMaterial:xt,setFlipSided:ht,setCullFace:ut,setLineWidth:mt,setPolygonOffset:yt,setScissorTest:ft,activeTexture:D,bindTexture:x,unbindTexture:N,compressedTexImage2D:k,compressedTexImage3D:W,texImage2D:Mt,texImage3D:bt,updateUBOMapping:zt,uniformBlockBinding:Ut,texStorage2D:Et,texStorage3D:st,texSubImage2D:Y,texSubImage3D:_t,compressedTexSubImage2D:Z,compressedTexSubImage3D:nt,scissor:Pt,viewport:Tt,reset:Yt}}function oo(i,t,e,n){const r=sd(n);switch(e){case 1021:return i*t;case 1024:return i*t;case 1025:return i*t*2;case 1028:return i*t/r.components*r.byteLength;case 1029:return i*t/r.components*r.byteLength;case 1030:return i*t*2/r.components*r.byteLength;case 1031:return i*t*2/r.components*r.byteLength;case 1022:return i*t*3/r.components*r.byteLength;case 1023:return i*t*4/r.components*r.byteLength;case 1033:return i*t*4/r.components*r.byteLength;case 33776:case 33777:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(i,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(i,8)*Math.max(t,8)/2;case 36196:case 37492:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case 37496:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(i/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(i/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function sd(i){switch(i){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function ad(i,t,e,n,r,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new Qt,p=new WeakMap;let h;const u=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,x){return m?new OffscreenCanvas(D,x):Qr("canvas")}function _(D,x,N){let k=1;const W=ft(D);if((W.width>N||W.height>N)&&(k=N/Math.max(W.width,W.height)),k<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const Y=Math.floor(k*W.width),_t=Math.floor(k*W.height);h===void 0&&(h=g(Y,_t));const Z=x?g(Y,_t):h;return Z.width=Y,Z.height=_t,Z.getContext("2d").drawImage(D,0,0,Y,_t),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+W.width+"x"+W.height+") to ("+Y+"x"+_t+")."),Z}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+W.width+"x"+W.height+")."),D;return D}function d(D){return D.generateMipmaps}function l(D){i.generateMipmap(D)}function E(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(D,x,N,k,W=!1){if(D!==null){if(i[D]!==void 0)return i[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Y=x;if(x===i.RED&&(N===i.FLOAT&&(Y=i.R32F),N===i.HALF_FLOAT&&(Y=i.R16F),N===i.UNSIGNED_BYTE&&(Y=i.R8)),x===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&(Y=i.R8UI),N===i.UNSIGNED_SHORT&&(Y=i.R16UI),N===i.UNSIGNED_INT&&(Y=i.R32UI),N===i.BYTE&&(Y=i.R8I),N===i.SHORT&&(Y=i.R16I),N===i.INT&&(Y=i.R32I)),x===i.RG&&(N===i.FLOAT&&(Y=i.RG32F),N===i.HALF_FLOAT&&(Y=i.RG16F),N===i.UNSIGNED_BYTE&&(Y=i.RG8)),x===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&(Y=i.RG8UI),N===i.UNSIGNED_SHORT&&(Y=i.RG16UI),N===i.UNSIGNED_INT&&(Y=i.RG32UI),N===i.BYTE&&(Y=i.RG8I),N===i.SHORT&&(Y=i.RG16I),N===i.INT&&(Y=i.RG32I)),x===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),N===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),N===i.UNSIGNED_INT&&(Y=i.RGB32UI),N===i.BYTE&&(Y=i.RGB8I),N===i.SHORT&&(Y=i.RGB16I),N===i.INT&&(Y=i.RGB32I)),x===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),N===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),N===i.UNSIGNED_INT&&(Y=i.RGBA32UI),N===i.BYTE&&(Y=i.RGBA8I),N===i.SHORT&&(Y=i.RGBA16I),N===i.INT&&(Y=i.RGBA32I)),x===i.RGB&&N===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),x===i.RGBA){const _t=W?ns:Zt.getTransfer(k);N===i.FLOAT&&(Y=i.RGBA32F),N===i.HALF_FLOAT&&(Y=i.RGBA16F),N===i.UNSIGNED_BYTE&&(Y=_t===ie?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function y(D,x){let N;return D?x===null||x===1014||x===1020?N=i.DEPTH24_STENCIL8:x===1015?N=i.DEPTH32F_STENCIL8:x===1012&&(N=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===1014||x===1020?N=i.DEPTH_COMPONENT24:x===1015?N=i.DEPTH_COMPONENT32F:x===1012&&(N=i.DEPTH_COMPONENT16),N}function R(D,x){return d(D)===!0||D.isFramebufferTexture&&D.minFilter!==1003&&D.minFilter!==1006?Math.log2(Math.max(x.width,x.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?x.mipmaps.length:1}function w(D){const x=D.target;x.removeEventListener("dispose",w),A(x),x.isVideoTexture&&p.delete(x)}function T(D){const x=D.target;x.removeEventListener("dispose",T),v(x)}function A(D){const x=n.get(D);if(x.__webglInit===void 0)return;const N=D.source,k=u.get(N);if(k){const W=k[x.__cacheKey];W.usedTimes--,W.usedTimes===0&&S(D),Object.keys(k).length===0&&u.delete(N)}n.remove(D)}function S(D){const x=n.get(D);i.deleteTexture(x.__webglTexture);const N=D.source,k=u.get(N);delete k[x.__cacheKey],o.memory.textures--}function v(D){const x=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let k=0;k<6;k++){if(Array.isArray(x.__webglFramebuffer[k]))for(let W=0;W<x.__webglFramebuffer[k].length;W++)i.deleteFramebuffer(x.__webglFramebuffer[k][W]);else i.deleteFramebuffer(x.__webglFramebuffer[k]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[k])}else{if(Array.isArray(x.__webglFramebuffer))for(let k=0;k<x.__webglFramebuffer.length;k++)i.deleteFramebuffer(x.__webglFramebuffer[k]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let k=0;k<x.__webglColorRenderbuffer.length;k++)x.__webglColorRenderbuffer[k]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[k]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const N=D.textures;for(let k=0,W=N.length;k<W;k++){const Y=n.get(N[k]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),o.memory.textures--),n.remove(N[k])}n.remove(D)}let b=0;function L(){b=0}function C(){const D=b;return D>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+r.maxTextures),b+=1,D}function I(D){const x=[];return x.push(D.wrapS),x.push(D.wrapT),x.push(D.wrapR||0),x.push(D.magFilter),x.push(D.minFilter),x.push(D.anisotropy),x.push(D.internalFormat),x.push(D.format),x.push(D.type),x.push(D.generateMipmaps),x.push(D.premultiplyAlpha),x.push(D.flipY),x.push(D.unpackAlignment),x.push(D.colorSpace),x.join()}function O(D,x){const N=n.get(D);if(D.isVideoTexture&&mt(D),D.isRenderTargetTexture===!1&&D.version>0&&N.__version!==D.version){const k=D.image;if(k===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(k.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(N,D,x);return}}e.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+x)}function F(D,x){const N=n.get(D);if(D.version>0&&N.__version!==D.version){q(N,D,x);return}e.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+x)}function B(D,x){const N=n.get(D);if(D.version>0&&N.__version!==D.version){q(N,D,x);return}e.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+x)}function z(D,x){const N=n.get(D);if(D.version>0&&N.__version!==D.version){Q(N,D,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+x)}const G={1e3:i.REPEAT,1001:i.CLAMP_TO_EDGE,1002:i.MIRRORED_REPEAT},J={1003:i.NEAREST,1004:i.NEAREST_MIPMAP_NEAREST,1005:i.NEAREST_MIPMAP_LINEAR,1006:i.LINEAR,1007:i.LINEAR_MIPMAP_NEAREST,1008:i.LINEAR_MIPMAP_LINEAR},rt={512:i.NEVER,519:i.ALWAYS,513:i.LESS,515:i.LEQUAL,514:i.EQUAL,518:i.GEQUAL,516:i.GREATER,517:i.NOTEQUAL};function gt(D,x){if(x.type===1015&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===1006||x.magFilter===1007||x.magFilter===1005||x.magFilter===1008||x.minFilter===1006||x.minFilter===1007||x.minFilter===1005||x.minFilter===1008)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,G[x.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,G[x.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,G[x.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,J[x.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,J[x.minFilter]),x.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,rt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===1003||x.minFilter!==1005&&x.minFilter!==1008||x.type===1015&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){const N=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,r.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function St(D,x){let N=!1;D.__webglInit===void 0&&(D.__webglInit=!0,x.addEventListener("dispose",w));const k=x.source;let W=u.get(k);W===void 0&&(W={},u.set(k,W));const Y=I(x);if(Y!==D.__cacheKey){W[Y]===void 0&&(W[Y]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,N=!0),W[Y].usedTimes++;const _t=W[D.__cacheKey];_t!==void 0&&(W[D.__cacheKey].usedTimes--,_t.usedTimes===0&&S(x)),D.__cacheKey=Y,D.__webglTexture=W[Y].texture}return N}function q(D,x,N){let k=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(k=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(k=i.TEXTURE_3D);const W=St(D,x),Y=x.source;e.bindTexture(k,D.__webglTexture,i.TEXTURE0+N);const _t=n.get(Y);if(Y.version!==_t.__version||W===!0){e.activeTexture(i.TEXTURE0+N);const Z=Zt.getPrimaries(Zt.workingColorSpace),nt=x.colorSpace===""?null:Zt.getPrimaries(x.colorSpace),Et=x.colorSpace===""||Z===nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let st=_(x.image,!1,r.maxTextureSize);st=yt(x,st);const Mt=s.convert(x.format,x.colorSpace),bt=s.convert(x.type);let Pt=M(x.internalFormat,Mt,bt,x.colorSpace,x.isVideoTexture);gt(k,x);let Tt;const zt=x.mipmaps,Ut=x.isVideoTexture!==!0,Yt=_t.__version===void 0||W===!0,X=Y.dataReady,At=R(x,st);if(x.isDepthTexture)Pt=y(x.format===1027,x.type),Yt&&(Ut?e.texStorage2D(i.TEXTURE_2D,1,Pt,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,Pt,st.width,st.height,0,Mt,bt,null));else if(x.isDataTexture)if(zt.length>0){Ut&&Yt&&e.texStorage2D(i.TEXTURE_2D,At,Pt,zt[0].width,zt[0].height);for(let ct=0,vt=zt.length;ct<vt;ct++)Tt=zt[ct],Ut?X&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,Tt.width,Tt.height,Mt,bt,Tt.data):e.texImage2D(i.TEXTURE_2D,ct,Pt,Tt.width,Tt.height,0,Mt,bt,Tt.data);x.generateMipmaps=!1}else Ut?(Yt&&e.texStorage2D(i.TEXTURE_2D,At,Pt,st.width,st.height),X&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,st.width,st.height,Mt,bt,st.data)):e.texImage2D(i.TEXTURE_2D,0,Pt,st.width,st.height,0,Mt,bt,st.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Ut&&Yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,Pt,zt[0].width,zt[0].height,st.depth);for(let ct=0,vt=zt.length;ct<vt;ct++)if(Tt=zt[ct],x.format!==1023)if(Mt!==null)if(Ut){if(X)if(x.layerUpdates.size>0){const Rt=oo(Tt.width,Tt.height,x.format,x.type);for(const Ct of x.layerUpdates){const Gt=Tt.data.subarray(Ct*Rt/Tt.data.BYTES_PER_ELEMENT,(Ct+1)*Rt/Tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,Ct,Tt.width,Tt.height,1,Mt,Gt)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,Tt.width,Tt.height,st.depth,Mt,Tt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ct,Pt,Tt.width,Tt.height,st.depth,0,Tt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ut?X&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,Tt.width,Tt.height,st.depth,Mt,bt,Tt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ct,Pt,Tt.width,Tt.height,st.depth,0,Mt,bt,Tt.data)}else{Ut&&Yt&&e.texStorage2D(i.TEXTURE_2D,At,Pt,zt[0].width,zt[0].height);for(let ct=0,vt=zt.length;ct<vt;ct++)Tt=zt[ct],x.format!==1023?Mt!==null?Ut?X&&e.compressedTexSubImage2D(i.TEXTURE_2D,ct,0,0,Tt.width,Tt.height,Mt,Tt.data):e.compressedTexImage2D(i.TEXTURE_2D,ct,Pt,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ut?X&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,Tt.width,Tt.height,Mt,bt,Tt.data):e.texImage2D(i.TEXTURE_2D,ct,Pt,Tt.width,Tt.height,0,Mt,bt,Tt.data)}else if(x.isDataArrayTexture)if(Ut){if(Yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,Pt,st.width,st.height,st.depth),X)if(x.layerUpdates.size>0){const ct=oo(st.width,st.height,x.format,x.type);for(const vt of x.layerUpdates){const Rt=st.data.subarray(vt*ct/st.data.BYTES_PER_ELEMENT,(vt+1)*ct/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,vt,st.width,st.height,1,Mt,bt,Rt)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,Mt,bt,st.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Pt,st.width,st.height,st.depth,0,Mt,bt,st.data);else if(x.isData3DTexture)Ut?(Yt&&e.texStorage3D(i.TEXTURE_3D,At,Pt,st.width,st.height,st.depth),X&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,Mt,bt,st.data)):e.texImage3D(i.TEXTURE_3D,0,Pt,st.width,st.height,st.depth,0,Mt,bt,st.data);else if(x.isFramebufferTexture){if(Yt)if(Ut)e.texStorage2D(i.TEXTURE_2D,At,Pt,st.width,st.height);else{let ct=st.width,vt=st.height;for(let Rt=0;Rt<At;Rt++)e.texImage2D(i.TEXTURE_2D,Rt,Pt,ct,vt,0,Mt,bt,null),ct>>=1,vt>>=1}}else if(zt.length>0){if(Ut&&Yt){const ct=ft(zt[0]);e.texStorage2D(i.TEXTURE_2D,At,Pt,ct.width,ct.height)}for(let ct=0,vt=zt.length;ct<vt;ct++)Tt=zt[ct],Ut?X&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,Mt,bt,Tt):e.texImage2D(i.TEXTURE_2D,ct,Pt,Mt,bt,Tt);x.generateMipmaps=!1}else if(Ut){if(Yt){const ct=ft(st);e.texStorage2D(i.TEXTURE_2D,At,Pt,ct.width,ct.height)}X&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Mt,bt,st)}else e.texImage2D(i.TEXTURE_2D,0,Pt,Mt,bt,st);d(x)&&l(k),_t.__version=Y.version,x.onUpdate&&x.onUpdate(x)}D.__version=x.version}function Q(D,x,N){if(x.image.length!==6)return;const k=St(D,x),W=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+N);const Y=n.get(W);if(W.version!==Y.__version||k===!0){e.activeTexture(i.TEXTURE0+N);const _t=Zt.getPrimaries(Zt.workingColorSpace),Z=x.colorSpace===""?null:Zt.getPrimaries(x.colorSpace),nt=x.colorSpace===""||_t===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);const Et=x.isCompressedTexture||x.image[0].isCompressedTexture,st=x.image[0]&&x.image[0].isDataTexture,Mt=[];for(let vt=0;vt<6;vt++)!Et&&!st?Mt[vt]=_(x.image[vt],!0,r.maxCubemapSize):Mt[vt]=st?x.image[vt].image:x.image[vt],Mt[vt]=yt(x,Mt[vt]);const bt=Mt[0],Pt=s.convert(x.format,x.colorSpace),Tt=s.convert(x.type),zt=M(x.internalFormat,Pt,Tt,x.colorSpace),Ut=x.isVideoTexture!==!0,Yt=Y.__version===void 0||k===!0,X=W.dataReady;let At=R(x,bt);gt(i.TEXTURE_CUBE_MAP,x);let ct;if(Et){Ut&&Yt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,At,zt,bt.width,bt.height);for(let vt=0;vt<6;vt++){ct=Mt[vt].mipmaps;for(let Rt=0;Rt<ct.length;Rt++){const Ct=ct[Rt];x.format!==1023?Pt!==null?Ut?X&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Rt,0,0,Ct.width,Ct.height,Pt,Ct.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Rt,zt,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ut?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Rt,0,0,Ct.width,Ct.height,Pt,Tt,Ct.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Rt,zt,Ct.width,Ct.height,0,Pt,Tt,Ct.data)}}}else{if(ct=x.mipmaps,Ut&&Yt){ct.length>0&&At++;const vt=ft(Mt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,At,zt,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(st){Ut?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,Mt[vt].width,Mt[vt].height,Pt,Tt,Mt[vt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,zt,Mt[vt].width,Mt[vt].height,0,Pt,Tt,Mt[vt].data);for(let Rt=0;Rt<ct.length;Rt++){const Gt=ct[Rt].image[vt].image;Ut?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Rt+1,0,0,Gt.width,Gt.height,Pt,Tt,Gt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Rt+1,zt,Gt.width,Gt.height,0,Pt,Tt,Gt.data)}}else{Ut?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,Pt,Tt,Mt[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,zt,Pt,Tt,Mt[vt]);for(let Rt=0;Rt<ct.length;Rt++){const Ct=ct[Rt];Ut?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Rt+1,0,0,Pt,Tt,Ct.image[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Rt+1,zt,Pt,Tt,Ct.image[vt])}}}d(x)&&l(i.TEXTURE_CUBE_MAP),Y.__version=W.version,x.onUpdate&&x.onUpdate(x)}D.__version=x.version}function et(D,x,N,k,W,Y){const _t=s.convert(N.format,N.colorSpace),Z=s.convert(N.type),nt=M(N.internalFormat,_t,Z,N.colorSpace),Et=n.get(x),st=n.get(N);if(st.__renderTarget=x,!Et.__hasExternalTextures){const Mt=Math.max(1,x.width>>Y),bt=Math.max(1,x.height>>Y);W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?e.texImage3D(W,Y,nt,Mt,bt,x.depth,0,_t,Z,null):e.texImage2D(W,Y,nt,Mt,bt,0,_t,Z,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),ut(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,k,W,st.__webglTexture,0,ht(x)):(W===i.TEXTURE_2D||W>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&W<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,k,W,st.__webglTexture,Y),e.bindFramebuffer(i.FRAMEBUFFER,null)}function H(D,x,N){if(i.bindRenderbuffer(i.RENDERBUFFER,D),x.depthBuffer){const k=x.depthTexture,W=k&&k.isDepthTexture?k.type:null,Y=y(x.stencilBuffer,W),_t=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=ht(x);ut(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Z,Y,x.width,x.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,Y,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Y,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_t,i.RENDERBUFFER,D)}else{const k=x.textures;for(let W=0;W<k.length;W++){const Y=k[W],_t=s.convert(Y.format,Y.colorSpace),Z=s.convert(Y.type),nt=M(Y.internalFormat,_t,Z,Y.colorSpace),Et=ht(x);N&&ut(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Et,nt,x.width,x.height):ut(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Et,nt,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,nt,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function $(D,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const k=n.get(x.depthTexture);k.__renderTarget=x,(!k.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),O(x.depthTexture,0);const W=k.__webglTexture,Y=ht(x);if(x.depthTexture.format===1026)ut(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,W,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,W,0);else if(x.depthTexture.format===1027)ut(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,W,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,W,0);else throw new Error("Unknown depthTexture format")}function tt(D){const x=n.get(D),N=D.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==D.depthTexture){const k=D.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),k){const W=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,k.removeEventListener("dispose",W)};k.addEventListener("dispose",W),x.__depthDisposeCallback=W}x.__boundDepthTexture=k}if(D.depthTexture&&!x.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");$(x.__webglFramebuffer,D)}else if(N){x.__webglDepthbuffer=[];for(let k=0;k<6;k++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[k]),x.__webglDepthbuffer[k]===void 0)x.__webglDepthbuffer[k]=i.createRenderbuffer(),H(x.__webglDepthbuffer[k],D,!1);else{const W=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=x.__webglDepthbuffer[k];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,W,i.RENDERBUFFER,Y)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),H(x.__webglDepthbuffer,D,!1);else{const k=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,W),i.framebufferRenderbuffer(i.FRAMEBUFFER,k,i.RENDERBUFFER,W)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function it(D,x,N){const k=n.get(D);x!==void 0&&et(k.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&tt(D)}function pt(D){const x=D.texture,N=n.get(D),k=n.get(x);D.addEventListener("dispose",T);const W=D.textures,Y=D.isWebGLCubeRenderTarget===!0,_t=W.length>1;if(_t||(k.__webglTexture===void 0&&(k.__webglTexture=i.createTexture()),k.__version=x.version,o.memory.textures++),Y){N.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(x.mipmaps&&x.mipmaps.length>0){N.__webglFramebuffer[Z]=[];for(let nt=0;nt<x.mipmaps.length;nt++)N.__webglFramebuffer[Z][nt]=i.createFramebuffer()}else N.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){N.__webglFramebuffer=[];for(let Z=0;Z<x.mipmaps.length;Z++)N.__webglFramebuffer[Z]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(_t)for(let Z=0,nt=W.length;Z<nt;Z++){const Et=n.get(W[Z]);Et.__webglTexture===void 0&&(Et.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&ut(D)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let Z=0;Z<W.length;Z++){const nt=W[Z];N.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[Z]);const Et=s.convert(nt.format,nt.colorSpace),st=s.convert(nt.type),Mt=M(nt.internalFormat,Et,st,nt.colorSpace,D.isXRRenderTarget===!0),bt=ht(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,bt,Mt,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,N.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),H(N.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture),gt(i.TEXTURE_CUBE_MAP,x);for(let Z=0;Z<6;Z++)if(x.mipmaps&&x.mipmaps.length>0)for(let nt=0;nt<x.mipmaps.length;nt++)et(N.__webglFramebuffer[Z][nt],D,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,nt);else et(N.__webglFramebuffer[Z],D,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);d(x)&&l(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(_t){for(let Z=0,nt=W.length;Z<nt;Z++){const Et=W[Z],st=n.get(Et);e.bindTexture(i.TEXTURE_2D,st.__webglTexture),gt(i.TEXTURE_2D,Et),et(N.__webglFramebuffer,D,Et,i.COLOR_ATTACHMENT0+Z,i.TEXTURE_2D,0),d(Et)&&l(i.TEXTURE_2D)}e.unbindTexture()}else{let Z=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Z=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Z,k.__webglTexture),gt(Z,x),x.mipmaps&&x.mipmaps.length>0)for(let nt=0;nt<x.mipmaps.length;nt++)et(N.__webglFramebuffer[nt],D,x,i.COLOR_ATTACHMENT0,Z,nt);else et(N.__webglFramebuffer,D,x,i.COLOR_ATTACHMENT0,Z,0);d(x)&&l(Z),e.unbindTexture()}D.depthBuffer&&tt(D)}function dt(D){const x=D.textures;for(let N=0,k=x.length;N<k;N++){const W=x[N];if(d(W)){const Y=E(D),_t=n.get(W).__webglTexture;e.bindTexture(Y,_t),l(Y),e.unbindTexture()}}}const V=[],U=[];function xt(D){if(D.samples>0){if(ut(D)===!1){const x=D.textures,N=D.width,k=D.height;let W=i.COLOR_BUFFER_BIT;const Y=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=n.get(D),Z=x.length>1;if(Z)for(let nt=0;nt<x.length;nt++)e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let nt=0;nt<x.length;nt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(W|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(W|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_t.__webglColorRenderbuffer[nt]);const Et=n.get(x[nt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Et,0)}i.blitFramebuffer(0,0,N,k,0,0,N,k,W,i.NEAREST),c===!0&&(V.length=0,U.length=0,V.push(i.COLOR_ATTACHMENT0+nt),D.depthBuffer&&D.resolveDepthBuffer===!1&&(V.push(Y),U.push(Y),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,U)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,V))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let nt=0;nt<x.length;nt++){e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.RENDERBUFFER,_t.__webglColorRenderbuffer[nt]);const Et=n.get(x[nt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.TEXTURE_2D,Et,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&c){const x=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function ht(D){return Math.min(r.maxSamples,D.samples)}function ut(D){const x=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function mt(D){const x=o.render.frame;p.get(D)!==x&&(p.set(D,x),D.update())}function yt(D,x){const N=D.colorSpace,k=D.format,W=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||N!==Hi&&N!==""&&(Zt.getTransfer(N)===ie?(k!==1023||W!==1009)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),x}function ft(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(f.width=D.naturalWidth||D.width,f.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(f.width=D.displayWidth,f.height=D.displayHeight):(f.width=D.width,f.height=D.height),f}this.allocateTextureUnit=C,this.resetTextureUnits=L,this.setTexture2D=O,this.setTexture2DArray=F,this.setTexture3D=B,this.setTextureCube=z,this.rebindTextures=it,this.setupRenderTarget=pt,this.updateRenderTargetMipmap=dt,this.updateMultisampleRenderTarget=xt,this.setupDepthRenderbuffer=tt,this.setupFrameBufferTexture=et,this.useMultisampledRTT=ut}function od(i,t){function e(n,r=""){let s;const o=Zt.getTransfer(r);if(n===1009)return i.UNSIGNED_BYTE;if(n===1017)return i.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return i.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===1010)return i.BYTE;if(n===1011)return i.SHORT;if(n===1012)return i.UNSIGNED_SHORT;if(n===1013)return i.INT;if(n===1014)return i.UNSIGNED_INT;if(n===1015)return i.FLOAT;if(n===1016)return i.HALF_FLOAT;if(n===1021)return i.ALPHA;if(n===1022)return i.RGB;if(n===1023)return i.RGBA;if(n===1024)return i.LUMINANCE;if(n===1025)return i.LUMINANCE_ALPHA;if(n===1026)return i.DEPTH_COMPONENT;if(n===1027)return i.DEPTH_STENCIL;if(n===1028)return i.RED;if(n===1029)return i.RED_INTEGER;if(n===1030)return i.RG;if(n===1031)return i.RG_INTEGER;if(n===1033)return i.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779)if(o===ie)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===33776)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===33776)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===35840||n===35841||n===35842||n===35843)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===35840)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===36196||n===37492||n===37496)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===36196||n===37492)return o===ie?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===37496)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===37808)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===36492||n===36494||n===36495)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===36492)return o===ie?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===36283||n===36284||n===36285||n===36286)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===36492)return s.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===1020?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class cd extends on{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Fi extends we{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ld={type:"move"};class Os{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Fi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Fi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new lt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new lt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Fi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new lt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new lt),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,o=null;const a=this._targetRay,c=this._grip,f=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(f&&t.hand){o=!0;for(const _ of t.hand.values()){const d=e.getJointPose(_,n),l=this._getHandJoint(f,_);d!==null&&(l.matrix.fromArray(d.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,l.jointRadius=d.radius),l.visible=d!==null}const p=f.joints["index-finger-tip"],h=f.joints["thumb-tip"],u=p.position.distanceTo(h.position),m=.02,g=.005;f.inputState.pinching&&u>m+g?(f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!f.inputState.pinching&&u<=m-g&&(f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ld)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),f!==null&&(f.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Fi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const ud=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fd=`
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

}`;class hd{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const r=new Ue,s=t.properties.get(r);s.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Zn({vertexShader:ud,fragmentShader:fd,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new un(new rs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class dd extends ki{constructor(t,e){super();const n=this;let r=null,s=1,o=null,a="local-floor",c=1,f=null,p=null,h=null,u=null,m=null,g=null;const _=new hd,d=e.getContextAttributes();let l=null,E=null;const M=[],y=[],R=new Qt;let w=null;const T=new on;T.viewport=new pe;const A=new on;A.viewport=new pe;const S=[T,A],v=new cd;let b=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let Q=M[q];return Q===void 0&&(Q=new Os,M[q]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(q){let Q=M[q];return Q===void 0&&(Q=new Os,M[q]=Q),Q.getGripSpace()},this.getHand=function(q){let Q=M[q];return Q===void 0&&(Q=new Os,M[q]=Q),Q.getHandSpace()};function C(q){const Q=y.indexOf(q.inputSource);if(Q===-1)return;const et=M[Q];et!==void 0&&(et.update(q.inputSource,q.frame,f||o),et.dispatchEvent({type:q.type,data:q.inputSource}))}function I(){r.removeEventListener("select",C),r.removeEventListener("selectstart",C),r.removeEventListener("selectend",C),r.removeEventListener("squeeze",C),r.removeEventListener("squeezestart",C),r.removeEventListener("squeezeend",C),r.removeEventListener("end",I),r.removeEventListener("inputsourceschange",O);for(let q=0;q<M.length;q++){const Q=y[q];Q!==null&&(y[q]=null,M[q].disconnect(Q))}b=null,L=null,_.reset(),t.setRenderTarget(l),m=null,u=null,h=null,r=null,E=null,St.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||o},this.setReferenceSpace=function(q){f=q},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(l=t.getRenderTarget(),r.addEventListener("select",C),r.addEventListener("selectstart",C),r.addEventListener("selectend",C),r.addEventListener("squeeze",C),r.addEventListener("squeezestart",C),r.addEventListener("squeezeend",C),r.addEventListener("end",I),r.addEventListener("inputsourceschange",O),d.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(R),r.renderState.layers===void 0){const Q={antialias:d.antialias,alpha:!0,depth:d.depth,stencil:d.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,e,Q),r.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),E=new pi(m.framebufferWidth,m.framebufferHeight,{format:1023,type:1009,colorSpace:t.outputColorSpace,stencilBuffer:d.stencil})}else{let Q=null,et=null,H=null;d.depth&&(H=d.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Q=d.stencil?1027:1026,et=d.stencil?1020:1014);const $={colorFormat:e.RGBA8,depthFormat:H,scaleFactor:s};h=new XRWebGLBinding(r,e),u=h.createProjectionLayer($),r.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),E=new pi(u.textureWidth,u.textureHeight,{format:1023,type:1009,depthTexture:new Vo(u.textureWidth,u.textureHeight,et,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:d.stencil,colorSpace:t.outputColorSpace,samples:d.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(c),f=null,o=await r.requestReferenceSpace(a),St.setContext(r),St.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function O(q){for(let Q=0;Q<q.removed.length;Q++){const et=q.removed[Q],H=y.indexOf(et);H>=0&&(y[H]=null,M[H].disconnect(et))}for(let Q=0;Q<q.added.length;Q++){const et=q.added[Q];let H=y.indexOf(et);if(H===-1){for(let tt=0;tt<M.length;tt++)if(tt>=y.length){y.push(et),H=tt;break}else if(y[tt]===null){y[tt]=et,H=tt;break}if(H===-1)break}const $=M[H];$&&$.connect(et)}}const F=new lt,B=new lt;function z(q,Q,et){F.setFromMatrixPosition(Q.matrixWorld),B.setFromMatrixPosition(et.matrixWorld);const H=F.distanceTo(B),$=Q.projectionMatrix.elements,tt=et.projectionMatrix.elements,it=$[14]/($[10]-1),pt=$[14]/($[10]+1),dt=($[9]+1)/$[5],V=($[9]-1)/$[5],U=($[8]-1)/$[0],xt=(tt[8]+1)/tt[0],ht=it*U,ut=it*xt,mt=H/(-U+xt),yt=mt*-U;if(Q.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(yt),q.translateZ(mt),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),$[10]===-1)q.projectionMatrix.copy(Q.projectionMatrix),q.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const ft=it+mt,D=pt+mt,x=ht-yt,N=ut+(H-yt),k=dt*pt/D*ft,W=V*pt/D*ft;q.projectionMatrix.makePerspective(x,N,k,W,ft,D),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function G(q,Q){Q===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(Q.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;let Q=q.near,et=q.far;_.texture!==null&&(_.depthNear>0&&(Q=_.depthNear),_.depthFar>0&&(et=_.depthFar)),v.near=A.near=T.near=Q,v.far=A.far=T.far=et,(b!==v.near||L!==v.far)&&(r.updateRenderState({depthNear:v.near,depthFar:v.far}),b=v.near,L=v.far),T.layers.mask=q.layers.mask|2,A.layers.mask=q.layers.mask|4,v.layers.mask=T.layers.mask|A.layers.mask;const H=q.parent,$=v.cameras;G(v,H);for(let tt=0;tt<$.length;tt++)G($[tt],H);$.length===2?z(v,T,A):v.projectionMatrix.copy(T.projectionMatrix),J(q,v,H)};function J(q,Q,et){et===null?q.matrix.copy(Q.matrixWorld):(q.matrix.copy(et.matrixWorld),q.matrix.invert(),q.matrix.multiply(Q.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(Q.projectionMatrix),q.projectionMatrixInverse.copy(Q.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=na*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(u===null&&m===null))return c},this.setFoveation=function(q){c=q,u!==null&&(u.fixedFoveation=q),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=q)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(v)};let rt=null;function gt(q,Q){if(p=Q.getViewerPose(f||o),g=Q,p!==null){const et=p.views;m!==null&&(t.setRenderTargetFramebuffer(E,m.framebuffer),t.setRenderTarget(E));let H=!1;et.length!==v.cameras.length&&(v.cameras.length=0,H=!0);for(let tt=0;tt<et.length;tt++){const it=et[tt];let pt=null;if(m!==null)pt=m.getViewport(it);else{const V=h.getViewSubImage(u,it);pt=V.viewport,tt===0&&(t.setRenderTargetTextures(E,V.colorTexture,u.ignoreDepthValues?void 0:V.depthStencilTexture),t.setRenderTarget(E))}let dt=S[tt];dt===void 0&&(dt=new on,dt.layers.enable(tt),dt.viewport=new pe,S[tt]=dt),dt.matrix.fromArray(it.transform.matrix),dt.matrix.decompose(dt.position,dt.quaternion,dt.scale),dt.projectionMatrix.fromArray(it.projectionMatrix),dt.projectionMatrixInverse.copy(dt.projectionMatrix).invert(),dt.viewport.set(pt.x,pt.y,pt.width,pt.height),tt===0&&(v.matrix.copy(dt.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),H===!0&&v.cameras.push(dt)}const $=r.enabledFeatures;if($&&$.includes("depth-sensing")){const tt=h.getDepthInformation(et[0]);tt&&tt.isValid&&tt.texture&&_.init(t,tt,r.renderState)}}for(let et=0;et<M.length;et++){const H=y[et],$=M[et];H!==null&&$!==void 0&&$.update(H,Q,f||o)}rt&&rt(q,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),g=null}const St=new zo;St.setAnimationLoop(gt),this.setAnimationLoop=function(q){rt=q},this.dispose=function(){}}}const ei=new gn,pd=new ne;function md(i,t){function e(d,l){d.matrixAutoUpdate===!0&&d.updateMatrix(),l.value.copy(d.matrix)}function n(d,l){l.color.getRGB(d.fogColor.value,No(i)),l.isFog?(d.fogNear.value=l.near,d.fogFar.value=l.far):l.isFogExp2&&(d.fogDensity.value=l.density)}function r(d,l,E,M,y){l.isMeshBasicMaterial||l.isMeshLambertMaterial?s(d,l):l.isMeshToonMaterial?(s(d,l),h(d,l)):l.isMeshPhongMaterial?(s(d,l),p(d,l)):l.isMeshStandardMaterial?(s(d,l),u(d,l),l.isMeshPhysicalMaterial&&m(d,l,y)):l.isMeshMatcapMaterial?(s(d,l),g(d,l)):l.isMeshDepthMaterial?s(d,l):l.isMeshDistanceMaterial?(s(d,l),_(d,l)):l.isMeshNormalMaterial?s(d,l):l.isLineBasicMaterial?(o(d,l),l.isLineDashedMaterial&&a(d,l)):l.isPointsMaterial?c(d,l,E,M):l.isSpriteMaterial?f(d,l):l.isShadowMaterial?(d.color.value.copy(l.color),d.opacity.value=l.opacity):l.isShaderMaterial&&(l.uniformsNeedUpdate=!1)}function s(d,l){d.opacity.value=l.opacity,l.color&&d.diffuse.value.copy(l.color),l.emissive&&d.emissive.value.copy(l.emissive).multiplyScalar(l.emissiveIntensity),l.map&&(d.map.value=l.map,e(l.map,d.mapTransform)),l.alphaMap&&(d.alphaMap.value=l.alphaMap,e(l.alphaMap,d.alphaMapTransform)),l.bumpMap&&(d.bumpMap.value=l.bumpMap,e(l.bumpMap,d.bumpMapTransform),d.bumpScale.value=l.bumpScale,l.side===1&&(d.bumpScale.value*=-1)),l.normalMap&&(d.normalMap.value=l.normalMap,e(l.normalMap,d.normalMapTransform),d.normalScale.value.copy(l.normalScale),l.side===1&&d.normalScale.value.negate()),l.displacementMap&&(d.displacementMap.value=l.displacementMap,e(l.displacementMap,d.displacementMapTransform),d.displacementScale.value=l.displacementScale,d.displacementBias.value=l.displacementBias),l.emissiveMap&&(d.emissiveMap.value=l.emissiveMap,e(l.emissiveMap,d.emissiveMapTransform)),l.specularMap&&(d.specularMap.value=l.specularMap,e(l.specularMap,d.specularMapTransform)),l.alphaTest>0&&(d.alphaTest.value=l.alphaTest);const E=t.get(l),M=E.envMap,y=E.envMapRotation;M&&(d.envMap.value=M,ei.copy(y),ei.x*=-1,ei.y*=-1,ei.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ei.y*=-1,ei.z*=-1),d.envMapRotation.value.setFromMatrix4(pd.makeRotationFromEuler(ei)),d.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=l.reflectivity,d.ior.value=l.ior,d.refractionRatio.value=l.refractionRatio),l.lightMap&&(d.lightMap.value=l.lightMap,d.lightMapIntensity.value=l.lightMapIntensity,e(l.lightMap,d.lightMapTransform)),l.aoMap&&(d.aoMap.value=l.aoMap,d.aoMapIntensity.value=l.aoMapIntensity,e(l.aoMap,d.aoMapTransform))}function o(d,l){d.diffuse.value.copy(l.color),d.opacity.value=l.opacity,l.map&&(d.map.value=l.map,e(l.map,d.mapTransform))}function a(d,l){d.dashSize.value=l.dashSize,d.totalSize.value=l.dashSize+l.gapSize,d.scale.value=l.scale}function c(d,l,E,M){d.diffuse.value.copy(l.color),d.opacity.value=l.opacity,d.size.value=l.size*E,d.scale.value=M*.5,l.map&&(d.map.value=l.map,e(l.map,d.uvTransform)),l.alphaMap&&(d.alphaMap.value=l.alphaMap,e(l.alphaMap,d.alphaMapTransform)),l.alphaTest>0&&(d.alphaTest.value=l.alphaTest)}function f(d,l){d.diffuse.value.copy(l.color),d.opacity.value=l.opacity,d.rotation.value=l.rotation,l.map&&(d.map.value=l.map,e(l.map,d.mapTransform)),l.alphaMap&&(d.alphaMap.value=l.alphaMap,e(l.alphaMap,d.alphaMapTransform)),l.alphaTest>0&&(d.alphaTest.value=l.alphaTest)}function p(d,l){d.specular.value.copy(l.specular),d.shininess.value=Math.max(l.shininess,1e-4)}function h(d,l){l.gradientMap&&(d.gradientMap.value=l.gradientMap)}function u(d,l){d.metalness.value=l.metalness,l.metalnessMap&&(d.metalnessMap.value=l.metalnessMap,e(l.metalnessMap,d.metalnessMapTransform)),d.roughness.value=l.roughness,l.roughnessMap&&(d.roughnessMap.value=l.roughnessMap,e(l.roughnessMap,d.roughnessMapTransform)),l.envMap&&(d.envMapIntensity.value=l.envMapIntensity)}function m(d,l,E){d.ior.value=l.ior,l.sheen>0&&(d.sheenColor.value.copy(l.sheenColor).multiplyScalar(l.sheen),d.sheenRoughness.value=l.sheenRoughness,l.sheenColorMap&&(d.sheenColorMap.value=l.sheenColorMap,e(l.sheenColorMap,d.sheenColorMapTransform)),l.sheenRoughnessMap&&(d.sheenRoughnessMap.value=l.sheenRoughnessMap,e(l.sheenRoughnessMap,d.sheenRoughnessMapTransform))),l.clearcoat>0&&(d.clearcoat.value=l.clearcoat,d.clearcoatRoughness.value=l.clearcoatRoughness,l.clearcoatMap&&(d.clearcoatMap.value=l.clearcoatMap,e(l.clearcoatMap,d.clearcoatMapTransform)),l.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=l.clearcoatRoughnessMap,e(l.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),l.clearcoatNormalMap&&(d.clearcoatNormalMap.value=l.clearcoatNormalMap,e(l.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(l.clearcoatNormalScale),l.side===1&&d.clearcoatNormalScale.value.negate())),l.dispersion>0&&(d.dispersion.value=l.dispersion),l.iridescence>0&&(d.iridescence.value=l.iridescence,d.iridescenceIOR.value=l.iridescenceIOR,d.iridescenceThicknessMinimum.value=l.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=l.iridescenceThicknessRange[1],l.iridescenceMap&&(d.iridescenceMap.value=l.iridescenceMap,e(l.iridescenceMap,d.iridescenceMapTransform)),l.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=l.iridescenceThicknessMap,e(l.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),l.transmission>0&&(d.transmission.value=l.transmission,d.transmissionSamplerMap.value=E.texture,d.transmissionSamplerSize.value.set(E.width,E.height),l.transmissionMap&&(d.transmissionMap.value=l.transmissionMap,e(l.transmissionMap,d.transmissionMapTransform)),d.thickness.value=l.thickness,l.thicknessMap&&(d.thicknessMap.value=l.thicknessMap,e(l.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=l.attenuationDistance,d.attenuationColor.value.copy(l.attenuationColor)),l.anisotropy>0&&(d.anisotropyVector.value.set(l.anisotropy*Math.cos(l.anisotropyRotation),l.anisotropy*Math.sin(l.anisotropyRotation)),l.anisotropyMap&&(d.anisotropyMap.value=l.anisotropyMap,e(l.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=l.specularIntensity,d.specularColor.value.copy(l.specularColor),l.specularColorMap&&(d.specularColorMap.value=l.specularColorMap,e(l.specularColorMap,d.specularColorMapTransform)),l.specularIntensityMap&&(d.specularIntensityMap.value=l.specularIntensityMap,e(l.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,l){l.matcap&&(d.matcap.value=l.matcap)}function _(d,l){const E=t.get(l).light;d.referencePosition.value.setFromMatrixPosition(E.matrixWorld),d.nearDistance.value=E.shadow.camera.near,d.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function _d(i,t,e,n){let r={},s={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(E,M){const y=M.program;n.uniformBlockBinding(E,y)}function f(E,M){let y=r[E.id];y===void 0&&(g(E),y=p(E),r[E.id]=y,E.addEventListener("dispose",d));const R=M.program;n.updateUBOMapping(E,R);const w=t.render.frame;s[E.id]!==w&&(u(E),s[E.id]=w)}function p(E){const M=h();E.__bindingPointIndex=M;const y=i.createBuffer(),R=E.__size,w=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,R,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,y),y}function h(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(E){const M=r[E.id],y=E.uniforms,R=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let w=0,T=y.length;w<T;w++){const A=Array.isArray(y[w])?y[w]:[y[w]];for(let S=0,v=A.length;S<v;S++){const b=A[S];if(m(b,w,S,R)===!0){const L=b.__offset,C=Array.isArray(b.value)?b.value:[b.value];let I=0;for(let O=0;O<C.length;O++){const F=C[O],B=_(F);typeof F=="number"||typeof F=="boolean"?(b.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,L+I,b.__data)):F.isMatrix3?(b.__data[0]=F.elements[0],b.__data[1]=F.elements[1],b.__data[2]=F.elements[2],b.__data[3]=0,b.__data[4]=F.elements[3],b.__data[5]=F.elements[4],b.__data[6]=F.elements[5],b.__data[7]=0,b.__data[8]=F.elements[6],b.__data[9]=F.elements[7],b.__data[10]=F.elements[8],b.__data[11]=0):(F.toArray(b.__data,I),I+=B.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,b.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(E,M,y,R){const w=E.value,T=M+"_"+y;if(R[T]===void 0)return typeof w=="number"||typeof w=="boolean"?R[T]=w:R[T]=w.clone(),!0;{const A=R[T];if(typeof w=="number"||typeof w=="boolean"){if(A!==w)return R[T]=w,!0}else if(A.equals(w)===!1)return A.copy(w),!0}return!1}function g(E){const M=E.uniforms;let y=0;const R=16;for(let T=0,A=M.length;T<A;T++){const S=Array.isArray(M[T])?M[T]:[M[T]];for(let v=0,b=S.length;v<b;v++){const L=S[v],C=Array.isArray(L.value)?L.value:[L.value];for(let I=0,O=C.length;I<O;I++){const F=C[I],B=_(F),z=y%R,G=z%B.boundary,J=z+G;y+=G,J!==0&&R-J<B.storage&&(y+=R-J),L.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=y,y+=B.storage}}}const w=y%R;return w>0&&(y+=R-w),E.__size=y,E.__cache={},this}function _(E){const M={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(M.boundary=4,M.storage=4):E.isVector2?(M.boundary=8,M.storage=8):E.isVector3||E.isColor?(M.boundary=16,M.storage=12):E.isVector4?(M.boundary=16,M.storage=16):E.isMatrix3?(M.boundary=48,M.storage=48):E.isMatrix4?(M.boundary=64,M.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),M}function d(E){const M=E.target;M.removeEventListener("dispose",d);const y=o.indexOf(M.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function l(){for(const E in r)i.deleteBuffer(r[E]);o=[],r={},s={}}return{bind:c,update:f,dispose:l}}class Mp{constructor(t={}){const{canvas:e=rc(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:f=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;const g=new Uint32Array(4),_=new Int32Array(4);let d=null,l=null;const E=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ke,this.toneMapping=0,this.toneMappingExposure=1;const y=this;let R=!1,w=0,T=0,A=null,S=-1,v=null;const b=new pe,L=new pe;let C=null;const I=new jt(0);let O=0,F=e.width,B=e.height,z=1,G=null,J=null;const rt=new pe(0,0,F,B),gt=new pe(0,0,F,B);let St=!1;const q=new da;let Q=!1,et=!1;const H=new ne,$=new ne,tt=new lt,it=new pe,pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let dt=!1;function V(){return A===null?z:1}let U=n;function xt(P,K){return e.getContext(P,K)}try{const P={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:f,powerPreference:p,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",vt,!1),e.addEventListener("webglcontextrestored",Rt,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),U===null){const K="webgl2";if(U=xt(K,P),U===null)throw xt(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let ht,ut,mt,yt,ft,D,x,N,k,W,Y,_t,Z,nt,Et,st,Mt,bt,Pt,Tt,zt,Ut,Yt,X;function At(){ht=new yf(U),ht.init(),Ut=new od(U,ht),ut=new _f(U,ht,t,Ut),mt=new rd(U,ht),ut.reverseDepthBuffer&&u&&mt.buffers.depth.setReversed(!0),yt=new bf(U),ft=new kh,D=new ad(U,ht,mt,ft,ut,Ut,yt),x=new vf(y),N=new Sf(y),k=new Dc(U),Yt=new pf(U,k),W=new Ef(U,k,yt,Yt),Y=new wf(U,W,k,yt),Pt=new Af(U,ut,D),st=new gf(ft),_t=new Hh(y,x,N,ht,ut,Yt,st),Z=new md(y,ft),nt=new Xh,Et=new jh(ht),bt=new df(y,x,N,mt,Y,m,c),Mt=new nd(y,Y,ut),X=new _d(U,yt,ut,mt),Tt=new mf(U,ht,yt),zt=new Tf(U,ht,yt),yt.programs=_t.programs,y.capabilities=ut,y.extensions=ht,y.properties=ft,y.renderLists=nt,y.shadowMap=Mt,y.state=mt,y.info=yt}At();const ct=new dd(y,U);this.xr=ct,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const P=ht.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=ht.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(P){P!==void 0&&(z=P,this.setSize(F,B,!1))},this.getSize=function(P){return P.set(F,B)},this.setSize=function(P,K,at=!0){if(ct.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=P,B=K,e.width=Math.floor(P*z),e.height=Math.floor(K*z),at===!0&&(e.style.width=P+"px",e.style.height=K+"px"),this.setViewport(0,0,P,K)},this.getDrawingBufferSize=function(P){return P.set(F*z,B*z).floor()},this.setDrawingBufferSize=function(P,K,at){F=P,B=K,z=at,e.width=Math.floor(P*at),e.height=Math.floor(K*at),this.setViewport(0,0,P,K)},this.getCurrentViewport=function(P){return P.copy(b)},this.getViewport=function(P){return P.copy(rt)},this.setViewport=function(P,K,at,ot){P.isVector4?rt.set(P.x,P.y,P.z,P.w):rt.set(P,K,at,ot),mt.viewport(b.copy(rt).multiplyScalar(z).round())},this.getScissor=function(P){return P.copy(gt)},this.setScissor=function(P,K,at,ot){P.isVector4?gt.set(P.x,P.y,P.z,P.w):gt.set(P,K,at,ot),mt.scissor(L.copy(gt).multiplyScalar(z).round())},this.getScissorTest=function(){return St},this.setScissorTest=function(P){mt.setScissorTest(St=P)},this.setOpaqueSort=function(P){G=P},this.setTransparentSort=function(P){J=P},this.getClearColor=function(P){return P.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor.apply(bt,arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha.apply(bt,arguments)},this.clear=function(P=!0,K=!0,at=!0){let ot=0;if(P){let j=!1;if(A!==null){const wt=A.texture.format;j=wt===1033||wt===1031||wt===1029}if(j){const wt=A.texture.type,Lt=wt===1009||wt===1014||wt===1012||wt===1020||wt===1017||wt===1018,Ft=bt.getClearColor(),Nt=bt.getClearAlpha(),Ht=Ft.r,Xt=Ft.g,Ot=Ft.b;Lt?(g[0]=Ht,g[1]=Xt,g[2]=Ot,g[3]=Nt,U.clearBufferuiv(U.COLOR,0,g)):(_[0]=Ht,_[1]=Xt,_[2]=Ot,_[3]=Nt,U.clearBufferiv(U.COLOR,0,_))}else ot|=U.COLOR_BUFFER_BIT}K&&(ot|=U.DEPTH_BUFFER_BIT),at&&(ot|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(ot)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",vt,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),nt.dispose(),Et.dispose(),ft.dispose(),x.dispose(),N.dispose(),Y.dispose(),Yt.dispose(),X.dispose(),_t.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",qe),ct.removeEventListener("sessionend",Qe),Pe.stop()};function vt(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Rt(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const P=yt.autoReset,K=Mt.enabled,at=Mt.autoUpdate,ot=Mt.needsUpdate,j=Mt.type;At(),yt.autoReset=P,Mt.enabled=K,Mt.autoUpdate=at,Mt.needsUpdate=ot,Mt.type=j}function Ct(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Gt(P){const K=P.target;K.removeEventListener("dispose",Gt),Jt(K)}function Jt(P){re(P),ft.remove(P)}function re(P){const K=ft.get(P).programs;K!==void 0&&(K.forEach(function(at){_t.releaseProgram(at)}),P.isShaderMaterial&&_t.releaseShaderCache(P))}this.renderBufferDirect=function(P,K,at,ot,j,wt){K===null&&(K=pt);const Lt=j.isMesh&&j.matrixWorld.determinant()<0,Ft=os(P,K,at,ot,j);mt.setMaterial(ot,Lt);let Nt=at.index,Ht=1;if(ot.wireframe===!0){if(Nt=W.getWireframeAttribute(at),Nt===void 0)return;Ht=2}const Xt=at.drawRange,Ot=at.attributes.position;let Kt=Xt.start*Ht,se=(Xt.start+Xt.count)*Ht;wt!==null&&(Kt=Math.max(Kt,wt.start*Ht),se=Math.min(se,(wt.start+wt.count)*Ht)),Nt!==null?(Kt=Math.max(Kt,0),se=Math.min(se,Nt.count)):Ot!=null&&(Kt=Math.max(Kt,0),se=Math.min(se,Ot.count));const ce=se-Kt;if(ce<0||ce===1/0)return;Yt.setup(j,ot,Ft,at,Nt);let Ne,te=Tt;if(Nt!==null&&(Ne=k.get(Nt),te=zt,te.setIndex(Ne)),j.isMesh)ot.wireframe===!0?(mt.setLineWidth(ot.wireframeLinewidth*V()),te.setMode(U.LINES)):te.setMode(U.TRIANGLES);else if(j.isLine){let Bt=ot.linewidth;Bt===void 0&&(Bt=1),mt.setLineWidth(Bt*V()),j.isLineSegments?te.setMode(U.LINES):j.isLineLoop?te.setMode(U.LINE_LOOP):te.setMode(U.LINE_STRIP)}else j.isPoints?te.setMode(U.POINTS):j.isSprite&&te.setMode(U.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)te.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(ht.get("WEBGL_multi_draw"))te.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{const Bt=j._multiDrawStarts,xn=j._multiDrawCounts,ee=j._multiDrawCount,en=Nt?k.get(Nt).bytesPerElement:1,_i=ft.get(ot).currentProgram.getUniforms();for(let Ve=0;Ve<ee;Ve++)_i.setValue(U,"_gl_DrawID",Ve),te.render(Bt[Ve]/en,xn[Ve])}else if(j.isInstancedMesh)te.renderInstances(Kt,ce,j.count);else if(at.isInstancedBufferGeometry){const Bt=at._maxInstanceCount!==void 0?at._maxInstanceCount:1/0,xn=Math.min(at.instanceCount,Bt);te.renderInstances(Kt,ce,xn)}else te.render(Kt,ce)};function Wt(P,K,at){P.transparent===!0&&P.side===2&&P.forceSinglePass===!1?(P.side=1,P.needsUpdate=!0,Dn(P,K,at),P.side=0,P.needsUpdate=!0,Dn(P,K,at),P.side=2):Dn(P,K,at)}this.compile=function(P,K,at=null){at===null&&(at=P),l=Et.get(at),l.init(K),M.push(l),at.traverseVisible(function(j){j.isLight&&j.layers.test(K.layers)&&(l.pushLight(j),j.castShadow&&l.pushShadow(j))}),P!==at&&P.traverseVisible(function(j){j.isLight&&j.layers.test(K.layers)&&(l.pushLight(j),j.castShadow&&l.pushShadow(j))}),l.setupLights();const ot=new Set;return P.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;const wt=j.material;if(wt)if(Array.isArray(wt))for(let Lt=0;Lt<wt.length;Lt++){const Ft=wt[Lt];Wt(Ft,at,j),ot.add(Ft)}else Wt(wt,at,j),ot.add(wt)}),M.pop(),l=null,ot},this.compileAsync=function(P,K,at=null){const ot=this.compile(P,K,at);return new Promise(j=>{function wt(){if(ot.forEach(function(Lt){ft.get(Lt).currentProgram.isReady()&&ot.delete(Lt)}),ot.size===0){j(P);return}setTimeout(wt,10)}ht.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let he=null;function xe(P){he&&he(P)}function qe(){Pe.stop()}function Qe(){Pe.start()}const Pe=new zo;Pe.setAnimationLoop(xe),typeof self<"u"&&Pe.setContext(self),this.setAnimationLoop=function(P){he=P,ct.setAnimationLoop(P),P===null?Pe.stop():Pe.start()},ct.addEventListener("sessionstart",qe),ct.addEventListener("sessionend",Qe),this.render=function(P,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(K),K=ct.getCamera()),P.isScene===!0&&P.onBeforeRender(y,P,K,A),l=Et.get(P,M.length),l.init(K),M.push(l),$.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),q.setFromProjectionMatrix($),et=this.localClippingEnabled,Q=st.init(this.clippingPlanes,et),d=nt.get(P,E.length),d.init(),E.push(d),ct.enabled===!0&&ct.isPresenting===!0){const wt=y.xr.getDepthSensingMesh();wt!==null&&tn(wt,K,-1/0,y.sortObjects)}tn(P,K,0,y.sortObjects),d.finish(),y.sortObjects===!0&&d.sort(G,J),dt=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,dt&&bt.addToRenderList(d,P),this.info.render.frame++,Q===!0&&st.beginShadows();const at=l.state.shadowsArray;Mt.render(at,P,K),Q===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset();const ot=d.opaque,j=d.transmissive;if(l.setupLights(),K.isArrayCamera){const wt=K.cameras;if(j.length>0)for(let Lt=0,Ft=wt.length;Lt<Ft;Lt++){const Nt=wt[Lt];Fe(ot,j,P,Nt)}dt&&bt.render(P);for(let Lt=0,Ft=wt.length;Lt<Ft;Lt++){const Nt=wt[Lt];Ye(d,P,Nt,Nt.viewport)}}else j.length>0&&Fe(ot,j,P,K),dt&&bt.render(P),Ye(d,P,K);A!==null&&(D.updateMultisampleRenderTarget(A),D.updateRenderTargetMipmap(A)),P.isScene===!0&&P.onAfterRender(y,P,K),Yt.resetDefaultState(),S=-1,v=null,M.pop(),M.length>0?(l=M[M.length-1],Q===!0&&st.setGlobalState(y.clippingPlanes,l.state.camera)):l=null,E.pop(),E.length>0?d=E[E.length-1]:d=null};function tn(P,K,at,ot){if(P.visible===!1)return;if(P.layers.test(K.layers)){if(P.isGroup)at=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(K);else if(P.isLight)l.pushLight(P),P.castShadow&&l.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||q.intersectsSprite(P)){ot&&it.setFromMatrixPosition(P.matrixWorld).applyMatrix4($);const Lt=Y.update(P),Ft=P.material;Ft.visible&&d.push(P,Lt,Ft,at,it.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||q.intersectsObject(P))){const Lt=Y.update(P),Ft=P.material;if(ot&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),it.copy(P.boundingSphere.center)):(Lt.boundingSphere===null&&Lt.computeBoundingSphere(),it.copy(Lt.boundingSphere.center)),it.applyMatrix4(P.matrixWorld).applyMatrix4($)),Array.isArray(Ft)){const Nt=Lt.groups;for(let Ht=0,Xt=Nt.length;Ht<Xt;Ht++){const Ot=Nt[Ht],Kt=Ft[Ot.materialIndex];Kt&&Kt.visible&&d.push(P,Lt,Kt,at,it.z,Ot)}}else Ft.visible&&d.push(P,Lt,Ft,at,it.z,null)}}const wt=P.children;for(let Lt=0,Ft=wt.length;Lt<Ft;Lt++)tn(wt[Lt],K,at,ot)}function Ye(P,K,at,ot){const j=P.opaque,wt=P.transmissive,Lt=P.transparent;l.setupLightsView(at),Q===!0&&st.setGlobalState(y.clippingPlanes,at),ot&&mt.viewport(b.copy(ot)),j.length>0&&Ge(j,K,at),wt.length>0&&Ge(wt,K,at),Lt.length>0&&Ge(Lt,K,at),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function Fe(P,K,at,ot){if((at.isScene===!0?at.overrideMaterial:null)!==null)return;l.state.transmissionRenderTarget[ot.id]===void 0&&(l.state.transmissionRenderTarget[ot.id]=new pi(1,1,{generateMipmaps:!0,type:ht.has("EXT_color_buffer_half_float")||ht.has("EXT_color_buffer_float")?1016:1009,minFilter:1008,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Zt.workingColorSpace}));const wt=l.state.transmissionRenderTarget[ot.id],Lt=ot.viewport||b;wt.setSize(Lt.z,Lt.w);const Ft=y.getRenderTarget();y.setRenderTarget(wt),y.getClearColor(I),O=y.getClearAlpha(),O<1&&y.setClearColor(16777215,.5),y.clear(),dt&&bt.render(at);const Nt=y.toneMapping;y.toneMapping=0;const Ht=ot.viewport;if(ot.viewport!==void 0&&(ot.viewport=void 0),l.setupLightsView(ot),Q===!0&&st.setGlobalState(y.clippingPlanes,ot),Ge(P,at,ot),D.updateMultisampleRenderTarget(wt),D.updateRenderTargetMipmap(wt),ht.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let Ot=0,Kt=K.length;Ot<Kt;Ot++){const se=K[Ot],ce=se.object,Ne=se.geometry,te=se.material,Bt=se.group;if(te.side===2&&ce.layers.test(ot.layers)){const xn=te.side;te.side=1,te.needsUpdate=!0,mi(ce,at,ot,Ne,te,Bt),te.side=xn,te.needsUpdate=!0,Xt=!0}}Xt===!0&&(D.updateMultisampleRenderTarget(wt),D.updateRenderTargetMipmap(wt))}y.setRenderTarget(Ft),y.setClearColor(I,O),Ht!==void 0&&(ot.viewport=Ht),y.toneMapping=Nt}function Ge(P,K,at){const ot=K.isScene===!0?K.overrideMaterial:null;for(let j=0,wt=P.length;j<wt;j++){const Lt=P[j],Ft=Lt.object,Nt=Lt.geometry,Ht=ot===null?Lt.material:ot,Xt=Lt.group;Ft.layers.test(at.layers)&&mi(Ft,K,at,Nt,Ht,Xt)}}function mi(P,K,at,ot,j,wt){P.onBeforeRender(y,K,at,ot,j,wt),P.modelViewMatrix.multiplyMatrices(at.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),j.onBeforeRender(y,K,at,ot,P,wt),j.transparent===!0&&j.side===2&&j.forceSinglePass===!1?(j.side=1,j.needsUpdate=!0,y.renderBufferDirect(at,K,ot,j,P,wt),j.side=0,j.needsUpdate=!0,y.renderBufferDirect(at,K,ot,j,P,wt),j.side=2):y.renderBufferDirect(at,K,ot,j,P,wt),P.onAfterRender(y,K,at,ot,j,wt)}function Dn(P,K,at){K.isScene!==!0&&(K=pt);const ot=ft.get(P),j=l.state.lights,wt=l.state.shadowsArray,Lt=j.state.version,Ft=_t.getParameters(P,j.state,wt,K,at),Nt=_t.getProgramCacheKey(Ft);let Ht=ot.programs;ot.environment=P.isMeshStandardMaterial?K.environment:null,ot.fog=K.fog,ot.envMap=(P.isMeshStandardMaterial?N:x).get(P.envMap||ot.environment),ot.envMapRotation=ot.environment!==null&&P.envMap===null?K.environmentRotation:P.envMapRotation,Ht===void 0&&(P.addEventListener("dispose",Gt),Ht=new Map,ot.programs=Ht);let Xt=Ht.get(Nt);if(Xt!==void 0){if(ot.currentProgram===Xt&&ot.lightsStateVersion===Lt)return Un(P,Ft),Xt}else Ft.uniforms=_t.getUniforms(P),P.onBeforeCompile(Ft,y),Xt=_t.acquireProgram(Ft,Nt),Ht.set(Nt,Xt),ot.uniforms=Ft.uniforms;const Ot=ot.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Ot.clippingPlanes=st.uniform),Un(P,Ft),ot.needsLights=cs(P),ot.lightsStateVersion=Lt,ot.needsLights&&(Ot.ambientLightColor.value=j.state.ambient,Ot.lightProbe.value=j.state.probe,Ot.directionalLights.value=j.state.directional,Ot.directionalLightShadows.value=j.state.directionalShadow,Ot.spotLights.value=j.state.spot,Ot.spotLightShadows.value=j.state.spotShadow,Ot.rectAreaLights.value=j.state.rectArea,Ot.ltc_1.value=j.state.rectAreaLTC1,Ot.ltc_2.value=j.state.rectAreaLTC2,Ot.pointLights.value=j.state.point,Ot.pointLightShadows.value=j.state.pointShadow,Ot.hemisphereLights.value=j.state.hemi,Ot.directionalShadowMap.value=j.state.directionalShadowMap,Ot.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Ot.spotShadowMap.value=j.state.spotShadowMap,Ot.spotLightMatrix.value=j.state.spotLightMatrix,Ot.spotLightMap.value=j.state.spotLightMap,Ot.pointShadowMap.value=j.state.pointShadowMap,Ot.pointShadowMatrix.value=j.state.pointShadowMatrix),ot.currentProgram=Xt,ot.uniformsList=null,Xt}function Ln(P){if(P.uniformsList===null){const K=P.currentProgram.getUniforms();P.uniformsList=Yr.seqWithValue(K.seq,P.uniforms)}return P.uniformsList}function Un(P,K){const at=ft.get(P);at.outputColorSpace=K.outputColorSpace,at.batching=K.batching,at.batchingColor=K.batchingColor,at.instancing=K.instancing,at.instancingColor=K.instancingColor,at.instancingMorph=K.instancingMorph,at.skinning=K.skinning,at.morphTargets=K.morphTargets,at.morphNormals=K.morphNormals,at.morphColors=K.morphColors,at.morphTargetsCount=K.morphTargetsCount,at.numClippingPlanes=K.numClippingPlanes,at.numIntersection=K.numClipIntersection,at.vertexAlphas=K.vertexAlphas,at.vertexTangents=K.vertexTangents,at.toneMapping=K.toneMapping}function os(P,K,at,ot,j){K.isScene!==!0&&(K=pt),D.resetTextureUnits();const wt=K.fog,Lt=ot.isMeshStandardMaterial?K.environment:null,Ft=A===null?y.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Hi,Nt=(ot.isMeshStandardMaterial?N:x).get(ot.envMap||Lt),Ht=ot.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,Xt=!!at.attributes.tangent&&(!!ot.normalMap||ot.anisotropy>0),Ot=!!at.morphAttributes.position,Kt=!!at.morphAttributes.normal,se=!!at.morphAttributes.color;let ce=0;ot.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(ce=y.toneMapping);const Ne=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,te=Ne!==void 0?Ne.length:0,Bt=ft.get(ot),xn=l.state.lights;if(Q===!0&&(et===!0||P!==v)){const $e=P===v&&ot.id===S;st.setState(ot,P,$e)}let ee=!1;ot.version===Bt.__version?(Bt.needsLights&&Bt.lightsStateVersion!==xn.state.version||Bt.outputColorSpace!==Ft||j.isBatchedMesh&&Bt.batching===!1||!j.isBatchedMesh&&Bt.batching===!0||j.isBatchedMesh&&Bt.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&Bt.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&Bt.instancing===!1||!j.isInstancedMesh&&Bt.instancing===!0||j.isSkinnedMesh&&Bt.skinning===!1||!j.isSkinnedMesh&&Bt.skinning===!0||j.isInstancedMesh&&Bt.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Bt.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Bt.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Bt.instancingMorph===!1&&j.morphTexture!==null||Bt.envMap!==Nt||ot.fog===!0&&Bt.fog!==wt||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==st.numPlanes||Bt.numIntersection!==st.numIntersection)||Bt.vertexAlphas!==Ht||Bt.vertexTangents!==Xt||Bt.morphTargets!==Ot||Bt.morphNormals!==Kt||Bt.morphColors!==se||Bt.toneMapping!==ce||Bt.morphTargetsCount!==te)&&(ee=!0):(ee=!0,Bt.__version=ot.version);let en=Bt.currentProgram;ee===!0&&(en=Dn(ot,K,j));let _i=!1,Ve=!1,Xi=!1;const le=en.getUniforms(),fn=Bt.uniforms;if(mt.useProgram(en.program)&&(_i=!0,Ve=!0,Xi=!0),ot.id!==S&&(S=ot.id,Ve=!0),_i||v!==P){mt.buffers.depth.getReversed()?(H.copy(P.projectionMatrix),ac(H),oc(H),le.setValue(U,"projectionMatrix",H)):le.setValue(U,"projectionMatrix",P.projectionMatrix),le.setValue(U,"viewMatrix",P.matrixWorldInverse);const In=le.map.cameraPosition;In!==void 0&&In.setValue(U,tt.setFromMatrixPosition(P.matrixWorld)),ut.logarithmicDepthBuffer&&le.setValue(U,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(ot.isMeshPhongMaterial||ot.isMeshToonMaterial||ot.isMeshLambertMaterial||ot.isMeshBasicMaterial||ot.isMeshStandardMaterial||ot.isShaderMaterial)&&le.setValue(U,"isOrthographic",P.isOrthographicCamera===!0),v!==P&&(v=P,Ve=!0,Xi=!0)}if(j.isSkinnedMesh){le.setOptional(U,j,"bindMatrix"),le.setOptional(U,j,"bindMatrixInverse");const $e=j.skeleton;$e&&($e.boneTexture===null&&$e.computeBoneTexture(),le.setValue(U,"boneTexture",$e.boneTexture,D))}j.isBatchedMesh&&(le.setOptional(U,j,"batchingTexture"),le.setValue(U,"batchingTexture",j._matricesTexture,D),le.setOptional(U,j,"batchingIdTexture"),le.setValue(U,"batchingIdTexture",j._indirectTexture,D),le.setOptional(U,j,"batchingColorTexture"),j._colorsTexture!==null&&le.setValue(U,"batchingColorTexture",j._colorsTexture,D));const qi=at.morphAttributes;if((qi.position!==void 0||qi.normal!==void 0||qi.color!==void 0)&&Pt.update(j,at,en),(Ve||Bt.receiveShadow!==j.receiveShadow)&&(Bt.receiveShadow=j.receiveShadow,le.setValue(U,"receiveShadow",j.receiveShadow)),ot.isMeshGouraudMaterial&&ot.envMap!==null&&(fn.envMap.value=Nt,fn.flipEnvMap.value=Nt.isCubeTexture&&Nt.isRenderTargetTexture===!1?-1:1),ot.isMeshStandardMaterial&&ot.envMap===null&&K.environment!==null&&(fn.envMapIntensity.value=K.environmentIntensity),Ve&&(le.setValue(U,"toneMappingExposure",y.toneMappingExposure),Bt.needsLights&&yr(fn,Xi),wt&&ot.fog===!0&&Z.refreshFogUniforms(fn,wt),Z.refreshMaterialUniforms(fn,ot,z,B,l.state.transmissionRenderTarget[P.id]),Yr.upload(U,Ln(Bt),fn,D)),ot.isShaderMaterial&&ot.uniformsNeedUpdate===!0&&(Yr.upload(U,Ln(Bt),fn,D),ot.uniformsNeedUpdate=!1),ot.isSpriteMaterial&&le.setValue(U,"center",j.center),le.setValue(U,"modelViewMatrix",j.modelViewMatrix),le.setValue(U,"normalMatrix",j.normalMatrix),le.setValue(U,"modelMatrix",j.matrixWorld),ot.isShaderMaterial||ot.isRawShaderMaterial){const $e=ot.uniformsGroups;for(let In=0,Fn=$e.length;In<Fn;In++){const ma=$e[In];X.update(ma,en),X.bind(ma,en)}}return en}function yr(P,K){P.ambientLightColor.needsUpdate=K,P.lightProbe.needsUpdate=K,P.directionalLights.needsUpdate=K,P.directionalLightShadows.needsUpdate=K,P.pointLights.needsUpdate=K,P.pointLightShadows.needsUpdate=K,P.spotLights.needsUpdate=K,P.spotLightShadows.needsUpdate=K,P.rectAreaLights.needsUpdate=K,P.hemisphereLights.needsUpdate=K}function cs(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(P,K,at){ft.get(P.texture).__webglTexture=K,ft.get(P.depthTexture).__webglTexture=at;const ot=ft.get(P);ot.__hasExternalTextures=!0,ot.__autoAllocateDepthBuffer=at===void 0,ot.__autoAllocateDepthBuffer||ht.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ot.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,K){const at=ft.get(P);at.__webglFramebuffer=K,at.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(P,K=0,at=0){A=P,w=K,T=at;let ot=!0,j=null,wt=!1,Lt=!1;if(P){const Nt=ft.get(P);if(Nt.__useDefaultFramebuffer!==void 0)mt.bindFramebuffer(U.FRAMEBUFFER,null),ot=!1;else if(Nt.__webglFramebuffer===void 0)D.setupRenderTarget(P);else if(Nt.__hasExternalTextures)D.rebindTextures(P,ft.get(P.texture).__webglTexture,ft.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const Ot=P.depthTexture;if(Nt.__boundDepthTexture!==Ot){if(Ot!==null&&ft.has(Ot)&&(P.width!==Ot.image.width||P.height!==Ot.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(P)}}const Ht=P.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(Lt=!0);const Xt=ft.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Xt[K])?j=Xt[K][at]:j=Xt[K],wt=!0):P.samples>0&&D.useMultisampledRTT(P)===!1?j=ft.get(P).__webglMultisampledFramebuffer:Array.isArray(Xt)?j=Xt[at]:j=Xt,b.copy(P.viewport),L.copy(P.scissor),C=P.scissorTest}else b.copy(rt).multiplyScalar(z).floor(),L.copy(gt).multiplyScalar(z).floor(),C=St;if(mt.bindFramebuffer(U.FRAMEBUFFER,j)&&ot&&mt.drawBuffers(P,j),mt.viewport(b),mt.scissor(L),mt.setScissorTest(C),wt){const Nt=ft.get(P.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+K,Nt.__webglTexture,at)}else if(Lt){const Nt=ft.get(P.texture),Ht=K||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Nt.__webglTexture,at||0,Ht)}S=-1},this.readRenderTargetPixels=function(P,K,at,ot,j,wt,Lt){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=ft.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Lt!==void 0&&(Ft=Ft[Lt]),Ft){mt.bindFramebuffer(U.FRAMEBUFFER,Ft);try{const Nt=P.texture,Ht=Nt.format,Xt=Nt.type;if(!ut.textureFormatReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ut.textureTypeReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=P.width-ot&&at>=0&&at<=P.height-j&&U.readPixels(K,at,ot,j,Ut.convert(Ht),Ut.convert(Xt),wt)}finally{const Nt=A!==null?ft.get(A).__webglFramebuffer:null;mt.bindFramebuffer(U.FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(P,K,at,ot,j,wt,Lt){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=ft.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Lt!==void 0&&(Ft=Ft[Lt]),Ft){const Nt=P.texture,Ht=Nt.format,Xt=Nt.type;if(!ut.textureFormatReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ut.textureTypeReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(K>=0&&K<=P.width-ot&&at>=0&&at<=P.height-j){mt.bindFramebuffer(U.FRAMEBUFFER,Ft);const Ot=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Ot),U.bufferData(U.PIXEL_PACK_BUFFER,wt.byteLength,U.STREAM_READ),U.readPixels(K,at,ot,j,Ut.convert(Ht),Ut.convert(Xt),0);const Kt=A!==null?ft.get(A).__webglFramebuffer:null;mt.bindFramebuffer(U.FRAMEBUFFER,Kt);const se=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await sc(U,se,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Ot),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,wt),U.deleteBuffer(Ot),U.deleteSync(se),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,K=null,at=0){P.isTexture!==!0&&(lr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),K=arguments[0]||null,P=arguments[1]);const ot=Math.pow(2,-at),j=Math.floor(P.image.width*ot),wt=Math.floor(P.image.height*ot),Lt=K!==null?K.x:0,Ft=K!==null?K.y:0;D.setTexture2D(P,0),U.copyTexSubImage2D(U.TEXTURE_2D,at,0,0,Lt,Ft,j,wt),mt.unbindTexture()},this.copyTextureToTexture=function(P,K,at=null,ot=null,j=0){P.isTexture!==!0&&(lr("WebGLRenderer: copyTextureToTexture function signature has changed."),ot=arguments[0]||null,P=arguments[1],K=arguments[2],j=arguments[3]||0,at=null);let wt,Lt,Ft,Nt,Ht,Xt,Ot,Kt,se;const ce=P.isCompressedTexture?P.mipmaps[j]:P.image;at!==null?(wt=at.max.x-at.min.x,Lt=at.max.y-at.min.y,Ft=at.isBox3?at.max.z-at.min.z:1,Nt=at.min.x,Ht=at.min.y,Xt=at.isBox3?at.min.z:0):(wt=ce.width,Lt=ce.height,Ft=ce.depth||1,Nt=0,Ht=0,Xt=0),ot!==null?(Ot=ot.x,Kt=ot.y,se=ot.z):(Ot=0,Kt=0,se=0);const Ne=Ut.convert(K.format),te=Ut.convert(K.type);let Bt;K.isData3DTexture?(D.setTexture3D(K,0),Bt=U.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(D.setTexture2DArray(K,0),Bt=U.TEXTURE_2D_ARRAY):(D.setTexture2D(K,0),Bt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,K.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,K.unpackAlignment);const xn=U.getParameter(U.UNPACK_ROW_LENGTH),ee=U.getParameter(U.UNPACK_IMAGE_HEIGHT),en=U.getParameter(U.UNPACK_SKIP_PIXELS),_i=U.getParameter(U.UNPACK_SKIP_ROWS),Ve=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,ce.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ce.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Nt),U.pixelStorei(U.UNPACK_SKIP_ROWS,Ht),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Xt);const Xi=P.isDataArrayTexture||P.isData3DTexture,le=K.isDataArrayTexture||K.isData3DTexture;if(P.isRenderTargetTexture||P.isDepthTexture){const fn=ft.get(P),qi=ft.get(K),$e=ft.get(fn.__renderTarget),In=ft.get(qi.__renderTarget);mt.bindFramebuffer(U.READ_FRAMEBUFFER,$e.__webglFramebuffer),mt.bindFramebuffer(U.DRAW_FRAMEBUFFER,In.__webglFramebuffer);for(let Fn=0;Fn<Ft;Fn++)Xi&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ft.get(P).__webglTexture,j,Xt+Fn),P.isDepthTexture?(le&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ft.get(K).__webglTexture,j,se+Fn),U.blitFramebuffer(Nt,Ht,wt,Lt,Ot,Kt,wt,Lt,U.DEPTH_BUFFER_BIT,U.NEAREST)):le?U.copyTexSubImage3D(Bt,j,Ot,Kt,se+Fn,Nt,Ht,wt,Lt):U.copyTexSubImage2D(Bt,j,Ot,Kt,se+Fn,Nt,Ht,wt,Lt);mt.bindFramebuffer(U.READ_FRAMEBUFFER,null),mt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else le?P.isDataTexture||P.isData3DTexture?U.texSubImage3D(Bt,j,Ot,Kt,se,wt,Lt,Ft,Ne,te,ce.data):K.isCompressedArrayTexture?U.compressedTexSubImage3D(Bt,j,Ot,Kt,se,wt,Lt,Ft,Ne,ce.data):U.texSubImage3D(Bt,j,Ot,Kt,se,wt,Lt,Ft,Ne,te,ce):P.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,j,Ot,Kt,wt,Lt,Ne,te,ce.data):P.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,j,Ot,Kt,ce.width,ce.height,Ne,ce.data):U.texSubImage2D(U.TEXTURE_2D,j,Ot,Kt,wt,Lt,Ne,te,ce);U.pixelStorei(U.UNPACK_ROW_LENGTH,xn),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ee),U.pixelStorei(U.UNPACK_SKIP_PIXELS,en),U.pixelStorei(U.UNPACK_SKIP_ROWS,_i),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ve),j===0&&K.generateMipmaps&&U.generateMipmap(Bt),mt.unbindTexture()},this.copyTextureToTexture3D=function(P,K,at=null,ot=null,j=0){return P.isTexture!==!0&&(lr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),at=arguments[0]||null,ot=arguments[1]||null,P=arguments[2],K=arguments[3],j=arguments[4]||0),lr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,K,at,ot,j)},this.initRenderTarget=function(P){ft.get(P).__webglFramebuffer===void 0&&D.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?D.setTextureCube(P,0):P.isData3DTexture?D.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?D.setTexture2DArray(P,0):D.setTexture2D(P,0),mt.unbindTexture()},this.resetState=function(){w=0,T=0,A=null,mt.reset(),Yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2e3}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Zt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Zt._getUnpackColorSpace()}}class Sp extends we{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gn,this.environmentIntensity=1,this.environmentRotation=new gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class gd extends Ue{constructor(t=null,e=1,n=1,r,s,o,a,c,f=1003,p=1003,h,u){super(null,o,a,c,f,p,r,s,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class $r extends Mr{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class qo extends we{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new jt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class yp extends qo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.groundColor=new jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Bs=new ne,co=new lt,lo=new lt;class vd{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Qt(512,512),this.map=null,this.mapPass=null,this.matrix=new ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new da,this._frameExtents=new Qt(1,1),this._viewportCount=1,this._viewports=[new pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;co.setFromMatrixPosition(t.matrixWorld),e.position.copy(co),lo.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(lo),e.updateMatrixWorld(),Bs.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bs),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Bs)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class xd extends vd{constructor(){super(new Go(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ep extends qo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.target=new we,this.shadow=new xd}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const uo=new ne;class Tp{constructor(t,e,n=0,r=1/0){this.ray=new Lo(t,e),this.near=n,this.far=r,this.camera=null,this.layers=new ha,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return uo.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(uo),this}intersectObject(t,e=!0,n=[]){return ra(t,this,n,e),n.sort(fo),n}intersectObjects(t,e=!0,n=[]){for(let r=0,s=t.length;r<s;r++)ra(t[r],this,n,e);return n.sort(fo),n}}function fo(i,t){return i.distance-t.distance}function ra(i,t,e,n){let r=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(r=!1),r===!0&&n===!0){const s=i.children;for(let o=0,a=s.length;o<a;o++)ra(s[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");const{min:zs,max:Pi,abs:Md,sqrt:sa,acos:Sd,cos:yd,sin:Ed,PI:Td,floor:ho}=Math,Gs=i=>i<0?0:i>1?1:i*i*(3-2*i),Vs=(i,t,e)=>i+(t-i)*e,mr=54,Di=mr,Hs=4,kr=154,Ji=4;function ts(i,t){const e=((1-t)/(1+t))**2,n=i/(Td*(1+t)*(1+3*e/(10+sa(4-3*e))));return[n,n*t]}function bd(i,t,e){const n=Pi(.67,zs(1.63,i/18)),r=1+(n-1)*.52,s=9.2*r,o=11.5*r,a=[[54,0,-.9,i,t],[56,i*.07,-1.01,i*.945,t*.995],[59,i*.21,-.86,i*.815,t*.968],[62,i*.345,-.63,i*.671,t*.91],[64,i*.429,-.31,i*.562,t*.828],[66,i*.515,.02,i*.46,t*.755],[69,i*.551,.31,i*.452,t*.717],[75,i*.546,.57,i*.43,t*.677],[84,Vs(s,i*.515,.55),.92,7.05*(n*.78+.22),8.14*(n*.79+.21)],[94,s+.33,1.53,5.59*r,6.27*r],[101,s,1.98,5.27*r,5.78*r],[105,s+.04,1.56,5.06*r,5.67*r],[112,s+.21,-.03,5.39*r,6.19*r],[117,s+.52,-.86,5.35*r,6.05*r],[124,s+1.2,-.96,4.41*r,5.05*r],[131,o-.41,-.88,3.37*r,3.96*r],[136,o,-.69,3.13*r,3.84*r],[139,o+.06,-.56,3.55*r,4.07*r],[142,o+.07,-.26,3.38*r,4.45*r],[144,o+.34,.66,3.63*r,5.52*r],[146,o+.71,2.08,4.14*r,7.33*r],[148,o+1.3,5.74,4.48*r,11.12*r],[149.4,o+1.51,7.09,4.69*r,12.41*r],[151.2,o+1.57,7.21,4.66*r,12.54*r],[152.5,o+1.56,7.22,4.41*r,12.03*r],[153.1,o+1.47,7.08,3.78*r,11.22*r],[154,o+1.47,7.08,3.72*r,11.19*r]],c=new Float32Array((1+(kr-Di)*Hs)*Ji);e(c,a,0,Ji,Di,kr);const f=(m,g)=>Vs(c[m],c[m+Ji],g);function p(m){const g=(Pi(Di,zs(m,kr-.001))-Di)*Hs,_=ho(g),d=g-_,l=_*Ji;return[f(l,d),f(l+1,d),f(l+2,d),f(l+3,d)]}function h(m,g,_,d){const l=-m[g+1];if(l>=kr||l<Di)return!1;const E=(l-Di)*Hs,M=ho(E),y=E-M,R=M*Ji,w=f(R,y),T=f(R+1,y),A=Md(m[g]),S=m[g]<0?-1:1,v=f(R+2,y)+d,b=f(R+3,y)+d;if(A>w+v)return!1;const L=(A-w)/v,C=(m[g+2]-T)/b,I=L*L+C*C;if(I>=.99999)return!1;const O=1/sa(Pi(I,1e-12));if(I<1e-10)m[g+2]=T+b;else if(w+L*v*O<0){const F=b*sa(Pi(0,1-((A-w)/v)**2));m[g+2]=T+(C<0?-1:1)*F}else m[g]=S*(w+L*v*O),m[g+2]=T+C*b*O;return!0}function u(m){const g=[];for(let _=0;_<a.length-1;_++){const d=a[_][0],l=a[_+1][0],E=Math.ceil((l-d)/(d<71?.75:2.1));for(let M=0;M<E;M++)g.push(Vs(d,l,M/E))}g.push(153.1);for(const _ of[-1,1])m.loft(g,32,(d,l)=>{const[E,M,y,R]=p(d),w=Sd(-zs(1,E/y)),T=(l*2-1)*w,A=yd(T),S=Ed(T),v=1-.08*Pi(0,-A)*Gs((d-143)/4),b=Pi(0,E+y*A*v),L=(1-.27*(1-Gs(b/7)))*(1-.11*Gs((d-149)/4));return[b,-d,M-R*S,L]},_,!1)}return{leg:p,project:h,build:u}}const{abs:Zr,min:Yo,max:Je,cos:ln,sin:pn,PI:$n,sqrt:Yn}=Math,Rn=(i,t,e)=>Yo(e,Je(t,i)),An=(i,t,e)=>i+(t-i)*e,oe=i=>{const t=Rn(i,0,1);return t*t*(3-2*t)},wn=4,oi=-32,ks=155,qn=8,be=(i,t,e)=>i[t]+e*(i[t+qn]-i[t]);function Ws(i,t,e,n=8,r=-32,s=155){for(let o=1;o<t[0].length;o++){const a=t.slice(1).map((p,h)=>(p[o]-t[h][o])/(p[0]-t[h][0])),c=t.map((p,h)=>{if(h===0)return a[0];if(h===t.length-1)return a[h-1];const u=a[h-1],m=a[h];return u*m<=0?0:2*u*m/(u+m)});let f=0;for(let p=0;p<=(s-r)*wn;p++){const h=p/wn+r;for(;f<t.length-2&&t[f+1][0]<h;)f++;const u=t[f],m=t[f+1],g=m[0]-u[0],_=Rn((h-u[0])/g,0,1),d=1-_;i[p*n+e+o-1]=u[o]*(1+2*_)*d*d+m[o]*(1+2*d)*_*_+g*_*d*(d*c[f]-_*c[f+1])}}}function Ad(i){const t=.687+(i-100)*.00135,e=((1-t)/(1+t))**2,n=i/($n*(1+t)*(1+3*e/(10+Yn(4-3*e))));return[n,n*t]}function $o(i){return(1+oe((i-65)/14))*$n*.5}function Zo(i){return 1.8*oe((i-79)/30)}function Bi(i,t){return .29*oe((i-61)/8)*(t-6.25)}function Ko(i,t,e,n){const r=Number.isFinite(i)?Rn(i,66,165):100,[s,o]=Ad(r),a=r/100,c=20.5+(r-100)*.175,f=1+.065*(a-1),p=1+.32*(a-1),h=1+.49*(a-1),u=1+.23*(a-1),m=n==="pants",g=Rn(t||r*.825,48,182),_=Rn(e||r+1,60,200),[d,l]=m?ts(_,.763):[18.35+(a-1)*13.1,13.66+(a-1)*11.3],[E,M]=m?ts(g,.727):[15.4+(a-1)*(a>1?18.75:11.9),10.9+(a-1)*(a>1?15.3:8.9)],y=m?bd(d,l,Ws):null,R=new Float32Array((1+(ks-oi)*wn)*qn),T=[...[[-31,.035,.04,0],[-30.75,1.94,2.36,0],[-30,3.95,4.78,.08],[-28.5,5.82,7.16,.13],[-26.4,7.02,8.78,.12],[-24.1,7.65,9.6,.12],[-21.2,7.85,9.92,.19],[-18.6,7.74,9.92,.41],[-16.4,7.44,9.77,.7],[-14.2,7.04,9.29,1.05],[-12.2,6.49,8.62,1.56],[-10,5.95,8.05,1.87],[-8.75,5.67,7.69,2.04],[-8,5.59,7.41,1.8],[-7.5,5.58,6.87,1.15]].map(([F,B,z,G])=>[F,B*f,z*f,G]),[-7,5.52*p,5.96*p,.03],[-5.75,5.49*p,5.72*p,-.42],[-2.5,5.7*p,5.86*p,-.48],[-.6,6.18*p,6.17*p,-.22],[0,6.7*p,6.46*p,-.2],[.75,9.56*p,6.88*p,-.25],[2.2,c*.79,7.75*p,-.51],[3.8,c*.94,7.93*p+.098*o,-.65],[6,c*.975,6.3*p+.31*o,-.68],[11,An(c*.93,s,.42),o*.93,-.31],[19,s,o,.54],[23,s*.995,o*.99,.71],[31,An(s,E,.47),An(o,M,.63),.44],[38,An(s,E,.87),An(o,M,.94),.21],[42,E,M,.02],[44.5,E+.26,M+.35,-.1],[45,E+.58,M+.67,-.14],[48,E+.87,M+.91,-.32],[52,An(E+.8,d,.46),An(M+.85,l,.43),-.52],[61,d,l,-.9],[66,d+.47,l-.05,-.94],[72,d+.9,l*.945,-.7],[79,d+1.15,l*.827,-.03],[88,d+1.38,l*.76,.59],[102,d+1.07,l*.687,1.47],[113,d+.48,l*.633,1.65],[120,d+.56,l*.644,1.04],[130,d+.71,l*.642,-.03],[140,d+.59,l*.617,-.63],[148,d+.62,l*.62,-.64],[155,d+.68,l*.65,-.25]];if(m)for(const F of T)F[0]===52?F[0]=50.8:F[0]>=61&&(F[0]-=61-mr);Ws(R,T,0);for(let F=(65-oi)*wn;F<R.length/qn;F++){const B=F/wn+oi,z=F*qn;R[z+7]=R[z]-(R[z]-Zo(B))/(1-ln($o(B)))}const A=c+8.5*h,S=A+6*u,v=m?Je(0,d+7.2-S):0,b=S+v,L=[[1.75,.778*c,-.21,0,0],[2.5,.855*c,-.2,2.75*h,3.6*h],[3.75,.946*c,-.12,4.97*h,5.18*h],[5,c,0,5.68*h,5.96*h],[9.5,c+1.31*h,.12,5.96*h,6.12*h],[14,c+2.64*h,.23,5.72*h,5.91*h],[19,c+3.92*h,.11,5.39*h,5.63*h],[24,c+5.3*h,-.5,5.23*h,5.53*h],[30,c+6.96*h,-.87,4.76*h,4.91*h],[36,A,-1,4.34*h,4.5*h],[40,A+1.17*u,-.73,4.47*h,4.72*h],[44,A+2.28*u,.03,4.35*h,4.53*h],[50,A+3.7*u,1.67,3.81*h,3.96*h],[57,b-1*u,3.68,3.01*u,3.38*u],[62,b,5,2.66*u,3.24*u],[64,b+.19,5.47,2.48*u,3.62*u],[68,b+.25,6.14,2.24*u,4.13*u],[71,b,6.4,1.96*u,4*u],[73,b-.42,6.47,1.68*u,3.53*u],[76,b-1.71*u,6.68,1.88*u,3.92*u],[77,b-2.27*u,6.72,1.78*u,3.86*u],[79,b-2.81*u,7.19,1.17*u,3.06*u],[79.75,b-2.95*u,7.46,.97*u,2.53*u],[80.75,b-3*u,7.46,0,0]];if(v)for(const F of L)F[0]<57&&(F[1]+=v*oe((F[0]-12)/45));Ws(R,L,3);function C(F){const B=Rn(-F,-31,ks-.01),z=(B-oi)*wn,G=Math.floor(z)*qn,J=z-Math.floor(z);return[be(R,G,J),be(R,G+1,J),be(R,G+2,J)]}function I(F,B=1){const z=5+Rn(F,0,1)*57,G=(z-oi)*wn,J=Math.floor(G)*qn+3,rt=G-Math.floor(G);return[B*be(R,J,rt),-z,be(R,J+1,rt),be(R,J+3,rt)]}function O(F,B,z=0,G=.35){const J=-F[B+1],rt=y&&J>=mr,gt=rt&&y.project(F,B,z,G);if(rt&&J>=80.75)return gt;if(J<-31||J>=ks||!Number.isFinite(J))return!1;const St=(J-oi)*wn,q=Math.floor(St),Q=St-q,et=q*qn;let H=F[B],$=F[B+2];const tt=H<0?-1:H>0?1:z===-1?-1:1,it=be(R,et+7,Q),pt=m?0:oe((J-42)/1.5)*(.36+.12*oe((49.5-J)/1.5)),dt=be(R,et,Q)+G+pt-it,V=be(R,et+2,Q),U=be(R,et+1,Q)+G+pt,xt=Je(0,Zr(H)-it)/dt,ht=($-V)/U;let ut=!!gt;if(!rt&&xt*xt+ht*ht<.99998){const mt=Yn(xt*xt+ht*ht);mt<1e-6?$=V+U:(xt>0&&(H=tt*(it+xt*dt/mt)),$=V+($-V)/mt),ut=!0}if(J>1.75&&J<80.75){const mt=oe((J-63)/5)*oe((75.5-J)/2)*u,yt=tt*(be(R,et+3,Q)-mt*1.01),ft=be(R,et+4,Q)+mt*.94;if(Zr(H-yt)<8.5*h+G){const D=oe((J-72)/3)*oe((80.75-J)/1.75)*u,x=be(R,et+5,Q)+G+mt*1.47+D*.28,N=be(R,et+6,Q)+G+mt*1.86+D*.54,k=(H+tt*Bi(J,$)-yt)/x,W=($-ft)/N,Y=k*k+W*W;if(Y<.99998){if(Y<1e-12)$=ft+N,H=yt-tt*Bi(J,$);else{const Z=1/Yn(Y);$=ft+W*N*Z,H=yt+k*x*Z-tt*Bi(J,$)}ut=!0;const _t=(Je(0,Zr(H)-it)/dt)**2;if(!rt&&_t<1&&_t+(($-V)/U)**2<.99998){const Z=N*Yn(Je(0,1-((H-yt)/x)**2)),nt=U*Yn(1-_t),Et=Je(ft+Z,V+nt),st=Yo(ft-Z,V-nt);$=Et-$<$-st?Et:st}}}}return ut?(F[B]=H,F[B+2]=$,!0):!1}return{profile:{chest:r,shoulder:c,arm:I,section:C,project:O,waist:g,hip:_,leg:y==null?void 0:y.leg},body:T,arms:L,data:R,wrist:b,wristSize:u,lower:y}}function wd(i=100,t,e,n){return Ko(i,t,e,n).profile}function jo(){const i=[],t=[],e=[];function n(o,a,c,f){i.push(o,a,c),t.push(f,f,f)}function r(o,a,c,f=1,p=!0){const h=i.length/3,u=p?a:a+1,m=f>0?(g,_,d)=>e.push(g,_,d):(g,_,d)=>e.push(g,d,_);for(let g=0;g<o.length;g++){const _=h+g*u;for(let d=0;d<u;d++){const[l,E,M,y=1]=c(o[g],d/a);if(n(f*l,E,M,y),!g||d>=a)continue;const R=_+d,w=_+(d+1)%u;m(R-u,R,w-u),m(w-u,R,w)}}for(const g of[!0,!1]){const _=g?h:h+u*(o.length-1);let d=0,l=0,E=0;for(let y=0;y<u;y++){const R=(_+y)*3;d+=i[R],l+=i[R+1],E+=i[R+2]}const M=i.length/3;n(d/u,l/u,E/u,t[_*3]);for(let y=0;y<a;y++){const R=_+y,w=_+(y+1)%u;g?m(M,R,w):m(M,w,R)}}}function s(o,a,c){const f=new vn;f.setAttribute("position",new _n(i,3)),f.setAttribute("color",new _n(t,3)),f.setIndex(e),f.computeVertexNormals(),f.computeBoundingSphere();const p=new $r({color:a,roughness:c,metalness:0,vertexColors:!0}),h=new un(f,p);return h.name=o,h.castShadow=!0,h.receiveShadow=!0,h}return{loft:r,mesh:s}}function po(i,t=2){const e=[];for(let n=0;n<i.length-1;n++){const r=i[n][0],s=i[n+1][0],o=Math.max(1,Math.ceil((s-r)/t));for(let a=0;a<o;a++)e.push(An(r,s,a/o))}return e.push(i.at(-1)[0]),e}function Rd(i,t,e,n){const r=[[-2.59,76.92,.72,.33],[-.95,79.12,.82,.16],[.79,79.94,.85,-.02],[2.51,79.34,.81,-.28]],s=[0,.09,.18,.34,.48,.63,.8,.91,.955,.98,.995,1];for(const[o,a,c,f]of r)i.loft(s,12,(p,h)=>{const u=h*2*$n,m=An(70.68,a,p),g=c*n*(1.21-.36*p+.037*ln(p*$n*4))*Yn(Je(.003,1-Rn((p-.887)/.113,0,1)**2)),_=.07-.56*p-(2.49+f)*p**1.75,l=6.37+n*o*(.92+.095*p)+.63*p-.22*p*p+ln(u)*g;return[e+_*n+pn(u)*g*1.17-Bi(m,l),-m,l,.79+.21*oe(p/.53)]},t);i.loft(s,14,(o,a)=>{const c=a*2*$n,f=n*(1.48-.64*o)*(.55+.45*oe(o/.26))*Yn(Je(.003,1-Rn((o-.878)/.122,0,1)**2)),p=e-n*(.18+2.28*pn(o*1.39)+.25*o),u=6.25+n*(1.35+3.42*pn(o*1.79))+f*ln(c)*1.25,m=65.07+o*8.26;return[p+f*pn(c)-Bi(m,u),-m,u,.77+.23*oe(o/.68)]},t)}function Cd({profile:i,body:t,arms:e,data:n,wrist:r,wristSize:s,lower:o}){const a=jo(),c=t.filter(([h])=>h<=(o?mr:48)),f=po(c,1.46);a.loft(f,48,(h,u)=>{const[m,g,_]=i.section(-h),d=u*$n*2,l=ln(d),E=pn(d),M=oe((h+18)/9)*oe((-h-6)/2),y=oe((h+27)/6)*oe((-h-10)/6),R=m*E*(1-.245*M*l*l*Je(0,l)),w=_+g*l*(1+.077*y*E*E*Je(0,l)),A=1-oe((h+8.2)/2.6)*oe((2.5-h)/3)*(.12+.16*Je(0,l))-.08*oe((h+2)/5);return[R,-h,w,A]});const p=po(e.filter(([h])=>h<=73),2.08);p[0]=2,p.splice(-1,0,71.75,72.4,72.8);for(const h of[-1,1])a.loft(p,24,(u,m)=>{const g=(u-oi)*wn,_=Math.floor(g)*qn+3,d=g-Math.floor(g),l=be(n,_,d),E=be(n,_+1,d),M=be(n,_+2,d),y=be(n,_+3,d),R=m*2*$n,w=ln(R),T=pn(R),A=u>71?Yn(Je(.04,1-((u-71)/2.08)**2)):1,S=E+y*w*A;return[l+M*T*A-Bi(u,S),-u,S,.86+.14*oe((u-62)/6)]},h),Rd(a,h,r,s);return o?(o.build(a),a.mesh("Full dress form",11315620,.68)):a.mesh("Ivory dress form",14802132,.64)}function Pd(i){const t=jo(),e=[44,44.23,44.55,45,46.5,47,47.21,47.46,48,50,52,54,56,59,61,63,65,67,68.5,70,72,74,76,77.5,78.5,79,79.5,80.5,82,84,87,91,95,99,102,106,110,114,117,120,123,127,132,137,141,143,145,147,148,148.45];for(const n of[-1,1])t.loft(e,32,(r,s)=>{const[o,a,c]=i.section(-r),f=oe((r-65)/14),p=$o(r),h=Zo(r),u=(o-h)/(1-ln(p)),m=(2*s-1)*p,g=ln(m),_=pn(m),d=oe((r-47)/4)*oe((148-r)/3),l=r<47.46?.31-.09*ln((r-44)*1.89):0,E=(.137*pn(7*m+n*.19*pn(s*$n)+r*.022)+.088*ln(12*m-r*.065)+.068*ln(16*m+pn(r*.16)))*d,M=Math.exp(-m*m*24),y=o+u*(g-1)+g*(l+E),R=c-(a+l+E)*_,w=1-oe((Zr(y)-.2)/5),T=(1-.12*M-.27*w*f-.24*(r===47.46?1:0))*(.87+.13*oe((r-59)/16));return[y,-r,R,T]},n,!1);return t.mesh("Charcoal trousers",4276552,.9)}function bp(i=100,t,e,n){const r=Ko(i,t,e,n),s=new Fi;return s.name="Formline dress form",s.add(Cd(r)),r.lower||s.add(Pd(r.profile)),{group:s,profile:r.profile}}function Dd({d:i,m:t,profile:e,xyzAt:n,paths:r,torso:s,point:o,grid:a,neckX:c,neckZ:f,chestZ:p}){const{min:h,max:u,PI:m,sin:g,cos:_}=Math,d=s[0].length,l=[],E=C=>h(1,u(0,C)),M=C=>(C=E(C),C*C*(3-2*C)),y=[.52,.67,.92,1,.97,.94,.9,.94,1,.94,.86,.74,.64,.56],R=[.82,1.07,.86,.98,1.12,.99,.74][i==null?void 0:i.mat]??1,w=h(1.11,u(.85,1+(R-1)*.4+(345-((i==null?void 0:i.weight)??345))/1460)),T=[0,0,0,0,.12,1.32,2.58,3.95,4.18,3.1,3.1,3.55,3.11,0],S=1-M((t.hood-40)/10)*M((t.chest-e.chest-38)/26),v=M((t.hood*.628-.46*t.length)/13)*M((t.hem-t.chest-28)/45),b=M((33-t.hood)/11),L=u(p,e.section(-19)[1]+1);for(let C=0;C<d;C++){const I=C*2*m/d-m,O=g(I),F=_(I),B=s[0][(d-C)%d],[z,G,J]=n(B),rt=M((.93-Math.abs(F))/.64),gt=u(0,-F),St=M((F-.48)/.52),q=M((F-.27)/.53),Q=M((.36-F)/.78),et=u(4.3,5.65+(-.4+1.2*Q)*rt+.08*(t.hood-38)-1.65*gt**6+.23*g(3*I)),H=S*w*M((F+.5)/1.09),$=1+S*(.054*O-.53*O*O),tt=t.hood*.628*St*$*(1-.36*v),it=5.4+.045*(t.hood-38)+b*.82+gt*1.15+(L-f+2.8)*q,dt=2.32*(St*St),V=g(6*I+.5)*.22,U=[[0,0],[.34,et*.58],[.74,et*.88],[1.42,et],[2.36,et-.28],[it*.57,et*.78+V-.12*tt],[it*.79,et*.59+V-.24*tt],[it*.94,et*.33-.43*tt+V],[it-.38*dt,et*.07-.74*tt],[it-.35-dt,-.55-tt],[it-1.65-dt,-.74-tt],[it-2.58-.61*dt,-.4-tt*.56],[h(it-3.1,it*.68),.84-.19*tt],[h(it-3.45,1.46+1.23*gt),.82]];l.push(U.map(([xt,ht],ut)=>{if(ut===0)return B;const mt=(1.1+(.6+1.3*Q)*rt)*M((ut-3)/5)*M((14-ut)/2),ft=M((ut-1)/3)*M((14-ut)/3)*H*(.65+(1.23*St+1.18*rt)*M((8-ut)/3)),D=S*St*h(.97,w)*T[ut],x=M((-ht-8)/11),N=S*St*w*M((ut-3)/3)*M((13-ut)/4)*(1-.77*x),k=9*I-.126*ht-.36,W=1.01*_(k)+.38*_(14*I+.071*ht-.82),Y=.126*q*M((ut-3)/3)+.19*St*M((ut-6)/3),_t=z+O*xt*(1-S*Y*M((13-ut)/2)),Z=G+ht+mt+.45*M((ut-1)/2)-.2*g(ut*.45)*St-ft+.86*b*gt*M((ut-3)/4)*M((14-ut)/2),nt=J-F*xt+D+N*W;return o(_t,Z,nt,ut===1||ut>=12?.91:ut<4?.54:.27,2,y[ut])}))}return l.push(l[0]),a(l,2,()=>"hood"),r.push({ids:l.slice(0,-1).map(C=>C[3]),type:"edge",closed:!0},{ids:l[d/2],type:"seam",closed:!0}),l}const{PI:Wn,cos:Hn,sin:ue,abs:We,max:$t,min:me,hypot:mo,pow:Qi}=Math,tr=Wn*2,ve=(i,t,e)=>i+(t-i)*e,Ui=i=>me(1,$t(i,0)),ae=i=>(i=Ui(i),i*i*(3-2*i)),Li=(i,t)=>Array.from({length:i},(e,n)=>t(n)),Wr=48,er=32,ni=i=>(1-i*i)*Math.exp(-.5*i*i);function Ld(i,t){const e=i.dims,n=i.kind==="tee",r=n||i.kind==="sweater",s=n?2:e.band,o=[],a=[],c=[],f=[],p=[],h=[],u=[],m=[],g=[];function _(V,U,xt,ht,ut,mt=1,yt=0){const ft=a.length;return o.push(V,U,xt),a.push(ht),c.push(ut),u.push(mt),m.push(yt),ft}const d=V=>o.slice(V*3,V*3+3),l=(V,U,xt)=>{var ut,mt,yt;const ht=V[0].length;for(let ft=0;ft<V.length;ft++)for(let D=0;D<ht;D++){const x=V[ft][D],N=(D+1)%ht,k=(D+2)%ht;if(x<0)continue;const W=V[ft][N],Y=(ut=V[ft+1])==null?void 0:ut[D],_t=(mt=V[ft+1])==null?void 0:mt[N];if(W>=0&&!(U===2?ft===V.length-1:ft===0&&U)&&f.push([x,W,"stretch"]),Y>=0&&f.push([x,Y,"stretch"]),W>=0&&Y>=0&&_t>=0){f.push([x,_t,"shear"],[W,Y,"shear"]),U===-1?p.push(x,W,Y,W,_t,Y):!U&&ft===q-1&&D%24>=8&&D%24<12?p.push(x,Y,_t,x,_t,W):p.push(x,Y,W,W,Y,_t);const Z=xt(ft,D);h.push(Z,Z)}W>=0&&V[ft][k]>=0&&f.push([x,V[ft][k],"bend"]),Y>=0&&((yt=V[ft+2])==null?void 0:yt[D])>=0&&f.push([x,V[ft+2][D],"bend"])}},E=e.chest-t.chest,M=Ui((E+4)/31),y=n?me(e.chest,e.hem)-t.chest:E,R=M*(1-ae((y-(n?35:28))/22)),T=([.82,1.07,.86,.98,1.12,.99,.74][i.mat]??1)*me(1.24,$t(.72,1-(i.weight-345)/680)),A=ae((y+3)/23)*ae((e.length-s-42)/18)*(1-ae((We(e.chest-e.hem)-15)/57)),S=T*A,v=n?0:T*(.33+.67*A)*ae((e.length-e.band-32)/27),b=$t(13.9,e.chest*.133,t.section(-19)[1]+1.68),L=$t(t.shoulder+2.6,me(e.shoulder*.5,t.shoulder+10)),C=$t(0,e.shoulder*.5-L),I=3.9+$t(-1.5,(e.shoulder*.5-t.shoulder-4)*.38)+.22*C,O=$t(I+8,24.4,me(e.length*.43,24+(e.chest-120)*.106,n?I+e.sleeve*.82:1/0)),F=$t(t.arm(.17,1)[3]+.7,me(b*.72,14.2)),B=t.arm(Ui((O-5)/57),1),z=B[0]-B[3]-.88,G=V=>{const U=t.arm(Ui((-V-5)/57),1);return U[0]-U[3]-.95-1.6*ae((-V-25)/12)},J=n?e.band:2.45,rt=r?$t(7.2,.5*e.neck)+J*.72:$t(8.75,t.section(0)[0]+1.25),gt=r?$t(8,.43*e.neck)+J*.57:$t(8.4,t.section(0)[1]+1.1);function St(V){const[U,xt,ht]=t.section(V[1]-.38),ut=mo(V[0]/(U+.61),(V[2]-ht)/(xt+.61));return ut<1&&(V[0]/=ut,V[2]=ht+(V[2]-ht)/ut),V}const q=4,Q=10,et=26,H=29;function $(V,U){const xt=Hn(V),ht=ue(V),ut=ve(z,L,(xt+1)*.5)-ht*ht*2.35;return[U*ut,ve(-O,-I,(xt+1)*.5),-F*ht+.15]}const tt=Li(H+1,V=>Li(Wr,U=>{const xt=tr*U/Wr,ht=ue(xt),ut=Hn(xt),mt=U<=24?U-12:36-U,yt=We(mt),ft=U<=24?1:-1;if(V>q&&V<Q&&yt<5)return-1;const D=r?.37-5.95*$t(0,ut)**1.5-1.7*me(0,ut)**2:1.15-$t(0,ut)*6.1+me(ut,0)*.22,x=[ht*rt,D,ut*gt-.15];r&&St(x);let N,k=.01,W=1,Y=0;function _t(Z){const nt=(Z-q)/(Q-q);if(yt<=5){const Tt=yt===5?Math.sign(mt)*(5+Z-q):Z===q?mt:mt>=0?16-mt:-16-mt;return $(Tt*tr/er,ft)}const[Et,st,Mt]=$(Math.sign(mt)*(5+Z-q)*tr/er,ft),bt=(12-yt)/7,Pt=b*(.84+.16*ae(nt))+.4;return[Et*ue(bt*1.11)/ue(1.11),ve(ve(-10.4,-O,nt),st,bt*bt),ve(ut>0?Pt:-Pt+.9,Mt,bt*bt)]}if(V<=q){const Z=V/q,nt=_t(q);if(N=x.map((Et,st)=>ve(Et,nt[st],Z)),N[1]+=ue(Z*Wn)*(r?.79+.23*We(ht):1.25+We(ht)*.6),N[2]+=ue(Z*Wn)*ut*2,V>0){const Et=st=>{const Mt=We(st[0])/t.shoulder;return .89-1.8*$t(0,Mt-.48)-.087*st[2]**2-12*$t(0,Mt-1.09)};N[1]=$t(N[1],Et(N)),!r&&V===q-1&&ut<0&&yt>=5&&(N[1]=$t(N[1],Et(nt)+1.56))}k=V===0?1:V===1?.58:V===2?.24:V===3?.14:.07,W=.76+.24*Z}else if(V<=Q)N=_t(V),k=.035,W=1-.21*Qi(We(ht),5);else{const Z=me(1,(V-Q)/(et-Q)),nt=$t(0,(V-et)/(H-et)),Et=ve(e.chest,e.hem,ae((Z-.1)/.86)),st=1-.026*ue(Z*Wn)+.007*ue(Z*Wn*3),Mt=ae((Z-.77+nt*.13)/.31),bt=n?st:st*(1-.128*Mt),Pt=Et*.182*bt,Tt=Et*.133*bt,Ut=(.17+.95*M)*T*(.44*ue(5*xt+1.2*Z)+.31*Hn(7*xt-.5+2.5*Z)+.14*ue(9*xt+3.3*Z)),Yt=.38*ue(xt*3+Z*10+.76*ue(xt*3))+.29*ue(xt*2-Z*14),X=n?.18:.76,At=(Z+.61*We(ht)-.72+.024*ht)*7.4,ct=R*T*ht*ht*(1-At*At)*Math.exp(-.61*At*At),vt=ht+.074*ue(4.4*Z+ut)+.032*ut,Rt=S*ae((Z-.03)/.56)*(.89*ni((vt-.58+.13*Z)/.203)+1.07*ni((vt+.41+.22*Z)/.218)-.38*ni((vt-.05)/.19)),Ct=Z-.84+.086*ht+.113*ht*ht+.044*ut,Gt=v*(.71+.44*ht*ht)*ni(Ct/.111),Jt=1-X*ae((Z-.82+nt*.08)/.23),re=(Ut*(1.05-.25*Z-A*(.34-.03*Z))+Yt*(.24+.72*Z*Z-A*(.07+.17*Z*Z))*T+(.74+.38*A)*ct+Rt*(.67+.33*ut*ut)+Gt)*Jt,Wt=ve(-O,-e.length+s,Z)-nt*s,he=(.15*Hn(2*xt)+.42*ue(3*xt+.8)+.23*ue(6*xt+Z*4))*(1-.63*nt)+(.51-1.02*ut*ut+.26*ht)*Z*(n?S:.84*v),[xe,qe]=t.section(Wt),Qe=me($t(xe+.37,Pt+re),G(Wt)+.13*re),Pe=$t(0,Pt+re-Qe),tn=[Qe*ht,Wt+he,.32+($t(qe+.37,Tt+re)+Pe*(.18+.2*ue(xt*2)**2))*ut],Ye=_t(Q);N=tn.map((Fe,Ge)=>ve(Ye[Ge],Fe,Ge===1?me(1,Z*5):ae(Z*4.5))),k=.009+nt*.026,W=1-.17*Qi(We(ht),4)*(1-Z)+.02*Hn(4*xt),V>=et&&(W=V===et?n?.87:.7:n?.97:.87,Y=n?0:1)}return _(...N,k,0,W,Y)}));l(tt,0,(V,U)=>V<4?"shoulder":V<13?"chest":V>=et&&!n?"band":V>=et-3?"hem":"length"),g.push({ids:tt[et],type:n?"seam":"rib",closed:!0},{ids:tt[H],type:"edge",closed:!0});const it=[];for(const V of[-1,1]){const U=Li(er,N=>{const k=N-5;let W,Y;return k<=5?(W=q,Y=k):k<=11?(W=q+(k-5),Y=5):k<=21?(W=Q,Y=16-k):(W=Q-(k-21),Y=-5),tt[W][V===1?12+Y:36-Y]}),xt=n?9:18,ht=n?11:21,ut=[U],mt=$t(0,me(8,I+e.sleeve-64.7)),yt=I+e.sleeve-(n?1.11:3.2)-.62*mt,ft=$t(n?4.45:.82,O+s+(n?6:12)-yt),D=$t(1,me(2.55,(yt-s-I-12)/$t(1,O-I-ft))),x=$t(6.4,me(10.8,e.chest*.036+3.7));for(let N=1;N<=ht;N++){const k=me(1,N/xt),W=$t(0,(N-xt)/(ht-xt));ut.push(Li(er,Y=>{const _t=(Y-5)*tr/er,Z=Hn(_t),nt=ue(_t),Et=d(U[Y]),st=n?ve(Et[1],-yt+s-(1-Z)*.5*ft,k)-s*W:ve(-I,-yt+s,k)-s*W-(1-Z)*ve((O-I)/2,ft*.5,1-Qi(1-k,D)),Mt=Ui((-st-5)/57),[bt,,Pt,Tt]=t.arm(Mt,V),zt=ve(x,n?e.cuff/Wn+.37:e.cuff*.54+.8,ae(k*.96)),Ut=ae((k-.76)/.24),Yt=ae((N-xt+2.7)/4.1),X=ae((-st-62)/6),At=n?$t(Tt+.71,zt):ve($t(Tt+.85,zt),$t(Tt+.55+X*1.1,e.cuff/Wn+.43)+.06*(e.cuff-10),Ui(Yt)),ct=(.28+.18*k)*ue((n?5:12)*k+2*_t+.45*ue(2*_t))+.13*ue((n?7:16)*k+3*_t),vt=(k-.56+.059*Z+.038*nt)*8,Rt=.5-.5*nt,Ct=n?0:.66*Rt*ni(vt+.34*V),Gt=ae((I+e.sleeve-50)/14),Jt=(.59+.16*V*nt+.035*mt)*Gt*ni((k-.824+.076*Z-.046*nt-.024*V)/.105),re=n?.44*A*ae((e.sleeve-13)/9)*nt*nt*ni((Z-.26+.24*k+.13*V)/.43):0,Wt=T*((n?.32-.05*A:.88)*(.32*ue(3*_t+k*4)+.23*Hn(5*_t-3*k)+ct)+re+(Ct+Jt)*ae((Z+1)/.68)),he=At+(Wt*(1-Ut*(n?.55:.85))+.24*ue(Wn*k))*(1-ae(W)),xe=ae((k-.41)/.4),qe=ae((.28-Z)/1.22)*(1-xe),Qe=ve(he,me(he,Tt+.55),qe),Pe=We(bt)+.55+.36*(1-xe)-X*1.22,tn=[V*(Pe+Qe*Z),st+(n?.11:.34)*ue(3*_t+k*9)*(1-W),Pt-(he+.5*qe)*nt+.16+X*.95],Ye=1-Qi(1-me(1,k*2.95),1.8),Fe=tn.map((Ln,Un)=>Un===1?ve(Et[Un],Ln,me(1,.58+Ye)):ve(Et[Un],Ln,n?ae(k*1.23):Ye)),Ge=G(Fe[1])+1.28*me(1,N/2)+.75*(1+Z),mi=ae((.22-Z)/.61)*me(1,N/1.4);Fe[0]=V*ve(We(Fe[0]),$t(Ge,We(Fe[0])),mi);const Dn=1-.17*Qi($t(0,-Z),2)*(1-k*.5);return _(...Fe,.012+.045*Ut,V,Dn*(N===xt?n?.9:.69:N>xt?n?.96:.86:1),N>=xt&&!n?1:0)}))}for(let N=1;N<=9;N++){const k=V===1?12+N-5:36-(N-5),W=[...tt.slice(2,4).map(nt=>nt[k]),...ut.slice(0,5).map(nt=>nt[N])],Y=ae((5-We(N-5))/4),_t=W.map(d);for(let nt=0;nt<3;nt++){const Et=_t.map(Mt=>Mt.slice()),st=(Mt,bt)=>mo(Et[Mt][0]-Et[bt][0],Et[Mt][1]-Et[bt][1],Et[Mt][2]-Et[bt][2]);for(let Mt=1;Mt<W.length-1;Mt++){const bt=st(Mt,Mt-1),Pt=st(Mt,Mt+1),Tt=bt/$t(.001,bt+Pt),zt=Y*(Mt===2?.77:Mt<=3?.59:.31);for(let Ut=0;Ut<3;Ut++)_t[Mt][Ut]=ve(Et[Mt][Ut],ve(Et[Mt-1][Ut],Et[Mt+1][Ut],Tt),zt)}}const Z=ae((t.shoulder+8.6-We(_t[2][0]))/3.5);_t[1][0]+=V*Y*(.19+Z*1.26),_t[1][1]+=.38*Y,_t[2][0]+=V*Y*Z*.75,_t[2][1]-=Y*Z*.5;for(let nt=3;nt<=5;nt++)_t[nt][0]+=V*Y*(nt===3?1.38:nt===4?1.16:.63);for(let nt=1;nt<W.length-1;nt++)for(let Et=0;Et<3;Et++)o[3*W[nt]+Et]=_t[nt][Et]}l(ut,V,N=>N>=xt?"cuff":"sleeve"),it.push(ut);for(const[N,k]of[[0,"seam"],[xt,n?"seam":"rib"],[ht,"edge"]])g.push({ids:ut[N],closed:!0,type:k})}const pt=[];if(r){const V=Li(3,U=>Li(Wr,xt=>{const ht=1-U/3,[ut,mt,yt]=d(tt[0][xt]),ft=Hn(xt*tr/Wr),D=J*(.75-.5*$t(0,ft)),x=ut*(1-ht*J*.72/rt),N=yt*(1-ht*D/gt),k=mt+ht*J*(.14+.69*$t(0,ft)**1.25-.15*me(0,ft));return _(...St([x,k,N]),.81,0,U===0?.93:U===1?1:.91,1)}));pt.push(...V,tt[0]),l(pt,2,U=>n&&U>0?"band":"neck"),g.push({ids:pt[0],type:"edge",closed:!0},{ids:tt[0],type:"rib",closed:!0})}const dt=r?[]:Dd({d:i,m:e,profile:t,xyzAt:d,paths:g,torso:tt,point:_,grid:l,neckX:rt,neckZ:gt,chestZ:b});return{rest:new Float32Array(o),pins:new Float32Array(a),regions:new Int8Array(c),links:f,tri:new Uint16Array(p),fields:h,tone:u,rib:m,torso:tt,sleeves:it,hood:dt,paths:g,collar:pt,kind:i.kind||"hoodie"}}const{sin:ii,cos:nr,min:fr,max:de,abs:hr,PI:ir}=Math,Te=(i,t,e)=>i+(t-i)*e,aa=i=>de(0,fr(1,i)),Me=i=>(i=aa(i),i*i*(3-2*i)),rr=(i,t)=>de(i,t)+.35*de(0,1-hr(i-t)/1.4)**2,ri=i=>(1-i*i)*Math.exp(-.5*i*i),sr=(i,t)=>Array.from({length:i},(e,n)=>t(n));function Ud(i,t){const e=t!=null&&t.leg?t:wd(i.body,i.bodyWaist,i.bodyHip,"pants"),n=i.dims,r=[],s=[],o=[],a=[],c=[],f=[],p=[],h=[],u=[];function m(x,N,k,W,Y,_t=1,Z=0){const nt=s.length;return r.push(x,-N,k),s.push(W),o.push(Y),h.push(_t),u.push(Z),nt}function g(x,N,k){var Y,_t;const W=x[0].length;for(let Z=0;Z<x.length;Z++)for(let nt=0;nt<W;nt++){const Et=(nt+1)%W,st=x[Z][nt],Mt=x[Z][Et],bt=(Y=x[Z+1])==null?void 0:Y[nt],Pt=(_t=x[Z+1])==null?void 0:_t[Et];if((!N||Z>0)&&a.push([st,Mt,"stretch"],[st,x[Z][(nt+2)%W],"bend"]),bt!=null){a.push([st,bt,"stretch"],[st,Pt,"shear"],[Mt,bt,"shear"]),N<0?c.push(st,Mt,bt,Mt,Pt,bt):c.push(st,bt,Mt,Mt,bt,Pt);const Tt=k(Z,nt);f.push(Tt,Tt)}x[Z+2]&&a.push([st,x[Z+2][nt],"bend"])}}const _=48,d=36,l=3,E=10,M=16,y=29,R=8.35,w=1.78*Math.tanh(de(0,e.waist-n.waist)/30),T=1.53*Math.tanh(de(0,e.hip+5-n.hip)/30),A=de(40,68.8+R-n.rise-.48*de(0,28-n.rise))-w,S=68.8+.82*de(0,n.rise-36.4)-T,v=fr(S-5.8,de(mr+1.5,A+n.band+5.6)),b=S+n.inseam,L=de(0,b-144),C=b-.82*L,I=1.65*Math.tanh(L/4)*(1-.75*Me((n.opening-40)/20)),O=Me((n.waist-e.waist+4)/12),F=[.88,.96,.83,.91,1.11,1.16,1][i.mat]??1,B=de(.64,fr(1.36,(1-(i.weight-300)/670)*F)),z=Me((n.hip-e.hip+2)/18),G=3.65-.62*z,J=Math.tanh(L/4.5)*(1-.45*Me((n.opening-35)/25)),[rt,gt]=ts(n.waist,.727),[St,q]=ts(n.hip,.763),[Q,et]=e.section(-A),[H,$]=e.section(-v),tt=de(rt,Q+.43),it=de(gt,et+.42),pt=de(St,H+.74),dt=de(q,$+.73),V=sr(M+1,x=>sr(_,N=>{const k=N<=_/2?1:-1,Y=((N<=_/2?N:_-N)-12)/12,_t=x<=l?0:Me((x-l)/(E-l)),Z=aa((x-E)/(M-E)),nt=Me(Z),Et=Y*ir*(.5+.22*nt),st=nr(Et),Mt=-ii(Et),bt=x<=l?A+n.band*x/l:x<=E?Te(A+n.band,v,(x-l)/(E-l)):Te(v,S,Z)-(Y<0?G:3.65)*nt*Y*Y,Pt=Me((bt-A-.32*n.band)/(v-A-.32*n.band)),Tt=Te(tt,pt,Pt),zt=Te(it,dt,Pt),[Ut,Yt,X]=e.section(-bt),[At,ct,vt,Rt]=e.leg(bt),Ct=de(At+vt+.78,n.thigh*.304),Gt=ir*(.5+.22*nt),Jt=Te(rr(Tt,Ut+.64),Ct,nt)*(st-nr(Gt))/(1-nr(Gt)),re=Te(rr(zt,Yt+.63),de(n.thigh*.173,Rt+1),nt),Wt=hr(Y),he=Y<0,xe=Me((x-l+.5)/3)*(1-Me((Z-.12)/.88)),qe=ri((Wt-.61+k*.026+.074*_t-.025*Z)/.126),Qe=O*.5*(1-_t)*Me((x-1)/3)*ii(8*Et+.28*k),Pe=xe*(.4+.77*z)*(he?1:.52)*qe,tn=ri((Z+.66*Wt-.91+.046*k)/.24)*ii(ir*Wt)*_t,Ye=B*(Qe+Pe+tn*(he?.47:.37)*(.38+.62*z)),Fe=he?Y*Y*(nt*(1.5+.7*z)-.75*_t*(1-nt)):0,Ge=1-(x===l?.21:0)-.06*(1-_t)-.12*nt*Y**4;return m(k*de(0,Jt+Ye*st*(1-Y*Y)),bt+.06*_t*ii(Et*4),Te(X,ct,nt)+(re+Ye+Fe)*Mt,x===0?1:x<=l?.54:x<6?.11:.028,3,Ge,x<=l?1:0)}));g(V,0,(x,N)=>x<l?"band":x<l+3?"waist":x>M-4||N===0||N===_-1?"rise":"hip");const U=(x,N="seam",k=!1)=>p.push({ids:x,type:N,closed:k});U(V[0],"edge",!0),U(V[l],"rib",!0);for(const x of[0,24])U(V.slice(l).map(N=>N[x]));const xt=V[M][24],ht=V[M][0],ut=[xt,...sr(d-25,x=>{const N=(x+1)/(d-24),k=Te(r[xt*3+2],r[ht*3+2],N);return m(0,S-(N>.5?G:3.65)*(1-2*N)**2,k,.085,3,.74)}),ht];for(let x=1;x<ut.length;x++)a.push([ut[x-1],ut[x],"seam"]),x>1&&a.push([ut[x-2],ut[x],"bend"]);const[mt]=e.leg(101),[yt]=e.leg(136),ft=[];for(const x of[-1,1]){const N=[...sr(25,W=>V[M][(_+x*W)%_]),...ut.slice(1,-1)],k=[N];for(let W=1;W<=y;W++){const Y=W/y,_t=Me((Y-.05)/.37);k.push(sr(d,Z=>{const nt=(Z-12)*ir*2/d,Et=nr(nt),st=-ii(nt),Mt=x*.34,bt=fr(104,Te(S,C,.55)),Pt=W<=13?Te(S,bt,W/13):W<y?Te(bt,C-1.95,(W-13)/(y-14)):C,Tt=N[Z]*3,zt=Me(W/5),Ut=Pt+(-r[Tt+1]-S)*(1-zt)+(.11*ii(3*nt+x)+.04*nr(7*nt))*Y-I*Me((Y-.8)/.2)*de(0,st)**2,[Yt,X,At,ct]=e.leg(Ut),vt=W<=13?Te(n.thigh,n.knee,Me(W/13)):Te(n.knee,n.opening,(W-13)/(y-13)),Rt=aa((vt-2*ir*(At+ct)*.5+2)/18),Ct=rr(At+.82,vt*.151),Gt=rr(ct+.85,vt*.166),Jt=_t*Rt*.72,re=Te(Yt,Te(mt,yt,Me((Ut-92)/52)),Jt),Wt=Te(X,.62-.86*Me((Ut-93)/42),Jt*(1-Me((Ut-136)/10))),he=rr(re,Ct+.86+.32*_t),xe=Et+.11*ii(5*Y+Mt)+x*.055,qe=Me((Y-.02)/.27)*hr(st)**20,Qe=ri((xe-.49)/.29)-.64*ri((xe+.48)/.32),Pe=(.35+.77*Rt)*Qe*(.54+.46*hr(st))*(1-.42*_t*(1-Rt)),tn=(Ut-104+Et*4.6+x*1.8)/4.85,Ye=(.33+.54*(1-Rt))*(.56+.44*de(0,-st))*ri(tn),Fe=ri((Y-.14-.045*Et+x*.021)/.071)*(.34+.45*Rt)*hr(st),Ge=de(0,st),mi=ri((C-Ut-8.7+3.95*Et-x*1.3)/3.65),Dn=J*(.73+.9*Ge)*mi*Me((Y-.62)/.17),Ln=B*(.33*qe+Pe+Fe+Ye+Dn),Un=de(.68,he+(Ct+Ln)*Et),os=Wt+(Gt+Ln)*st,yr=1-(1-fr(1,W/6))**2,cs=(1-.2*de(0,-Et)**3)*(1-(W===y-1?.14:0))*(1+.047*qe);return m(Te(r[Tt],x*Un,yr),Ut,Te(r[Tt+2],os,yr),.009+.046*(1-zt),4*x,cs)}))}g(k,x,W=>W<6?"thigh":W===6||W===7?"inseam":W<17?"knee":W<y-4?"inseam":"opening"),U(k[y-1],"seam",!0),U(k[y],"edge",!0),U([...V.slice(l).map(W=>W[x>0?12:36]),...k.slice(1).map(W=>W[12])]),U(k.map(W=>W[30])),ft.push(k)}const D={band:V[2][0],waist:V[0][3],hip:V[10][5],rise:V[14][0],thigh:ft[1][4][3],knee:ft[1][13][3],inseam:ft[1][20][34],opening:ft[1][y][3]};return{kind:"pants",rest:new Float32Array(r),pins:new Float32Array(s),regions:new Int8Array(o),links:a,tri:new Uint16Array(c),fields:f,tone:h,rib:u,seat:V,legs:ft,paths:p,anchors:D,sleeves:[],torso:V,hood:[]}}function Ap(i,t){return i.kind==="pants"?Ud(i,t):Ld(i,t)}function Id(i,t){const e=Uint32Array.from({length:t},(g,_)=>_),n=Math.max(0,2*t-1),r=new Float64Array(6*n),s=new Int32Array(n),o=new Int32Array(n),a=new Int32Array(n);let c=0;const f=(g,_)=>i[g*6+_]+i[g*6+_+3];function p(g,_,d,l){let E=g,M=_-1;for(;E<M;){const y=f(e[E+M>>>1],l);let R=E,w=M;for(;R<=w;){for(;f(e[R],l)<y;)R++;for(;f(e[w],l)>y;)w--;if(R<=w){const T=e[R];e[R++]=e[w],e[w--]=T}}if(d<=w)M=w;else if(d>=R)E=R;else break}}function h(g,_){const d=c++;if(_-g===1)a[d]=o[d]=e[g];else{o[d]=-1;let l=0,E=-1;for(let y=0;y<3;y++){let R=1/0,w=-1/0;for(let T=g;T<_;T++){const A=f(e[T],y);R=Math.min(R,A),w=Math.max(w,A)}w-R>E&&(l=y,E=w-R)}const M=g+_>>>1;p(g,_,M,l),h(g,M),h(M,_),a[d]=Math.min(a[d+1],a[s[d+1]])}s[d]=c}function u(){!c&&t&&h(0,t);for(let g=c-1;g>=0;g--){const _=g*6,d=o[g];if(d>=0)for(let l=0;l<6;l++)r[_+l]=i[d*6+l];else{const l=_+6,E=s[g+1]*6;for(let M=0;M<3;M++)r[_+M]=Math.min(r[l+M],r[E+M]),r[_+3+M]=Math.max(r[l+3+M],r[E+3+M])}}}function m(g,_,d,l,E=t,M=0){const y=g[_],R=g[_+1],w=g[_+2],T=g[_+3]+M,A=g[_+4]+M,S=g[_+5]+M;for(let v=0;v<c;){const b=6*v;if(a[v]>=E||r[b]>T||r[b+1]>A||r[b+2]>S||r[b+3]+M<y||r[b+4]+M<R||r[b+5]+M<w){v=s[v];continue}const L=o[v++];if(L>=0&&l(d,L)===!1)return!1}return!0}return{refit:u,visit:m}}const{abs:Vt,min:Ni,max:bn,sqrt:Fd}=Math;function Xn(i,t,e,n,r,s=!1){const o=3*e,a=3*n,c=3*r,f=t[o]-t[a],p=t[o+1]-t[a+1],h=t[o+2]-t[a+2],u=t[c]-t[a],m=t[c+1]-t[a+1],g=t[c+2]-t[a+2],_=i[o]-i[a]-f,d=i[o+1]-i[a+1]-p,l=i[o+2]-i[a+2]-h,E=i[c]-i[a]-u,M=i[c+1]-i[a+1]-m,y=i[c+2]-i[a+2]-g,R=p*g-h*m,w=h*u-f*g,T=f*m-p*u,A=d*g-l*m+p*y-h*M,S=l*u-_*g+h*E-f*y,v=_*m-d*u+f*M-p*E,b=d*y-l*M,L=l*E-_*y,C=_*M-d*E,I=bn(Vt(R),Vt(A),Vt(b)),O=bn(Vt(w),Vt(S),Vt(L)),F=bn(Vt(T),Vt(v),Vt(C)),B=bn(I,O,F);function z($){if(!($>0&&$<=1.000000001))return 2;const tt=f+_*$,it=p+d*$,pt=h+l*$,dt=u+E*$,V=m+M*$,U=g+y*$,xt=dt*dt+V*V+U*U,ht=128*Number.EPSILON*bn(1,Vt(t[o]),Vt(t[o+1]),Vt(t[o+2]),Vt(f),Vt(p),Vt(h),Vt(u),Vt(m),Vt(g),$*Vt(_),$*Vt(d),$*Vt(l),$*Vt(E),$*Vt(M),$*Vt(y));if(xt<=ht*ht)return s||tt*tt+it*it+pt*pt<=ht*ht?Ni(1,$):2;const ut=(tt*dt+it*V+pt*U)/xt;return!s&&(ut<-1e-8||ut>1.00000001)?2:(tt-ut*dt)**2+(it-ut*V)**2+(pt-ut*U)**2<=(ht*(1+Vt(ut)))**2?Ni(1,$):2}const G=bn(Vt(f),Vt(p),Vt(h),Vt(u),Vt(m),Vt(g),Vt(_),Vt(d),Vt(l),Vt(E),Vt(M),Vt(y)),J=64*Number.EPSILON*G*bn(G,Vt(t[o]),Vt(t[o+1]),Vt(t[o+2]),Vt(i[o]),Vt(i[o+1]),Vt(i[o+2]));if(B===0||!s&&B<=J){let $=function(it,pt,dt,V,U,xt){const ht=V*V+U*U+xt*xt;return ht?z(-(it*V+pt*U+dt*xt)/ht):2};if(s)return 2;const tt=Ni($(f,p,h,_,d,l),$(f-u,p-m,h-g,_-E,d-M,l-y));if(B===0||tt<=1)return tt}const rt=B===I?b:B===O?L:C,gt=B===I?A:B===O?S:v,St=B===I?R:B===O?w:T;if(Vt(St)>Vt(rt)+Vt(gt)+B*1e-10)return 2;if(Vt(rt)<1e-13*B)return Vt(gt)<1e-13*B?2:z(-St/gt);const q=gt*gt-4*rt*St,Q=Vt(q)<=bn(1e-13*B,8*J)*B;if(q<0&&!Q)return 2;const et=-.5*(gt+(gt<0?-1:1)*Fd(bn(0,q))),H=Ni(z(et/rt),z(St/et));return Q&&H>1?z(-gt/(2*rt)):H}function _o(i,t,e,n,r,s,o){return o?Ni(Xn(i,t,e,r,s),Xn(i,t,n,r,s),Xn(i,t,r,e,n),Xn(i,t,s,e,n)):Ni(Xn(i,t,e,n,r),Xn(i,t,e,r,s),Xn(i,t,e,s,n))}const{abs:It,min:ar,max:an,sqrt:or}=Math;function kn(i,t,e,n,r,s,o,a,c){return i*(r*c-s*a)-t*(n*c-s*o)+e*(n*a-r*o)}function go(i,t,e,n,r,s,o,a,c,f,p,h,u,m){let g,_;if(It(f)>=It(p)&&It(f)>=It(h)){if(f===0)return!1;g=(t*c-e*a)/f,_=(r*e-s*t)/f}else It(p)>=It(h)?(g=(e*o-i*c)/p,_=(s*i-n*e)/p):(g=(i*a-t*o)/h,_=(n*t-r*i)/h);if(!(_>=-1e-7&&_<=1.0000001))return!1;if(u){if(!(g<=1e-7&&g>=-1.0000001))return!1;m[0]=1+g,m[1]=-g,m[2]=_-1,m[3]=-_}else{if(!(g>=-1e-7&&g+_<=1.0000001))return!1;m[0]=1,m[1]=g+_-1,m[2]=-g,m[3]=-_}return!0}function Nd(i){const t=new Int32Array(4),e=new Float64Array(4),n=new Float64Array(4);function r(o,a,c,f,p,h,u,m,g,_,d){t[0]=c,t[1]=f,t[2]=p,t[3]=h;const l=d/or(m*m+g*g+_*_);m*=l,g*=l,_*=l;let E=0,M=0;for(let R=0;R<4;R++){const w=t[R],T=3*w,A=e[R];E+=A*A*a[w],M+=A*(o[T]*m+o[T+1]*g+o[T+2]*_)}if(E<1e-10||M>=u)return!1;let y=0;for(let R=0;R<4;R++)y=an(y,It(e[R])*a[t[R]]);y>4*E&&(E=y/4);for(let R=0;R<4;R++){const w=t[R],T=3*w,A=a[w]*e[R]*(u-M)/E;o[T]+=m*A,o[T+1]+=g*A,o[T+2]+=_*A}return!0}function s(o,a,c,f,p,h,u,m,g,_=!1){s.initial=!1;const d=3*f,l=3*p,E=3*h,M=3*u,y=m?E:l,R=m?l:E,w=m?d:l,T=a[d]-a[y],A=a[d+1]-a[y+1],S=a[d+2]-a[y+2],v=a[R]-a[w],b=a[R+1]-a[w+1],L=a[R+2]-a[w+2],C=a[M]-a[y],I=a[M+1]-a[y+1],O=a[M+2]-a[y+2],F=o[d]-o[y]-T,B=o[d+1]-o[y+1]-A,z=o[d+2]-o[y+2]-S,G=o[R]-o[w]-v,J=o[R+1]-o[w+1]-b,rt=o[R+2]-o[w+2]-L,gt=o[M]-o[y]-C,St=o[M+1]-o[y+1]-I,q=o[M+2]-o[y+2]-O,Q=kn(T,A,S,v,b,L,C,I,O),et=kn(F,B,z,v,b,L,C,I,O)+kn(T,A,S,G,J,rt,C,I,O)+kn(T,A,S,v,b,L,gt,St,q),H=kn(F,B,z,G,J,rt,C,I,O)+kn(F,B,z,v,b,L,gt,St,q)+kn(T,A,S,G,J,rt,gt,St,q),$=kn(F,B,z,G,J,rt,gt,St,q),tt=an(It(T),It(A),It(S),It(v),It(b),It(L),It(C),It(I),It(O),It(F),It(B),It(z),It(G),It(J),It(rt),It(gt),It(St),It(q),1e-8),it=an(tt,It(a[d]),It(a[d+1]),It(a[d+2]),It(o[d]),It(o[d+1]),It(o[d+2])),pt=an(1e-17,96*Number.EPSILON*it*tt*tt);if(It(Q)>It(et)+It(H)+It($)+pt)return!1;if((_||i)&&It(Q)<=pt){const mt=b*O-L*I,yt=L*C-v*O,ft=v*I-b*C;if(It(Q)<=an(It(mt),It(yt),It(ft))*32*Number.EPSILON*it&&(s.initial=go(T,A,S,v,b,L,C,I,O,mt,yt,ft,m,e)),s.initial&&i){const D=i(a,f,p,h,u,mt,yt,ft,m),x=It(et)>pt?et:It(H)>pt?H:$;if(D*x<0){if(_)return 0;if(r(o,c,f,p,h,u,g,mt,yt,ft,D))return!0}}}let dt=2;if(an(It(Q),It(et),It(H),It($))<=pt&&(dt=_o(o,a,f,p,h,u,m),!(Q||et||H||$)&&dt>1))return!1;let V=1;n[0]=0;const U=H*H-3*$*et;if($===0){if(H!==0){const mt=-et/(2*H);mt>0&&mt<1&&(n[V++]=mt)}}else if(U>0){const mt=-H-(H<0?-1:1)*or(U),yt=mt/(3*$),ft=et/mt;ar(yt,ft)>0&&ar(yt,ft)<1&&(n[V++]=ar(yt,ft)),an(yt,ft)>0&&an(yt,ft)<1&&(n[V++]=an(yt,ft))}n[V++]=1;let xt=Q;for(let mt=1;mt<V;mt++){let yt=n[mt-1],ft=n[mt];const D=xt;if(xt=(($*ft+H)*ft+et)*ft+Q,It(xt)<=16*Number.EPSILON*(((It($)*ft+It(H))*ft+It(et))*ft+It(Q))&&(xt=0),D===0)continue;const x=D>0&&xt>0||D<0&&xt<0;if(x&&(mt===V-1||It(xt)>pt||an(It(Q),It(et),It(H),It($))<=pt))continue;let N=D,k=x?0:xt;for(let X=0;k!==0&&X<(_?36:25);X++){const At=(yt+ft)*.5,ct=(($*At+H)*At+et)*At+Q;if(ct===0){yt=ft=At;break}ct>0==D>0?(yt=At,N=ct):(ft=At,k=ct)}const W=yt+(ft-yt)*(N/(N-k));if(!(W>0&&W<=1))continue;if(W>=dt)break;const Y=T+W*F,_t=A+W*B,Z=S+W*z,nt=v+W*G,Et=b+W*J,st=L+W*rt,Mt=C+W*gt,bt=I+W*St,Pt=O+W*q;let Tt=Et*Pt-st*bt,zt=st*Mt-nt*Pt,Ut=nt*bt-Et*Mt;const Yt=Tt*Tt+zt*zt+Ut*Ut;if(!Yt){m&&(dt=ar(dt,_o(o,a,f,p,h,u,!0)));continue}if(!(x&&It(Y*Tt+_t*zt+Z*Ut)>ar(1e-8,32*Number.EPSILON*it)*or(Yt))&&go(Y,_t,Z,nt,Et,st,Mt,bt,Pt,Tt,zt,Ut,m,e)&&!(m&&Yt<1e-18*(nt*nt+Et*Et+st*st)*(Mt*Mt+bt*bt+Pt*Pt)&&an(It(_t*st-Z*Et),It(Z*nt-Y*st),It(Y*Et-_t*nt))>1.000001*or(Yt)+128*Number.EPSILON*it*or(nt*nt+Et*Et+st*st))){if(_)return W;if(r(o,c,f,p,h,u,g,Tt,zt,Ut,D<0?-1:1))return!0}}if(dt>1)return!1;if(_)return dt;const ht=dt*.975;let ut=!1;for(const mt of[f,p,h,u])if(c[mt])for(let yt=3*mt;yt<3*mt+3;yt++)o[yt]!==a[yt]&&(ut=!0),o[yt]=a[yt]+(o[yt]-a[yt])*ht;return ut}return s}const{min:Jo,max:vo,abs:Xs}=Math;function Od(i,t){const e=new Int32Array(t).fill(-1),n=new Int32Array(i.length);for(let r=0;r<i.length;r++){const s=i[r];n[r]=e[s],e[s]=r}return function(s,o,a,c,f,p,h,u,m){let g=0,_=0;const d=1e-9*vo(Xs(p),Xs(h),Xs(u));for(let l=0;l<=+m;l++){const E=l?c:o,M=l?f:a,y=3*E;for(let R=e[E];R!==-1;R=n[R]){const w=R%3,T=i[R+(w===2?-2:1)],A=i[R+(w===0?2:-1)];if(!(m&&T!==M&&A!==M))for(let S=0;S<(m?1:2);S++){const v=3*(S||m&&T===M?A:T),b=((s[v]-s[y])*p+(s[v+1]-s[y+1])*h+(s[v+2]-s[y+2])*u)*(l?-1:1);g=Jo(g,b),_=vo(_,b)}}}return+(_>d)-+(g<-d)}}function Bd(i,t,e,n,r){const s=3*e,o=3*n,a=3*r,c=t[o]-t[s],f=t[o+1]-t[s+1],p=t[o+2]-t[s+2],h=t[a]-t[s],u=t[a+1]-t[s+1],m=t[a+2]-t[s+2],g=f*m-p*u,_=p*h-c*m,d=c*u-f*h,l=i[o]-i[s],E=i[o+1]-i[s+1],M=i[o+2]-i[s+2],y=i[a]-i[s],R=i[a+1]-i[s+1],w=i[a+2]-i[s+2],T=g*(f*w-p*R+E*m-M*u)+_*(p*y-c*w+M*h-l*m)+d*(c*R-f*y+l*u-E*h),A=g*(E*w-M*R)+_*(M*y-l*w)+d*(l*R-E*y);return T>0&&A>0?2:Xn(i,t,e,n,r,!0)}function zd(i){const t=i.length,e=new Int32Array(t),n=new Float64Array(t),r=new Float64Array(4*t);function s(p){for(;e[p]!==p;)e[p]=e[e[p]],p=e[p];return p}function o(){e.fill(-1)}function a(p){return e[p]<0&&(e[p]=p,n[p]=1),s(p)}function c(p,h,u,m,g){const _=a(p),d=a(h),l=a(u),E=a(m);e[d]=e[l]=e[E]=_,n[_]=Jo(g,n[_],n[d],n[l],n[E])}function f(p,h,u){r.fill(0);for(let m=0;m<t;m++)if(e[m]>=0){const g=s(m)*4,_=3*m;if(i[m]){if(r[g+3]>=0){const d=1/i[m];for(let l=0;l<3;l++)r[g+l]+=(p[_+l]-h[_+l])*d;r[g+3]+=d}}else{for(let d=0;d<3;d++)r[g+d]=p[_+d]-h[_+d];r[g+3]=-1}}for(let m=0;m<t;m++)if(e[m]>=0&&i[m]){const g=s(m),_=4*g,d=3*m,l=u>=5?0:n[g]*.93,E=r[_+3]<0?1:u>=7?0:1/r[_+3];for(let M=0;M<3;M++){const y=p[d+M]-h[d+M];p[d+M]=h[d+M]+l*y+(1-l)*r[_+M]*E}}}return{clear:o,limit:c,apply:f}}const{min:Ae,max:fe,sqrt:qs,abs:Xr}=Math;function oa(i,t){if(i[2]!=="seam")return!1;const e=3*i[0],n=3*i[1];return(i[3]??(t?Math.hypot(t[e]-t[n],t[e+1]-t[n+1],t[e+2]-t[n+2]):1/0))<1e-5}function Gd(i,t){var e,n,r;if(((e=i.tri)==null?void 0:e.length)!==((n=t.tri)==null?void 0:n.length))return!1;if(!((r=i.tri)!=null&&r.length))return!0;if(i.tri!==t.tri){for(let s=0;s<i.tri.length;s++)if(i.tri[s]!==t.tri[s])return!1}if(i.links.length!==t.links.length)return!1;for(let s=0;s<i.links.length;s++){const o=i.links[s],a=t.links[s];if(!(o[2]!=="seam"&&a[2]!=="seam")&&(oa(o,i.rest)!==oa(a,t.rest)||o[0]!==a[0]||o[1]!==a[1]))return!1}return!0}function Vd(i,t){const e=i.tri;if(e.length%3)throw new RangeError("Incomplete triangle");const n=[],r=[],s=[],o=new Set,a=Int32Array.from({length:t},(h,u)=>u);function c(h){for(;a[h]!==h;)a[h]=a[a[h]],h=a[h];return h}for(const h of i.links)oa(h,i.rest)&&(a[c(h[0])]=c(h[1]));for(let h=0;h<t;h++)a[h]=c(h);const f=new Uint8Array(t),p=[];for(let h=0;h<e.length;){const u=h;if(h+5<e.length){let _=0;for(let d=3;d<6;d++)_+=+(e[h+d]===e[h]||e[h+d]===e[h+1]||e[h+d]===e[h+2]);_===2&&(h+=3)}h+=3;const m=r.length,g=s.length;for(let _=u;_<h;_+=3)for(let d=0;d<3;d++){const l=e[_+d],E=e[_+(d+1)%3];if(!(Number.isInteger(l)&&l>=0&&l<t))throw new RangeError("Invalid triangle index");f[l]||(f[l]=1,r.push(l));const M=Ae(l,E)*t+fe(l,E);o.has(M)||(o.add(M),s.push(l,E)),n.push(l)}p.push(u,h,m,r.length,g,s.length)}for(let h=0;h<t;h++)f[h]||(p.push(e.length,e.length,r.length,r.length+1,s.length,s.length),r.push(h));return{faces:Int32Array.from(n),points:Int32Array.from(r),edges:Int32Array.from(s),tiles:Int32Array.from(p),group:a}}function qr(i){let t=new Int32Array(i),e=0;return{clear(){e=0},add(n,r,s,o){if(e+4>t.length){const a=new Int32Array(t.length*2);a.set(t),t=a}t[e++]=n,t[e++]=r,t[e++]=s,t[e++]=o},get size(){return e},get ids(){return t}}}function Hd(i,t){const{tiles:e,points:n,edges:r,faces:s,group:o}=Vd(i,t),a=new Float64Array(6*t),c=new Float64Array(3*r.length),f=new Float64Array(e.length),p=Id(f,e.length/6),h=[qr(4*t),qr(16*t)],u=[qr(2*t),qr(8*t)],m=new Uint8Array(t),g=new Uint8Array(e.length/6),_=a.slice();let d,l,E=!1,M=!1,y=0;function R(A,S){for(let v=e[A+2];v<e[A+3];v++){const b=n[v],L=6*b,C=o[b],I=a[L]-y,O=a[L+1]-y,F=a[L+2]-y,B=a[L+3]+y,z=a[L+4]+y,G=a[L+5]+y;for(let J=e[S];J<e[S+1];J+=3){const rt=s[J],gt=s[J+1],St=s[J+2];if(C===o[rt]||C===o[gt]||C===o[St])continue;const q=6*rt,Q=6*gt,et=6*St;B<Ae(a[q],a[Q],a[et])||I>fe(a[q+3],a[Q+3],a[et+3])||z<Ae(a[q+1],a[Q+1],a[et+1])||O>fe(a[q+4],a[Q+4],a[et+4])||G<Ae(a[q+2],a[Q+2],a[et+2])||F>fe(a[q+5],a[Q+5],a[et+5])||d.add(b,rt,gt,St)}}}function w(A,S){if(E&&A<S&&g[S])return;const v=A*6,b=S*6;R(v,b),v!==b&&R(b,v);for(let L=e[v+4];L<e[v+5];L+=2){const C=r[L],I=r[L+1],O=3*L,F=o[C],B=o[I],z=c[O]-y,G=c[O+1]-y,J=c[O+2]-y,rt=c[O+3]+y,gt=c[O+4]+y,St=c[O+5]+y;for(let q=e[b+4];q<(v===b?L:e[b+5]);q+=2){const Q=3*q;if(c[Q]>rt||c[Q+3]<z||c[Q+1]>gt||c[Q+4]<G||c[Q+2]>St||c[Q+5]<J)continue;const et=r[q],H=r[q+1];F===o[et]||F===o[H]||B===o[et]||B===o[H]||l.add(C,I,et,H)}}}function T(A,S,v){const b=(y-v)*.5;if(E){let C=0;for(;C<A.length;C++){const I=C+C-C%3,O=Ae(A[C],S[C]),F=fe(A[C],S[C]);if(O<a[I]-b||F>a[I+3]+b||!m[C/3|0]&&(O<_[I]-b||F>_[I+3]+b))break}if(C===A.length)return!1}if(E=!1,M){let C=0;for(let I=0;I<t;I++){const O=I*3,F=O*2;let B=0;for(;B<3&&!(fe(A[O+B],S[O+B])>_[F+B+3]+b||Ae(A[O+B],S[O+B])<_[F+B]-b);B++);if(m[I]=+(B<3),C+=m[I],C>.21*t)break}if(!C)return!1;E=C<=.21*t}M=!0,E||(y=v+.26);const L=E?u:h;d=L[0],l=L[1],d.clear(),l.clear();for(let C=0;C<A.length;C++){const I=C+C-C%3;a[I]=Ae(A[C],S[C]),a[I+3]=fe(A[C],S[C])}E||_.set(a);for(let C=0;C<r.length;C+=2){const I=6*r[C],O=6*r[C+1],F=3*C;for(let B=0;B<3;B++)c[F+B]=Ae(a[I+B],a[O+B]),c[F+B+3]=fe(a[I+3+B],a[O+3+B])}for(let C=0;C<e.length;C+=6){const I=e[C],O=e[C+1];if(E){let F=I===O?m[n[e[C+2]]]:0;for(let B=I;B<O;B++)F|=m[s[B]];g[C/6]=F}for(let F=0;F<3;F++){let B=1/0,z=-1/0;for(let G=I;G<O;G++){const J=6*s[G]+F;B=Ae(B,a[J]),z=fe(z,a[J+3])}if(I===O){const G=6*n[e[C+2]]+F;B=a[G],z=a[G+3]}f[C+F]=B,f[C+3+F]=z}}p.refit();for(let C=0;C<e.length;C+=6)(!E||g[C/6])&&p.visit(f,C,C/6,w,E?g.length:C/6+1,y);return!0}return{update:T,base:h,extra:u,moved:m,get partial(){return E}}}function Qo(){return{candidatePairs:0,faceContacts:0,edgeContacts:0,swept:0,refits:0,limited:0,rejected:0}}function xo(i,t){const e=Hd(i,t.length),n=Nd(Od(i.tri,t.length)),r=Qo(),s=[new Uint8Array(t.length),new Uint8Array(t.length)],o=zd(t);let a=s[0];function c(){r.candidatePairs=r.faceContacts=r.edgeContacts=r.swept=r.refits=r.limited=r.rejected=0}let f=0;function p(u,m,g,_,d,l,E,M,y,R){const w=d*3,T=l*3,A=E*3,S=M*3,v=y?w:A;let b=!0;for(let L=0;L<3;L++){const C=y?Ae(u[w+L],u[T+L],m[w+L],m[T+L]):Ae(u[w+L],m[w+L]),I=y?fe(u[w+L],u[T+L],m[w+L],m[T+L]):fe(u[w+L],m[w+L]),O=y?Ae(u[A+L],u[S+L],m[A+L],m[S+L]):Ae(u[T+L],u[A+L],u[S+L],m[T+L],m[A+L],m[S+L]),F=y?fe(u[A+L],u[S+L],m[A+L],m[S+L]):fe(u[T+L],u[A+L],u[S+L],m[T+L],m[A+L],m[S+L]);if(C>F+_||O>I+_)return;(C>F||O>I)&&(b=!1)}if(R){if(!b)return;const L=n(u,m,t,d,l,E,M,y,_,!0);if(L===!1||!(t[d]||t[l]||t[E]||t[M]))return;o.limit(d,l,E,M,L),f=fe(f,_),r.limited++}else if(b&&n(u,m,t,d,l,E,M,y,_))r.swept++,f=fe(f,_);else{const L=u[T]-u[v],C=u[T+1]-u[v+1],I=u[T+2]-u[v+2],O=u[S]-u[A],F=u[S+1]-u[A+1],B=u[S+2]-u[A+2],z=u[w]-u[A],G=u[w+1]-u[A+1],J=u[w+2]-u[A+2],rt=L*L+C*C+I*I,gt=O*O+F*F+B*B,St=L*O+C*F+I*B,q=z*L+G*C+J*I,Q=z*O+G*F+J*B,et=rt*gt-St*St;let H,$,tt,it;if(y){if(Ae(rt,gt)<1e-12)return;let N=et>1e-12?Ae(1,fe(0,(St*Q-gt*q)/et)):0;const k=Ae(1,fe(0,(Q+N*St)/gt));N=Ae(1,fe(0,(St*k-q)/rt)),H=1-N,$=N,tt=k-1,it=-k}else if(et<1e-12||($=(Q*St-gt*q)/et,it=(q*St-rt*Q)/et,H=1,tt=-1-$-it,fe($,tt,it)>1e-6))return;let pt=u[w]*H+u[T]*$+u[A]*tt+u[S]*it,dt=u[w+1]*H+u[T+1]*$+u[A+1]*tt+u[S+1]*it,V=u[w+2]*H+u[T+2]*$+u[A+2]*tt+u[S+2]*it;const U=pt*pt+dt*dt+V*V;if(U>=_*_)return;const xt=qs(U);if(xt<1e-8){pt=m[w]*H+m[T]*$+m[A]*tt+m[S]*it,dt=m[w+1]*H+m[T+1]*$+m[A+1]*tt+m[S+1]*it,V=m[w+2]*H+m[T+2]*$+m[A+2]*tt+m[S+2]*it;let N=qs(pt*pt+dt*dt+V*V);if(N<1e-8&&(pt=C*B-I*F,dt=I*O-L*B,V=L*F-C*O,N=qs(pt*pt+dt*dt+V*V),N<1e-8))return;pt/=N,dt/=N,V/=N}else pt/=xt,dt/=xt,V/=xt;const ht=H*H*t[d]+$*$*t[l]+tt*tt*t[E]+it*it*t[M];if(ht<1e-9)return;const ut=fe(ht,.25*fe(Xr(H)*t[d],Xr($)*t[l],Xr(tt)*t[E],Xr(it)*t[M])),mt=(_-xt)/ut,yt=mt*H*t[d],ft=mt*$*t[l],D=mt*tt*t[E],x=mt*it*t[M];u[w]+=pt*yt,u[w+1]+=dt*yt,u[w+2]+=V*yt,u[T]+=pt*ft,u[T+1]+=dt*ft,u[T+2]+=V*ft,u[A]+=pt*D,u[A+1]+=dt*D,u[A+2]+=V*D,u[S]+=pt*x,u[S+1]+=dt*x,u[S+2]+=V*x,f=fe(f,_-xt)}a[d]=a[l]=a[E]=a[M]=1,g[d]=g[l]=g[E]=g[M]=1,y?r.edgeContacts++:r.faceContacts++}function h(u,m,g,_,d){let l=0;for(let E=0;E<18;E++){e.update(u,m,_)&&r.refits++;const{base:M,extra:y,moved:R,partial:w}=e;r.candidatePairs=(M[0].size+M[1].size+(w?y[0].size+y[1].size:0))/4;const T=E>=2?E:0,A=s[1-E%2];a=s[E%2],a.fill(0),o.clear(),f=0;for(let b=0;b<2;b++)for(let L=0;L<=+w;L++){const C=(L?y:M)[b],I=C.ids;for(let O=0;O<C.size;O+=4){const F=I[O],B=I[O+1],z=I[O+2],G=I[O+3];E&&!(A[F]|A[B]|A[z]|A[G])||w&&L!==(R[F]|R[B]|R[z]|R[G])||p(u,m,g,_,F,B,z,G,!!b,T)}}const S=i.tri;let v=!1;for(let b=0;b<S.length;b+=3){const L=S[b],C=S[b+1],I=S[b+2];if(E&&!(A[L]|A[C]|A[I]|a[L]|a[C]|a[I])||!(t[L]||t[C]||t[I]))continue;const O=Bd(u,m,L,C,I);O>1||(o.limit(L,C,I,I,O),a[L]=a[C]=a[I]=1,g[L]=g[C]=g[I]=1,r.limited++,v=!0,f=fe(f,_))}if(!f)return l;(T||v)&&o.apply(u,m,E),d&&d(a),l=fe(l,f)}return r.rejected++,u.set(m),!1}return{solve:h,stats:r,reset:c}}const{min:ci,max:fi,sqrt:je,exp:Ys,imul:$s,floor:li}=Math,Zs=(i,t,e)=>ci(e,fi(t,i)),kd=981,Wd={stretch:0,shear:1,bend:2,seam:3},Mo=[[.036,.49,3.7,545,10,.27,.54],[.112,1.3,12.9,434,8.1,.18,.43],[.057,.69,6.1,471,12,.38,.64],[.083,1.02,8.7,402,9.2,.31,.55],[.165,1.49,15.6,368,8.5,.24,.32],[.195,1.63,12.5,337,10.6,.34,.52],[.041,.73,6.4,490,9.7,.3,.41]];function So(i,t){if(!Number.isInteger(t)||t<1||i.rest.length!==3*t||i.pins&&i.pins.length!==t||i.regions&&i.regions.length!==t)throw new RangeError("Cloth vertex layout changed. Rebuild the solver.");for(let e=0;e<3*t;e++)if(!Number.isFinite(i.rest[e]))throw new RangeError("Invalid fit coordinate")}function yo(i){return{start:new Uint32Array(i),end:new Uint32Array(i),compliance:new Float32Array(i),lambda:new Float32Array(i),current:new Float32Array(i),goal:new Float32Array(i)}}function Ks(i,t,e){const n=i[t]-i[e],r=i[t+1]-i[e+1],s=i[t+2]-i[e+2];return je(n*n+r*r+s*s)}function js(i,t,e,n,r){const{start:s,end:o,current:a,compliance:c,lambda:f}=e,p=r?-1:1,h=r?-1:s.length;for(let u=r?s.length-1:0;u!==h;u+=p){const m=s[u],g=o[u],_=i[g]-i[m],d=i[g+1]-i[m+1],l=i[g+2]-i[m+2],E=je(_*_+d*d+l*l);if(E<1e-7)continue;const M=t[m/3],y=t[g/3],R=c[u]*n,w=(E-a[u]-R*f[u])/(M+y+R);f[u]+=w;const T=M*w/E,A=y*w/E;i[m]+=T*_,i[m+1]+=T*d,i[m+2]+=T*l,i[g]-=A*_,i[g+1]-=A*d,i[g+2]-=A*l}}function Xd(i){const t=1<<Math.ceil(Math.log2(fi(128,4*i))),e=t-1,n=new Int32Array(t),r=new Int32Array(i),s=(o,a,c)=>($s(o,73856093)^$s(a,19349663)^$s(c,83492791))&e;return function(a,c,f,p,h){n.fill(-1);const u=.5/h,m=h*h;for(let g=0,_=0;g<i;g++,_+=3){const d=a[_],l=a[_+1],E=a[_+2],M=f[g],y=li(d*u-.5),R=li(l*u-.5),w=li(E*u-.5);for(let A=0;A<8;A++){const S=s(y+(A&1),R+(A>>1&1),w+(A>>2));for(let v=n[S];v!==-1;v=r[v]){if(f[v]===M)continue;const b=3*v,L=c[g]+c[v];if(L<1e-7)continue;let C=a[b]-a[_],I=a[b+1]-a[_+1],O=a[b+2]-a[_+2];const F=C*C+I*I+O*O;if(F>=m)continue;const B=p[b]-p[_],z=p[b+1]-p[_+1],G=p[b+2]-p[_+2],J=B*B+z*z+G*G;if(J<=m*4)continue;let rt=je(F);rt<1e-5&&(C=B,I=z,O=G,rt=je(J));const gt=.86*(h-je(F))/(L*rt),St=c[g]*gt,q=c[v]*gt;a[_]-=St*C,a[_+1]-=St*I,a[_+2]-=St*O,a[b]+=q*C,a[b+1]+=q*I,a[b+2]+=q*O}}const T=s(li(a[_]*u),li(a[_+1]*u),li(a[_+2]*u));r[g]=n[T],n[T]=g}}}function wp(i,t,e={}){var et;const n=i.rest.length/3;So(i,n);const r=new Float32Array(i.rest),s=new Float32Array(3*n),o=new Float32Array(3*n),a=new Float32Array(3*n),c=r.slice(),f=r.slice(),p=new Float32Array(n),h=new Float32Array(n),u=new Int8Array(n),m=new Uint8Array(n),g=Xd(n),_=r.slice(),d=Qo();let l=(et=i.tri)!=null&&et.length?xo(i,p):null,E=yo(i.links.length),M=!1;const y=c.slice();let R=E.current.slice(),w=0,T=0,A=0,S=0,v=!1,b=-1,L=[],C=[0,0,0];function I(H,$){var ft,D;const tt=Mo[e.mat]||Mo[0],it=Zs(Number(e.weight)||360,125,600)/360,[pt,dt,V,U,xt,ht,ut]=tt,mt=[pt*it,dt*it,V*it,.0018];A=ut+.14*(it-1),w=xt/je(it),T=ht,S=U/je(it),f.set(H.rest),M=!1;for(let x=0;x<n;x++){const N=Zs(((ft=H.pins)==null?void 0:ft[x])||0,0,1);p[x]=1-N,h[x]=3100*N/fi(1e-4,1-N),u[x]=((D=H.regions)==null?void 0:D[x])??0,u[x]!==u[0]&&(M=!0)}const yt=E.start.length!==H.links.length;yt&&(E=yo(H.links.length),R=E.current.slice());for(let x=0;x<H.links.length;x++){const N=H.links[x],k=N[0],W=N[1],Y=Wd[N[2]];if(!(k>=0&&k<n&&W>=0&&W<n&&Number.isInteger(k)&&Number.isInteger(W)&&Number.isInteger(Y)))throw new RangeError("Invalid cloth link");const _t=k*3,Z=W*3,nt=N[3]??Ks(f,_t,Z);if(!Number.isFinite(nt)||nt<0)throw new RangeError("Invalid rest length");$?E.current[x]=nt:(yt||E.start[x]!==_t||E.end[x]!==Z)&&(E.current[x]=Ks(c,_t,Z)),E.start[x]=_t,E.end[x]=Z,E.goal[x]=nt,E.compliance[x]=mt[Y]}v=!$}function O(H,$=t,tt=e){var pt;So(H,n);let it=0;for(const dt of["chest","waist","hip"]){const V=($==null?void 0:$[dt])-(t==null?void 0:t[dt]);Number.isFinite(V)&&(it=fi(it,Math.abs(V)))}if(t=$,e=tt,I(H,!1),Gd(i,H)||(l=(pt=H.tri)!=null&&pt.length?xo(H,p):null),i=H,it>3){const dt=ci(.65,3/it);for(let V=0;V<r.length;V++)r[V]=f[V]+(r[V]-c[V])*dt,s[V]*=dt;c.set(f),E.current.set(E.goal),v=!1,rt(),l&&(l.reset(),l.solve(r,f,m,A*.3,rt)===!1&&(s.fill(0),rt()))}b>=0&&(L=F(b))}function F(H){const $=[];for(let tt=0;tt<n;tt++){if(!p[tt]||u[tt]!==u[H])continue;const it=Ks(f,3*tt,3*H)/10;it<1&&$.push(3*tt,p[tt]*(1-it*it)**2)}return $}function B(H,$){if($==null){b=-1,L=[];return}if(!(Number.isInteger(H)&&H>=0&&H<n))throw new RangeError("Invalid grab point");!Number.isFinite($[0])||!Number.isFinite($[1])||!Number.isFinite($[2])||(H!==b&&(L=F(H)),b=H,C[0]=$[0],C[1]=$[1],C[2]=$[2])}function z(H){const $=3*b;let tt=C[0]-c[$],it=C[1]-c[$+1],pt=C[2]-c[$+2];const dt=ci(1,15/(je(tt*tt+it*it+pt*pt)||1));tt=c[$]+dt*tt-r[$],it=c[$+1]+dt*it-r[$+1],pt=c[$+2]+dt*pt-r[$+2];const V=ci(1-Ys(-47*H),130*H/(je(tt*tt+it*it+pt*pt)||1));for(let U=0;U<L.length;U+=2){const xt=L[U],ht=L[U+1]*V;r[xt]+=ht*tt,r[xt+1]+=ht*it,r[xt+2]+=ht*pt}}const G=new Float32Array(3);function J(H,$,tt,it,pt){return G[0]=H,G[1]=$,G[2]=tt,t.project(G,0,it,pt)}function rt(H){if(t!=null&&t.project)for(let $=0,tt=0;$<n;$++,tt+=3){if(H&&!H[$])continue;const it=r[tt],pt=r[tt+1],dt=r[tt+2],V=u[$],U=t.shoulder?Zs((pt+11)*.25,0,1):0;if(!U){t.project(r,tt,V,A)&&(m[$]=1);continue}const xt=U*(V===2?.9:.74),ht=A+U*(V===2?.83:.75);r[tt+1]=pt-xt;const ut=t.project(r,tt,V,ht);if(r[tt+1]=pt,!ut||(m[$]=1,pt>3))continue;const mt=r[tt]-it,yt=r[tt+2]-dt,ft=pt-xt;let D=0,x=ci(3.5-ft,je(mt*mt+yt*yt)),N=mt*mt+yt*yt,k=r[tt],W=pt,Y=r[tt+2];const _t=.61803398875;let Z=x*(1-_t),nt=x*_t;J(it,ft+Z,dt,V,ht);let Et=(G[0]-it)**2+Z*Z+(G[2]-dt)**2;Et<N&&(N=Et,k=G[0],W=pt+Z,Y=G[2]),J(it,ft+nt,dt,V,ht);let st=(G[0]-it)**2+nt*nt+(G[2]-dt)**2;st<N&&(N=st,k=G[0],W=pt+nt,Y=G[2]);for(let Mt=0;Mt<22&&x-D>14e-5;Mt++){const bt=Et<st;bt?(x=nt,nt=Z,st=Et,Z=x-_t*(x-D)):(D=Z,Z=nt,Et=st,nt=D+_t*(x-D));const Pt=bt?Z:nt;J(it,ft+Pt,dt,V,ht);const Tt=(G[0]-it)**2+Pt*Pt+(G[2]-dt)**2;Tt<N&&(N=Tt,k=G[0],W=pt+Pt,Y=G[2]),bt?Et=Tt:st=Tt}r[tt]=k,r[tt+1]=W,r[tt+2]=Y}}function gt(H){const $=1-Ys(-26*H);let tt=0;for(let it=0,pt=0;it<n;it++,pt+=3){const dt=f[pt]-c[pt],V=f[pt+1]-c[pt+1],U=f[pt+2]-c[pt+2],xt=dt*dt+V*V+U*U;tt=fi(tt,xt);const ht=1-.31*p[it]/(1+xt/80),ut=xt<1e-7?1:$;r[pt]+=ht*ut*dt,r[pt+1]+=ht*ut*V,r[pt+2]+=ht*ut*U,c[pt]+=ut*dt,c[pt+1]+=ut*V,c[pt+2]+=ut*U}for(let it=0;it<E.current.length;it++){const pt=E.goal[it]-E.current[it];tt=fi(tt,pt*pt),E.current[it]+=pt*$}tt<1e-6&&(c.set(f),E.current.set(E.goal),v=!1)}function St(H,$=!1){l&&_.set(r);const tt=v&&l;tt&&(y.set(c),R.set(E.current)),v&&gt(H),a.set(r);const it=H*H,pt=Ys(-w*H),dt=1/(3600*it);for(let V=0,U=0;V<n;V++,U+=3){if(!p[V]){r[U]=c[U],r[U+1]=c[U+1],r[U+2]=c[U+2];continue}const xt=1/(1+it*(h[V]+S)),ht=1/(1+it*(h[V]+.38*S));r[U]=c[U]+(r[U]-c[U]+s[U]*H*pt)*ht,r[U+1]=c[U+1]+(r[U+1]-c[U+1]+s[U+1]*H*pt-kd*it)*xt,r[U+2]=c[U+2]+(r[U+2]-c[U+2]+s[U+2]*H*pt)*ht}if(m.fill(0),E.lambda.fill(0),b>=0&&z(H),js(r,p,E,dt,!1),js(r,p,E,dt,!0),rt(),M&&g(r,p,u,c,2*A),js(r,p,E,dt,!1),rt(),l&&l.solve(r,_,m,A*.3,rt)===!1){if(tt&&(c.set(y),E.current.set(R),v=!0),!$)St(H*.5,!0),St(H*.5,!0);else for(let V=0;V<s.length;V++)m[V/3|0]&&(s[V]*=.25);return}for(let V=0,U=0;V<n;V++,U+=3){const xt=r[U]-a[U],ht=r[U+1]-a[U+1],ut=r[U+2]-a[U+2],mt=je(xt*xt+ht*ht+ut*ut),yt=p[V]?(m[V]?1-T:1)*ci(1/H,175/(mt||1)):0;s[U]=xt*yt,s[U+1]=ht*yt,s[U+2]=ut*yt}}let q=.5;function Q(H=1/60){if(!Number.isFinite(H)||H<=0)return 0;l==null||l.reset(),q+=ci(2,H*60);const $=li(q);if(q-=$,!$)return 0;o.set(r);for(let it=0;it<$;it++)St(1/60);let tt=0;for(let it=0;it<r.length;it+=3){const pt=r[it]-o[it],dt=r[it+1]-o[it+1],V=r[it+2]-o[it+2];tt=fi(tt,pt*pt+dt*dt+V*V)}return je(tt)}return I(i,!0),rt(),{positions:r,step:Q,retarget:O,grab:B,get contactStats(){return(l==null?void 0:l.stats)??d}}}const{min:Cn,max:di,sin:qd,cos:Eo,PI:To,floor:Yd,sqrt:Js,abs:$d}=Math;function Zd(){const n=new Float32Array(1395),r=new Uint8Array(1395),s=new Int32Array(3*1395).fill(-1),o=[],a=[];let c=1395;function f(R,w,T){s[T]=c++,o.push(R),a.push(w)}for(let R=0;R<31;R++)for(let w=0;w<45;w++){const T=R*45+w;w+1<45&&f(T,T+1,T*3),R+1<31&&f(T,T+45,T*3+1),w+1<45&&R+1<31&&f(T+1,T+45,T*3+2)}const p=new Float32Array(c-1395),h=new Float32Array(1395*2),u=new Float32Array(1395),m=new Float32Array(c*3),g=[],_=[];for(let R=0;R<1395;R++)h[2*R]=R%45/2-11,h[2*R+1]=10+Yd(R/45)/2;function d(R,w,T,A,S,v){const b=r[R],L=r[w],C=r[T];if(b+L+C===3){_.push(R,w,T);return}!b&&!L&&!C||(g.length=0,b&&g.push(R),b!==L&&g.push(s[A]),L&&g.push(w),L!==C&&g.push(s[S]),C&&g.push(T),C!==b&&g.push(s[v]),_.push(g[0],g[1],g[2]),g.length===4&&_.push(g[0],g[2],g[3]))}let l,E;function M(R,w){if(R===l&&w===E)return!1;l=R,E=w,_.length=0;for(let T=0;T<1395;T++){const A=h[2*T+1],S=h[2*T],v=di(0,Cn(1,1-(24.94-A)/w)),b=Cn(1,v/.69),L=R*(.58+.42*b*(.42+.58*b)),C=Cn(A-(24.94-w),24.94-A,L-$d(S));n[T]=C,r[T]=+(C>0);const I=S/L;u[T]=.33+qd(To*v)*(.53+.096*Eo(I*To)+.1*Eo(I*7));const O=.79+.21*Cn(1,di(0,C/.38));m.fill(O,3*T,3*T+3)}for(let T=0;T<o.length;T++){const A=o[T],S=a[T],v=n[A],b=n[S];p[T]=r[A]===r[S]?.5:di(.003,Cn(.997,v/(v-b))),m.fill(.79,(1395+T)*3,(1395+T+1)*3)}for(let T=0;T+1<31;T++)for(let A=0;A+1<45;A++){const S=T*45+A,v=S+1,b=S+45;d(S,b,v,3*S+1,3*S+2,3*S),d(v,b,b+1,3*S+2,3*b,3*v+1)}return!0}function y(R,w){for(let T=0;T<1395;T++)w(R,3*T,h[T*2+1],h[T*2],u[T]);for(let T=0;T<p.length;T++){const A=3*o[T],S=3*a[T],v=3*(1395+T),b=p[T];R[v]=R[A]+b*(R[S]-R[A]),R[v+1]=R[A+1]+b*(R[S+1]-R[A+1]),R[v+2]=R[A+2]+b*(R[S+2]-R[A+2])}}return{ids:_,count:c,colors:m,render:y,resize:M}}function Kd(){const i=[],t=[],e=new Map;function n(s,o){const a=[];for(let c=0;c<s.length;c++){const[f,p]=s[c],[h,u]=s[(c+1)%s.length],m=o(f,p),g=o(h,u);m>=0&&a.push([f,p]),m*g<0&&a.push([f+(h-f)*m/(m-g),p+(u-p)*m/(m-g)])}return a}for(let s=0;s<3;s++){const o=7.9+.4*s;for(let a=7;a<=8;a++)for(let c=2;c<=3;c++)for(const f of[1,-1]){let p=[[2.68,o],[2.68,o+.24],[3.75-s*.33,o+.24],[4-s*.33,o]];for(const u of[m=>m-c,m=>c+1-m,(m,g)=>g-a,(m,g)=>a+1-g,(m,g)=>f*(a+c+1-g-m)])p=n(p,u);if(p.length<3)continue;const h=p.map(([u,m])=>{const g=Math.round(u*1e6)+"/"+Math.round(m*1e6);return e.has(g)||(e.set(g,i.length/2),i.push(u,m)),e.get(g)});for(let u=2;u<p.length;u++){const m=h[0],g=h[u-1],_=h[u];m!==g&&m!==_&&g!==_&&t.push(m,g,_)}}}function r(s,o){for(let a=0;a<i.length;a+=2)o(s,3*a/2,i[a+1],i[a],.11)}return{ids:t,count:i.length/2,render:r}}function jd({torso:i,tri:t}){var u,m,g;const e=new Uint8Array(i.length*48);for(let _=7;_<=25;_++)for(let d=-11;d<=11;d++){const l=i[_][(d+48)%48];l>=0&&(e[l]=1)}const n=[],r=Array.from(e,()=>[]);for(let _=0;_<t.length;_+=3){const d=t[_],l=t[_+1],E=t[_+2];if(!e[d]&&!e[l]&&!e[E])continue;const M=n.length;n.push(3*d,3*l,3*E),(u=r[d])==null||u.push(M),(m=r[l])==null||m.push(M),(g=r[E])==null||g.push(M)}const s=r.map((_,d)=>e[d]?{id:d*3,ring:_}:null).filter(Boolean),o=new Float32Array(n.length),a=new Float32Array(n.length),c=new Float32Array(e.length*3),f=new Float32Array(e.length*3),p=f.slice();function h(_,d){for(const{id:l,ring:E}of s){let M=_[l];for(const y of E)for(let R=y;R<y+3;R++)e[n[R]/3]&&(M=Cn(M,_[n[R]]*1.6+.02));d[l]=M}}return function(d,l){for(let E=0;E<n.length;E+=3){const M=n[E],y=n[E+1],R=n[E+2],w=d[y]-d[M],T=d[y+1]-d[M+1],A=d[y+2]-d[M+2],S=d[R]-d[M],v=d[R+1]-d[M+1],b=d[R+2]-d[M+2],L=T*b-A*v,C=A*S-w*b,I=w*v-T*S,O=Js(L*L+C*C+I*I),F=1/di(1e-12,O);o[E]=L*F,o[E+1]=C*F,o[E+2]=I*F,a[E]=O/Js(di(1e-12,w*w+T*T+A*A,S*S+v*v+b*b,(w-S)**2+(T-v)**2+(A-b)**2))}for(const{id:E,ring:M}of s){let S=function(v,b,L){const C=1/di(1e-12,Js(v*v+b*b+L*L));v*=C,b*=C,L*=C;let I=1;for(let O=0;O<M.length;O++){const F=M[O];if(I=Cn(I,o[F]*v+o[F+1]*b+o[F+2]*L),I<=T)return}y=v,R=b,w=L,T=I},y=0,R=0,w=0,T=-1/0,A=1/0;for(const v of M)A=Cn(A,a[v]);if(S(l[E],l[E+1],l[E+2]),T<.42)for(let v=0;v<M.length;v++){const b=M[v],L=o[b],C=o[b+1],I=o[b+2];for(let O=0;O<v;O++){const F=M[O],B=o[F],z=o[F+1],G=o[F+2];S(L+B,C+z,I+G);for(let J=0;J<O;J++){const rt=M[J],gt=o[rt]-L,St=o[rt+1]-C,q=o[rt+2]-I,Q=(z-C)*q-(G-I)*St,et=(G-I)*gt-(B-L)*q,H=(B-L)*St-(z-C)*gt,$=Q*L+et*C+H*I<0?-1:1;S(Q*$,et*$,H*$)}}}c[E]=y,c[E+1]=R,c[E+2]=w,f[E]=T<.015?0:Cn(1,.65*A*T*di(.12,T))}h(f,p),h(p,f);for(const{id:E}of s){const M=f[E];c[E]*=M,c[E+1]*=M,c[E+2]*=M}return c}}const{abs:es,min:dr,max:hi,sqrt:Qs,cos:as,sin:Vi,PI:_r,exp:Jd}=Math,Xe=i=>Jd(-i*i),Le=i=>(i=hi(0,dr(1,i)),i*i*(3-2*i)),_e=i=>.54*Xe(i+1.24)-Xe(i);function Qd(i,t,e){const n=i==="tee",r=i==="sweater",s=t*_r/24,o=Vi(s),a=as(s),c=Math.asin(o)*24/_r,f=es(c),p=_e((e-15.6+.93*f+.16*c*a-.05*(f-5)**2)/1.12)*Xe((f-5.8)/2.42),h=_e((e-19.2+.92*f-.88*o)/1.16)*Xe((f-6.7)/3),u=.59*Vi(.31*e+a)+.44*a,m=_e((c-3.44-u-.103*(e-17))/.86)*Xe((e-20.5)/7.4)+.91*_e((c+4.65+.17*(e-19)-.74*a)/1.04)*Xe((e-19.6)/6.8),g=n?.65*_e((c+1.1-.24*(e-21))/.85)*Xe((e-25)/5):_e((e-23.7+.3*c+.053*c*c-.67*a)/(r?1.08:1.38))*Xe((c-2.6)/4.8)+.87*_e((e-23.8-.17*c-.66*a)/.96)*Xe((c+5.7)/3.7),_=_e((e-19.6+1.26*a+.64*o)/1.34)*Xe((f-9)/3);return Le((e-5)/3)*Le(((n?29:26)-e)/2.6)*(((.38+.078*o)*p+(.39-.098*o)*h+(n?.74:.67)*m+.62*g)*Le((12-f)/4.8)+.35*_)}function tp(i,t,e,n){const r=(t-5)*_r/16,s=as(r),o=-Vi(r);if(i==="tee"){const p=_e((e-4.65+2.64*s+.36*n+.4*o)/1.12);return .24*o*o*p*Le(e/3)*Le((9-e)/2.5)}const a=_e((e-9.85+1.84*s-.52*o+.48*n)/1.01)+.69*_e((e-11.9-.92*s+.55*o+.27*n)/.93),c=_e((e-15.42-1.15*s+.61*o-.49*n)/.93),f=_e((s+.15-.074*e+.11*n)/.39)*Xe((e-5.8)/3.5);return Le((e-1)/3)*Le((18-e)/1.9)*((.29+.145*o)*a+.45*c+.32*f*o*o)}function ep(i,t){const e=i*_r/24,n=as(e),r=Vi(e),s=_e((es(r)-.57+.037*(t-7)+.05*r)/.134),o=_e((t-13.4+3.8*es(r)-.47*r)/1.12);return Le((t-3)/2.3)*Le((16-t)/3)*(.26*s*Xe((t-6.4)/3.6)+.27*o*n*n)}function np(i,t,e){const n=(i-12)*_r/18,r=as(n),s=-Vi(n),o=_e((t-3.2+1.48*r-.36*e)/1.03)*s*s,a=_e((r-.35+.12*Vi(t*.39+e))/.26)*Xe((t-15)/10)*s*s,c=_e((t-13.75-2.06*r+.41*e)/1.18)+.6*_e((t-11.7+.83*r-.43*s+.52*e)/1.08),f=_e((t-25.7+1.89*r-.31*e)/1.13)+.68*_e((t-23.4-1.54*r-.53*s)/1.34);return Le(t/2.7)*Le((29-t)/2.6)*(.36*o+.38*a+(.37-.17*s)*c+(.42+.14*s)*f)}function ip(i,t){const e=i.attributes.position.count,n=i.index.array,r=new vn,s=new Map,o=[],a=[],c=[],f=new Uint8Array(e),p=(_,d,l)=>{for(let E=d;E<l;E++)for(const M of _[E])M>=0&&(f[M]=1)};if(t.kind==="pants"){p(t.seat,4,16);for(const _ of t.legs)p(_,1,29)}else{p(t.torso,6,t.kind==="tee"?29:26);for(const _ of t.sleeves)p(_,1,t.kind==="tee"?9:18)}function h(_,d){if(!f[_]&&!f[d])return-1;const l=dr(_,d)*e+hi(_,d);if(s.has(l))return s.get(l);const E=e+o.length/2;return s.set(l,E),o.push(_,d),E}for(let _=0;_<n.length;_+=3){const d=n[_],l=n[_+1],E=n[_+2],M=h(d,l),y=h(l,E),R=h(d,E);for(M<0&&y<0&&R<0?a.push(d,l,E):M<0?a.push(E,R,y,R,d,l,R,l,y):y<0?a.push(d,M,R,M,l,E,M,E,R):R<0?a.push(l,y,M,y,E,d,y,d,M):a.push(d,M,R,M,l,y,R,y,E,M,y,R);c.length<a.length/3;)c.push(_/3)}const u=e+o.length/2;r.setIndex(a),r.userData.sourceFaces=new Uint32Array(c);for(const[_,d]of Object.entries(i.attributes)){const l=new Ie(new Float32Array(u*d.itemSize),d.itemSize);r.setAttribute(_,l.setUsage(35048))}const m=new Uint32Array(o);function g(_){const d=r.attributes[_],l=d.itemSize,E=d.array,M=i.attributes[_].array;E.set(M);for(let y=0,R=M.length;y<m.length;y+=2){const w=m[y]*l,T=m[y+1]*l;for(let A=0;A<l;A++)E[R++]=.5*(M[w+A]+M[T+A])}d.needsUpdate=!0}return{g:r,edges:m,interpolate:g,size:e,count:u}}function rp(i,t){const{g:e,edges:n,interpolate:r,size:s,count:o}=ip(t,i),{kind:a}=i,c=a==="pants",f=[],p=[],h=new Float32Array(3*o),u=new Int32Array(s*4),m=new Float32Array(6*s),g=new Float32Array(o),_=new Float32Array(o);function d(T,A,S=0){var L,C;const v=T[0].length,b=f.length;f.push({shape:A,n:v});for(let I=S;I<T.length;I++)for(let O=0;O<v;O++){const F=T[I][O];if(F<0)continue;p[F]={u:O,v:I,panel:b};const B=(z,G)=>u[F*4+z]=3*(G>=0?G:F);B(0,T[I][(O+v-1)%v]),B(1,T[I][(O+1)%v]),B(2,(L=T[I-1])==null?void 0:L[O]),B(3,(C=T[I+1])==null?void 0:C[O])}}c?d(i.seat,ep):d(i.torso,(T,A)=>Qd(a,T,A));for(const[T,A]of(c?i.legs:i.sleeves).entries()){const S=T*2-1;d(A,(v,b)=>c?np(v,b,S):tp(a,v,b,S),1)}for(let T=0;T<o;T++){const A=2*(T-s),S=p[A<0?T:n[A]],v=p[A<0?T:n[A+1]];if(!S||!v||S.panel!==v.panel)continue;const{shape:b,n:L}=f[S.panel],C=(S.u+v.u+(es(S.u-v.u)>L/2?L:0))/2,I=(S.v+v.v)/2,O=3*T,F=.18;h[O]=(b(C+F,I)-b(C-F,I))/(2*F),h[O+1]=(b(C,I+F)-b(C,I-F))/(2*F),h[O+2]=dr(0,b(C,I)),_[T]=c&&S.panel&&I>20?Le((I-20)/3):0}r("ribs");const l=new Float32Array(3*o);r("color"),l.set(e.attributes.color.array);const E=new Float32Array(2*s),M=new Float32Array(s);function y(T,A,S){const v=T[S]-T[A],b=T[S+1]-T[A+1],L=T[S+2]-T[A+2];return Qs(v*v+b*b+L*L)}function R(T,A){if(A){r("flatPos");for(let O=0;O<E.length;O++)E[O]=y(A.rest,u[O*2],u[O*2+1])}const S=T.dims,v=[.89,1.01,.81,.95,1.09,1.04,.94][T.mat]??1,b=c?S.hip-T.bodyHip:S.chest-T.body,C=(.42+.68*Le((b+4)/(c?16:25)))*v*hi(.69,dr(1.2,1+(310-T.weight)/810)),I=c?Le((S.inseam-73)/6):0;for(let O=0;O<o;O++)g[O]=C*(1-_[O]*(1-I))}function w(){r("position"),r("normal");const T=t.attributes.position.array,A=e.attributes.normal.array,S=e.attributes.color.array;for(let v=0;v<E.length;v++){const b=u[v*2],L=u[v*2+1],C=y(T,b,L),I=C/hi(.001,E[v]),O=Le((I-.28)/.5)*hi(.08,dr(1.55,1+4*(1-I)));v%2===0?M[v/2]=.5*O:M[(v-1)/2]+=.5*O;const F=2*O/hi(1,C*C);for(let B=0;B<3;B++)m[v*3+B]=(T[L+B]-T[b+B])*F}for(let v=0;v<o;v++){const b=v*3,L=2*(v-s),C=L<0?v:n[L],I=L<0?v:n[L+1],O=6*C,F=6*I,B=.5*g[v]*h[b],z=.5*g[v]*h[b+1];let G=A[b],J=A[b+1],rt=A[b+2];const gt=B*(m[O]+m[F])+z*(m[O+3]+m[F+3]),St=B*(m[O+1]+m[F+1])+z*(m[O+4]+m[F+4]),q=B*(m[O+2]+m[F+2])+z*(m[O+5]+m[F+5]),Q=G*gt+J*St+rt*q,et=1/Qs(1+2.6*(gt*gt+St*St+q*q));G-=(gt-G*Q)*et,J-=(St-J*Q)*et,rt-=(q-rt*Q)*et;const H=1/Qs(G*G+J*J+rt*rt+1e-16);A[b]=G*H,A[b+1]=J*H,A[b+2]=rt*H;const $=.19*(M[C]+M[I])*g[v]*h[b+2]*et;S[b]=S[b+1]=S[b+2]=l[b]*hi(.56,1+$)}e.attributes.color.needsUpdate=!0,e.boundingSphere=t.boundingSphere}return{g:e,style:R,update:w}}function sp(){const t=new Uint8Array(65536);let e=1709;for(let o=0;o<t.length;o+=4)e=Math.imul(e,1664525)+1013904223>>>0,t[o+2]=e>>>24;const n=o=>Math.round(127.5*(1+Math.max(-1,Math.min(1,o)))),r=Math.PI*2;for(let o=0;o<128;o++)for(let a=0;a<128;a++){const c=4*(o*128+a),f=(a+.5)/128,p=(o+.5)/128,h=16*f%1-.5,u=20*p,m=Math.cos(r*(u-1.22*Math.abs(h)));t[c]=n(.6*m-.24*Math.cos(2*r*h)+.16*Math.cos(r*h)),t[c+1]=n(.78*Math.cos(r*32*(f+p))+.22*Math.cos(r*32*(f-p)));let g=0;for(let _=-3;_<=3;_++)g+=t[4*(o*128+(a+_+128)%128)+2]-127.5;t[c+3]=n(g/340)}const s=new gd(t,128,128);return s.wrapS=s.wrapT=1e3,s.magFilter=1006,s.minFilter=1008,s.generateMipmaps=!0,s.needsUpdate=!0,s}const bo=[[6.4,.015,.085,0,.125,.022],[5.1,.011,.08,0,.08,.012],[7.2,.021,.046,0,.132,.034],[9,.019,.035,0,.15,.134],[4.8,.01,.088,0,.085,.023],[11.6,.026,.217,0,.119,.056],[8.6,.009,0,.119,.075,.016]],ap=`
 // Project the relaxed cloth in centimetres. Blend smoothly across the
 // side and shoulder turns rather than switching axes at triangle edges.
 vec3 fibreP = yarn / fibreParams.x;
 vec3 fibreN = inverseTransformDirection(nonPerturbedNormal, viewMatrix);
 vec3 fibreW = fibreN*fibreN;
 vec4 threads = texture2D(fibreMap,fibreP.zy)*fibreW.x
              + texture2D(fibreMap,fibreP.xz)*fibreW.y
              + texture2D(fibreMap,fibreP.xy)*fibreW.z;
 float yarnTone = dot(threads*2.0-1.0, fibreContrast);

 // Estimate pixels per rib from the unit circle, never by taking a
 // derivative of atan across its branch cut. Suppress subpixel ribs.
 vec2 ribDir = ribData.yz;
 vec2 ribTangent = vec2(-ribDir.y,ribDir.x);
 vec2 ribArc = vec2(dot(dFdx(ribDir),ribTangent),dot(dFdy(ribDir),ribTangent));
 float ribSpan = length(ribArc)*ribData.w/(6.283185*max(dot(ribDir,ribDir),.01));
 float ribTone = cos(atan(ribDir.y,ribDir.x+1e-7)*ribData.w);
 float ribMask = smoothstep(.25,.88,ribData.x);
 float ribDetail = .193*ribTone*(1.-smoothstep(.23,.54,ribSpan));
 diffuseColor.rgb *= 1.0 + mix(yarnTone,ribDetail+.22*yarnTone,ribMask);
`,op=`
 // Soft grazing response from fine fibres. Scale by the local incident
 // light so a fold in shadow does not grow an artificial bright outline.
 float graze = 1.0 - clamp(abs(dot(normal,geometryViewDir)),0.0,1.0);
 vec3 incident = min(vec3(1.45),totalDiffuse/max(diffuseColor.rgb,vec3(.012)));
 vec3 lint = incident * fibreParams.y;
 outgoingLight += lint * (graze*graze*(.9+.3*sqrt(diffuseColor.rgb))+.18);
`;function cp(i,t){const e=new Qt,n=new pe,r={tee:4,sweater:5,pants:6}[t]??0;i.userData.setTextile=o=>{const a=bo[o]||bo[r];e.fromArray(a),n.fromArray(a,2)},i.userData.setTextile(r),i.customProgramCacheKey=()=>t;let s;return i.addEventListener("dispose",()=>{s==null||s.dispose(),s=null}),i.onBeforeCompile=o=>{s??(s=sp()),o.uniforms.fibreMap={value:s},o.uniforms.fibreParams={value:e},o.uniforms.fibreContrast={value:n};const a=`varying vec3 yarn; varying vec4 ribData;
`;o.vertexShader="attribute vec3 flatPos; attribute vec4 ribs; "+a+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 yarn=flatPos;ribData=ribs;`),o.fragmentShader="uniform sampler2D fibreMap; uniform vec2 fibreParams; uniform vec4 fibreContrast; "+a+o.fragmentShader.replace("#include <lights_physical_fragment>",ap+`
#include <lights_physical_fragment>`).replace("#include <opaque_fragment>",op+`
#include <opaque_fragment>`)},i}const{floor:ta,sin:tc,cos:ec,PI:lp,min:Kr,max:pr,hypot:up}=Math,ca=lp*2,fp=["#303038","#e9e2d6","#26344d"],hp=(i,t)=>Array.from({length:i},(e,n)=>t(n)),cr=(i,t,e)=>{const n=new un(i,t);return n.name=e,n.frustumCulled=!1,n.castShadow=n.receiveShadow=!0,n};function jr(i,t,e){const n=new vn,r=new Ie(new Float32Array(i*3),3);return r.setUsage(35048),n.setAttribute("position",r),e&&n.setAttribute("color",new _n(e,3)),n.setIndex(new is(t,1)),n}function Jr(i){i.attributes.position.needsUpdate=!0,i.computeVertexNormals(),i.computeBoundingSphere()}function dp(i){const t=[],e=[];let r=0;const s=i.paths.map(f=>{const p=r,h=f.ids.length;r+=h*5;for(let u=0;u<h;u++)for(let m=0;m<5;m++){const g=m===0?1.18:m===1||m===4?.91:.72;if(e.push(g,g,g),!f.closed&&u===h-1)continue;const _=p+u*5,d=p+(u+1)%h*5,l=(m+1)%5;t.push(_+m,d+m,_+l,_+l,d+m,d+l)}return{...f,start:p,n:h,r:f.type==="seam"?.115:f.type==="rib"?.16:.19}}),o=jr(r,t,e),a=o.attributes.position.array;function c(f,p){for(const{start:h,ids:u,n:m,r:g,closed:_}of s)for(let d=0;d<m;d++){const l=u[_?(d+m-1)%m:pr(0,d-1)]*3,E=u[_?(d+1)%m:Kr(m-1,d+1)]*3,M=u[d]*3,y=p[M],R=p[M+1],w=p[M+2],T=f[E]-f[l],A=f[E+1]-f[l+1],S=f[E+2]-f[l+2],v=R*S-w*A,b=w*T-y*S,L=y*A-R*T,C=1/pr(.001,up(v,b,L));for(let I=0;I<5;I++){const O=(h+d*5+I)*3,F=I*ca/5,B=g*(ec(F)+.18),z=g*tc(F)*C;a[O]=f[M]+B*y+z*v,a[O+1]=f[M+1]+B*R+z*b,a[O+2]=f[M+2]+B*w+z*L}}Jr(o)}return{g:o,update:c}}function Rp(i,t){const e=new Fi,n=t.kind||"hoodie",r=n==="pants",s=i.tone.flatMap(G=>[G,G,G]),o=cp(new $r({side:2,vertexColors:!0,roughness:.94}),n),a=new $r({side:2,vertexColors:!0,roughness:.94}),c=new $r({side:2,roughness:.65}),f=jr(i.pins.length,i.tri,s);f.setAttribute("flatPos",new Ie(i.rest.slice(),3));const p=new Float32Array(i.pins.length*4),h=(G,J)=>{for(let rt=0;rt<G.length;rt++){const gt=G[rt],St=ca*rt/G.length;p[gt*4]=i.rib[gt],p[gt*4+1]=ec(St),p[gt*4+2]=tc(St),p[gt*4+3]=J}};if(r)for(const G of i.seat.slice(0,5))h(G,168);else{for(const G of i.torso.slice(24))h(G,190);for(const G of i.sleeves)for(const J of G.slice(16))h(J,44);for(const G of i.collar||[])h(G,84)}f.setAttribute("ribs",new Ie(p,4));const u=cr(f,o,{tee:"T-shirt",hoodie:"Hoodie",sweater:"Sweater",pants:"Pants"}[n]);f.setAttribute("normal",new Ie(new Float32Array(i.rest.length),3));const m=rp(i,f),g=cr(m.g,o,u.name);u.visible=!1,u.name+=" hit surface";const _=dp(i),d=cr(_.g,a,"Stitching"),l=n==="hoodie"?Zd():null,E=Kd(),M=n==="hoodie"?jd(i):null;let y;const R=cr(jr((l==null?void 0:l.count)||0,[],l==null?void 0:l.colors),a,"Kangaroo pocket"),w=cr(jr(E.count,E.ids),c,"Embroidery");e.add(u,g,d,R,w);let T=t.dims;const A=i.fields,S=f.attributes.position.array,v=hp(i.pins.length,()=>[]);for(let[G,J,rt]of i.links)rt==="stretch"&&(v[G].push(J*3),v[J].push(G*3));function b(G,J){const rt=fp[G.color];o.userData.setTextile(G.mat),o.color.set(rt),a.color.set(rt).multiplyScalar(.88),c.color.set(rt).multiplyScalar(G.color===1?.75:1.85),R.visible=n==="hoodie"&&!!G.pocket,w.visible=!r&&!!G.embroidery,J&&(T=G.dims,f.attributes.flatPos.array.set(J.rest),f.attributes.flatPos.needsUpdate=!0),m.style(G,J)}b(t,i);function L(G,J,rt,gt,St){const q=i.torso,Q=Kr(25,pr(4,rt)),et=ta(Q),H=Q-et,$=gt+48,tt=ta($)%48,it=(tt+1)%48,pt=$-ta($),dt=q[et][tt]*3,V=q[et][it]*3,U=q[et+1][tt]*3,xt=q[et+1][it]*3,ht=pt+H>1,ut=ht?xt:dt,mt=ht?pt+H-1:1-pt-H,yt=ht?1-H:pt,ft=ht?1-pt:H,D=y||f.attributes.normal.array;for(let x=0;x<3;x++){const N=D[ut+x]*mt+D[V+x]*yt+D[U+x]*ft;G[J+x]=S[ut+x]*mt+S[V+x]*yt+S[U+x]*ft+N*St}}let C=t.dims.pocket,I=t.dims.length,O=t.dims.hem;const F=new Float32Array(S.length);function B(){const G=f.attributes.normal.array;F.set(G);for(let J=0;J<v.length;J++){const rt=J*3,gt=v[J],St=F[rt],q=F[rt+1],Q=F[rt+2];let et=St,H=q,$=Q;for(let it=0;it<gt.length;it++){const pt=gt[it],dt=F[pt],V=F[pt+1],U=F[pt+2],xt=.225*pr(0,St*dt+q*V+Q*U)**2;et+=xt*dt,H+=xt*V,$+=xt*U}const tt=1/Math.sqrt(et*et+H*H+$*$+1e-20);G[rt]=et*tt,G[rt+1]=H*tt,G[rt+2]=$*tt}f.attributes.normal.needsUpdate=!0}function z(G,J,rt=!1){S.set(G),Jr(f),B(),m.update(),_.update(S,f.attributes.normal.array);const gt=T;if(M&&(R.visible||w.visible)&&(y=M(S,f.attributes.normal.array)),R.visible){const St=rt?1:.31;C+=(gt.pocket-C)*St,I+=(gt.length-I)*St,O+=(gt.hem-O)*St;const q=Kr(1.35,C/(O*.326))*48/ca,Q=Kr(14.8,16*.57*C/pr(13,I-gt.band-24)),et=R.geometry;l.resize(q,Q)&&(et.index.count===l.ids.length?(et.index.array.set(l.ids),et.index.needsUpdate=!0):(et.dispose(),et.setIndex(new is(l.ids,1))),et.attributes.color.array.set(l.colors),et.attributes.color.needsUpdate=!0),l.render(et.attributes.position.array,L),Jr(et)}w.visible&&(E.render(w.geometry.attributes.position.array,L),Jr(w.geometry))}return{group:e,main:u,cloth:g,pocket:R,fields:A,style:b,update:z}}const{abs:nc,ceil:Ao,floor:wo,max:ze,min:dn,round:zi,sqrt:la}=Math,ua=new Float32Array(8193);for(let i=0;i<ua.length;i++){const t=i/8192;ua[i]=255*(t<=.0031308?12.92*t:1.055*t**(1/2.4)-.055)}const ea=i=>ua[dn(8192,ze(0,zi(i*8192)))],mn=448,pp=new ne().set(.59,0,.807,0,.532,.752,-.389,0,.607,-.66,-.443,0,0,0,0,1);function mp(i,t,e){const n=t.array,r=e.elements,s=mn/190,o=mn*.5-.5;for(let a=0,c=0;a<n.length;a+=3,c+=6){const f=n[a],p=n[a+1],h=n[a+2];i[c]=o+s*(r[0]*f+r[4]*p+r[8]*h+r[12]),i[c+1]=o+s*(r[1]*f+r[5]*p+r[9]*h+r[13]),i[c+2]=r[2]*f+r[6]*p+r[10]*h+r[14]}}function _p(i,t,e,n){if(n<.07)return 0;const r=zi(i[t]),s=zi(i[t+1]);if(r<6||s<6||r>=mn-6||s>=mn-6)return 0;const o=r+s*mn,a=i[t+2]-.2,c=a-.58/n,f=a-1.32/n,p=a-3.15/n,h=mn,u=(e[o]<c)*2+(e[o-1]<f)+(e[o+1]<f)+(e[o-h]<f)+(e[o+h]<f),m=(e[o-3-h]<p)+(e[o+3+h]<p)+(e[o+1-3*h]<p)+(e[o-1+3*h]<p),g=(e[o-4+4*h]<p)+(e[o+4-4*h]<p)+(e[o+4+4*h]<p)+(e[o-4-4*h]<p);return(u*.075+m*.075+g*.0625)*dn(1,(n-.07)*4)}function gp(i,t,e,n,r,s,o,a,c){const{position:f,normal:p,color:h}=t.attributes,u=f.array,m=p==null?void 0:p.array,g=e.vertexColors&&(h==null?void 0:h.array),_=n.elements,d=r.elements,l=e.color,E=l.r,M=l.g,y=l.b,w=.008+.034*(1-(e.roughness??.85)),T=!e.isMeshBasicMaterial,A=e.polygonOffset?e.polygonOffsetUnits*1e-6:0,S=(s-1)*.5,v=(o-1)*.5;for(let b=0,L=0,C=0;b<u.length;b+=3,L+=9,C+=(h==null?void 0:h.itemSize)||3){const I=u[b],O=u[b+1],F=u[b+2];i[L]=S+(_[0]*I+_[4]*O+_[8]*F+_[12])*s*.5,i[L+1]=v-(_[1]*I+_[5]*O+_[9]*F+_[13])*o*.5,i[L+2]=_[2]*I+_[6]*O+_[10]*F+_[14]+A;let B=0,z=0,G=1;if(T&&m){const J=m[b],rt=m[b+1],gt=m[b+2];B=d[0]*J+d[3]*rt+d[6]*gt,z=d[1]*J+d[4]*rt+d[7]*gt,G=d[2]*J+d[5]*rt+d[8]*gt;const St=1/(la(B*B+z*z+G*G)||1);B*=St,z*=St,G*=St}for(let J=L+3;J<=L+6;J+=3){let rt=1,gt=0;if(T){const St=ze(0,-.607*B+.66*z+.443*G),q=ze(0,.83*B+.12*z+.544*G),Q=ze(0,nc(B)*.77+z*.42-G*.46),et=a?_p(a,b*2,c,St):0;rt=(.27+.095*z+.24*q+.39*Q*Q)*(1-.19*et)+.84*St*(1-.83*et);const H=ze(0,-.357*B+.389*z+.849*G),$=H*H,tt=$*$;gt=(w*tt*tt*$+.017*Q*Q*Q)*(1-.65*et)}i[J]=ea((E*rt+gt)*(g?g[C]:1)),i[J+1]=ea((M*rt+gt)*(g?g[C+1]:1)),i[J+2]=ea((y*rt+gt)*(g?g[C+2]:1)),B=-B,z=-z,G=-G}}}function Ro(i,t,e,n,r,s,o,a,c){const f=s?9:6;for(let p=e;p+2<n;p+=3){let h=(t?t[p]:p)*f,u=(t?t[p+1]:p+1)*f,m=(t?t[p+2]:p+2)*f,g=!1;if(i[h+1]>i[u+1]){const dt=h;h=u,u=dt,g=!g}if(i[u+1]>i[m+1]){const dt=u;u=m,m=dt,g=!g}if(i[h+1]>i[u+1]){const dt=h;h=u,u=dt,g=!g}const _=i[h],d=i[h+1],l=i[u+1],E=i[m+1],M=ze(0,Ao(d)),y=dn(a-1,wo(E));if(M>y)continue;const R=i[u]-_,w=l-d,T=i[m]-_,A=E-d,S=R*A-T*w;if(!(nc(S)>1e-7))continue;const v=i[h+2],b=i[u+2]-v,L=i[m+2]-v,C=s&&S>0!==g?6:3,I=i[h+C],O=i[h+C+1],F=i[h+C+2],B=i[u+C]-I,z=i[u+C+1]-O,G=i[u+C+2]-F,J=i[m+C]-I,rt=i[m+C+1]-O,gt=i[m+C+2]-F,St=T/A,q=w?R/w:0,Q=A===w?0:(T-R)/(A-w),et=A/S,H=-w/S,$=-T/S,tt=R/S,it=b*et+L*H,pt=b*$+L*tt;for(let dt=M;dt<=y;dt++){const V=dt-d,U=_+V*St,xt=dt<l||l===E?_+V*q:i[u]+(dt-l)*Q,ht=ze(0,Ao(dn(U,xt)-1e-6)),ut=dn(o-1,wo(ze(U,xt)+1e-6));if(ht>ut)continue;const mt=ht-_;let yt=v+mt*it+V*pt;if(!s){for(let x=dt*o+ht,N=dt*o+ut;x<=N;x++,yt+=it)yt<r[x]&&(r[x]=yt);continue}let ft=mt*et+V*$,D=mt*H+V*tt;for(let x=dt*o+ht,N=dt*o+ut;x<=N;x++,yt+=it,ft+=et,D+=H){if(yt>r[x]||yt<-1||yt>1)continue;r[x]=yt;const k=x*4;s[k]=I+ft*B+D*J,s[k+1]=O+ft*z+D*rt,s[k+2]=F+ft*G+D*gt,s[k+3]=c}}}}function vp(i,t,e,n){const r=e*8;for(let s=0,o=0;s<n;s++)for(let a=0,c=s*2*r;a<e;a++,c+=8,o+=4){const f=i[c+3],p=i[c+7],h=i[c+r+3],u=i[c+r+7],m=f+p+h+u;if(m!==0){for(let g=0;g<3;g++){const _=c+g;t[o+g]=(f*i[_]+p*i[_+4]+h*i[_+r]+u*i[_+r+4])/m}t[o+3]=m/4}}}function Cp(i,{antialias:t=!1}={}){const e=i.getContext("2d",{alpha:!0});if(!e)throw new Error("Canvas 2D unavailable");let n,r,s,o,a,c=new Float32Array(0);const f=new ne,p=new ne,h=new kt,u=new ne,m=new ne,g=new ne().makeTranslation(0,25,0),_=new WeakMap,d=new Float32Array(mn*mn);function l(R,w,T=!1){R=ze(1,R),w=ze(1,w);const A=T?dn(1,la(27e4/(R*w))):dn(ze(1.2,globalThis.devicePixelRatio||1),1.7,la(59e4/(R*w))),S=ze(1,zi(R*A)),v=ze(1,zi(w*A));n&&i.width===S&&i.height===v||(i.width=S,i.height=v,n=e.createImageData(S,v),o=t?2*S:S,a=t?2*v:v,r=t?new Uint8ClampedArray(o*a*4):n.data,s=new Float32Array(o*a))}function E(R,w,T,A,S){var L;if(!(w!=null&&w.visible)||!w.color||w.isShadowMaterial||w.opacity<=0||A<=T)return;const v=R.attributes.position.count*9;v>c.length&&(c=new Float32Array(v)),gp(c,R,w,p,h,o,a,S,d);const b=w.transparent?zi(255*w.opacity):255;Ro(c,(L=R.index)==null?void 0:L.array,T,A,s,r,o,a,b)}function M(R,w){n&&(r.fill(0),s.fill(1/0),R.updateMatrixWorld(),w.updateMatrixWorld(),d.fill(1/0),u.copy(w.matrixWorldInverse).setPosition(0,0,0).multiply(g).premultiply(pp),R.traverseVisible(T=>{var b,L,C,I;if(!T.isMesh||T.userData.skipSoftware||!T.layers.test(w.layers)||!(T.castShadow||T.receiveShadow))return;const A=T.geometry,S=A.attributes.position;if(!S||((b=T.material)==null?void 0:b.visible)===!1||(L=T.material)!=null&&L.isShadowMaterial)return;let v=_.get(T);if((!v||v.length<S.count*6)&&(v=new Float32Array(S.count*6),_.set(T,v)),mp(v,S,m.multiplyMatrices(u,T.matrixWorld)),T.castShadow){const O=A.drawRange.start,F=dn(O+A.drawRange.count,((C=A.index)==null?void 0:C.count)??S.count);Ro(v,(I=A.index)==null?void 0:I.array,O,F,d,null,mn,mn,255)}}),R.traverseVisible(T=>{var C;if(!T.isMesh||T.userData.skipSoftware||!T.layers.test(w.layers))return;const A=T.geometry,S=T.material;if(!A.attributes.position)return;f.multiplyMatrices(w.matrixWorldInverse,T.matrixWorld),p.multiplyMatrices(w.projectionMatrix,f),h.getNormalMatrix(f);const v=A.drawRange.start,b=dn(v+A.drawRange.count,((C=A.index)==null?void 0:C.count)??A.attributes.position.count),L=T.receiveShadow?_.get(T):null;if(Array.isArray(S))for(const I of A.groups)E(A,S[I.materialIndex],ze(v,I.start),dn(b,I.start+I.count),L);else E(A,S,v,b,L)}),t&&(n.data.fill(0),vp(r,n.data,i.width,i.height)),e.putImageData(n,0,0))}function y(){r=n=s=null,c=new Float32Array(0),i.width=i.height=1}return{setSize:l,render:M,dispose:y}}export{xr as B,Ep as D,yp as H,Go as O,xp as P,Tp as R,Sp as S,lt as V,Mp as W,bp as a,Rp as b,wp as c,Ap as g,Cp as s};
