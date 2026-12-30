/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Yd=2;const Ge="srgb",bi="srgb-linear",Ir="linear",ne="srgb";const Qs="300 es";class Ri{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const r=this._listeners[t];if(r!==void 0){const s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}}const Ee=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],zr=Math.PI/180,Ds=180/Math.PI;function $i(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ee[i&255]+Ee[i>>8&255]+Ee[i>>16&255]+Ee[i>>24&255]+"-"+Ee[t&255]+Ee[t>>8&255]+"-"+Ee[t>>16&15|64]+Ee[t>>24&255]+"-"+Ee[e&63|128]+Ee[e>>8&255]+"-"+Ee[e>>16&255]+Ee[e>>24&255]+Ee[n&255]+Ee[n>>8&255]+Ee[n>>16&255]+Ee[n>>24&255]).toLowerCase()}function Ce(i,t,e){return Math.max(t,Math.min(e,i))}function Vo(i,t){return(i%t+t)%t}function Gr(i,t,e){return(1-e)*i+e*t}function Di(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function we(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class te{constructor(t=0,e=0){te.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*r+t.x,this.y=s*r+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class kt{constructor(t,e,n,r,s,o,a,c,h){kt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,c,h)}set(t,e,n,r,s,o,a,c,h){const p=this.elements;return p[0]=t,p[1]=r,p[2]=a,p[3]=e,p[4]=s,p[5]=c,p[6]=n,p[7]=o,p[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[3],c=n[6],h=n[1],p=n[4],f=n[7],u=n[2],m=n[5],g=n[8],_=r[0],d=r[3],l=r[6],S=r[1],M=r[4],v=r[7],A=r[2],b=r[5],T=r[8];return s[0]=o*_+a*S+c*A,s[3]=o*d+a*M+c*b,s[6]=o*l+a*v+c*T,s[1]=h*_+p*S+f*A,s[4]=h*d+p*M+f*b,s[7]=h*l+p*v+f*T,s[2]=u*_+m*S+g*A,s[5]=u*d+m*M+g*b,s[8]=u*l+m*v+g*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],h=t[7],p=t[8];return e*o*p-e*a*h-n*s*p+n*a*c+r*s*h-r*o*c}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],h=t[7],p=t[8],f=p*o-a*h,u=a*c-p*s,m=h*s-o*c,g=e*f+n*u+r*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=f*_,t[1]=(r*h-p*n)*_,t[2]=(a*n-r*o)*_,t[3]=u*_,t[4]=(p*e-r*c)*_,t[5]=(r*s-a*e)*_,t[6]=m*_,t[7]=(n*c-h*e)*_,t[8]=(o*e-n*s)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,o,a){const c=Math.cos(s),h=Math.sin(s);return this.set(n*c,n*h,-n*(c*o+h*a)+o+t,-r*h,r*c,-r*(-h*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Vr.makeScale(t,e)),this}rotate(t){return this.premultiply(Vr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Vr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Vr=new kt;function lo(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ur(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ho(){const i=Ur("canvas");return i.style.display="block",i}const ta={};function ki(i){i in ta||(ta[i]=!0,console.warn(i))}function ko(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function Wo(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Xo(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const $t={enabled:!0,workingColorSpace:bi,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ne&&(i.r=Mn(i.r),i.g=Mn(i.g),i.b=Mn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ne&&(i.r=Ei(i.r),i.g=Ei(i.g),i.b=Ei(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===""?Ir:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Mn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ei(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const ea=[.64,.33,.3,.6,.15,.06],na=[.2126,.7152,.0722],ia=[.3127,.329],ra=new kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sa=new kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);$t.define({[bi]:{primaries:ea,whitePoint:ia,transfer:Ir,toXYZ:ra,fromXYZ:sa,luminanceCoefficients:na,workingColorSpaceConfig:{unpackColorSpace:Ge},outputColorSpaceConfig:{drawingBufferColorSpace:Ge}},[Ge]:{primaries:ea,whitePoint:ia,transfer:ne,toXYZ:ra,fromXYZ:sa,luminanceCoefficients:na,outputColorSpaceConfig:{drawingBufferColorSpace:Ge}}});let ei;class qo{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ei===void 0&&(ei=Ur("canvas")),ei.width=t.width,ei.height=t.height;const n=ei.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ei}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ur("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Mn(s[o]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Mn(e[n]/255)*255):e[n]=Mn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Yo=0;class uo{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Yo++}),this.uuid=$i(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Hr(r[o].image)):s.push(Hr(r[o]))}else s=Hr(r);n.url=s}return e||(t.images[this.uuid]=n),n}}function Hr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?qo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let $o=0;class De extends Ri{constructor(t=De.DEFAULT_IMAGE,e=De.DEFAULT_MAPPING,n=1001,r=1001,s=1006,o=1008,a=1023,c=1009,h=De.DEFAULT_ANISOTROPY,p=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$o++}),this.uuid=$i(),this.name="",this.source=new uo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=c,this.offset=new te(0,0),this.repeat=new te(1,1),this.center=new te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1e3:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1e3:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}De.DEFAULT_IMAGE=null;De.DEFAULT_MAPPING=300;De.DEFAULT_ANISOTROPY=1;class ue{constructor(t=0,e=0,n=0,r=1){ue.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s;const c=t.elements,h=c[0],p=c[4],f=c[8],u=c[1],m=c[5],g=c[9],_=c[2],d=c[6],l=c[10];if(Math.abs(p-u)<.01&&Math.abs(f-_)<.01&&Math.abs(g-d)<.01){if(Math.abs(p+u)<.1&&Math.abs(f+_)<.1&&Math.abs(g+d)<.1&&Math.abs(h+m+l-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(h+1)/2,v=(m+1)/2,A=(l+1)/2,b=(p+u)/4,T=(f+_)/4,w=(g+d)/4;return M>v&&M>A?M<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(M),r=b/n,s=T/n):v>A?v<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),n=b/r,s=w/r):A<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(A),n=T/s,r=w/s),this.set(n,r,s,e),this}let S=Math.sqrt((d-g)*(d-g)+(f-_)*(f-_)+(u-p)*(u-p));return Math.abs(S)<.001&&(S=1),this.x=(d-g)/S,this.y=(f-_)/S,this.z=(u-p)/S,this.w=Math.acos((h+m+l-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ko extends Ri{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ue(0,0,t,e),this.scissorTest=!1,this.viewport=new ue(0,0,t,e);const r={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new De(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,r=t.textures.length;n<r;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new uo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Qn extends Ko{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class ho extends De{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Zo extends De{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ki{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,o,a){let c=n[r+0],h=n[r+1],p=n[r+2],f=n[r+3];const u=s[o+0],m=s[o+1],g=s[o+2],_=s[o+3];if(a===0){t[e+0]=c,t[e+1]=h,t[e+2]=p,t[e+3]=f;return}if(a===1){t[e+0]=u,t[e+1]=m,t[e+2]=g,t[e+3]=_;return}if(f!==_||c!==u||h!==m||p!==g){let d=1-a;const l=c*u+h*m+p*g+f*_,S=l>=0?1:-1,M=1-l*l;if(M>Number.EPSILON){const A=Math.sqrt(M),b=Math.atan2(A,l*S);d=Math.sin(d*b)/A,a=Math.sin(a*b)/A}const v=a*S;if(c=c*d+u*v,h=h*d+m*v,p=p*d+g*v,f=f*d+_*v,d===1-a){const A=1/Math.sqrt(c*c+h*h+p*p+f*f);c*=A,h*=A,p*=A,f*=A}}t[e]=c,t[e+1]=h,t[e+2]=p,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,r,s,o){const a=n[r],c=n[r+1],h=n[r+2],p=n[r+3],f=s[o],u=s[o+1],m=s[o+2],g=s[o+3];return t[e]=a*g+p*f+c*m-h*u,t[e+1]=c*g+p*u+h*f-a*m,t[e+2]=h*g+p*m+a*u-c*f,t[e+3]=p*g-a*f-c*u-h*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,c=Math.sin,h=a(n/2),p=a(r/2),f=a(s/2),u=c(n/2),m=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=u*p*f+h*m*g,this._y=h*m*f-u*p*g,this._z=h*p*g+u*m*f,this._w=h*p*f-u*m*g;break;case"YXZ":this._x=u*p*f+h*m*g,this._y=h*m*f-u*p*g,this._z=h*p*g-u*m*f,this._w=h*p*f+u*m*g;break;case"ZXY":this._x=u*p*f-h*m*g,this._y=h*m*f+u*p*g,this._z=h*p*g+u*m*f,this._w=h*p*f-u*m*g;break;case"ZYX":this._x=u*p*f-h*m*g,this._y=h*m*f+u*p*g,this._z=h*p*g-u*m*f,this._w=h*p*f+u*m*g;break;case"YZX":this._x=u*p*f+h*m*g,this._y=h*m*f+u*p*g,this._z=h*p*g-u*m*f,this._w=h*p*f-u*m*g;break;case"XZY":this._x=u*p*f-h*m*g,this._y=h*m*f-u*p*g,this._z=h*p*g+u*m*f,this._w=h*p*f+u*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],r=e[4],s=e[8],o=e[1],a=e[5],c=e[9],h=e[2],p=e[6],f=e[10],u=n+a+f;if(u>0){const m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(p-c)*m,this._y=(s-h)*m,this._z=(o-r)*m}else if(n>a&&n>f){const m=2*Math.sqrt(1+n-a-f);this._w=(p-c)/m,this._x=.25*m,this._y=(r+o)/m,this._z=(s+h)/m}else if(a>f){const m=2*Math.sqrt(1+a-n-f);this._w=(s-h)/m,this._x=(r+o)/m,this._y=.25*m,this._z=(c+p)/m}else{const m=2*Math.sqrt(1+f-n-a);this._w=(o-r)/m,this._x=(s+h)/m,this._y=(c+p)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ce(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,r=t._y,s=t._z,o=t._w,a=e._x,c=e._y,h=e._z,p=e._w;return this._x=n*p+o*a+r*h-s*c,this._y=r*p+o*c+s*a-n*h,this._z=s*p+o*h+n*c-r*a,this._w=o*p-n*a-r*c-s*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,r=this._y,s=this._z,o=this._w;let a=o*t._w+n*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;const c=1-a*a;if(c<=Number.EPSILON){const m=1-e;return this._w=m*o+e*this._w,this._x=m*n+e*this._x,this._y=m*r+e*this._y,this._z=m*s+e*this._z,this.normalize(),this}const h=Math.sqrt(c),p=Math.atan2(h,a),f=Math.sin((1-e)*p)/h,u=Math.sin(e*p)/h;return this._w=o*f+this._w*u,this._x=n*f+this._x*u,this._y=r*f+this._y*u,this._z=s*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class lt{constructor(t=0,e=0,n=0){lt.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(aa.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(aa.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,r=this.z,s=t.x,o=t.y,a=t.z,c=t.w,h=2*(o*r-a*n),p=2*(a*e-s*r),f=2*(s*n-o*e);return this.x=e+c*h+o*f-a*p,this.y=n+c*p+a*h-s*f,this.z=r+c*f+s*p-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,r=t.y,s=t.z,o=e.x,a=e.y,c=e.z;return this.x=r*c-s*a,this.y=s*o-n*c,this.z=n*a-r*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return kr.copy(this).projectOnVector(t),this.sub(kr)}reflect(t){return this.sub(kr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const kr=new lt,aa=new Ki;class Zi{constructor(t=new lt(1/0,1/0,1/0),e=new lt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(We.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(We.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=We.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,We):We.fromBufferAttribute(s,o),We.applyMatrix4(t.matrixWorld),this.expandByPoint(We);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),er.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),er.copy(n.boundingBox)),er.applyMatrix4(t.matrixWorld),this.union(er)}const r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,We),We.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Li),nr.subVectors(this.max,Li),ni.subVectors(t.a,Li),ii.subVectors(t.b,Li),ri.subVectors(t.c,Li),Tn.subVectors(ii,ni),An.subVectors(ri,ii),zn.subVectors(ni,ri);let e=[0,-Tn.z,Tn.y,0,-An.z,An.y,0,-zn.z,zn.y,Tn.z,0,-Tn.x,An.z,0,-An.x,zn.z,0,-zn.x,-Tn.y,Tn.x,0,-An.y,An.x,0,-zn.y,zn.x,0];return!Wr(e,ni,ii,ri,nr)||(e=[1,0,0,0,1,0,0,0,1],!Wr(e,ni,ii,ri,nr))?!1:(ir.crossVectors(Tn,An),e=[ir.x,ir.y,ir.z],Wr(e,ni,ii,ri,nr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,We).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(We).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ln[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ln[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ln[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ln[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ln[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ln[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ln[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ln[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ln),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const ln=[new lt,new lt,new lt,new lt,new lt,new lt,new lt,new lt],We=new lt,er=new Zi,ni=new lt,ii=new lt,ri=new lt,Tn=new lt,An=new lt,zn=new lt,Li=new lt,nr=new lt,ir=new lt,Gn=new lt;function Wr(i,t,e,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Gn.fromArray(i,s);const a=r.x*Math.abs(Gn.x)+r.y*Math.abs(Gn.y)+r.z*Math.abs(Gn.z),c=t.dot(Gn),h=e.dot(Gn),p=n.dot(Gn);if(Math.max(-Math.max(c,h,p),Math.min(c,h,p))>a)return!1}return!0}const jo=new Zi,Ui=new lt,Xr=new lt;class Vs{constructor(t=new lt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):jo.setFromPoints(t).getCenter(n);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ui.subVectors(t,this.center);const e=Ui.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(Ui,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Xr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ui.copy(t.center).add(Xr)),this.expandByPoint(Ui.copy(t.center).sub(Xr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const un=new lt,qr=new lt,rr=new lt,bn=new lt,Yr=new lt,sr=new lt,$r=new lt;class fo{constructor(t=new lt,e=new lt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,un)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=un.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(un.copy(this.origin).addScaledVector(this.direction,e),un.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){qr.copy(t).add(e).multiplyScalar(.5),rr.copy(e).sub(t).normalize(),bn.copy(this.origin).sub(qr);const s=t.distanceTo(e)*.5,o=-this.direction.dot(rr),a=bn.dot(this.direction),c=-bn.dot(rr),h=bn.lengthSq(),p=Math.abs(1-o*o);let f,u,m,g;if(p>0)if(f=o*c-a,u=o*a-c,g=s*p,f>=0)if(u>=-g)if(u<=g){const _=1/p;f*=_,u*=_,m=f*(f+o*u+2*a)+u*(o*f+u+2*c)+h}else u=s,f=Math.max(0,-(o*u+a)),m=-f*f+u*(u+2*c)+h;else u=-s,f=Math.max(0,-(o*u+a)),m=-f*f+u*(u+2*c)+h;else u<=-g?(f=Math.max(0,-(-o*s+a)),u=f>0?-s:Math.min(Math.max(-s,-c),s),m=-f*f+u*(u+2*c)+h):u<=g?(f=0,u=Math.min(Math.max(-s,-c),s),m=u*(u+2*c)+h):(f=Math.max(0,-(o*s+a)),u=f>0?s:Math.min(Math.max(-s,-c),s),m=-f*f+u*(u+2*c)+h);else u=o>0?-s:s,f=Math.max(0,-(o*u+a)),m=-f*f+u*(u+2*c)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(qr).addScaledVector(rr,u),m}intersectSphere(t,e){un.subVectors(t.center,this.origin);const n=un.dot(this.direction),r=un.dot(un)-n*n,s=t.radius*t.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,o,a,c;const h=1/this.direction.x,p=1/this.direction.y,f=1/this.direction.z,u=this.origin;return h>=0?(n=(t.min.x-u.x)*h,r=(t.max.x-u.x)*h):(n=(t.max.x-u.x)*h,r=(t.min.x-u.x)*h),p>=0?(s=(t.min.y-u.y)*p,o=(t.max.y-u.y)*p):(s=(t.max.y-u.y)*p,o=(t.min.y-u.y)*p),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(t.min.z-u.z)*f,c=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,c=(t.min.z-u.z)*f),n>c||a>r)||((a>n||n!==n)&&(n=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,un)!==null}intersectTriangle(t,e,n,r,s){Yr.subVectors(e,t),sr.subVectors(n,t),$r.crossVectors(Yr,sr);let o=this.direction.dot($r),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;bn.subVectors(this.origin,t);const c=a*this.direction.dot(sr.crossVectors(bn,sr));if(c<0)return null;const h=a*this.direction.dot(Yr.cross(bn));if(h<0||c+h>o)return null;const p=-a*bn.dot($r);return p<0?null:this.at(p/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ee{constructor(t,e,n,r,s,o,a,c,h,p,f,u,m,g,_,d){ee.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,c,h,p,f,u,m,g,_,d)}set(t,e,n,r,s,o,a,c,h,p,f,u,m,g,_,d){const l=this.elements;return l[0]=t,l[4]=e,l[8]=n,l[12]=r,l[1]=s,l[5]=o,l[9]=a,l[13]=c,l[2]=h,l[6]=p,l[10]=f,l[14]=u,l[3]=m,l[7]=g,l[11]=_,l[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ee().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,r=1/si.setFromMatrixColumn(t,0).length(),s=1/si.setFromMatrixColumn(t,1).length(),o=1/si.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,r=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(r),h=Math.sin(r),p=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){const u=o*p,m=o*f,g=a*p,_=a*f;e[0]=c*p,e[4]=-c*f,e[8]=h,e[1]=m+g*h,e[5]=u-_*h,e[9]=-a*c,e[2]=_-u*h,e[6]=g+m*h,e[10]=o*c}else if(t.order==="YXZ"){const u=c*p,m=c*f,g=h*p,_=h*f;e[0]=u+_*a,e[4]=g*a-m,e[8]=o*h,e[1]=o*f,e[5]=o*p,e[9]=-a,e[2]=m*a-g,e[6]=_+u*a,e[10]=o*c}else if(t.order==="ZXY"){const u=c*p,m=c*f,g=h*p,_=h*f;e[0]=u-_*a,e[4]=-o*f,e[8]=g+m*a,e[1]=m+g*a,e[5]=o*p,e[9]=_-u*a,e[2]=-o*h,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const u=o*p,m=o*f,g=a*p,_=a*f;e[0]=c*p,e[4]=g*h-m,e[8]=u*h+_,e[1]=c*f,e[5]=_*h+u,e[9]=m*h-g,e[2]=-h,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const u=o*c,m=o*h,g=a*c,_=a*h;e[0]=c*p,e[4]=_-u*f,e[8]=g*f+m,e[1]=f,e[5]=o*p,e[9]=-a*p,e[2]=-h*p,e[6]=m*f+g,e[10]=u-_*f}else if(t.order==="XZY"){const u=o*c,m=o*h,g=a*c,_=a*h;e[0]=c*p,e[4]=-f,e[8]=h*p,e[1]=u*f+_,e[5]=o*p,e[9]=m*f-g,e[2]=g*f-m,e[6]=a*p,e[10]=_*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Jo,t,Qo)}lookAt(t,e,n){const r=this.elements;return Ue.subVectors(t,e),Ue.lengthSq()===0&&(Ue.z=1),Ue.normalize(),Rn.crossVectors(n,Ue),Rn.lengthSq()===0&&(Math.abs(n.z)===1?Ue.x+=1e-4:Ue.z+=1e-4,Ue.normalize(),Rn.crossVectors(n,Ue)),Rn.normalize(),ar.crossVectors(Ue,Rn),r[0]=Rn.x,r[4]=ar.x,r[8]=Ue.x,r[1]=Rn.y,r[5]=ar.y,r[9]=Ue.y,r[2]=Rn.z,r[6]=ar.z,r[10]=Ue.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[4],c=n[8],h=n[12],p=n[1],f=n[5],u=n[9],m=n[13],g=n[2],_=n[6],d=n[10],l=n[14],S=n[3],M=n[7],v=n[11],A=n[15],b=r[0],T=r[4],w=r[8],y=r[12],x=r[1],R=r[5],L=r[9],D=r[13],F=r[2],k=r[6],N=r[10],O=r[14],G=r[3],X=r[7],K=r[11],rt=r[15];return s[0]=o*b+a*x+c*F+h*G,s[4]=o*T+a*R+c*k+h*X,s[8]=o*w+a*L+c*N+h*K,s[12]=o*y+a*D+c*O+h*rt,s[1]=p*b+f*x+u*F+m*G,s[5]=p*T+f*R+u*k+m*X,s[9]=p*w+f*L+u*N+m*K,s[13]=p*y+f*D+u*O+m*rt,s[2]=g*b+_*x+d*F+l*G,s[6]=g*T+_*R+d*k+l*X,s[10]=g*w+_*L+d*N+l*K,s[14]=g*y+_*D+d*O+l*rt,s[3]=S*b+M*x+v*F+A*G,s[7]=S*T+M*R+v*k+A*X,s[11]=S*w+M*L+v*N+A*K,s[15]=S*y+M*D+v*O+A*rt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],o=t[1],a=t[5],c=t[9],h=t[13],p=t[2],f=t[6],u=t[10],m=t[14],g=t[3],_=t[7],d=t[11],l=t[15];return g*(+s*c*f-r*h*f-s*a*u+n*h*u+r*a*m-n*c*m)+_*(+e*c*m-e*h*u+s*o*u-r*o*m+r*h*p-s*c*p)+d*(+e*h*f-e*a*m-s*o*f+n*o*m+s*a*p-n*h*p)+l*(-r*a*p-e*c*f+e*a*u+r*o*f-n*o*u+n*c*p)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],h=t[7],p=t[8],f=t[9],u=t[10],m=t[11],g=t[12],_=t[13],d=t[14],l=t[15],S=f*d*h-_*u*h+_*c*m-a*d*m-f*c*l+a*u*l,M=g*u*h-p*d*h-g*c*m+o*d*m+p*c*l-o*u*l,v=p*_*h-g*f*h+g*a*m-o*_*m-p*a*l+o*f*l,A=g*f*c-p*_*c-g*a*u+o*_*u+p*a*d-o*f*d,b=e*S+n*M+r*v+s*A;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/b;return t[0]=S*T,t[1]=(_*u*s-f*d*s-_*r*m+n*d*m+f*r*l-n*u*l)*T,t[2]=(a*d*s-_*c*s+_*r*h-n*d*h-a*r*l+n*c*l)*T,t[3]=(f*c*s-a*u*s-f*r*h+n*u*h+a*r*m-n*c*m)*T,t[4]=M*T,t[5]=(p*d*s-g*u*s+g*r*m-e*d*m-p*r*l+e*u*l)*T,t[6]=(g*c*s-o*d*s-g*r*h+e*d*h+o*r*l-e*c*l)*T,t[7]=(o*u*s-p*c*s+p*r*h-e*u*h-o*r*m+e*c*m)*T,t[8]=v*T,t[9]=(g*f*s-p*_*s-g*n*m+e*_*m+p*n*l-e*f*l)*T,t[10]=(o*_*s-g*a*s+g*n*h-e*_*h-o*n*l+e*a*l)*T,t[11]=(p*a*s-o*f*s-p*n*h+e*f*h+o*n*m-e*a*m)*T,t[12]=A*T,t[13]=(p*_*r-g*f*r+g*n*u-e*_*u-p*n*d+e*f*d)*T,t[14]=(g*a*r-o*_*r-g*n*c+e*_*c+o*n*d-e*a*d)*T,t[15]=(o*f*r-p*a*r+p*n*c-e*f*c-o*n*u+e*a*u)*T,this}scale(t){const e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),r=Math.sin(e),s=1-n,o=t.x,a=t.y,c=t.z,h=s*o,p=s*a;return this.set(h*o+n,h*a-r*c,h*c+r*a,0,h*a+r*c,p*a+n,p*c-r*o,0,h*c-r*a,p*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,o){return this.set(1,n,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){const r=this.elements,s=e._x,o=e._y,a=e._z,c=e._w,h=s+s,p=o+o,f=a+a,u=s*h,m=s*p,g=s*f,_=o*p,d=o*f,l=a*f,S=c*h,M=c*p,v=c*f,A=n.x,b=n.y,T=n.z;return r[0]=(1-(_+l))*A,r[1]=(m+v)*A,r[2]=(g-M)*A,r[3]=0,r[4]=(m-v)*b,r[5]=(1-(u+l))*b,r[6]=(d+S)*b,r[7]=0,r[8]=(g+M)*T,r[9]=(d-S)*T,r[10]=(1-(u+_))*T,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){const r=this.elements;let s=si.set(r[0],r[1],r[2]).length();const o=si.set(r[4],r[5],r[6]).length(),a=si.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],Xe.copy(this);const h=1/s,p=1/o,f=1/a;return Xe.elements[0]*=h,Xe.elements[1]*=h,Xe.elements[2]*=h,Xe.elements[4]*=p,Xe.elements[5]*=p,Xe.elements[6]*=p,Xe.elements[8]*=f,Xe.elements[9]*=f,Xe.elements[10]*=f,e.setFromRotationMatrix(Xe),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,r,s,o,a=2e3){const c=this.elements,h=2*s/(e-t),p=2*s/(n-r),f=(e+t)/(e-t),u=(n+r)/(n-r);let m,g;if(a===2e3)m=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===2001)m=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=p,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,r,s,o,a=2e3){const c=this.elements,h=1/(e-t),p=1/(n-r),f=1/(o-s),u=(e+t)*h,m=(n+r)*p;let g,_;if(a===2e3)g=(o+s)*f,_=-2*f;else if(a===2001)g=s*f,_=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*h,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*p,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const si=new lt,Xe=new ee,Jo=new lt(0,0,0),Qo=new lt(1,1,1),Rn=new lt,ar=new lt,Ue=new lt,oa=new ee,ca=new Ki;class an{constructor(t=0,e=0,n=0,r=an.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const r=t.elements,s=r[0],o=r[4],a=r[8],c=r[1],h=r[5],p=r[9],f=r[2],u=r[6],m=r[10];switch(e){case"XYZ":this._y=Math.asin(Ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-p,m),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Ce(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ce(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Ce(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(Ce(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-p,h),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-p,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return oa.makeRotationFromQuaternion(t),this.setFromRotationMatrix(oa,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ca.setFromEuler(this),this.setFromQuaternion(ca,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}an.DEFAULT_ORDER="XYZ";class Hs{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let tc=0;const la=new lt,ai=new Ki,hn=new ee,or=new lt,Ii=new lt,ec=new lt,nc=new Ki,ua=new lt(1,0,0),ha=new lt(0,1,0),fa=new lt(0,0,1),da={type:"added"},ic={type:"removed"},oi={type:"childadded",child:null},Kr={type:"childremoved",child:null};class Se extends Ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tc++}),this.uuid=$i(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Se.DEFAULT_UP.clone();const t=new lt,e=new an,n=new Ki,r=new lt(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ee},normalMatrix:{value:new kt}}),this.matrix=new ee,this.matrixWorld=new ee,this.matrixAutoUpdate=Se.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Se.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Hs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ai.setFromAxisAngle(t,e),this.quaternion.multiply(ai),this}rotateOnWorldAxis(t,e){return ai.setFromAxisAngle(t,e),this.quaternion.premultiply(ai),this}rotateX(t){return this.rotateOnAxis(ua,t)}rotateY(t){return this.rotateOnAxis(ha,t)}rotateZ(t){return this.rotateOnAxis(fa,t)}translateOnAxis(t,e){return la.copy(t).applyQuaternion(this.quaternion),this.position.add(la.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ua,t)}translateY(t){return this.translateOnAxis(ha,t)}translateZ(t){return this.translateOnAxis(fa,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(hn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?or.copy(t):or.set(t,e,n);const r=this.parent;this.updateWorldMatrix(!0,!1),Ii.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hn.lookAt(Ii,or,this.up):hn.lookAt(or,Ii,this.up),this.quaternion.setFromRotationMatrix(hn),r&&(hn.extractRotation(r.matrixWorld),ai.setFromRotationMatrix(hn),this.quaternion.premultiply(ai.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(da),oi.child=t,this.dispatchEvent(oi),oi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ic),Kr.child=t,this.dispatchEvent(Kr),Kr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),hn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),hn.multiply(t.parent.matrixWorld)),t.applyMatrix4(hn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(da),oi.child=t,this.dispatchEvent(oi),oi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ii,t,ec),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ii,nc,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let h=0,p=c.length;h<p;h++){const f=c[h];s(t.shapes,f)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,h=this.material.length;c<h;c++)a.push(s(t.materials,this.material[c]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];r.animations.push(s(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),h=o(t.textures),p=o(t.images),f=o(t.shapes),u=o(t.skeletons),m=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),h.length>0&&(n.textures=h),p.length>0&&(n.images=p),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){const c=[];for(const h in a){const p=a[h];delete p.metadata,c.push(p)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const r=t.children[n];this.add(r.clone())}return this}}Se.DEFAULT_UP=new lt(0,1,0);Se.DEFAULT_MATRIX_AUTO_UPDATE=!0;Se.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const qe=new lt,fn=new lt,Zr=new lt,dn=new lt,ci=new lt,li=new lt,pa=new lt,jr=new lt,Jr=new lt,Qr=new lt,ts=new ue,es=new ue,ns=new ue;class Ke{constructor(t=new lt,e=new lt,n=new lt){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),qe.subVectors(t,e),r.cross(qe);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){qe.subVectors(r,e),fn.subVectors(n,e),Zr.subVectors(t,e);const o=qe.dot(qe),a=qe.dot(fn),c=qe.dot(Zr),h=fn.dot(fn),p=fn.dot(Zr),f=o*h-a*a;if(f===0)return s.set(0,0,0),null;const u=1/f,m=(h*c-a*p)*u,g=(o*p-a*c)*u;return s.set(1-m-g,g,m)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,dn)===null?!1:dn.x>=0&&dn.y>=0&&dn.x+dn.y<=1}static getInterpolation(t,e,n,r,s,o,a,c){return this.getBarycoord(t,e,n,r,dn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,dn.x),c.addScaledVector(o,dn.y),c.addScaledVector(a,dn.z),c)}static getInterpolatedAttribute(t,e,n,r,s,o){return ts.setScalar(0),es.setScalar(0),ns.setScalar(0),ts.fromBufferAttribute(t,e),es.fromBufferAttribute(t,n),ns.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(ts,s.x),o.addScaledVector(es,s.y),o.addScaledVector(ns,s.z),o}static isFrontFacing(t,e,n,r){return qe.subVectors(n,e),fn.subVectors(t,e),qe.cross(fn).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return qe.subVectors(this.c,this.b),fn.subVectors(this.a,this.b),qe.cross(fn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ke.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Ke.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return Ke.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return Ke.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ke.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,r=this.b,s=this.c;let o,a;ci.subVectors(r,n),li.subVectors(s,n),jr.subVectors(t,n);const c=ci.dot(jr),h=li.dot(jr);if(c<=0&&h<=0)return e.copy(n);Jr.subVectors(t,r);const p=ci.dot(Jr),f=li.dot(Jr);if(p>=0&&f<=p)return e.copy(r);const u=c*f-p*h;if(u<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(ci,o);Qr.subVectors(t,s);const m=ci.dot(Qr),g=li.dot(Qr);if(g>=0&&m<=g)return e.copy(s);const _=m*h-c*g;if(_<=0&&h>=0&&g<=0)return a=h/(h-g),e.copy(n).addScaledVector(li,a);const d=p*g-m*f;if(d<=0&&f-p>=0&&m-g>=0)return pa.subVectors(s,r),a=(f-p)/(f-p+(m-g)),e.copy(r).addScaledVector(pa,a);const l=1/(d+_+u);return o=_*l,a=u*l,e.copy(n).addScaledVector(ci,o).addScaledVector(li,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const po={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wn={h:0,s:0,l:0},cr={h:0,s:0,l:0};function is(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class jt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ge){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,$t.toWorkingColorSpace(this,e),this}setRGB(t,e,n,r=$t.workingColorSpace){return this.r=t,this.g=e,this.b=n,$t.toWorkingColorSpace(this,r),this}setHSL(t,e,n,r=$t.workingColorSpace){if(t=Vo(t,1),e=Ce(e,0,1),n=Ce(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=is(o,s,t+1/3),this.g=is(o,s,t),this.b=is(o,s,t-1/3)}return $t.toWorkingColorSpace(this,r),this}setStyle(t,e=Ge){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ge){const n=po[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Mn(t.r),this.g=Mn(t.g),this.b=Mn(t.b),this}copyLinearToSRGB(t){return this.r=Ei(t.r),this.g=Ei(t.g),this.b=Ei(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ge){return $t.fromWorkingColorSpace(ye.copy(this),t),Math.round(Ce(ye.r*255,0,255))*65536+Math.round(Ce(ye.g*255,0,255))*256+Math.round(Ce(ye.b*255,0,255))}getHexString(t=Ge){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=$t.workingColorSpace){$t.fromWorkingColorSpace(ye.copy(this),e);const n=ye.r,r=ye.g,s=ye.b,o=Math.max(n,r,s),a=Math.min(n,r,s);let c,h;const p=(a+o)/2;if(a===o)c=0,h=0;else{const f=o-a;switch(h=p<=.5?f/(o+a):f/(2-o-a),o){case n:c=(r-s)/f+(r<s?6:0);break;case r:c=(s-n)/f+2;break;case s:c=(n-r)/f+4;break}c/=6}return t.h=c,t.s=h,t.l=p,t}getRGB(t,e=$t.workingColorSpace){return $t.fromWorkingColorSpace(ye.copy(this),e),t.r=ye.r,t.g=ye.g,t.b=ye.b,t}getStyle(t=Ge){$t.fromWorkingColorSpace(ye.copy(this),t);const e=ye.r,n=ye.g,r=ye.b;return t!==Ge?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(wn),this.setHSL(wn.h+t,wn.s+e,wn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(wn),t.getHSL(cr);const n=Gr(wn.h,cr.h,e),r=Gr(wn.s,cr.s,e),s=Gr(wn.l,cr.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ye=new jt;jt.NAMES=po;let rc=0;class ji extends Ri{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rc++}),this.uuid=$i(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new jt(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const o=[];for(const a in s){const c=s[a];delete c.metadata,o.push(c)}return o}if(e){const s=r(t.textures),o=r(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class mo extends ji{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const fe=new lt,lr=new te;class Fe{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)lr.fromBufferAttribute(this,e),lr.applyMatrix3(t),this.setXY(e,lr.x,lr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)fe.fromBufferAttribute(this,e),fe.applyMatrix3(t),this.setXYZ(e,fe.x,fe.y,fe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)fe.fromBufferAttribute(this,e),fe.applyMatrix4(t),this.setXYZ(e,fe.x,fe.y,fe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)fe.fromBufferAttribute(this,e),fe.applyNormalMatrix(t),this.setXYZ(e,fe.x,fe.y,fe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)fe.fromBufferAttribute(this,e),fe.transformDirection(t),this.setXYZ(e,fe.x,fe.y,fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Di(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=we(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Di(e,this.array)),e}setX(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Di(e,this.array)),e}setY(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Di(e,this.array)),e}setZ(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Di(e,this.array)),e}setW(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=we(e,this.array),n=we(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=we(e,this.array),n=we(n,this.array),r=we(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=we(e,this.array),n=we(n,this.array),r=we(r,this.array),s=we(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==35044&&(t.usage=this.usage),t}}class Fr extends Fe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class _o extends Fe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class sn extends Fe{constructor(t,e,n){super(new Float32Array(t),e,n)}}let sc=0;const Oe=new ee,rs=new Se,ui=new lt,Ie=new Zi,Fi=new Zi,ge=new lt;class Sn extends Ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sc++}),this.uuid=$i(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(lo(t)?_o:Fr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new kt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Oe.makeRotationFromQuaternion(t),this.applyMatrix4(Oe),this}rotateX(t){return Oe.makeRotationX(t),this.applyMatrix4(Oe),this}rotateY(t){return Oe.makeRotationY(t),this.applyMatrix4(Oe),this}rotateZ(t){return Oe.makeRotationZ(t),this.applyMatrix4(Oe),this}translate(t,e,n){return Oe.makeTranslation(t,e,n),this.applyMatrix4(Oe),this}scale(t,e,n){return Oe.makeScale(t,e,n),this.applyMatrix4(Oe),this}lookAt(t){return rs.lookAt(t),rs.updateMatrix(),this.applyMatrix4(rs.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ui).negate(),this.translate(ui.x,ui.y,ui.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let r=0,s=t.length;r<s;r++){const o=t[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new sn(n,3))}else{for(let n=0,r=e.count;n<r;n++){const s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new lt(-1/0,-1/0,-1/0),new lt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){const s=e[n];Ie.setFromBufferAttribute(s),this.morphTargetsRelative?(ge.addVectors(this.boundingBox.min,Ie.min),this.boundingBox.expandByPoint(ge),ge.addVectors(this.boundingBox.max,Ie.max),this.boundingBox.expandByPoint(ge)):(this.boundingBox.expandByPoint(Ie.min),this.boundingBox.expandByPoint(Ie.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new lt,1/0);return}if(t){const n=this.boundingSphere.center;if(Ie.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];Fi.setFromBufferAttribute(a),this.morphTargetsRelative?(ge.addVectors(Ie.min,Fi.min),Ie.expandByPoint(ge),ge.addVectors(Ie.max,Fi.max),Ie.expandByPoint(ge)):(Ie.expandByPoint(Fi.min),Ie.expandByPoint(Fi.max))}Ie.getCenter(n);let r=0;for(let s=0,o=t.count;s<o;s++)ge.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(ge));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],c=this.morphTargetsRelative;for(let h=0,p=a.count;h<p;h++)ge.fromBufferAttribute(a,h),c&&(ui.fromBufferAttribute(t,h),ge.add(ui)),r=Math.max(r,n.distanceToSquared(ge))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Fe(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let w=0;w<n.count;w++)a[w]=new lt,c[w]=new lt;const h=new lt,p=new lt,f=new lt,u=new te,m=new te,g=new te,_=new lt,d=new lt;function l(w,y,x){h.fromBufferAttribute(n,w),p.fromBufferAttribute(n,y),f.fromBufferAttribute(n,x),u.fromBufferAttribute(s,w),m.fromBufferAttribute(s,y),g.fromBufferAttribute(s,x),p.sub(h),f.sub(h),m.sub(u),g.sub(u);const R=1/(m.x*g.y-g.x*m.y);isFinite(R)&&(_.copy(p).multiplyScalar(g.y).addScaledVector(f,-m.y).multiplyScalar(R),d.copy(f).multiplyScalar(m.x).addScaledVector(p,-g.x).multiplyScalar(R),a[w].add(_),a[y].add(_),a[x].add(_),c[w].add(d),c[y].add(d),c[x].add(d))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let w=0,y=S.length;w<y;++w){const x=S[w],R=x.start,L=x.count;for(let D=R,F=R+L;D<F;D+=3)l(t.getX(D+0),t.getX(D+1),t.getX(D+2))}const M=new lt,v=new lt,A=new lt,b=new lt;function T(w){A.fromBufferAttribute(r,w),b.copy(A);const y=a[w];M.copy(y),M.sub(A.multiplyScalar(A.dot(y))).normalize(),v.crossVectors(b,y);const R=v.dot(c[w])<0?-1:1;o.setXYZW(w,M.x,M.y,M.z,R)}for(let w=0,y=S.length;w<y;++w){const x=S[w],R=x.start,L=x.count;for(let D=R,F=R+L;D<F;D+=3)T(t.getX(D+0)),T(t.getX(D+1)),T(t.getX(D+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Fe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,m=n.count;u<m;u++)n.setXYZ(u,0,0,0);const r=new lt,s=new lt,o=new lt,a=new lt,c=new lt,h=new lt,p=new lt,f=new lt;if(t)for(let u=0,m=t.count;u<m;u+=3){const g=t.getX(u+0),_=t.getX(u+1),d=t.getX(u+2);r.fromBufferAttribute(e,g),s.fromBufferAttribute(e,_),o.fromBufferAttribute(e,d),p.subVectors(o,s),f.subVectors(r,s),p.cross(f),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),h.fromBufferAttribute(n,d),a.add(p),c.add(p),h.add(p),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(d,h.x,h.y,h.z)}else for(let u=0,m=e.count;u<m;u+=3)r.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),p.subVectors(o,s),f.subVectors(r,s),p.cross(f),n.setXYZ(u+0,p.x,p.y,p.z),n.setXYZ(u+1,p.x,p.y,p.z),n.setXYZ(u+2,p.x,p.y,p.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ge.fromBufferAttribute(t,e),ge.normalize(),t.setXYZ(e,ge.x,ge.y,ge.z)}toNonIndexed(){function t(a,c){const h=a.array,p=a.itemSize,f=a.normalized,u=new h.constructor(c.length*p);let m=0,g=0;for(let _=0,d=c.length;_<d;_++){a.isInterleavedBufferAttribute?m=c[_]*a.data.stride+a.offset:m=c[_]*p;for(let l=0;l<p;l++)u[g++]=h[m++]}return new Fe(u,p,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Sn,n=this.index.array,r=this.attributes;for(const a in r){const c=r[a],h=t(c,n);e.setAttribute(a,h)}const s=this.morphAttributes;for(const a in s){const c=[],h=s[a];for(let p=0,f=h.length;p<f;p++){const u=h[p],m=t(u,n);c.push(m)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const h=o[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const h in c)c[h]!==void 0&&(t[h]=c[h]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const h=n[c];t.data.attributes[c]=h.toJSON(t.data)}const r={};let s=!1;for(const c in this.morphAttributes){const h=this.morphAttributes[c],p=[];for(let f=0,u=h.length;f<u;f++){const m=h[f];p.push(m.toJSON(t.data))}p.length>0&&(r[c]=p,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const r=t.attributes;for(const h in r){const p=r[h];this.setAttribute(h,p.clone(e))}const s=t.morphAttributes;for(const h in s){const p=[],f=s[h];for(let u=0,m=f.length;u<m;u++)p.push(f[u].clone(e));this.morphAttributes[h]=p}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let h=0,p=o.length;h<p;h++){const f=o[h];this.addGroup(f.start,f.count,f.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ma=new ee,Vn=new fo,ur=new Vs,_a=new lt,hr=new lt,fr=new lt,dr=new lt,ss=new lt,pr=new lt,ga=new lt,mr=new lt;class Je extends Se{constructor(t=new Sn,e=new mo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(r,t);const a=this.morphTargetInfluences;if(s&&a){pr.set(0,0,0);for(let c=0,h=s.length;c<h;c++){const p=a[c],f=s[c];p!==0&&(ss.fromBufferAttribute(f,t),o?pr.addScaledVector(ss,p):pr.addScaledVector(ss.sub(e),p))}e.add(pr)}return e}raycast(t,e){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ur.copy(n.boundingSphere),ur.applyMatrix4(s),Vn.copy(t.ray).recast(t.near),!(ur.containsPoint(Vn.origin)===!1&&(Vn.intersectSphere(ur,_a)===null||Vn.origin.distanceToSquared(_a)>(t.far-t.near)**2))&&(ma.copy(s).invert(),Vn.copy(t.ray).applyMatrix4(ma),!(n.boundingBox!==null&&Vn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Vn)))}_computeIntersections(t,e,n){let r;const s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,h=s.attributes.uv,p=s.attributes.uv1,f=s.attributes.normal,u=s.groups,m=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){const d=u[g],l=o[d.materialIndex],S=Math.max(d.start,m.start),M=Math.min(a.count,Math.min(d.start+d.count,m.start+m.count));for(let v=S,A=M;v<A;v+=3){const b=a.getX(v),T=a.getX(v+1),w=a.getX(v+2);r=_r(this,l,t,n,h,p,f,b,T,w),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=d.materialIndex,e.push(r))}}else{const g=Math.max(0,m.start),_=Math.min(a.count,m.start+m.count);for(let d=g,l=_;d<l;d+=3){const S=a.getX(d),M=a.getX(d+1),v=a.getX(d+2);r=_r(this,o,t,n,h,p,f,S,M,v),r&&(r.faceIndex=Math.floor(d/3),e.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){const d=u[g],l=o[d.materialIndex],S=Math.max(d.start,m.start),M=Math.min(c.count,Math.min(d.start+d.count,m.start+m.count));for(let v=S,A=M;v<A;v+=3){const b=v,T=v+1,w=v+2;r=_r(this,l,t,n,h,p,f,b,T,w),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=d.materialIndex,e.push(r))}}else{const g=Math.max(0,m.start),_=Math.min(c.count,m.start+m.count);for(let d=g,l=_;d<l;d+=3){const S=d,M=d+1,v=d+2;r=_r(this,o,t,n,h,p,f,S,M,v),r&&(r.faceIndex=Math.floor(d/3),e.push(r))}}}}function ac(i,t,e,n,r,s,o,a){let c;if(t.side===1?c=n.intersectTriangle(o,s,r,!0,a):c=n.intersectTriangle(r,s,o,t.side===0,a),c===null)return null;mr.copy(a),mr.applyMatrix4(i.matrixWorld);const h=e.ray.origin.distanceTo(mr);return h<e.near||h>e.far?null:{distance:h,point:mr.clone(),object:i}}function _r(i,t,e,n,r,s,o,a,c,h){i.getVertexPosition(a,hr),i.getVertexPosition(c,fr),i.getVertexPosition(h,dr);const p=ac(i,t,e,n,hr,fr,dr,ga);if(p){const f=new lt;Ke.getBarycoord(ga,hr,fr,dr,f),r&&(p.uv=Ke.getInterpolatedAttribute(r,a,c,h,f,new te)),s&&(p.uv1=Ke.getInterpolatedAttribute(s,a,c,h,f,new te)),o&&(p.normal=Ke.getInterpolatedAttribute(o,a,c,h,f,new lt),p.normal.dot(n.direction)>0&&p.normal.multiplyScalar(-1));const u={a,b:c,c:h,normal:new lt,materialIndex:0};Ke.getNormal(hr,fr,dr,u.normal),p.face=u,p.barycoord=f}return p}class Ji extends Sn{constructor(t=1,e=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const c=[],h=[],p=[],f=[];let u=0,m=0;g("z","y","x",-1,-1,n,e,t,o,s,0),g("z","y","x",1,-1,n,e,-t,o,s,1),g("x","z","y",1,1,t,n,e,r,o,2),g("x","z","y",1,-1,t,n,-e,r,o,3),g("x","y","z",1,-1,t,e,n,r,s,4),g("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new sn(h,3)),this.setAttribute("normal",new sn(p,3)),this.setAttribute("uv",new sn(f,2));function g(_,d,l,S,M,v,A,b,T,w,y){const x=v/T,R=A/w,L=v/2,D=A/2,F=b/2,k=T+1,N=w+1;let O=0,G=0;const X=new lt;for(let K=0;K<N;K++){const rt=K*R-D;for(let xt=0;xt<k;xt++){const ct=xt*x-L;X[_]=ct*S,X[d]=rt*M,X[l]=F,h.push(X.x,X.y,X.z),X[_]=0,X[d]=0,X[l]=b>0?1:-1,p.push(X.x,X.y,X.z),f.push(xt/T),f.push(1-K/w),O+=1}}for(let K=0;K<w;K++)for(let rt=0;rt<T;rt++){const xt=u+rt+k*K,ct=u+rt+k*(K+1),z=u+(rt+1)+k*(K+1),Z=u+(rt+1)+k*K;c.push(xt,ct,Z),c.push(ct,z,Z),G+=6}a.addGroup(m,G,y),m+=G,u+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ji(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ai(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const r=i[e][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone():Array.isArray(r)?t[e][n]=r.slice():t[e][n]=r}}return t}function be(i){const t={};for(let e=0;e<i.length;e++){const n=Ai(i[e]);for(const r in n)t[r]=n[r]}return t}function oc(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function go(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:$t.workingColorSpace}const cc={clone:Ai,merge:be};var lc=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,uc=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class On extends ji{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lc,this.fragmentShader=uc,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ai(t.uniforms),this.uniformsGroups=oc(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class vo extends Se{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ee,this.projectionMatrix=new ee,this.projectionMatrixInverse=new ee,this.coordinateSystem=2e3}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Cn=new lt,va=new te,xa=new te;class $e extends vo{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ds*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(zr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ds*2*Math.atan(Math.tan(zr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Cn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Cn.x,Cn.y).multiplyScalar(-t/Cn.z),Cn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Cn.x,Cn.y).multiplyScalar(-t/Cn.z)}getViewSize(t,e){return this.getViewBounds(t,va,xa),e.subVectors(xa,va)}setViewOffset(t,e,n,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(zr*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,h=o.fullHeight;s+=o.offsetX*r/c,e-=o.offsetY*n/h,r*=o.width/c,n*=o.height/h}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const hi=-90,fi=1;class hc extends Se{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new $e(hi,fi,t,e);r.layers=this.layers,this.add(r);const s=new $e(hi,fi,t,e);s.layers=this.layers,this.add(s);const o=new $e(hi,fi,t,e);o.layers=this.layers,this.add(o);const a=new $e(hi,fi,t,e);a.layers=this.layers,this.add(a);const c=new $e(hi,fi,t,e);c.layers=this.layers,this.add(c);const h=new $e(hi,fi,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,r,s,o,a,c]=e;for(const h of e)this.remove(h);if(t===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,c,h,p]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,r),t.render(e,s),t.setRenderTarget(n,1,r),t.render(e,o),t.setRenderTarget(n,2,r),t.render(e,a),t.setRenderTarget(n,3,r),t.render(e,c),t.setRenderTarget(n,4,r),t.render(e,h),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,r),t.render(e,p),t.setRenderTarget(f,u,m),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class xo extends De{constructor(t,e,n,r,s,o,a,c,h,p){t=t!==void 0?t:[],e=e!==void 0?e:301,super(t,e,n,r,s,o,a,c,h,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class fc extends Qn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new xo(r,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:1006}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ji(5,5,5),s=new On({name:"CubemapFromEquirect",uniforms:Ai(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=e;const o=new Je(r,s),a=e.minFilter;return e.minFilter===1008&&(e.minFilter=1006),new hc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,r){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,r);t.setRenderTarget(s)}}const as=new lt,dc=new lt,pc=new kt;class qn{constructor(t=new lt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const r=as.subVectors(n,e).cross(dc.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(as),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||pc.getNormalMatrix(t),r=this.coplanarPoint(as).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Hn=new Vs,gr=new lt;class ks{constructor(t=new qn,e=new qn,n=new qn,r=new qn,s=new qn,o=new qn){this.planes=[t,e,n,r,s,o]}set(t,e,n,r,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=2e3){const n=this.planes,r=t.elements,s=r[0],o=r[1],a=r[2],c=r[3],h=r[4],p=r[5],f=r[6],u=r[7],m=r[8],g=r[9],_=r[10],d=r[11],l=r[12],S=r[13],M=r[14],v=r[15];if(n[0].setComponents(c-s,u-h,d-m,v-l).normalize(),n[1].setComponents(c+s,u+h,d+m,v+l).normalize(),n[2].setComponents(c+o,u+p,d+g,v+S).normalize(),n[3].setComponents(c-o,u-p,d-g,v-S).normalize(),n[4].setComponents(c-a,u-f,d-_,v-M).normalize(),e===2e3)n[5].setComponents(c+a,u+f,d+_,v+M).normalize();else if(e===2001)n[5].setComponents(a,f,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Hn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Hn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Hn)}intersectsSprite(t){return Hn.center.set(0,0,0),Hn.radius=.7071067811865476,Hn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Hn)}intersectsSphere(t){const e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const r=e[n];if(gr.x=r.normal.x>0?t.max.x:t.min.x,gr.y=r.normal.y>0?t.max.y:t.min.y,gr.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(gr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Mo(){let i=null,t=!1,e=null,n=null;function r(s,o){e(s,o),n=i.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function mc(i){const t=new WeakMap;function e(a,c){const h=a.array,p=a.usage,f=h.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,h,p),a.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,h){const p=c.array,f=c.updateRanges;if(i.bindBuffer(h,a),f.length===0)i.bufferSubData(h,0,p);else{f.sort((m,g)=>m.start-g.start);let u=0;for(let m=1;m<f.length;m++){const g=f[u],_=f[m];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,f[u]=_)}f.length=u+1;for(let m=0,g=f.length;m<g;m++){const _=f[m];i.bufferSubData(h,_.start*p.BYTES_PER_ELEMENT,p,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const p=t.get(a);(!p||p.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const h=t.get(a);if(h===void 0)t.set(a,e(a,c));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,a,c),h.version=a.version}}return{get:r,remove:s,update:o}}class Nr extends Sn{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};const s=t/2,o=e/2,a=Math.floor(n),c=Math.floor(r),h=a+1,p=c+1,f=t/a,u=e/c,m=[],g=[],_=[],d=[];for(let l=0;l<p;l++){const S=l*u-o;for(let M=0;M<h;M++){const v=M*f-s;g.push(v,-S,0),_.push(0,0,1),d.push(M/a),d.push(1-l/c)}}for(let l=0;l<c;l++)for(let S=0;S<a;S++){const M=S+h*l,v=S+h*(l+1),A=S+1+h*(l+1),b=S+1+h*l;m.push(M,v,b),m.push(v,A,b)}this.setIndex(m),this.setAttribute("position",new sn(g,3)),this.setAttribute("normal",new sn(_,3)),this.setAttribute("uv",new sn(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Nr(t.width,t.height,t.widthSegments,t.heightSegments)}}var _c=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gc=`#ifdef USE_ALPHAHASH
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
#endif`,vc=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xc=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mc=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sc=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ec=`#ifdef USE_AOMAP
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
#endif`,yc=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tc=`#ifdef USE_BATCHING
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
#endif`,Ac=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bc=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rc=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wc=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Cc=`#ifdef USE_IRIDESCENCE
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
#endif`,Pc=`#ifdef USE_BUMPMAP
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
#endif`,Dc=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Uc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ic=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fc=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Nc=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Oc=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Bc=`#if defined( USE_COLOR_ALPHA )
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
#endif`,zc=`#define PI 3.141592653589793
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
} // validated`,Gc=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Vc=`vec3 transformedNormal = objectNormal;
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
#endif`,Hc=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kc=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wc=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xc=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qc="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yc=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$c=`#ifdef USE_ENVMAP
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
#endif`,Kc=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Zc=`#ifdef USE_ENVMAP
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
#endif`,jc=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jc=`#ifdef USE_ENVMAP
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
#endif`,Qc=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tl=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,el=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,nl=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,il=`#ifdef USE_GRADIENTMAP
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
}`,rl=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sl=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,al=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ol=`uniform bool receiveShadow;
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
#endif`,cl=`#ifdef USE_ENVMAP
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
#endif`,ll=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ul=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hl=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dl=`PhysicalMaterial material;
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
#endif`,pl=`struct PhysicalMaterial {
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
}`,ml=`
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
#endif`,_l=`#if defined( RE_IndirectDiffuse )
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
#endif`,gl=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vl=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xl=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ml=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sl=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,El=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yl=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tl=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Al=`#if defined( USE_POINTS_UV )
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
#endif`,bl=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rl=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wl=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Cl=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Pl=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dl=`#ifdef USE_MORPHTARGETS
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
#endif`,Ll=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ul=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Il=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Fl=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nl=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ol=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Bl=`#ifdef USE_NORMALMAP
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
#endif`,zl=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gl=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vl=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hl=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kl=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wl=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Xl=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ql=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Yl=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$l=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Kl=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zl=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jl=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jl=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ql=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,tu=`float getShadowMask() {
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
}`,eu=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nu=`#ifdef USE_SKINNING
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
#endif`,iu=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ru=`#ifdef USE_SKINNING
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
#endif`,su=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,au=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ou=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cu=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,lu=`#ifdef USE_TRANSMISSION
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
#endif`,uu=`#ifdef USE_TRANSMISSION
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
#endif`,hu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,du=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pu=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const mu=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_u=`uniform sampler2D t2D;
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
}`,gu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vu=`#ifdef ENVMAP_TYPE_CUBE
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
}`,xu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mu=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Su=`#include <common>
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
}`,Eu=`#if DEPTH_PACKING == 3200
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
}`,yu=`#define DISTANCE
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
}`,Tu=`#define DISTANCE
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
}`,Au=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bu=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ru=`uniform float scale;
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
}`,wu=`uniform vec3 diffuse;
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
}`,Cu=`#include <common>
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
}`,Pu=`uniform vec3 diffuse;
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
}`,Du=`#define LAMBERT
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
}`,Lu=`#define LAMBERT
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
}`,Uu=`#define MATCAP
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
}`,Iu=`#define MATCAP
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
}`,Fu=`#define NORMAL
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
}`,Nu=`#define NORMAL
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
}`,Ou=`#define PHONG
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
}`,Bu=`#define PHONG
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
}`,zu=`#define STANDARD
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
}`,Gu=`#define STANDARD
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
}`,Vu=`#define TOON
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
}`,Hu=`#define TOON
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
}`,ku=`uniform float size;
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
}`,Wu=`uniform vec3 diffuse;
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
}`,Xu=`#include <common>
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
}`,qu=`uniform vec3 color;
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
}`,Yu=`uniform float rotation;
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
}`,$u=`uniform vec3 diffuse;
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
}`,Xt={alphahash_fragment:_c,alphahash_pars_fragment:gc,alphamap_fragment:vc,alphamap_pars_fragment:xc,alphatest_fragment:Mc,alphatest_pars_fragment:Sc,aomap_fragment:Ec,aomap_pars_fragment:yc,batching_pars_vertex:Tc,batching_vertex:Ac,begin_vertex:bc,beginnormal_vertex:Rc,bsdfs:wc,iridescence_fragment:Cc,bumpmap_pars_fragment:Pc,clipping_planes_fragment:Dc,clipping_planes_pars_fragment:Lc,clipping_planes_pars_vertex:Uc,clipping_planes_vertex:Ic,color_fragment:Fc,color_pars_fragment:Nc,color_pars_vertex:Oc,color_vertex:Bc,common:zc,cube_uv_reflection_fragment:Gc,defaultnormal_vertex:Vc,displacementmap_pars_vertex:Hc,displacementmap_vertex:kc,emissivemap_fragment:Wc,emissivemap_pars_fragment:Xc,colorspace_fragment:qc,colorspace_pars_fragment:Yc,envmap_fragment:$c,envmap_common_pars_fragment:Kc,envmap_pars_fragment:Zc,envmap_pars_vertex:jc,envmap_physical_pars_fragment:cl,envmap_vertex:Jc,fog_vertex:Qc,fog_pars_vertex:tl,fog_fragment:el,fog_pars_fragment:nl,gradientmap_pars_fragment:il,lightmap_pars_fragment:rl,lights_lambert_fragment:sl,lights_lambert_pars_fragment:al,lights_pars_begin:ol,lights_toon_fragment:ll,lights_toon_pars_fragment:ul,lights_phong_fragment:hl,lights_phong_pars_fragment:fl,lights_physical_fragment:dl,lights_physical_pars_fragment:pl,lights_fragment_begin:ml,lights_fragment_maps:_l,lights_fragment_end:gl,logdepthbuf_fragment:vl,logdepthbuf_pars_fragment:xl,logdepthbuf_pars_vertex:Ml,logdepthbuf_vertex:Sl,map_fragment:El,map_pars_fragment:yl,map_particle_fragment:Tl,map_particle_pars_fragment:Al,metalnessmap_fragment:bl,metalnessmap_pars_fragment:Rl,morphinstance_vertex:wl,morphcolor_vertex:Cl,morphnormal_vertex:Pl,morphtarget_pars_vertex:Dl,morphtarget_vertex:Ll,normal_fragment_begin:Ul,normal_fragment_maps:Il,normal_pars_fragment:Fl,normal_pars_vertex:Nl,normal_vertex:Ol,normalmap_pars_fragment:Bl,clearcoat_normal_fragment_begin:zl,clearcoat_normal_fragment_maps:Gl,clearcoat_pars_fragment:Vl,iridescence_pars_fragment:Hl,opaque_fragment:kl,packing:Wl,premultiplied_alpha_fragment:Xl,project_vertex:ql,dithering_fragment:Yl,dithering_pars_fragment:$l,roughnessmap_fragment:Kl,roughnessmap_pars_fragment:Zl,shadowmap_pars_fragment:jl,shadowmap_pars_vertex:Jl,shadowmap_vertex:Ql,shadowmask_pars_fragment:tu,skinbase_vertex:eu,skinning_pars_vertex:nu,skinning_vertex:iu,skinnormal_vertex:ru,specularmap_fragment:su,specularmap_pars_fragment:au,tonemapping_fragment:ou,tonemapping_pars_fragment:cu,transmission_fragment:lu,transmission_pars_fragment:uu,uv_pars_fragment:hu,uv_pars_vertex:fu,uv_vertex:du,worldpos_vertex:pu,background_vert:mu,background_frag:_u,backgroundCube_vert:gu,backgroundCube_frag:vu,cube_vert:xu,cube_frag:Mu,depth_vert:Su,depth_frag:Eu,distanceRGBA_vert:yu,distanceRGBA_frag:Tu,equirect_vert:Au,equirect_frag:bu,linedashed_vert:Ru,linedashed_frag:wu,meshbasic_vert:Cu,meshbasic_frag:Pu,meshlambert_vert:Du,meshlambert_frag:Lu,meshmatcap_vert:Uu,meshmatcap_frag:Iu,meshnormal_vert:Fu,meshnormal_frag:Nu,meshphong_vert:Ou,meshphong_frag:Bu,meshphysical_vert:zu,meshphysical_frag:Gu,meshtoon_vert:Vu,meshtoon_frag:Hu,points_vert:ku,points_frag:Wu,shadow_vert:Xu,shadow_frag:qu,sprite_vert:Yu,sprite_frag:$u},Rt={common:{diffuse:{value:new jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new kt}},envmap:{envMap:{value:null},envMapRotation:{value:new kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new kt},normalScale:{value:new te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0},uvTransform:{value:new kt}},sprite:{diffuse:{value:new jt(16777215)},opacity:{value:1},center:{value:new te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}}},en={basic:{uniforms:be([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:be([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new jt(0)}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:be([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new jt(0)},specular:{value:new jt(1118481)},shininess:{value:30}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:be([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:be([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new jt(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:be([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:be([Rt.points,Rt.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:be([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:be([Rt.common,Rt.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:be([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:be([Rt.sprite,Rt.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new kt}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distanceRGBA:{uniforms:be([Rt.common,Rt.displacementmap,{referencePosition:{value:new lt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distanceRGBA_vert,fragmentShader:Xt.distanceRGBA_frag},shadow:{uniforms:be([Rt.lights,Rt.fog,{color:{value:new jt(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};en.physical={uniforms:be([en.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new kt},clearcoatNormalScale:{value:new te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new kt},sheen:{value:0},sheenColor:{value:new jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new kt},transmissionSamplerSize:{value:new te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new kt},attenuationDistance:{value:0},attenuationColor:{value:new jt(0)},specularColor:{value:new jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new kt},anisotropyVector:{value:new te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new kt}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};const vr={r:0,b:0,g:0},kn=new an,Ku=new ee;function Zu(i,t,e,n,r,s,o){const a=new jt(0);let c=s===!0?0:1,h,p,f=null,u=0,m=null;function g(S){let M=S.isScene===!0?S.background:null;return M&&M.isTexture&&(M=(S.backgroundBlurriness>0?e:t).get(M)),M}function _(S){let M=!1;const v=g(S);v===null?l(a,c):v&&v.isColor&&(l(v,1),M=!0);const A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function d(S,M){const v=g(M);v&&(v.isCubeTexture||v.mapping===306)?(p===void 0&&(p=new Je(new Ji(1,1,1),new On({name:"BackgroundCubeMaterial",uniforms:Ai(en.backgroundCube.uniforms),vertexShader:en.backgroundCube.vertexShader,fragmentShader:en.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(A,b,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(p)),kn.copy(M.backgroundRotation),kn.x*=-1,kn.y*=-1,kn.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(kn.y*=-1,kn.z*=-1),p.material.uniforms.envMap.value=v,p.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,p.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(Ku.makeRotationFromEuler(kn)),p.material.toneMapped=$t.getTransfer(v.colorSpace)!==ne,(f!==v||u!==v.version||m!==i.toneMapping)&&(p.material.needsUpdate=!0,f=v,u=v.version,m=i.toneMapping),p.layers.enableAll(),S.unshift(p,p.geometry,p.material,0,0,null)):v&&v.isTexture&&(h===void 0&&(h=new Je(new Nr(2,2),new On({name:"BackgroundMaterial",uniforms:Ai(en.background.uniforms),vertexShader:en.background.vertexShader,fragmentShader:en.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(h)),h.material.uniforms.t2D.value=v,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.toneMapped=$t.getTransfer(v.colorSpace)!==ne,v.matrixAutoUpdate===!0&&v.updateMatrix(),h.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||u!==v.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,f=v,u=v.version,m=i.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null))}function l(S,M){S.getRGB(vr,go(i)),n.buffers.color.setClear(vr.r,vr.g,vr.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(S,M=1){a.set(S),c=M,l(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,l(a,c)},render:_,addToRenderList:d}}function ju(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=u(null);let s=r,o=!1;function a(x,R,L,D,F){let k=!1;const N=f(D,L,R);s!==N&&(s=N,h(s.object)),k=m(x,D,L,F),k&&g(x,D,L,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,v(x,R,L,D),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function c(){return i.createVertexArray()}function h(x){return i.bindVertexArray(x)}function p(x){return i.deleteVertexArray(x)}function f(x,R,L){const D=L.wireframe===!0;let F=n[x.id];F===void 0&&(F={},n[x.id]=F);let k=F[R.id];k===void 0&&(k={},F[R.id]=k);let N=k[D];return N===void 0&&(N=u(c()),k[D]=N),N}function u(x){const R=[],L=[],D=[];for(let F=0;F<e;F++)R[F]=0,L[F]=0,D[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:L,attributeDivisors:D,object:x,attributes:{},index:null}}function m(x,R,L,D){const F=s.attributes,k=R.attributes;let N=0;const O=L.getAttributes();for(const G in O)if(O[G].location>=0){const K=F[G];let rt=k[G];if(rt===void 0&&(G==="instanceMatrix"&&x.instanceMatrix&&(rt=x.instanceMatrix),G==="instanceColor"&&x.instanceColor&&(rt=x.instanceColor)),K===void 0||K.attribute!==rt||rt&&K.data!==rt.data)return!0;N++}return s.attributesNum!==N||s.index!==D}function g(x,R,L,D){const F={},k=R.attributes;let N=0;const O=L.getAttributes();for(const G in O)if(O[G].location>=0){let K=k[G];K===void 0&&(G==="instanceMatrix"&&x.instanceMatrix&&(K=x.instanceMatrix),G==="instanceColor"&&x.instanceColor&&(K=x.instanceColor));const rt={};rt.attribute=K,K&&K.data&&(rt.data=K.data),F[G]=rt,N++}s.attributes=F,s.attributesNum=N,s.index=D}function _(){const x=s.newAttributes;for(let R=0,L=x.length;R<L;R++)x[R]=0}function d(x){l(x,0)}function l(x,R){const L=s.newAttributes,D=s.enabledAttributes,F=s.attributeDivisors;L[x]=1,D[x]===0&&(i.enableVertexAttribArray(x),D[x]=1),F[x]!==R&&(i.vertexAttribDivisor(x,R),F[x]=R)}function S(){const x=s.newAttributes,R=s.enabledAttributes;for(let L=0,D=R.length;L<D;L++)R[L]!==x[L]&&(i.disableVertexAttribArray(L),R[L]=0)}function M(x,R,L,D,F,k,N){N===!0?i.vertexAttribIPointer(x,R,L,F,k):i.vertexAttribPointer(x,R,L,D,F,k)}function v(x,R,L,D){_();const F=D.attributes,k=L.getAttributes(),N=R.defaultAttributeValues;for(const O in k){const G=k[O];if(G.location>=0){let X=F[O];if(X===void 0&&(O==="instanceMatrix"&&x.instanceMatrix&&(X=x.instanceMatrix),O==="instanceColor"&&x.instanceColor&&(X=x.instanceColor)),X!==void 0){const K=X.normalized,rt=X.itemSize,xt=t.get(X);if(xt===void 0)continue;const ct=xt.buffer,z=xt.type,Z=xt.bytesPerElement,j=z===i.INT||z===i.UNSIGNED_INT||X.gpuType===1013;if(X.isInterleavedBufferAttribute){const V=X.data,I=V.stride,W=X.offset;if(V.isInstancedInterleavedBuffer){for(let H=0;H<G.locationSize;H++)l(G.location+H,V.meshPerAttribute);x.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let H=0;H<G.locationSize;H++)d(G.location+H);i.bindBuffer(i.ARRAY_BUFFER,ct);for(let H=0;H<G.locationSize;H++)M(G.location+H,rt/G.locationSize,z,K,I*Z,(W+rt/G.locationSize*H)*Z,j)}else{if(X.isInstancedBufferAttribute){for(let V=0;V<G.locationSize;V++)l(G.location+V,X.meshPerAttribute);x.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let V=0;V<G.locationSize;V++)d(G.location+V);i.bindBuffer(i.ARRAY_BUFFER,ct);for(let V=0;V<G.locationSize;V++)M(G.location+V,rt/G.locationSize,z,K,rt*Z,rt/G.locationSize*V*Z,j)}}else if(N!==void 0){const K=N[O];if(K!==void 0)switch(K.length){case 2:i.vertexAttrib2fv(G.location,K);break;case 3:i.vertexAttrib3fv(G.location,K);break;case 4:i.vertexAttrib4fv(G.location,K);break;default:i.vertexAttrib1fv(G.location,K)}}}}S()}function A(){w();for(const x in n){const R=n[x];for(const L in R){const D=R[L];for(const F in D)p(D[F].object),delete D[F];delete R[L]}delete n[x]}}function b(x){if(n[x.id]===void 0)return;const R=n[x.id];for(const L in R){const D=R[L];for(const F in D)p(D[F].object),delete D[F];delete R[L]}delete n[x.id]}function T(x){for(const R in n){const L=n[R];if(L[x.id]===void 0)continue;const D=L[x.id];for(const F in D)p(D[F].object),delete D[F];delete L[x.id]}}function w(){y(),o=!0,s!==r&&(s=r,h(s.object))}function y(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:w,resetDefaultState:y,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:d,disableUnusedAttributes:S}}function Ju(i,t,e){let n;function r(h){n=h}function s(h,p){i.drawArrays(n,h,p),e.update(p,n,1)}function o(h,p,f){f!==0&&(i.drawArraysInstanced(n,h,p,f),e.update(p,n,f))}function a(h,p,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,p,0,f);let m=0;for(let g=0;g<f;g++)m+=p[g];e.update(m,n,1)}function c(h,p,f,u){if(f===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<h.length;g++)o(h[g],p[g],u[g]);else{m.multiDrawArraysInstancedWEBGL(n,h,0,p,0,u,0,f);let g=0;for(let _=0;_<f;_++)g+=p[_]*u[_];e.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Qu(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(T){return!(T!==1023&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const w=T===1016&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==1009&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==1015&&!w)}function c(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp";const p=c(h);p!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",p,"instead."),h=p);const f=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),l=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:m,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:d,maxAttributes:l,maxVertexUniforms:S,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:A,maxSamples:b}}function th(i){const t=this;let e=null,n=0,r=!1,s=!1;const o=new qn,a=new kt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const m=f.length!==0||u||n!==0||r;return r=u,n=f.length,m},this.beginShadows=function(){s=!0,p(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,u){e=p(f,u,0)},this.setState=function(f,u,m){const g=f.clippingPlanes,_=f.clipIntersection,d=f.clipShadows,l=i.get(f);if(!r||g===null||g.length===0||s&&!d)s?p(null):h();else{const S=s?0:n,M=S*4;let v=l.clippingState||null;c.value=v,v=p(g,u,M,m);for(let A=0;A!==M;++A)v[A]=e[A];l.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function h(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function p(f,u,m,g){const _=f!==null?f.length:0;let d=null;if(_!==0){if(d=c.value,g!==!0||d===null){const l=m+_*4,S=u.matrixWorldInverse;a.getNormalMatrix(S),(d===null||d.length<l)&&(d=new Float32Array(l));for(let M=0,v=m;M!==_;++M,v+=4)o.copy(f[M]).applyMatrix4(S,a),o.normal.toArray(d,v),d[v+3]=o.constant}c.value=d,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,d}}function eh(i){let t=new WeakMap;function e(o,a){return a===303?o.mapping=301:a===304&&(o.mapping=302),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===303||a===304)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const h=new fc(c.height);return h.fromEquirectangularTexture(i,o),t.set(o,h),o.addEventListener("dispose",r),e(h.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}class So extends vo{constructor(t=-1,e=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-t,o=n+t,a=r+e,c=r-e;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=h*this.view.offsetX,o=s+h*this.view.width,a-=p*this.view.offsetY,c=a-p*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const vi=4,Ma=[.125,.215,.35,.446,.526,.582],jn=20,os=new So,Sa=new jt;let cs=null,ls=0,us=0,hs=!1;const Yn=(1+Math.sqrt(5))/2,di=1/Yn,Ea=[new lt(-Yn,di,0),new lt(Yn,di,0),new lt(-di,0,Yn),new lt(di,0,Yn),new lt(0,Yn,-di),new lt(0,Yn,di),new lt(-1,1,-1),new lt(1,1,-1),new lt(-1,1,1),new lt(1,1,1)];class ya{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,r=100){cs=this._renderer.getRenderTarget(),ls=this._renderer.getActiveCubeFace(),us=this._renderer.getActiveMipmapLevel(),hs=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,r,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ba(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Aa(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(cs,ls,us),this._renderer.xr.enabled=hs,t.scissorTest=!1,xr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===301||t.mapping===302?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),cs=this._renderer.getRenderTarget(),ls=this._renderer.getActiveCubeFace(),us=this._renderer.getActiveMipmapLevel(),hs=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:1006,minFilter:1006,generateMipmaps:!1,type:1016,format:1023,colorSpace:bi,depthBuffer:!1},r=Ta(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ta(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=nh(s)),this._blurMaterial=ih(s,t,e)}return r}_compileMaterial(t){const e=new Je(this._lodPlanes[0],t);this._renderer.compile(e,os)}_sceneToCubeUV(t,e,n,r){const a=new $e(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],p=this._renderer,f=p.autoClear,u=p.toneMapping;p.getClearColor(Sa),p.toneMapping=0,p.autoClear=!1;const m=new mo({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),g=new Je(new Ji,m);let _=!1;const d=t.background;d?d.isColor&&(m.color.copy(d),t.background=null,_=!0):(m.color.copy(Sa),_=!0);for(let l=0;l<6;l++){const S=l%3;S===0?(a.up.set(0,c[l],0),a.lookAt(h[l],0,0)):S===1?(a.up.set(0,0,c[l]),a.lookAt(0,h[l],0)):(a.up.set(0,c[l],0),a.lookAt(0,0,h[l]));const M=this._cubeSize;xr(r,S*M,l>2?M:0,M,M),p.setRenderTarget(r),_&&p.render(g,a),p.render(t,a)}g.geometry.dispose(),g.material.dispose(),p.toneMapping=u,p.autoClear=f,t.background=d}_textureToCubeUV(t,e){const n=this._renderer,r=t.mapping===301||t.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=ba()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Aa());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new Je(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const c=this._cubeSize;xr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,os)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Ea[(r-s-1)%Ea.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,r,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,r,"latitudinal",s),this._halfBlur(o,t,n,n,r,"longitudinal",s)}_halfBlur(t,e,n,r,s,o,a){const c=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const p=3,f=new Je(this._lodPlanes[r],h),u=h.uniforms,m=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*jn-1),_=s/g,d=isFinite(s)?1+Math.floor(p*_):jn;d>jn&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${jn}`);const l=[];let S=0;for(let T=0;T<jn;++T){const w=T/_,y=Math.exp(-w*w/2);l.push(y),T===0?S+=y:T<d&&(S+=2*y)}for(let T=0;T<l.length;T++)l[T]=l[T]/S;u.envMap.value=t.texture,u.samples.value=d,u.weights.value=l,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:M}=this;u.dTheta.value=g,u.mipInt.value=M-n;const v=this._sizeLods[r],A=3*v*(r>M-vi?r-M+vi:0),b=4*(this._cubeSize-v);xr(e,A,b,3*v,2*v),c.setRenderTarget(e),c.render(f,os)}}function nh(i){const t=[],e=[],n=[];let r=i;const s=i-vi+1+Ma.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);e.push(a);let c=1/a;o>i-vi?c=Ma[o-i+vi-1]:o===0&&(c=0),n.push(c);const h=1/(a-2),p=-h,f=1+h,u=[p,p,f,p,f,f,p,p,f,f,p,f],m=6,g=6,_=3,d=2,l=1,S=new Float32Array(_*g*m),M=new Float32Array(d*g*m),v=new Float32Array(l*g*m);for(let b=0;b<m;b++){const T=b%3*2/3-1,w=b>2?0:-1,y=[T,w,0,T+2/3,w,0,T+2/3,w+1,0,T,w,0,T+2/3,w+1,0,T,w+1,0];S.set(y,_*g*b),M.set(u,d*g*b);const x=[b,b,b,b,b,b];v.set(x,l*g*b)}const A=new Sn;A.setAttribute("position",new Fe(S,_)),A.setAttribute("uv",new Fe(M,d)),A.setAttribute("faceIndex",new Fe(v,l)),t.push(A),r>vi&&r--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ta(i,t,e){const n=new Qn(i,t,e);return n.texture.mapping=306,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function xr(i,t,e,n,r){i.viewport.set(t,e,n,r),i.scissor.set(t,e,n,r)}function ih(i,t,e){const n=new Float32Array(jn),r=new lt(0,1,0);return new On({name:"SphericalGaussianBlur",defines:{n:jn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Ws(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Aa(){return new On({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ws(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function ba(){return new On({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ws(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Ws(){return`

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
	`}function rh(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,h=c===303||c===304,p=c===301||c===302;if(h||p){let f=t.get(a);const u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new ya(i)),f=h?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{const m=a.image;return h&&m&&m.height>0||p&&m&&r(m)?(e===null&&(e=new ya(i)),f=h?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let c=0;const h=6;for(let p=0;p<h;p++)a[p]!==void 0&&c++;return c===h}function s(a){const c=a.target;c.removeEventListener("dispose",s);const h=t.get(c);h!==void 0&&(t.delete(c),h.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function sh(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const r=e(n);return r===null&&ki("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function ah(i,t,e,n){const r={},s=new WeakMap;function o(f){const u=f.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);for(const g in u.morphAttributes){const _=u.morphAttributes[g];for(let d=0,l=_.length;d<l;d++)t.remove(_[d])}u.removeEventListener("dispose",o),delete r[u.id];const m=s.get(u);m&&(t.remove(m),s.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(f,u){return r[u.id]===!0||(u.addEventListener("dispose",o),r[u.id]=!0,e.memory.geometries++),u}function c(f){const u=f.attributes;for(const g in u)t.update(u[g],i.ARRAY_BUFFER);const m=f.morphAttributes;for(const g in m){const _=m[g];for(let d=0,l=_.length;d<l;d++)t.update(_[d],i.ARRAY_BUFFER)}}function h(f){const u=[],m=f.index,g=f.attributes.position;let _=0;if(m!==null){const S=m.array;_=m.version;for(let M=0,v=S.length;M<v;M+=3){const A=S[M+0],b=S[M+1],T=S[M+2];u.push(A,b,b,T,T,A)}}else if(g!==void 0){const S=g.array;_=g.version;for(let M=0,v=S.length/3-1;M<v;M+=3){const A=M+0,b=M+1,T=M+2;u.push(A,b,b,T,T,A)}}else return;const d=new(lo(u)?_o:Fr)(u,1);d.version=_;const l=s.get(f);l&&t.remove(l),s.set(f,d)}function p(f){const u=s.get(f);if(u){const m=f.index;m!==null&&u.version<m.version&&h(f)}else h(f);return s.get(f)}return{get:a,update:c,getWireframeAttribute:p}}function oh(i,t,e){let n;function r(u){n=u}let s,o;function a(u){s=u.type,o=u.bytesPerElement}function c(u,m){i.drawElements(n,m,s,u*o),e.update(m,n,1)}function h(u,m,g){g!==0&&(i.drawElementsInstanced(n,m,s,u*o,g),e.update(m,n,g))}function p(u,m,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,s,u,0,g);let d=0;for(let l=0;l<g;l++)d+=m[l];e.update(d,n,1)}function f(u,m,g,_){if(g===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let l=0;l<u.length;l++)h(u[l]/o,m[l],_[l]);else{d.multiDrawElementsInstancedWEBGL(n,m,0,s,u,0,_,0,g);let l=0;for(let S=0;S<g;S++)l+=m[S]*_[S];e.update(l,n,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=h,this.renderMultiDraw=p,this.renderMultiDrawInstances=f}function ch(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(s/3);break;case i.LINES:e.lines+=a*(s/2);break;case i.LINE_STRIP:e.lines+=a*(s-1);break;case i.LINE_LOOP:e.lines+=a*s;break;case i.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function lh(i,t,e){const n=new WeakMap,r=new ue;function s(o,a,c){const h=o.morphTargetInfluences,p=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=p!==void 0?p.length:0;let u=n.get(a);if(u===void 0||u.count!==f){let y=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",y)};u!==void 0&&u.texture.dispose();const m=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],l=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let M=0;m===!0&&(M=1),g===!0&&(M=2),_===!0&&(M=3);let v=a.attributes.position.count*M,A=1;v>t.maxTextureSize&&(A=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);const b=new Float32Array(v*A*4*f),T=new ho(b,v,A,f);T.type=1015,T.needsUpdate=!0;const w=M*4;for(let x=0;x<f;x++){const R=d[x],L=l[x],D=S[x],F=v*A*4*x;for(let k=0;k<R.count;k++){const N=k*w;m===!0&&(r.fromBufferAttribute(R,k),b[F+N+0]=r.x,b[F+N+1]=r.y,b[F+N+2]=r.z,b[F+N+3]=0),g===!0&&(r.fromBufferAttribute(L,k),b[F+N+4]=r.x,b[F+N+5]=r.y,b[F+N+6]=r.z,b[F+N+7]=0),_===!0&&(r.fromBufferAttribute(D,k),b[F+N+8]=r.x,b[F+N+9]=r.y,b[F+N+10]=r.z,b[F+N+11]=D.itemSize===4?r.w:1)}}u={count:f,texture:T,size:new te(v,A)},n.set(a,u),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let m=0;for(let _=0;_<h.length;_++)m+=h[_];const g=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",h)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:s}}function uh(i,t,e,n){let r=new WeakMap;function s(c){const h=n.render.frame,p=c.geometry,f=t.get(c,p);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return f}function o(){r=new WeakMap}function a(c){const h=c.target;h.removeEventListener("dispose",a),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:s,dispose:o}}class Eo extends De{constructor(t,e,n,r,s,o,a,c,h,p=1026){if(p!==1026&&p!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&p===1026&&(n=1014),n===void 0&&p===1027&&(n=1020),super(null,r,s,o,a,c,p,n,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:1003,this.minFilter=c!==void 0?c:1003,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const yo=new De,Ra=new Eo(1,1),To=new ho,Ao=new Zo,bo=new xo,wa=[],Ca=[],Pa=new Float32Array(16),Da=new Float32Array(9),La=new Float32Array(4);function wi(i,t,e){const n=i[0];if(n<=0||n>0)return i;const r=t*e;let s=wa[r];if(s===void 0&&(s=new Float32Array(r),wa[r]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(s,a)}return s}function pe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function me(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Or(i,t){let e=Ca[t];e===void 0&&(e=new Int32Array(t),Ca[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function hh(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function fh(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pe(e,t))return;i.uniform2fv(this.addr,t),me(e,t)}}function dh(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(pe(e,t))return;i.uniform3fv(this.addr,t),me(e,t)}}function ph(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pe(e,t))return;i.uniform4fv(this.addr,t),me(e,t)}}function mh(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(pe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),me(e,t)}else{if(pe(e,n))return;La.set(n),i.uniformMatrix2fv(this.addr,!1,La),me(e,n)}}function _h(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(pe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),me(e,t)}else{if(pe(e,n))return;Da.set(n),i.uniformMatrix3fv(this.addr,!1,Da),me(e,n)}}function gh(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(pe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),me(e,t)}else{if(pe(e,n))return;Pa.set(n),i.uniformMatrix4fv(this.addr,!1,Pa),me(e,n)}}function vh(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function xh(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pe(e,t))return;i.uniform2iv(this.addr,t),me(e,t)}}function Mh(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pe(e,t))return;i.uniform3iv(this.addr,t),me(e,t)}}function Sh(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pe(e,t))return;i.uniform4iv(this.addr,t),me(e,t)}}function Eh(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function yh(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pe(e,t))return;i.uniform2uiv(this.addr,t),me(e,t)}}function Th(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pe(e,t))return;i.uniform3uiv(this.addr,t),me(e,t)}}function Ah(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pe(e,t))return;i.uniform4uiv(this.addr,t),me(e,t)}}function bh(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Ra.compareFunction=515,s=Ra):s=yo,e.setTexture2D(t||s,r)}function Rh(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||Ao,r)}function wh(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTextureCube(t||bo,r)}function Ch(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||To,r)}function Ph(i){switch(i){case 5126:return hh;case 35664:return fh;case 35665:return dh;case 35666:return ph;case 35674:return mh;case 35675:return _h;case 35676:return gh;case 5124:case 35670:return vh;case 35667:case 35671:return xh;case 35668:case 35672:return Mh;case 35669:case 35673:return Sh;case 5125:return Eh;case 36294:return yh;case 36295:return Th;case 36296:return Ah;case 35678:case 36198:case 36298:case 36306:case 35682:return bh;case 35679:case 36299:case 36307:return Rh;case 35680:case 36300:case 36308:case 36293:return wh;case 36289:case 36303:case 36311:case 36292:return Ch}}function Dh(i,t){i.uniform1fv(this.addr,t)}function Lh(i,t){const e=wi(t,this.size,2);i.uniform2fv(this.addr,e)}function Uh(i,t){const e=wi(t,this.size,3);i.uniform3fv(this.addr,e)}function Ih(i,t){const e=wi(t,this.size,4);i.uniform4fv(this.addr,e)}function Fh(i,t){const e=wi(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Nh(i,t){const e=wi(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Oh(i,t){const e=wi(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Bh(i,t){i.uniform1iv(this.addr,t)}function zh(i,t){i.uniform2iv(this.addr,t)}function Gh(i,t){i.uniform3iv(this.addr,t)}function Vh(i,t){i.uniform4iv(this.addr,t)}function Hh(i,t){i.uniform1uiv(this.addr,t)}function kh(i,t){i.uniform2uiv(this.addr,t)}function Wh(i,t){i.uniform3uiv(this.addr,t)}function Xh(i,t){i.uniform4uiv(this.addr,t)}function qh(i,t,e){const n=this.cache,r=t.length,s=Or(e,r);pe(n,s)||(i.uniform1iv(this.addr,s),me(n,s));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||yo,s[o])}function Yh(i,t,e){const n=this.cache,r=t.length,s=Or(e,r);pe(n,s)||(i.uniform1iv(this.addr,s),me(n,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||Ao,s[o])}function $h(i,t,e){const n=this.cache,r=t.length,s=Or(e,r);pe(n,s)||(i.uniform1iv(this.addr,s),me(n,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||bo,s[o])}function Kh(i,t,e){const n=this.cache,r=t.length,s=Or(e,r);pe(n,s)||(i.uniform1iv(this.addr,s),me(n,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||To,s[o])}function Zh(i){switch(i){case 5126:return Dh;case 35664:return Lh;case 35665:return Uh;case 35666:return Ih;case 35674:return Fh;case 35675:return Nh;case 35676:return Oh;case 5124:case 35670:return Bh;case 35667:case 35671:return zh;case 35668:case 35672:return Gh;case 35669:case 35673:return Vh;case 5125:return Hh;case 36294:return kh;case 36295:return Wh;case 36296:return Xh;case 35678:case 36198:case 36298:case 36306:case 35682:return qh;case 35679:case 36299:case 36307:return Yh;case 35680:case 36300:case 36308:case 36293:return $h;case 36289:case 36303:case 36311:case 36292:return Kh}}class jh{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ph(e.type)}}class Jh{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Zh(e.type)}}class Qh{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(t,e[a.id],n)}}}const fs=/(\w+)(\])?(\[|\.)?/g;function Ua(i,t){i.seq.push(t),i.map[t.id]=t}function tf(i,t,e){const n=i.name,r=n.length;for(fs.lastIndex=0;;){const s=fs.exec(n),o=fs.lastIndex;let a=s[1];const c=s[2]==="]",h=s[3];if(c&&(a=a|0),h===void 0||h==="["&&o+2===r){Ua(e,h===void 0?new jh(a,i,t):new Jh(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new Qh(a),Ua(e,f)),e=f}}}class Rr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=t.getActiveUniform(e,r),o=t.getUniformLocation(e,s.name);tf(s,o,this)}}setValue(t,e,n,r){const s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){const r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,o=e.length;s!==o;++s){const a=e[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,r)}}static seqWithValue(t,e){const n=[];for(let r=0,s=t.length;r!==s;++r){const o=t[r];o.id in e&&n.push(o)}return n}}function Ia(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const ef=37297;let nf=0;function rf(i,t){const e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Fa=new kt;function sf(i){$t._getMatrix(Fa,$t.workingColorSpace,i);const t=`mat3( ${Fa.elements.map(e=>e.toFixed(4))} )`;switch($t.getTransfer(i)){case Ir:return[t,"LinearTransferOETF"];case ne:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Na(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=i.getShaderInfoLog(t).trim();if(n&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const o=parseInt(s[1]);return e.toUpperCase()+`

`+r+`

`+rf(i.getShaderSource(t),o)}else return r}function af(i,t){const e=sf(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function of(i,t){let e;switch(t){case 1:e="Linear";break;case 2:e="Reinhard";break;case 3:e="Cineon";break;case 4:e="ACESFilmic";break;case 6:e="AgX";break;case 7:e="Neutral";break;case 5:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Mr=new lt;function cf(){$t.getLuminanceCoefficients(Mr);const i=Mr.x.toFixed(4),t=Mr.y.toFixed(4),e=Mr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lf(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wi).join(`
`)}function uf(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function hf(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(t,r),o=s.name;let a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Wi(i){return i!==""}function Oa(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ba(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const ff=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ls(i){return i.replace(ff,pf)}const df=new Map;function pf(i,t){let e=Xt[t];if(e===void 0){const n=df.get(t);if(n!==void 0)e=Xt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ls(e)}const mf=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function za(i){return i.replace(mf,_f)}function _f(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Ga(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function gf(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===1?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===2?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===3&&(t="SHADOWMAP_TYPE_VSM"),t}function vf(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case 301:case 302:t="ENVMAP_TYPE_CUBE";break;case 306:t="ENVMAP_TYPE_CUBE_UV";break}return t}function xf(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case 302:t="ENVMAP_MODE_REFRACTION";break}return t}function Mf(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case 0:t="ENVMAP_BLENDING_MULTIPLY";break;case 1:t="ENVMAP_BLENDING_MIX";break;case 2:t="ENVMAP_BLENDING_ADD";break}return t}function Sf(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Ef(i,t,e,n){const r=i.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=gf(e),h=vf(e),p=xf(e),f=Mf(e),u=Sf(e),m=lf(e),g=uf(s),_=r.createProgram();let d,l,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Wi).join(`
`),d.length>0&&(d+=`
`),l=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Wi).join(`
`),l.length>0&&(l+=`
`)):(d=[Ga(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+p:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wi).join(`
`),l=[Ga(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+p:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==0?"#define TONE_MAPPING":"",e.toneMapping!==0?Xt.tonemapping_pars_fragment:"",e.toneMapping!==0?of("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,af("linearToOutputTexel",e.outputColorSpace),cf(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Wi).join(`
`)),o=Ls(o),o=Oa(o,e),o=Ba(o,e),a=Ls(a),a=Oa(a,e),a=Ba(a,e),o=za(o),a=za(a),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,d=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,l=["#define varying in",e.glslVersion===Qs?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Qs?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+l);const M=S+d+o,v=S+l+a,A=Ia(r,r.VERTEX_SHADER,M),b=Ia(r,r.FRAGMENT_SHADER,v);r.attachShader(_,A),r.attachShader(_,b),e.index0AttributeName!==void 0?r.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function T(R){if(i.debug.checkShaderErrors){const L=r.getProgramInfoLog(_).trim(),D=r.getShaderInfoLog(A).trim(),F=r.getShaderInfoLog(b).trim();let k=!0,N=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,_,A,b);else{const O=Na(r,A,"vertex"),G=Na(r,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+L+`
`+O+`
`+G)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(D===""||F==="")&&(N=!1);N&&(R.diagnostics={runnable:k,programLog:L,vertexShader:{log:D,prefix:d},fragmentShader:{log:F,prefix:l}})}r.deleteShader(A),r.deleteShader(b),w=new Rr(r,_),y=hf(r,_)}let w;this.getUniforms=function(){return w===void 0&&T(this),w};let y;this.getAttributes=function(){return y===void 0&&T(this),y};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=r.getProgramParameter(_,ef)),x},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=nf++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=b,this}let yf=0;class Tf{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Af(t),e.set(t,n)),n}}class Af{constructor(t){this.id=yf++,this.code=t,this.usedTimes=0}}function bf(i,t,e,n,r,s,o){const a=new Hs,c=new Tf,h=new Set,p=[],f=r.logarithmicDepthBuffer,u=r.vertexTextures;let m=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return h.add(y),y===0?"uv":`uv${y}`}function d(y,x,R,L,D){const F=L.fog,k=D.geometry,N=y.isMeshStandardMaterial?L.environment:null,O=(y.isMeshStandardMaterial?e:t).get(y.envMap||N),G=O&&O.mapping===306?O.image.height:null,X=g[y.type];y.precision!==null&&(m=r.getMaxPrecision(y.precision),m!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",m,"instead."));const K=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,rt=K!==void 0?K.length:0;let xt=0;k.morphAttributes.position!==void 0&&(xt=1),k.morphAttributes.normal!==void 0&&(xt=2),k.morphAttributes.color!==void 0&&(xt=3);let ct,z,Z,j;if(X){const Kt=en[X];ct=Kt.vertexShader,z=Kt.fragmentShader}else ct=y.vertexShader,z=y.fragmentShader,c.update(y),Z=c.getVertexShaderID(y),j=c.getFragmentShaderID(y);const V=i.getRenderTarget(),I=i.state.buffers.depth.getReversed(),W=D.isInstancedMesh===!0,H=D.isBatchedMesh===!0,J=!!y.map,Q=!!y.matcap,tt=!!O,U=!!y.aoMap,gt=!!y.lightMap,pt=!!y.bumpMap,Mt=!!y.normalMap,ot=!!y.displacementMap,ft=!!y.emissiveMap,ut=!!y.metalnessMap,C=!!y.roughnessMap,E=y.anisotropy>0,B=y.clearcoat>0,et=y.dispersion>0,nt=y.iridescence>0,it=y.sheen>0,St=y.transmission>0,mt=E&&!!y.anisotropyMap,vt=B&&!!y.clearcoatMap,Pt=B&&!!y.clearcoatNormalMap,dt=B&&!!y.clearcoatRoughnessMap,At=nt&&!!y.iridescenceMap,Lt=nt&&!!y.iridescenceThicknessMap,Dt=it&&!!y.sheenColorMap,yt=it&&!!y.sheenRoughnessMap,Gt=!!y.specularMap,Bt=!!y.specularColorMap,qt=!!y.specularIntensityMap,q=St&&!!y.transmissionMap,Tt=St&&!!y.thicknessMap,ht=!!y.gradientMap,_t=!!y.alphaMap,wt=y.alphaTest>0,bt=!!y.alphaHash,Ht=!!y.extensions;let oe=0;y.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(oe=i.toneMapping);const _e={shaderID:X,shaderType:y.type,shaderName:y.name,vertexShader:ct,fragmentShader:z,defines:y.defines,customVertexShaderID:Z,customFragmentShaderID:j,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:m,batching:H,batchingColor:H&&D._colorsTexture!==null,instancing:W,instancingColor:W&&D.instanceColor!==null,instancingMorph:W&&D.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:V===null?i.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:bi,alphaToCoverage:!!y.alphaToCoverage,map:J,matcap:Q,envMap:tt,envMapMode:tt&&O.mapping,envMapCubeUVHeight:G,aoMap:U,lightMap:gt,bumpMap:pt,normalMap:Mt,displacementMap:u&&ot,emissiveMap:ft,normalMapObjectSpace:Mt&&y.normalMapType===1,normalMapTangentSpace:Mt&&y.normalMapType===0,metalnessMap:ut,roughnessMap:C,anisotropy:E,anisotropyMap:mt,clearcoat:B,clearcoatMap:vt,clearcoatNormalMap:Pt,clearcoatRoughnessMap:dt,dispersion:et,iridescence:nt,iridescenceMap:At,iridescenceThicknessMap:Lt,sheen:it,sheenColorMap:Dt,sheenRoughnessMap:yt,specularMap:Gt,specularColorMap:Bt,specularIntensityMap:qt,transmission:St,transmissionMap:q,thicknessMap:Tt,gradientMap:ht,opaque:y.transparent===!1&&y.blending===1&&y.alphaToCoverage===!1,alphaMap:_t,alphaTest:wt,alphaHash:bt,combine:y.combine,mapUv:J&&_(y.map.channel),aoMapUv:U&&_(y.aoMap.channel),lightMapUv:gt&&_(y.lightMap.channel),bumpMapUv:pt&&_(y.bumpMap.channel),normalMapUv:Mt&&_(y.normalMap.channel),displacementMapUv:ot&&_(y.displacementMap.channel),emissiveMapUv:ft&&_(y.emissiveMap.channel),metalnessMapUv:ut&&_(y.metalnessMap.channel),roughnessMapUv:C&&_(y.roughnessMap.channel),anisotropyMapUv:mt&&_(y.anisotropyMap.channel),clearcoatMapUv:vt&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:Pt&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:dt&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:At&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:Lt&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:yt&&_(y.sheenRoughnessMap.channel),specularMapUv:Gt&&_(y.specularMap.channel),specularColorMapUv:Bt&&_(y.specularColorMap.channel),specularIntensityMapUv:qt&&_(y.specularIntensityMap.channel),transmissionMapUv:q&&_(y.transmissionMap.channel),thicknessMapUv:Tt&&_(y.thicknessMap.channel),alphaMapUv:_t&&_(y.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Mt||E),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!k.attributes.uv&&(J||_t),fog:!!F,useFog:y.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:I,skinning:D.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:xt,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:oe,decodeVideoTexture:J&&y.map.isVideoTexture===!0&&$t.getTransfer(y.map.colorSpace)===ne,decodeVideoTextureEmissive:ft&&y.emissiveMap.isVideoTexture===!0&&$t.getTransfer(y.emissiveMap.colorSpace)===ne,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===2,flipSided:y.side===1,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ht&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&y.extensions.multiDraw===!0||H)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return _e.vertexUv1s=h.has(1),_e.vertexUv2s=h.has(2),_e.vertexUv3s=h.has(3),h.clear(),_e}function l(y){const x=[];if(y.shaderID?x.push(y.shaderID):(x.push(y.customVertexShaderID),x.push(y.customFragmentShaderID)),y.defines!==void 0)for(const R in y.defines)x.push(R),x.push(y.defines[R]);return y.isRawShaderMaterial===!1&&(S(x,y),M(x,y),x.push(i.outputColorSpace)),x.push(y.customProgramCacheKey),x.join()}function S(y,x){y.push(x.precision),y.push(x.outputColorSpace),y.push(x.envMapMode),y.push(x.envMapCubeUVHeight),y.push(x.mapUv),y.push(x.alphaMapUv),y.push(x.lightMapUv),y.push(x.aoMapUv),y.push(x.bumpMapUv),y.push(x.normalMapUv),y.push(x.displacementMapUv),y.push(x.emissiveMapUv),y.push(x.metalnessMapUv),y.push(x.roughnessMapUv),y.push(x.anisotropyMapUv),y.push(x.clearcoatMapUv),y.push(x.clearcoatNormalMapUv),y.push(x.clearcoatRoughnessMapUv),y.push(x.iridescenceMapUv),y.push(x.iridescenceThicknessMapUv),y.push(x.sheenColorMapUv),y.push(x.sheenRoughnessMapUv),y.push(x.specularMapUv),y.push(x.specularColorMapUv),y.push(x.specularIntensityMapUv),y.push(x.transmissionMapUv),y.push(x.thicknessMapUv),y.push(x.combine),y.push(x.fogExp2),y.push(x.sizeAttenuation),y.push(x.morphTargetsCount),y.push(x.morphAttributeCount),y.push(x.numDirLights),y.push(x.numPointLights),y.push(x.numSpotLights),y.push(x.numSpotLightMaps),y.push(x.numHemiLights),y.push(x.numRectAreaLights),y.push(x.numDirLightShadows),y.push(x.numPointLightShadows),y.push(x.numSpotLightShadows),y.push(x.numSpotLightShadowsWithMaps),y.push(x.numLightProbes),y.push(x.shadowMapType),y.push(x.toneMapping),y.push(x.numClippingPlanes),y.push(x.numClipIntersection),y.push(x.depthPacking)}function M(y,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reverseDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),y.push(a.mask)}function v(y){const x=g[y.type];let R;if(x){const L=en[x];R=cc.clone(L.uniforms)}else R=y.uniforms;return R}function A(y,x){let R;for(let L=0,D=p.length;L<D;L++){const F=p[L];if(F.cacheKey===x){R=F,++R.usedTimes;break}}return R===void 0&&(R=new Ef(i,x,y,s),p.push(R)),R}function b(y){if(--y.usedTimes===0){const x=p.indexOf(y);p[x]=p[p.length-1],p.pop(),y.destroy()}}function T(y){c.remove(y)}function w(){c.dispose()}return{getParameters:d,getProgramCacheKey:l,getUniforms:v,acquireProgram:A,releaseProgram:b,releaseShaderCache:T,programs:p,dispose:w}}function Rf(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,c){i.get(o)[a]=c}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function wf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Va(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ha(){const i=[];let t=0;const e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function o(f,u,m,g,_,d){let l=i[t];return l===void 0?(l={id:f.id,object:f,geometry:u,material:m,groupOrder:g,renderOrder:f.renderOrder,z:_,group:d},i[t]=l):(l.id=f.id,l.object=f,l.geometry=u,l.material=m,l.groupOrder=g,l.renderOrder=f.renderOrder,l.z=_,l.group=d),t++,l}function a(f,u,m,g,_,d){const l=o(f,u,m,g,_,d);m.transmission>0?n.push(l):m.transparent===!0?r.push(l):e.push(l)}function c(f,u,m,g,_,d){const l=o(f,u,m,g,_,d);m.transmission>0?n.unshift(l):m.transparent===!0?r.unshift(l):e.unshift(l)}function h(f,u){e.length>1&&e.sort(f||wf),n.length>1&&n.sort(u||Va),r.length>1&&r.sort(u||Va)}function p(){for(let f=t,u=i.length;f<u;f++){const m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:a,unshift:c,finish:p,sort:h}}function Cf(){let i=new WeakMap;function t(n,r){const s=i.get(n);let o;return s===void 0?(o=new Ha,i.set(n,[o])):r>=s.length?(o=new Ha,s.push(o)):o=s[r],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Pf(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new lt,color:new jt};break;case"SpotLight":e={position:new lt,direction:new lt,color:new jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new lt,color:new jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new lt,skyColor:new jt,groundColor:new jt};break;case"RectAreaLight":e={color:new jt,position:new lt,halfWidth:new lt,halfHeight:new lt};break}return i[t.id]=e,e}}}function Df(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Lf=0;function Uf(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function If(i){const t=new Pf,e=Df(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new lt);const r=new lt,s=new ee,o=new ee;function a(h){let p=0,f=0,u=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let m=0,g=0,_=0,d=0,l=0,S=0,M=0,v=0,A=0,b=0,T=0;h.sort(Uf);for(let y=0,x=h.length;y<x;y++){const R=h[y],L=R.color,D=R.intensity,F=R.distance,k=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)p+=L.r*D,f+=L.g*D,u+=L.b*D;else if(R.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(R.sh.coefficients[N],D);T++}else if(R.isDirectionalLight){const N=t.get(R);if(N.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const O=R.shadow,G=e.get(R);G.shadowIntensity=O.intensity,G.shadowBias=O.bias,G.shadowNormalBias=O.normalBias,G.shadowRadius=O.radius,G.shadowMapSize=O.mapSize,n.directionalShadow[m]=G,n.directionalShadowMap[m]=k,n.directionalShadowMatrix[m]=R.shadow.matrix,S++}n.directional[m]=N,m++}else if(R.isSpotLight){const N=t.get(R);N.position.setFromMatrixPosition(R.matrixWorld),N.color.copy(L).multiplyScalar(D),N.distance=F,N.coneCos=Math.cos(R.angle),N.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),N.decay=R.decay,n.spot[_]=N;const O=R.shadow;if(R.map&&(n.spotLightMap[A]=R.map,A++,O.updateMatrices(R),R.castShadow&&b++),n.spotLightMatrix[_]=O.matrix,R.castShadow){const G=e.get(R);G.shadowIntensity=O.intensity,G.shadowBias=O.bias,G.shadowNormalBias=O.normalBias,G.shadowRadius=O.radius,G.shadowMapSize=O.mapSize,n.spotShadow[_]=G,n.spotShadowMap[_]=k,v++}_++}else if(R.isRectAreaLight){const N=t.get(R);N.color.copy(L).multiplyScalar(D),N.halfWidth.set(R.width*.5,0,0),N.halfHeight.set(0,R.height*.5,0),n.rectArea[d]=N,d++}else if(R.isPointLight){const N=t.get(R);if(N.color.copy(R.color).multiplyScalar(R.intensity),N.distance=R.distance,N.decay=R.decay,R.castShadow){const O=R.shadow,G=e.get(R);G.shadowIntensity=O.intensity,G.shadowBias=O.bias,G.shadowNormalBias=O.normalBias,G.shadowRadius=O.radius,G.shadowMapSize=O.mapSize,G.shadowCameraNear=O.camera.near,G.shadowCameraFar=O.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=k,n.pointShadowMatrix[g]=R.shadow.matrix,M++}n.point[g]=N,g++}else if(R.isHemisphereLight){const N=t.get(R);N.skyColor.copy(R.color).multiplyScalar(D),N.groundColor.copy(R.groundColor).multiplyScalar(D),n.hemi[l]=N,l++}}d>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Rt.LTC_FLOAT_1,n.rectAreaLTC2=Rt.LTC_FLOAT_2):(n.rectAreaLTC1=Rt.LTC_HALF_1,n.rectAreaLTC2=Rt.LTC_HALF_2)),n.ambient[0]=p,n.ambient[1]=f,n.ambient[2]=u;const w=n.hash;(w.directionalLength!==m||w.pointLength!==g||w.spotLength!==_||w.rectAreaLength!==d||w.hemiLength!==l||w.numDirectionalShadows!==S||w.numPointShadows!==M||w.numSpotShadows!==v||w.numSpotMaps!==A||w.numLightProbes!==T)&&(n.directional.length=m,n.spot.length=_,n.rectArea.length=d,n.point.length=g,n.hemi.length=l,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=v+A-b,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=T,w.directionalLength=m,w.pointLength=g,w.spotLength=_,w.rectAreaLength=d,w.hemiLength=l,w.numDirectionalShadows=S,w.numPointShadows=M,w.numSpotShadows=v,w.numSpotMaps=A,w.numLightProbes=T,n.version=Lf++)}function c(h,p){let f=0,u=0,m=0,g=0,_=0;const d=p.matrixWorldInverse;for(let l=0,S=h.length;l<S;l++){const M=h[l];if(M.isDirectionalLight){const v=n.directional[f];v.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(d),f++}else if(M.isSpotLight){const v=n.spot[m];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(d),v.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(d),m++}else if(M.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(d),o.identity(),s.copy(M.matrixWorld),s.premultiply(d),o.extractRotation(s),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){const v=n.point[u];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(d),u++}else if(M.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(d),_++}}}return{setup:a,setupView:c,state:n}}function ka(i){const t=new If(i),e=[],n=[];function r(p){h.camera=p,e.length=0,n.length=0}function s(p){e.push(p)}function o(p){n.push(p)}function a(){t.setup(e)}function c(p){t.setupView(e,p)}const h={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:h,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function Ff(i){let t=new WeakMap;function e(r,s=0){const o=t.get(r);let a;return o===void 0?(a=new ka(i),t.set(r,[a])):s>=o.length?(a=new ka(i),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class Nf extends ji{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Of extends ji{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Bf=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zf=`uniform sampler2D shadow_pass;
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
}`;function Gf(i,t,e){let n=new ks;const r=new te,s=new te,o=new ue,a=new Nf({depthPacking:3201}),c=new Of,h={},p=e.maxTextureSize,f={0:1,1:0,2:2},u=new On({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new te},radius:{value:4}},vertexShader:Bf,fragmentShader:zf}),m=u.clone();m.defines.HORIZONTAL_PASS=1;const g=new Sn;g.setAttribute("position",new Fe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Je(g,u),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let l=this.type;this.render=function(b,T,w){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||b.length===0)return;const y=i.getRenderTarget(),x=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),L=i.state;L.setBlending(0),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const D=l!==3&&this.type===3,F=l===3&&this.type!==3;for(let k=0,N=b.length;k<N;k++){const O=b[k],G=O.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",O,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;r.copy(G.mapSize);const X=G.getFrameExtents();if(r.multiply(X),s.copy(G.mapSize),(r.x>p||r.y>p)&&(r.x>p&&(s.x=Math.floor(p/X.x),r.x=s.x*X.x,G.mapSize.x=s.x),r.y>p&&(s.y=Math.floor(p/X.y),r.y=s.y*X.y,G.mapSize.y=s.y)),G.map===null||D===!0||F===!0){const rt=this.type!==3?{minFilter:1003,magFilter:1003}:{};G.map!==null&&G.map.dispose(),G.map=new Qn(r.x,r.y,rt),G.map.texture.name=O.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();const K=G.getViewportCount();for(let rt=0;rt<K;rt++){const xt=G.getViewport(rt);o.set(s.x*xt.x,s.y*xt.y,s.x*xt.z,s.y*xt.w),L.viewport(o),G.updateMatrices(O,rt),n=G.getFrustum(),v(T,w,G.camera,O,this.type)}G.isPointLightShadow!==!0&&this.type===3&&S(G,w),G.needsUpdate=!1}l=this.type,d.needsUpdate=!1,i.setRenderTarget(y,x,R)};function S(b,T){const w=t.update(_);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,m.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Qn(r.x,r.y)),u.uniforms.shadow_pass.value=b.map.texture,u.uniforms.resolution.value=b.mapSize,u.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(T,null,w,u,_,null),m.uniforms.shadow_pass.value=b.mapPass.texture,m.uniforms.resolution.value=b.mapSize,m.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(T,null,w,m,_,null)}function M(b,T,w,y){let x=null;const R=w.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(R!==void 0)x=R;else if(x=w.isPointLight===!0?c:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const L=x.uuid,D=T.uuid;let F=h[L];F===void 0&&(F={},h[L]=F);let k=F[D];k===void 0&&(k=x.clone(),F[D]=k,T.addEventListener("dispose",A)),x=k}if(x.visible=T.visible,x.wireframe=T.wireframe,y===3?x.side=T.shadowSide!==null?T.shadowSide:T.side:x.side=T.shadowSide!==null?T.shadowSide:f[T.side],x.alphaMap=T.alphaMap,x.alphaTest=T.alphaTest,x.map=T.map,x.clipShadows=T.clipShadows,x.clippingPlanes=T.clippingPlanes,x.clipIntersection=T.clipIntersection,x.displacementMap=T.displacementMap,x.displacementScale=T.displacementScale,x.displacementBias=T.displacementBias,x.wireframeLinewidth=T.wireframeLinewidth,x.linewidth=T.linewidth,w.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const L=i.properties.get(x);L.light=w}return x}function v(b,T,w,y,x){if(b.visible===!1)return;if(b.layers.test(T.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&x===3)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,b.matrixWorld);const D=t.update(b),F=b.material;if(Array.isArray(F)){const k=D.groups;for(let N=0,O=k.length;N<O;N++){const G=k[N],X=F[G.materialIndex];if(X&&X.visible){const K=M(b,X,y,x);b.onBeforeShadow(i,b,T,w,D,K,G),i.renderBufferDirect(w,null,D,K,b,G),b.onAfterShadow(i,b,T,w,D,K,G)}}}else if(F.visible){const k=M(b,F,y,x);b.onBeforeShadow(i,b,T,w,D,k,null),i.renderBufferDirect(w,null,D,k,b,null),b.onAfterShadow(i,b,T,w,D,k,null)}}const L=b.children;for(let D=0,F=L.length;D<F;D++)v(L[D],T,w,y,x)}function A(b){b.target.removeEventListener("dispose",A);for(const w in h){const y=h[w],x=b.target.uuid;x in y&&(y[x].dispose(),delete y[x])}}}const Vf={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3};function Hf(i,t){function e(){let q=!1;const Tt=new ue;let ht=null;const _t=new ue(0,0,0,0);return{setMask:function(wt){ht!==wt&&!q&&(i.colorMask(wt,wt,wt,wt),ht=wt)},setLocked:function(wt){q=wt},setClear:function(wt,bt,Ht,oe,_e){_e===!0&&(wt*=oe,bt*=oe,Ht*=oe),Tt.set(wt,bt,Ht,oe),_t.equals(Tt)===!1&&(i.clearColor(wt,bt,Ht,oe),_t.copy(Tt))},reset:function(){q=!1,ht=null,_t.set(-1,0,0,0)}}}function n(){let q=!1,Tt=!1,ht=null,_t=null,wt=null;return{setReversed:function(bt){if(Tt!==bt){const Ht=t.get("EXT_clip_control");Tt?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT);const oe=wt;wt=null,this.setClear(oe)}Tt=bt},getReversed:function(){return Tt},setTest:function(bt){bt?V(i.DEPTH_TEST):I(i.DEPTH_TEST)},setMask:function(bt){ht!==bt&&!q&&(i.depthMask(bt),ht=bt)},setFunc:function(bt){if(Tt&&(bt=Vf[bt]),_t!==bt){switch(bt){case 0:i.depthFunc(i.NEVER);break;case 1:i.depthFunc(i.ALWAYS);break;case 2:i.depthFunc(i.LESS);break;case 3:i.depthFunc(i.LEQUAL);break;case 4:i.depthFunc(i.EQUAL);break;case 5:i.depthFunc(i.GEQUAL);break;case 6:i.depthFunc(i.GREATER);break;case 7:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_t=bt}},setLocked:function(bt){q=bt},setClear:function(bt){wt!==bt&&(Tt&&(bt=1-bt),i.clearDepth(bt),wt=bt)},reset:function(){q=!1,ht=null,_t=null,wt=null,Tt=!1}}}function r(){let q=!1,Tt=null,ht=null,_t=null,wt=null,bt=null,Ht=null,oe=null,_e=null;return{setTest:function(Kt){q||(Kt?V(i.STENCIL_TEST):I(i.STENCIL_TEST))},setMask:function(Kt){Tt!==Kt&&!q&&(i.stencilMask(Kt),Tt=Kt)},setFunc:function(Kt,Te,on){(ht!==Kt||_t!==Te||wt!==on)&&(i.stencilFunc(Kt,Te,on),ht=Kt,_t=Te,wt=on)},setOp:function(Kt,Te,on){(bt!==Kt||Ht!==Te||oe!==on)&&(i.stencilOp(Kt,Te,on),bt=Kt,Ht=Te,oe=on)},setLocked:function(Kt){q=Kt},setClear:function(Kt){_e!==Kt&&(i.clearStencil(Kt),_e=Kt)},reset:function(){q=!1,Tt=null,ht=null,_t=null,wt=null,bt=null,Ht=null,oe=null,_e=null}}}const s=new e,o=new n,a=new r,c=new WeakMap,h=new WeakMap;let p={},f={},u=new WeakMap,m=[],g=null,_=!1,d=null,l=null,S=null,M=null,v=null,A=null,b=null,T=new jt(0,0,0),w=0,y=!1,x=null,R=null,L=null,D=null,F=null;const k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let N=!1,O=0;const G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(G)[1]),N=O>=1):G.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),N=O>=2);let X=null,K={};const rt=i.getParameter(i.SCISSOR_BOX),xt=i.getParameter(i.VIEWPORT),ct=new ue().fromArray(rt),z=new ue().fromArray(xt);function Z(q,Tt,ht,_t){const wt=new Uint8Array(4),bt=i.createTexture();i.bindTexture(q,bt),i.texParameteri(q,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(q,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ht=0;Ht<ht;Ht++)q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY?i.texImage3D(Tt,0,i.RGBA,1,1,_t,0,i.RGBA,i.UNSIGNED_BYTE,wt):i.texImage2D(Tt+Ht,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,wt);return bt}const j={};j[i.TEXTURE_2D]=Z(i.TEXTURE_2D,i.TEXTURE_2D,1),j[i.TEXTURE_CUBE_MAP]=Z(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[i.TEXTURE_2D_ARRAY]=Z(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),j[i.TEXTURE_3D]=Z(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),V(i.DEPTH_TEST),o.setFunc(3),pt(!1),Mt(1),V(i.CULL_FACE),U(0);function V(q){p[q]!==!0&&(i.enable(q),p[q]=!0)}function I(q){p[q]!==!1&&(i.disable(q),p[q]=!1)}function W(q,Tt){return f[q]!==Tt?(i.bindFramebuffer(q,Tt),f[q]=Tt,q===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=Tt),q===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=Tt),!0):!1}function H(q,Tt){let ht=m,_t=!1;if(q){ht=u.get(Tt),ht===void 0&&(ht=[],u.set(Tt,ht));const wt=q.textures;if(ht.length!==wt.length||ht[0]!==i.COLOR_ATTACHMENT0){for(let bt=0,Ht=wt.length;bt<Ht;bt++)ht[bt]=i.COLOR_ATTACHMENT0+bt;ht.length=wt.length,_t=!0}}else ht[0]!==i.BACK&&(ht[0]=i.BACK,_t=!0);_t&&i.drawBuffers(ht)}function J(q){return g!==q?(i.useProgram(q),g=q,!0):!1}const Q={100:i.FUNC_ADD,101:i.FUNC_SUBTRACT,102:i.FUNC_REVERSE_SUBTRACT};Q[103]=i.MIN,Q[104]=i.MAX;const tt={200:i.ZERO,201:i.ONE,202:i.SRC_COLOR,204:i.SRC_ALPHA,210:i.SRC_ALPHA_SATURATE,208:i.DST_COLOR,206:i.DST_ALPHA,203:i.ONE_MINUS_SRC_COLOR,205:i.ONE_MINUS_SRC_ALPHA,209:i.ONE_MINUS_DST_COLOR,207:i.ONE_MINUS_DST_ALPHA,211:i.CONSTANT_COLOR,212:i.ONE_MINUS_CONSTANT_COLOR,213:i.CONSTANT_ALPHA,214:i.ONE_MINUS_CONSTANT_ALPHA};function U(q,Tt,ht,_t,wt,bt,Ht,oe,_e,Kt){if(q===0){_===!0&&(I(i.BLEND),_=!1);return}if(_===!1&&(V(i.BLEND),_=!0),q!==5){if(q!==d||Kt!==y){if((l!==100||v!==100)&&(i.blendEquation(i.FUNC_ADD),l=100,v=100),Kt)switch(q){case 1:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFunc(i.ONE,i.ONE);break;case 3:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case 4:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}else switch(q){case 1:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case 3:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case 4:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}S=null,M=null,A=null,b=null,T.set(0,0,0),w=0,d=q,y=Kt}return}wt=wt||Tt,bt=bt||ht,Ht=Ht||_t,(Tt!==l||wt!==v)&&(i.blendEquationSeparate(Q[Tt],Q[wt]),l=Tt,v=wt),(ht!==S||_t!==M||bt!==A||Ht!==b)&&(i.blendFuncSeparate(tt[ht],tt[_t],tt[bt],tt[Ht]),S=ht,M=_t,A=bt,b=Ht),(oe.equals(T)===!1||_e!==w)&&(i.blendColor(oe.r,oe.g,oe.b,_e),T.copy(oe),w=_e),d=q,y=!1}function gt(q,Tt){q.side===2?I(i.CULL_FACE):V(i.CULL_FACE);let ht=q.side===1;Tt&&(ht=!ht),pt(ht),q.blending===1&&q.transparent===!1?U(0):U(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),o.setFunc(q.depthFunc),o.setTest(q.depthTest),o.setMask(q.depthWrite),s.setMask(q.colorWrite);const _t=q.stencilWrite;a.setTest(_t),_t&&(a.setMask(q.stencilWriteMask),a.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),a.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),ft(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?V(i.SAMPLE_ALPHA_TO_COVERAGE):I(i.SAMPLE_ALPHA_TO_COVERAGE)}function pt(q){x!==q&&(q?i.frontFace(i.CW):i.frontFace(i.CCW),x=q)}function Mt(q){q!==0?(V(i.CULL_FACE),q!==R&&(q===1?i.cullFace(i.BACK):q===2?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):I(i.CULL_FACE),R=q}function ot(q){q!==L&&(N&&i.lineWidth(q),L=q)}function ft(q,Tt,ht){q?(V(i.POLYGON_OFFSET_FILL),(D!==Tt||F!==ht)&&(i.polygonOffset(Tt,ht),D=Tt,F=ht)):I(i.POLYGON_OFFSET_FILL)}function ut(q){q?V(i.SCISSOR_TEST):I(i.SCISSOR_TEST)}function C(q){q===void 0&&(q=i.TEXTURE0+k-1),X!==q&&(i.activeTexture(q),X=q)}function E(q,Tt,ht){ht===void 0&&(X===null?ht=i.TEXTURE0+k-1:ht=X);let _t=K[ht];_t===void 0&&(_t={type:void 0,texture:void 0},K[ht]=_t),(_t.type!==q||_t.texture!==Tt)&&(X!==ht&&(i.activeTexture(ht),X=ht),i.bindTexture(q,Tt||j[q]),_t.type=q,_t.texture=Tt)}function B(){const q=K[X];q!==void 0&&q.type!==void 0&&(i.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function et(){try{i.compressedTexImage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function nt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function it(){try{i.texSubImage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function St(){try{i.texSubImage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function mt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function vt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Pt(){try{i.texStorage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function dt(){try{i.texStorage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function At(){try{i.texImage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Lt(){try{i.texImage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Dt(q){ct.equals(q)===!1&&(i.scissor(q.x,q.y,q.z,q.w),ct.copy(q))}function yt(q){z.equals(q)===!1&&(i.viewport(q.x,q.y,q.z,q.w),z.copy(q))}function Gt(q,Tt){let ht=h.get(Tt);ht===void 0&&(ht=new WeakMap,h.set(Tt,ht));let _t=ht.get(q);_t===void 0&&(_t=i.getUniformBlockIndex(Tt,q.name),ht.set(q,_t))}function Bt(q,Tt){const _t=h.get(Tt).get(q);c.get(Tt)!==_t&&(i.uniformBlockBinding(Tt,_t,q.__bindingPointIndex),c.set(Tt,_t))}function qt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),p={},X=null,K={},f={},u=new WeakMap,m=[],g=null,_=!1,d=null,l=null,S=null,M=null,v=null,A=null,b=null,T=new jt(0,0,0),w=0,y=!1,x=null,R=null,L=null,D=null,F=null,ct.set(0,0,i.canvas.width,i.canvas.height),z.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:V,disable:I,bindFramebuffer:W,drawBuffers:H,useProgram:J,setBlending:U,setMaterial:gt,setFlipSided:pt,setCullFace:Mt,setLineWidth:ot,setPolygonOffset:ft,setScissorTest:ut,activeTexture:C,bindTexture:E,unbindTexture:B,compressedTexImage2D:et,compressedTexImage3D:nt,texImage2D:At,texImage3D:Lt,updateUBOMapping:Gt,uniformBlockBinding:Bt,texStorage2D:Pt,texStorage3D:dt,texSubImage2D:it,texSubImage3D:St,compressedTexSubImage2D:mt,compressedTexSubImage3D:vt,scissor:Dt,viewport:yt,reset:qt}}function Wa(i,t,e,n){const r=kf(n);switch(e){case 1021:return i*t;case 1024:return i*t;case 1025:return i*t*2;case 1028:return i*t/r.components*r.byteLength;case 1029:return i*t/r.components*r.byteLength;case 1030:return i*t*2/r.components*r.byteLength;case 1031:return i*t*2/r.components*r.byteLength;case 1022:return i*t*3/r.components*r.byteLength;case 1023:return i*t*4/r.components*r.byteLength;case 1033:return i*t*4/r.components*r.byteLength;case 33776:case 33777:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(i,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(i,8)*Math.max(t,8)/2;case 36196:case 37492:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case 37496:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(i/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(i/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function kf(i){switch(i){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Wf(i,t,e,n,r,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new te,p=new WeakMap;let f;const u=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,E){return m?new OffscreenCanvas(C,E):Ur("canvas")}function _(C,E,B){let et=1;const nt=ut(C);if((nt.width>B||nt.height>B)&&(et=B/Math.max(nt.width,nt.height)),et<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const it=Math.floor(et*nt.width),St=Math.floor(et*nt.height);f===void 0&&(f=g(it,St));const mt=E?g(it,St):f;return mt.width=it,mt.height=St,mt.getContext("2d").drawImage(C,0,0,it,St),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+it+"x"+St+")."),mt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),C;return C}function d(C){return C.generateMipmaps}function l(C){i.generateMipmap(C)}function S(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(C,E,B,et,nt=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let it=E;if(E===i.RED&&(B===i.FLOAT&&(it=i.R32F),B===i.HALF_FLOAT&&(it=i.R16F),B===i.UNSIGNED_BYTE&&(it=i.R8)),E===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(it=i.R8UI),B===i.UNSIGNED_SHORT&&(it=i.R16UI),B===i.UNSIGNED_INT&&(it=i.R32UI),B===i.BYTE&&(it=i.R8I),B===i.SHORT&&(it=i.R16I),B===i.INT&&(it=i.R32I)),E===i.RG&&(B===i.FLOAT&&(it=i.RG32F),B===i.HALF_FLOAT&&(it=i.RG16F),B===i.UNSIGNED_BYTE&&(it=i.RG8)),E===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(it=i.RG8UI),B===i.UNSIGNED_SHORT&&(it=i.RG16UI),B===i.UNSIGNED_INT&&(it=i.RG32UI),B===i.BYTE&&(it=i.RG8I),B===i.SHORT&&(it=i.RG16I),B===i.INT&&(it=i.RG32I)),E===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(it=i.RGB8UI),B===i.UNSIGNED_SHORT&&(it=i.RGB16UI),B===i.UNSIGNED_INT&&(it=i.RGB32UI),B===i.BYTE&&(it=i.RGB8I),B===i.SHORT&&(it=i.RGB16I),B===i.INT&&(it=i.RGB32I)),E===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(it=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(it=i.RGBA16UI),B===i.UNSIGNED_INT&&(it=i.RGBA32UI),B===i.BYTE&&(it=i.RGBA8I),B===i.SHORT&&(it=i.RGBA16I),B===i.INT&&(it=i.RGBA32I)),E===i.RGB&&B===i.UNSIGNED_INT_5_9_9_9_REV&&(it=i.RGB9_E5),E===i.RGBA){const St=nt?Ir:$t.getTransfer(et);B===i.FLOAT&&(it=i.RGBA32F),B===i.HALF_FLOAT&&(it=i.RGBA16F),B===i.UNSIGNED_BYTE&&(it=St===ne?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&(it=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(it=i.RGB5_A1)}return(it===i.R16F||it===i.R32F||it===i.RG16F||it===i.RG32F||it===i.RGBA16F||it===i.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function v(C,E){let B;return C?E===null||E===1014||E===1020?B=i.DEPTH24_STENCIL8:E===1015?B=i.DEPTH32F_STENCIL8:E===1012&&(B=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===1014||E===1020?B=i.DEPTH_COMPONENT24:E===1015?B=i.DEPTH_COMPONENT32F:E===1012&&(B=i.DEPTH_COMPONENT16),B}function A(C,E){return d(C)===!0||C.isFramebufferTexture&&C.minFilter!==1003&&C.minFilter!==1006?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function b(C){const E=C.target;E.removeEventListener("dispose",b),w(E),E.isVideoTexture&&p.delete(E)}function T(C){const E=C.target;E.removeEventListener("dispose",T),x(E)}function w(C){const E=n.get(C);if(E.__webglInit===void 0)return;const B=C.source,et=u.get(B);if(et){const nt=et[E.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&y(C),Object.keys(et).length===0&&u.delete(B)}n.remove(C)}function y(C){const E=n.get(C);i.deleteTexture(E.__webglTexture);const B=C.source,et=u.get(B);delete et[E.__cacheKey],o.memory.textures--}function x(C){const E=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(E.__webglFramebuffer[et]))for(let nt=0;nt<E.__webglFramebuffer[et].length;nt++)i.deleteFramebuffer(E.__webglFramebuffer[et][nt]);else i.deleteFramebuffer(E.__webglFramebuffer[et]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[et])}else{if(Array.isArray(E.__webglFramebuffer))for(let et=0;et<E.__webglFramebuffer.length;et++)i.deleteFramebuffer(E.__webglFramebuffer[et]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let et=0;et<E.__webglColorRenderbuffer.length;et++)E.__webglColorRenderbuffer[et]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[et]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const B=C.textures;for(let et=0,nt=B.length;et<nt;et++){const it=n.get(B[et]);it.__webglTexture&&(i.deleteTexture(it.__webglTexture),o.memory.textures--),n.remove(B[et])}n.remove(C)}let R=0;function L(){R=0}function D(){const C=R;return C>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+r.maxTextures),R+=1,C}function F(C){const E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function k(C,E){const B=n.get(C);if(C.isVideoTexture&&ot(C),C.isRenderTargetTexture===!1&&C.version>0&&B.__version!==C.version){const et=C.image;if(et===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{z(B,C,E);return}}e.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+E)}function N(C,E){const B=n.get(C);if(C.version>0&&B.__version!==C.version){z(B,C,E);return}e.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+E)}function O(C,E){const B=n.get(C);if(C.version>0&&B.__version!==C.version){z(B,C,E);return}e.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+E)}function G(C,E){const B=n.get(C);if(C.version>0&&B.__version!==C.version){Z(B,C,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+E)}const X={1e3:i.REPEAT,1001:i.CLAMP_TO_EDGE,1002:i.MIRRORED_REPEAT},K={1003:i.NEAREST,1004:i.NEAREST_MIPMAP_NEAREST,1005:i.NEAREST_MIPMAP_LINEAR,1006:i.LINEAR,1007:i.LINEAR_MIPMAP_NEAREST,1008:i.LINEAR_MIPMAP_LINEAR},rt={512:i.NEVER,519:i.ALWAYS,513:i.LESS,515:i.LEQUAL,514:i.EQUAL,518:i.GEQUAL,516:i.GREATER,517:i.NOTEQUAL};function xt(C,E){if(E.type===1015&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===1006||E.magFilter===1007||E.magFilter===1005||E.magFilter===1008||E.minFilter===1006||E.minFilter===1007||E.minFilter===1005||E.minFilter===1008)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,X[E.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,X[E.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,X[E.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,K[E.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,K[E.minFilter]),E.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,rt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===1003||E.minFilter!==1005&&E.minFilter!==1008||E.type===1015&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const B=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function ct(C,E){let B=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",b));const et=E.source;let nt=u.get(et);nt===void 0&&(nt={},u.set(et,nt));const it=F(E);if(it!==C.__cacheKey){nt[it]===void 0&&(nt[it]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,B=!0),nt[it].usedTimes++;const St=nt[C.__cacheKey];St!==void 0&&(nt[C.__cacheKey].usedTimes--,St.usedTimes===0&&y(E)),C.__cacheKey=it,C.__webglTexture=nt[it].texture}return B}function z(C,E,B){let et=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(et=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(et=i.TEXTURE_3D);const nt=ct(C,E),it=E.source;e.bindTexture(et,C.__webglTexture,i.TEXTURE0+B);const St=n.get(it);if(it.version!==St.__version||nt===!0){e.activeTexture(i.TEXTURE0+B);const mt=$t.getPrimaries($t.workingColorSpace),vt=E.colorSpace===""?null:$t.getPrimaries(E.colorSpace),Pt=E.colorSpace===""||mt===vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);let dt=_(E.image,!1,r.maxTextureSize);dt=ft(E,dt);const At=s.convert(E.format,E.colorSpace),Lt=s.convert(E.type);let Dt=M(E.internalFormat,At,Lt,E.colorSpace,E.isVideoTexture);xt(et,E);let yt;const Gt=E.mipmaps,Bt=E.isVideoTexture!==!0,qt=St.__version===void 0||nt===!0,q=it.dataReady,Tt=A(E,dt);if(E.isDepthTexture)Dt=v(E.format===1027,E.type),qt&&(Bt?e.texStorage2D(i.TEXTURE_2D,1,Dt,dt.width,dt.height):e.texImage2D(i.TEXTURE_2D,0,Dt,dt.width,dt.height,0,At,Lt,null));else if(E.isDataTexture)if(Gt.length>0){Bt&&qt&&e.texStorage2D(i.TEXTURE_2D,Tt,Dt,Gt[0].width,Gt[0].height);for(let ht=0,_t=Gt.length;ht<_t;ht++)yt=Gt[ht],Bt?q&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,yt.width,yt.height,At,Lt,yt.data):e.texImage2D(i.TEXTURE_2D,ht,Dt,yt.width,yt.height,0,At,Lt,yt.data);E.generateMipmaps=!1}else Bt?(qt&&e.texStorage2D(i.TEXTURE_2D,Tt,Dt,dt.width,dt.height),q&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,dt.width,dt.height,At,Lt,dt.data)):e.texImage2D(i.TEXTURE_2D,0,Dt,dt.width,dt.height,0,At,Lt,dt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Bt&&qt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Tt,Dt,Gt[0].width,Gt[0].height,dt.depth);for(let ht=0,_t=Gt.length;ht<_t;ht++)if(yt=Gt[ht],E.format!==1023)if(At!==null)if(Bt){if(q)if(E.layerUpdates.size>0){const wt=Wa(yt.width,yt.height,E.format,E.type);for(const bt of E.layerUpdates){const Ht=yt.data.subarray(bt*wt/yt.data.BYTES_PER_ELEMENT,(bt+1)*wt/yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,bt,yt.width,yt.height,1,At,Ht)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,yt.width,yt.height,dt.depth,At,yt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ht,Dt,yt.width,yt.height,dt.depth,0,yt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Bt?q&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,yt.width,yt.height,dt.depth,At,Lt,yt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ht,Dt,yt.width,yt.height,dt.depth,0,At,Lt,yt.data)}else{Bt&&qt&&e.texStorage2D(i.TEXTURE_2D,Tt,Dt,Gt[0].width,Gt[0].height);for(let ht=0,_t=Gt.length;ht<_t;ht++)yt=Gt[ht],E.format!==1023?At!==null?Bt?q&&e.compressedTexSubImage2D(i.TEXTURE_2D,ht,0,0,yt.width,yt.height,At,yt.data):e.compressedTexImage2D(i.TEXTURE_2D,ht,Dt,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Bt?q&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,yt.width,yt.height,At,Lt,yt.data):e.texImage2D(i.TEXTURE_2D,ht,Dt,yt.width,yt.height,0,At,Lt,yt.data)}else if(E.isDataArrayTexture)if(Bt){if(qt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Tt,Dt,dt.width,dt.height,dt.depth),q)if(E.layerUpdates.size>0){const ht=Wa(dt.width,dt.height,E.format,E.type);for(const _t of E.layerUpdates){const wt=dt.data.subarray(_t*ht/dt.data.BYTES_PER_ELEMENT,(_t+1)*ht/dt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,_t,dt.width,dt.height,1,At,Lt,wt)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,At,Lt,dt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Dt,dt.width,dt.height,dt.depth,0,At,Lt,dt.data);else if(E.isData3DTexture)Bt?(qt&&e.texStorage3D(i.TEXTURE_3D,Tt,Dt,dt.width,dt.height,dt.depth),q&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,At,Lt,dt.data)):e.texImage3D(i.TEXTURE_3D,0,Dt,dt.width,dt.height,dt.depth,0,At,Lt,dt.data);else if(E.isFramebufferTexture){if(qt)if(Bt)e.texStorage2D(i.TEXTURE_2D,Tt,Dt,dt.width,dt.height);else{let ht=dt.width,_t=dt.height;for(let wt=0;wt<Tt;wt++)e.texImage2D(i.TEXTURE_2D,wt,Dt,ht,_t,0,At,Lt,null),ht>>=1,_t>>=1}}else if(Gt.length>0){if(Bt&&qt){const ht=ut(Gt[0]);e.texStorage2D(i.TEXTURE_2D,Tt,Dt,ht.width,ht.height)}for(let ht=0,_t=Gt.length;ht<_t;ht++)yt=Gt[ht],Bt?q&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,At,Lt,yt):e.texImage2D(i.TEXTURE_2D,ht,Dt,At,Lt,yt);E.generateMipmaps=!1}else if(Bt){if(qt){const ht=ut(dt);e.texStorage2D(i.TEXTURE_2D,Tt,Dt,ht.width,ht.height)}q&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,At,Lt,dt)}else e.texImage2D(i.TEXTURE_2D,0,Dt,At,Lt,dt);d(E)&&l(et),St.__version=it.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function Z(C,E,B){if(E.image.length!==6)return;const et=ct(C,E),nt=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+B);const it=n.get(nt);if(nt.version!==it.__version||et===!0){e.activeTexture(i.TEXTURE0+B);const St=$t.getPrimaries($t.workingColorSpace),mt=E.colorSpace===""?null:$t.getPrimaries(E.colorSpace),vt=E.colorSpace===""||St===mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);const Pt=E.isCompressedTexture||E.image[0].isCompressedTexture,dt=E.image[0]&&E.image[0].isDataTexture,At=[];for(let _t=0;_t<6;_t++)!Pt&&!dt?At[_t]=_(E.image[_t],!0,r.maxCubemapSize):At[_t]=dt?E.image[_t].image:E.image[_t],At[_t]=ft(E,At[_t]);const Lt=At[0],Dt=s.convert(E.format,E.colorSpace),yt=s.convert(E.type),Gt=M(E.internalFormat,Dt,yt,E.colorSpace),Bt=E.isVideoTexture!==!0,qt=it.__version===void 0||et===!0,q=nt.dataReady;let Tt=A(E,Lt);xt(i.TEXTURE_CUBE_MAP,E);let ht;if(Pt){Bt&&qt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Tt,Gt,Lt.width,Lt.height);for(let _t=0;_t<6;_t++){ht=At[_t].mipmaps;for(let wt=0;wt<ht.length;wt++){const bt=ht[wt];E.format!==1023?Dt!==null?Bt?q&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,wt,0,0,bt.width,bt.height,Dt,bt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,wt,Gt,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,wt,0,0,bt.width,bt.height,Dt,yt,bt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,wt,Gt,bt.width,bt.height,0,Dt,yt,bt.data)}}}else{if(ht=E.mipmaps,Bt&&qt){ht.length>0&&Tt++;const _t=ut(At[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Tt,Gt,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(dt){Bt?q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,At[_t].width,At[_t].height,Dt,yt,At[_t].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,Gt,At[_t].width,At[_t].height,0,Dt,yt,At[_t].data);for(let wt=0;wt<ht.length;wt++){const Ht=ht[wt].image[_t].image;Bt?q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,wt+1,0,0,Ht.width,Ht.height,Dt,yt,Ht.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,wt+1,Gt,Ht.width,Ht.height,0,Dt,yt,Ht.data)}}else{Bt?q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,Dt,yt,At[_t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,Gt,Dt,yt,At[_t]);for(let wt=0;wt<ht.length;wt++){const bt=ht[wt];Bt?q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,wt+1,0,0,Dt,yt,bt.image[_t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,wt+1,Gt,Dt,yt,bt.image[_t])}}}d(E)&&l(i.TEXTURE_CUBE_MAP),it.__version=nt.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function j(C,E,B,et,nt,it){const St=s.convert(B.format,B.colorSpace),mt=s.convert(B.type),vt=M(B.internalFormat,St,mt,B.colorSpace),Pt=n.get(E),dt=n.get(B);if(dt.__renderTarget=E,!Pt.__hasExternalTextures){const At=Math.max(1,E.width>>it),Lt=Math.max(1,E.height>>it);nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?e.texImage3D(nt,it,vt,At,Lt,E.depth,0,St,mt,null):e.texImage2D(nt,it,vt,At,Lt,0,St,mt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),Mt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,nt,dt.__webglTexture,0,pt(E)):(nt===i.TEXTURE_2D||nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,et,nt,dt.__webglTexture,it),e.bindFramebuffer(i.FRAMEBUFFER,null)}function V(C,E,B){if(i.bindRenderbuffer(i.RENDERBUFFER,C),E.depthBuffer){const et=E.depthTexture,nt=et&&et.isDepthTexture?et.type:null,it=v(E.stencilBuffer,nt),St=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=pt(E);Mt(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt,it,E.width,E.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt,it,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,it,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,C)}else{const et=E.textures;for(let nt=0;nt<et.length;nt++){const it=et[nt],St=s.convert(it.format,it.colorSpace),mt=s.convert(it.type),vt=M(it.internalFormat,St,mt,it.colorSpace),Pt=pt(E);B&&Mt(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt,vt,E.width,E.height):Mt(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pt,vt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,vt,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function I(C,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const et=n.get(E.depthTexture);et.__renderTarget=E,(!et.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),k(E.depthTexture,0);const nt=et.__webglTexture,it=pt(E);if(E.depthTexture.format===1026)Mt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0);else if(E.depthTexture.format===1027)Mt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function W(C){const E=n.get(C),B=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){const et=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),et){const nt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,et.removeEventListener("dispose",nt)};et.addEventListener("dispose",nt),E.__depthDisposeCallback=nt}E.__boundDepthTexture=et}if(C.depthTexture&&!E.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");I(E.__webglFramebuffer,C)}else if(B){E.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[et]),E.__webglDepthbuffer[et]===void 0)E.__webglDepthbuffer[et]=i.createRenderbuffer(),V(E.__webglDepthbuffer[et],C,!1);else{const nt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=E.__webglDepthbuffer[et];i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,it)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),V(E.__webglDepthbuffer,C,!1);else{const et=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,nt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function H(C,E,B){const et=n.get(C);E!==void 0&&j(et.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&W(C)}function J(C){const E=C.texture,B=n.get(C),et=n.get(E);C.addEventListener("dispose",T);const nt=C.textures,it=C.isWebGLCubeRenderTarget===!0,St=nt.length>1;if(St||(et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture()),et.__version=E.version,o.memory.textures++),it){B.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(E.mipmaps&&E.mipmaps.length>0){B.__webglFramebuffer[mt]=[];for(let vt=0;vt<E.mipmaps.length;vt++)B.__webglFramebuffer[mt][vt]=i.createFramebuffer()}else B.__webglFramebuffer[mt]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){B.__webglFramebuffer=[];for(let mt=0;mt<E.mipmaps.length;mt++)B.__webglFramebuffer[mt]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(St)for(let mt=0,vt=nt.length;mt<vt;mt++){const Pt=n.get(nt[mt]);Pt.__webglTexture===void 0&&(Pt.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&Mt(C)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let mt=0;mt<nt.length;mt++){const vt=nt[mt];B.__webglColorRenderbuffer[mt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[mt]);const Pt=s.convert(vt.format,vt.colorSpace),dt=s.convert(vt.type),At=M(vt.internalFormat,Pt,dt,vt.colorSpace,C.isXRRenderTarget===!0),Lt=pt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt,At,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,B.__webglColorRenderbuffer[mt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),V(B.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(it){e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),xt(i.TEXTURE_CUBE_MAP,E);for(let mt=0;mt<6;mt++)if(E.mipmaps&&E.mipmaps.length>0)for(let vt=0;vt<E.mipmaps.length;vt++)j(B.__webglFramebuffer[mt][vt],C,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,vt);else j(B.__webglFramebuffer[mt],C,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);d(E)&&l(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(St){for(let mt=0,vt=nt.length;mt<vt;mt++){const Pt=nt[mt],dt=n.get(Pt);e.bindTexture(i.TEXTURE_2D,dt.__webglTexture),xt(i.TEXTURE_2D,Pt),j(B.__webglFramebuffer,C,Pt,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,0),d(Pt)&&l(i.TEXTURE_2D)}e.unbindTexture()}else{let mt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(mt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(mt,et.__webglTexture),xt(mt,E),E.mipmaps&&E.mipmaps.length>0)for(let vt=0;vt<E.mipmaps.length;vt++)j(B.__webglFramebuffer[vt],C,E,i.COLOR_ATTACHMENT0,mt,vt);else j(B.__webglFramebuffer,C,E,i.COLOR_ATTACHMENT0,mt,0);d(E)&&l(mt),e.unbindTexture()}C.depthBuffer&&W(C)}function Q(C){const E=C.textures;for(let B=0,et=E.length;B<et;B++){const nt=E[B];if(d(nt)){const it=S(C),St=n.get(nt).__webglTexture;e.bindTexture(it,St),l(it),e.unbindTexture()}}}const tt=[],U=[];function gt(C){if(C.samples>0){if(Mt(C)===!1){const E=C.textures,B=C.width,et=C.height;let nt=i.COLOR_BUFFER_BIT;const it=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=n.get(C),mt=E.length>1;if(mt)for(let vt=0;vt<E.length;vt++)e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let vt=0;vt<E.length;vt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(nt|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(nt|=i.STENCIL_BUFFER_BIT)),mt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,St.__webglColorRenderbuffer[vt]);const Pt=n.get(E[vt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Pt,0)}i.blitFramebuffer(0,0,B,et,0,0,B,et,nt,i.NEAREST),c===!0&&(tt.length=0,U.length=0,tt.push(i.COLOR_ATTACHMENT0+vt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(tt.push(it),U.push(it),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,U)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,tt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),mt)for(let vt=0;vt<E.length;vt++){e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,St.__webglColorRenderbuffer[vt]);const Pt=n.get(E[vt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,Pt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){const E=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function pt(C){return Math.min(r.maxSamples,C.samples)}function Mt(C){const E=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function ot(C){const E=o.render.frame;p.get(C)!==E&&(p.set(C,E),C.update())}function ft(C,E){const B=C.colorSpace,et=C.format,nt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||B!==bi&&B!==""&&($t.getTransfer(B)===ne?(et!==1023||nt!==1009)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),E}function ut(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(h.width=C.naturalWidth||C.width,h.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(h.width=C.displayWidth,h.height=C.displayHeight):(h.width=C.width,h.height=C.height),h}this.allocateTextureUnit=D,this.resetTextureUnits=L,this.setTexture2D=k,this.setTexture2DArray=N,this.setTexture3D=O,this.setTextureCube=G,this.rebindTextures=H,this.setupRenderTarget=J,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=W,this.setupFrameBufferTexture=j,this.useMultisampledRTT=Mt}function Xf(i,t){function e(n,r=""){let s;const o=$t.getTransfer(r);if(n===1009)return i.UNSIGNED_BYTE;if(n===1017)return i.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return i.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===1010)return i.BYTE;if(n===1011)return i.SHORT;if(n===1012)return i.UNSIGNED_SHORT;if(n===1013)return i.INT;if(n===1014)return i.UNSIGNED_INT;if(n===1015)return i.FLOAT;if(n===1016)return i.HALF_FLOAT;if(n===1021)return i.ALPHA;if(n===1022)return i.RGB;if(n===1023)return i.RGBA;if(n===1024)return i.LUMINANCE;if(n===1025)return i.LUMINANCE_ALPHA;if(n===1026)return i.DEPTH_COMPONENT;if(n===1027)return i.DEPTH_STENCIL;if(n===1028)return i.RED;if(n===1029)return i.RED_INTEGER;if(n===1030)return i.RG;if(n===1031)return i.RG_INTEGER;if(n===1033)return i.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779)if(o===ne)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===33776)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===33776)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===35840||n===35841||n===35842||n===35843)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===35840)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===36196||n===37492||n===37496)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===36196||n===37492)return o===ne?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===37496)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===37808)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===36492||n===36494||n===36495)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===36492)return o===ne?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===36283||n===36284||n===36285||n===36286)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===36492)return s.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===1020?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class qf extends $e{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class xi extends Se{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Yf={type:"move"};class ds{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new lt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new lt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new lt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new lt),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,o=null;const a=this._targetRay,c=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(const _ of t.hand.values()){const d=e.getJointPose(_,n),l=this._getHandJoint(h,_);d!==null&&(l.matrix.fromArray(d.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,l.jointRadius=d.radius),l.visible=d!==null}const p=h.joints["index-finger-tip"],f=h.joints["thumb-tip"],u=p.position.distanceTo(f.position),m=.02,g=.005;h.inputState.pinching&&u>m+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&u<=m-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Yf)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new xi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const $f=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Kf=`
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

}`;class Zf{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const r=new De,s=t.properties.get(r);s.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new On({vertexShader:$f,fragmentShader:Kf,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Je(new Nr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class jf extends Ri{constructor(t,e){super();const n=this;let r=null,s=1,o=null,a="local-floor",c=1,h=null,p=null,f=null,u=null,m=null,g=null;const _=new Zf,d=e.getContextAttributes();let l=null,S=null;const M=[],v=[],A=new te;let b=null;const T=new $e;T.viewport=new ue;const w=new $e;w.viewport=new ue;const y=[T,w],x=new qf;let R=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let Z=M[z];return Z===void 0&&(Z=new ds,M[z]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(z){let Z=M[z];return Z===void 0&&(Z=new ds,M[z]=Z),Z.getGripSpace()},this.getHand=function(z){let Z=M[z];return Z===void 0&&(Z=new ds,M[z]=Z),Z.getHandSpace()};function D(z){const Z=v.indexOf(z.inputSource);if(Z===-1)return;const j=M[Z];j!==void 0&&(j.update(z.inputSource,z.frame,h||o),j.dispatchEvent({type:z.type,data:z.inputSource}))}function F(){r.removeEventListener("select",D),r.removeEventListener("selectstart",D),r.removeEventListener("selectend",D),r.removeEventListener("squeeze",D),r.removeEventListener("squeezestart",D),r.removeEventListener("squeezeend",D),r.removeEventListener("end",F),r.removeEventListener("inputsourceschange",k);for(let z=0;z<M.length;z++){const Z=v[z];Z!==null&&(v[z]=null,M[z].disconnect(Z))}R=null,L=null,_.reset(),t.setRenderTarget(l),m=null,u=null,f=null,r=null,S=null,ct.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){s=z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){a=z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(z){h=z},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(z){if(r=z,r!==null){if(l=t.getRenderTarget(),r.addEventListener("select",D),r.addEventListener("selectstart",D),r.addEventListener("selectend",D),r.addEventListener("squeeze",D),r.addEventListener("squeezestart",D),r.addEventListener("squeezeend",D),r.addEventListener("end",F),r.addEventListener("inputsourceschange",k),d.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(A),r.renderState.layers===void 0){const Z={antialias:d.antialias,alpha:!0,depth:d.depth,stencil:d.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,e,Z),r.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),S=new Qn(m.framebufferWidth,m.framebufferHeight,{format:1023,type:1009,colorSpace:t.outputColorSpace,stencilBuffer:d.stencil})}else{let Z=null,j=null,V=null;d.depth&&(V=d.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Z=d.stencil?1027:1026,j=d.stencil?1020:1014);const I={colorFormat:e.RGBA8,depthFormat:V,scaleFactor:s};f=new XRWebGLBinding(r,e),u=f.createProjectionLayer(I),r.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),S=new Qn(u.textureWidth,u.textureHeight,{format:1023,type:1009,depthTexture:new Eo(u.textureWidth,u.textureHeight,j,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:d.stencil,colorSpace:t.outputColorSpace,samples:d.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),h=null,o=await r.requestReferenceSpace(a),ct.setContext(r),ct.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function k(z){for(let Z=0;Z<z.removed.length;Z++){const j=z.removed[Z],V=v.indexOf(j);V>=0&&(v[V]=null,M[V].disconnect(j))}for(let Z=0;Z<z.added.length;Z++){const j=z.added[Z];let V=v.indexOf(j);if(V===-1){for(let W=0;W<M.length;W++)if(W>=v.length){v.push(j),V=W;break}else if(v[W]===null){v[W]=j,V=W;break}if(V===-1)break}const I=M[V];I&&I.connect(j)}}const N=new lt,O=new lt;function G(z,Z,j){N.setFromMatrixPosition(Z.matrixWorld),O.setFromMatrixPosition(j.matrixWorld);const V=N.distanceTo(O),I=Z.projectionMatrix.elements,W=j.projectionMatrix.elements,H=I[14]/(I[10]-1),J=I[14]/(I[10]+1),Q=(I[9]+1)/I[5],tt=(I[9]-1)/I[5],U=(I[8]-1)/I[0],gt=(W[8]+1)/W[0],pt=H*U,Mt=H*gt,ot=V/(-U+gt),ft=ot*-U;if(Z.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(ft),z.translateZ(ot),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert(),I[10]===-1)z.projectionMatrix.copy(Z.projectionMatrix),z.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{const ut=H+ot,C=J+ot,E=pt-ft,B=Mt+(V-ft),et=Q*J/C*ut,nt=tt*J/C*ut;z.projectionMatrix.makePerspective(E,B,et,nt,ut,C),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}}function X(z,Z){Z===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(Z.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(r===null)return;let Z=z.near,j=z.far;_.texture!==null&&(_.depthNear>0&&(Z=_.depthNear),_.depthFar>0&&(j=_.depthFar)),x.near=w.near=T.near=Z,x.far=w.far=T.far=j,(R!==x.near||L!==x.far)&&(r.updateRenderState({depthNear:x.near,depthFar:x.far}),R=x.near,L=x.far),T.layers.mask=z.layers.mask|2,w.layers.mask=z.layers.mask|4,x.layers.mask=T.layers.mask|w.layers.mask;const V=z.parent,I=x.cameras;X(x,V);for(let W=0;W<I.length;W++)X(I[W],V);I.length===2?G(x,T,w):x.projectionMatrix.copy(T.projectionMatrix),K(z,x,V)};function K(z,Z,j){j===null?z.matrix.copy(Z.matrixWorld):(z.matrix.copy(j.matrixWorld),z.matrix.invert(),z.matrix.multiply(Z.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(Z.projectionMatrix),z.projectionMatrixInverse.copy(Z.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Ds*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(u===null&&m===null))return c},this.setFoveation=function(z){c=z,u!==null&&(u.fixedFoveation=z),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=z)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(x)};let rt=null;function xt(z,Z){if(p=Z.getViewerPose(h||o),g=Z,p!==null){const j=p.views;m!==null&&(t.setRenderTargetFramebuffer(S,m.framebuffer),t.setRenderTarget(S));let V=!1;j.length!==x.cameras.length&&(x.cameras.length=0,V=!0);for(let W=0;W<j.length;W++){const H=j[W];let J=null;if(m!==null)J=m.getViewport(H);else{const tt=f.getViewSubImage(u,H);J=tt.viewport,W===0&&(t.setRenderTargetTextures(S,tt.colorTexture,u.ignoreDepthValues?void 0:tt.depthStencilTexture),t.setRenderTarget(S))}let Q=y[W];Q===void 0&&(Q=new $e,Q.layers.enable(W),Q.viewport=new ue,y[W]=Q),Q.matrix.fromArray(H.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(H.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(J.x,J.y,J.width,J.height),W===0&&(x.matrix.copy(Q.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),V===!0&&x.cameras.push(Q)}const I=r.enabledFeatures;if(I&&I.includes("depth-sensing")){const W=f.getDepthInformation(j[0]);W&&W.isValid&&W.texture&&_.init(t,W,r.renderState)}}for(let j=0;j<M.length;j++){const V=v[j],I=M[j];V!==null&&I!==void 0&&I.update(V,Z,h||o)}rt&&rt(z,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),g=null}const ct=new Mo;ct.setAnimationLoop(xt),this.setAnimationLoop=function(z){rt=z},this.dispose=function(){}}}const Wn=new an,Jf=new ee;function Qf(i,t){function e(d,l){d.matrixAutoUpdate===!0&&d.updateMatrix(),l.value.copy(d.matrix)}function n(d,l){l.color.getRGB(d.fogColor.value,go(i)),l.isFog?(d.fogNear.value=l.near,d.fogFar.value=l.far):l.isFogExp2&&(d.fogDensity.value=l.density)}function r(d,l,S,M,v){l.isMeshBasicMaterial||l.isMeshLambertMaterial?s(d,l):l.isMeshToonMaterial?(s(d,l),f(d,l)):l.isMeshPhongMaterial?(s(d,l),p(d,l)):l.isMeshStandardMaterial?(s(d,l),u(d,l),l.isMeshPhysicalMaterial&&m(d,l,v)):l.isMeshMatcapMaterial?(s(d,l),g(d,l)):l.isMeshDepthMaterial?s(d,l):l.isMeshDistanceMaterial?(s(d,l),_(d,l)):l.isMeshNormalMaterial?s(d,l):l.isLineBasicMaterial?(o(d,l),l.isLineDashedMaterial&&a(d,l)):l.isPointsMaterial?c(d,l,S,M):l.isSpriteMaterial?h(d,l):l.isShadowMaterial?(d.color.value.copy(l.color),d.opacity.value=l.opacity):l.isShaderMaterial&&(l.uniformsNeedUpdate=!1)}function s(d,l){d.opacity.value=l.opacity,l.color&&d.diffuse.value.copy(l.color),l.emissive&&d.emissive.value.copy(l.emissive).multiplyScalar(l.emissiveIntensity),l.map&&(d.map.value=l.map,e(l.map,d.mapTransform)),l.alphaMap&&(d.alphaMap.value=l.alphaMap,e(l.alphaMap,d.alphaMapTransform)),l.bumpMap&&(d.bumpMap.value=l.bumpMap,e(l.bumpMap,d.bumpMapTransform),d.bumpScale.value=l.bumpScale,l.side===1&&(d.bumpScale.value*=-1)),l.normalMap&&(d.normalMap.value=l.normalMap,e(l.normalMap,d.normalMapTransform),d.normalScale.value.copy(l.normalScale),l.side===1&&d.normalScale.value.negate()),l.displacementMap&&(d.displacementMap.value=l.displacementMap,e(l.displacementMap,d.displacementMapTransform),d.displacementScale.value=l.displacementScale,d.displacementBias.value=l.displacementBias),l.emissiveMap&&(d.emissiveMap.value=l.emissiveMap,e(l.emissiveMap,d.emissiveMapTransform)),l.specularMap&&(d.specularMap.value=l.specularMap,e(l.specularMap,d.specularMapTransform)),l.alphaTest>0&&(d.alphaTest.value=l.alphaTest);const S=t.get(l),M=S.envMap,v=S.envMapRotation;M&&(d.envMap.value=M,Wn.copy(v),Wn.x*=-1,Wn.y*=-1,Wn.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Wn.y*=-1,Wn.z*=-1),d.envMapRotation.value.setFromMatrix4(Jf.makeRotationFromEuler(Wn)),d.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=l.reflectivity,d.ior.value=l.ior,d.refractionRatio.value=l.refractionRatio),l.lightMap&&(d.lightMap.value=l.lightMap,d.lightMapIntensity.value=l.lightMapIntensity,e(l.lightMap,d.lightMapTransform)),l.aoMap&&(d.aoMap.value=l.aoMap,d.aoMapIntensity.value=l.aoMapIntensity,e(l.aoMap,d.aoMapTransform))}function o(d,l){d.diffuse.value.copy(l.color),d.opacity.value=l.opacity,l.map&&(d.map.value=l.map,e(l.map,d.mapTransform))}function a(d,l){d.dashSize.value=l.dashSize,d.totalSize.value=l.dashSize+l.gapSize,d.scale.value=l.scale}function c(d,l,S,M){d.diffuse.value.copy(l.color),d.opacity.value=l.opacity,d.size.value=l.size*S,d.scale.value=M*.5,l.map&&(d.map.value=l.map,e(l.map,d.uvTransform)),l.alphaMap&&(d.alphaMap.value=l.alphaMap,e(l.alphaMap,d.alphaMapTransform)),l.alphaTest>0&&(d.alphaTest.value=l.alphaTest)}function h(d,l){d.diffuse.value.copy(l.color),d.opacity.value=l.opacity,d.rotation.value=l.rotation,l.map&&(d.map.value=l.map,e(l.map,d.mapTransform)),l.alphaMap&&(d.alphaMap.value=l.alphaMap,e(l.alphaMap,d.alphaMapTransform)),l.alphaTest>0&&(d.alphaTest.value=l.alphaTest)}function p(d,l){d.specular.value.copy(l.specular),d.shininess.value=Math.max(l.shininess,1e-4)}function f(d,l){l.gradientMap&&(d.gradientMap.value=l.gradientMap)}function u(d,l){d.metalness.value=l.metalness,l.metalnessMap&&(d.metalnessMap.value=l.metalnessMap,e(l.metalnessMap,d.metalnessMapTransform)),d.roughness.value=l.roughness,l.roughnessMap&&(d.roughnessMap.value=l.roughnessMap,e(l.roughnessMap,d.roughnessMapTransform)),l.envMap&&(d.envMapIntensity.value=l.envMapIntensity)}function m(d,l,S){d.ior.value=l.ior,l.sheen>0&&(d.sheenColor.value.copy(l.sheenColor).multiplyScalar(l.sheen),d.sheenRoughness.value=l.sheenRoughness,l.sheenColorMap&&(d.sheenColorMap.value=l.sheenColorMap,e(l.sheenColorMap,d.sheenColorMapTransform)),l.sheenRoughnessMap&&(d.sheenRoughnessMap.value=l.sheenRoughnessMap,e(l.sheenRoughnessMap,d.sheenRoughnessMapTransform))),l.clearcoat>0&&(d.clearcoat.value=l.clearcoat,d.clearcoatRoughness.value=l.clearcoatRoughness,l.clearcoatMap&&(d.clearcoatMap.value=l.clearcoatMap,e(l.clearcoatMap,d.clearcoatMapTransform)),l.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=l.clearcoatRoughnessMap,e(l.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),l.clearcoatNormalMap&&(d.clearcoatNormalMap.value=l.clearcoatNormalMap,e(l.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(l.clearcoatNormalScale),l.side===1&&d.clearcoatNormalScale.value.negate())),l.dispersion>0&&(d.dispersion.value=l.dispersion),l.iridescence>0&&(d.iridescence.value=l.iridescence,d.iridescenceIOR.value=l.iridescenceIOR,d.iridescenceThicknessMinimum.value=l.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=l.iridescenceThicknessRange[1],l.iridescenceMap&&(d.iridescenceMap.value=l.iridescenceMap,e(l.iridescenceMap,d.iridescenceMapTransform)),l.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=l.iridescenceThicknessMap,e(l.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),l.transmission>0&&(d.transmission.value=l.transmission,d.transmissionSamplerMap.value=S.texture,d.transmissionSamplerSize.value.set(S.width,S.height),l.transmissionMap&&(d.transmissionMap.value=l.transmissionMap,e(l.transmissionMap,d.transmissionMapTransform)),d.thickness.value=l.thickness,l.thicknessMap&&(d.thicknessMap.value=l.thicknessMap,e(l.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=l.attenuationDistance,d.attenuationColor.value.copy(l.attenuationColor)),l.anisotropy>0&&(d.anisotropyVector.value.set(l.anisotropy*Math.cos(l.anisotropyRotation),l.anisotropy*Math.sin(l.anisotropyRotation)),l.anisotropyMap&&(d.anisotropyMap.value=l.anisotropyMap,e(l.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=l.specularIntensity,d.specularColor.value.copy(l.specularColor),l.specularColorMap&&(d.specularColorMap.value=l.specularColorMap,e(l.specularColorMap,d.specularColorMapTransform)),l.specularIntensityMap&&(d.specularIntensityMap.value=l.specularIntensityMap,e(l.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,l){l.matcap&&(d.matcap.value=l.matcap)}function _(d,l){const S=t.get(l).light;d.referencePosition.value.setFromMatrixPosition(S.matrixWorld),d.nearDistance.value=S.shadow.camera.near,d.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function td(i,t,e,n){let r={},s={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,M){const v=M.program;n.uniformBlockBinding(S,v)}function h(S,M){let v=r[S.id];v===void 0&&(g(S),v=p(S),r[S.id]=v,S.addEventListener("dispose",d));const A=M.program;n.updateUBOMapping(S,A);const b=t.render.frame;s[S.id]!==b&&(u(S),s[S.id]=b)}function p(S){const M=f();S.__bindingPointIndex=M;const v=i.createBuffer(),A=S.__size,b=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,A,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,v),v}function f(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(S){const M=r[S.id],v=S.uniforms,A=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let b=0,T=v.length;b<T;b++){const w=Array.isArray(v[b])?v[b]:[v[b]];for(let y=0,x=w.length;y<x;y++){const R=w[y];if(m(R,b,y,A)===!0){const L=R.__offset,D=Array.isArray(R.value)?R.value:[R.value];let F=0;for(let k=0;k<D.length;k++){const N=D[k],O=_(N);typeof N=="number"||typeof N=="boolean"?(R.__data[0]=N,i.bufferSubData(i.UNIFORM_BUFFER,L+F,R.__data)):N.isMatrix3?(R.__data[0]=N.elements[0],R.__data[1]=N.elements[1],R.__data[2]=N.elements[2],R.__data[3]=0,R.__data[4]=N.elements[3],R.__data[5]=N.elements[4],R.__data[6]=N.elements[5],R.__data[7]=0,R.__data[8]=N.elements[6],R.__data[9]=N.elements[7],R.__data[10]=N.elements[8],R.__data[11]=0):(N.toArray(R.__data,F),F+=O.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(S,M,v,A){const b=S.value,T=M+"_"+v;if(A[T]===void 0)return typeof b=="number"||typeof b=="boolean"?A[T]=b:A[T]=b.clone(),!0;{const w=A[T];if(typeof b=="number"||typeof b=="boolean"){if(w!==b)return A[T]=b,!0}else if(w.equals(b)===!1)return w.copy(b),!0}return!1}function g(S){const M=S.uniforms;let v=0;const A=16;for(let T=0,w=M.length;T<w;T++){const y=Array.isArray(M[T])?M[T]:[M[T]];for(let x=0,R=y.length;x<R;x++){const L=y[x],D=Array.isArray(L.value)?L.value:[L.value];for(let F=0,k=D.length;F<k;F++){const N=D[F],O=_(N),G=v%A,X=G%O.boundary,K=G+X;v+=X,K!==0&&A-K<O.storage&&(v+=A-K),L.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=v,v+=O.storage}}}const b=v%A;return b>0&&(v+=A-b),S.__size=v,S.__cache={},this}function _(S){const M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=48,M.storage=48):S.isMatrix4?(M.boundary=64,M.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),M}function d(S){const M=S.target;M.removeEventListener("dispose",d);const v=o.indexOf(M.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function l(){for(const S in r)i.deleteBuffer(r[S]);o=[],r={},s={}}return{bind:c,update:h,dispose:l}}class $d{constructor(t={}){const{canvas:e=Ho(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;const g=new Uint32Array(4),_=new Int32Array(4);let d=null,l=null;const S=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ge,this.toneMapping=0,this.toneMappingExposure=1;const v=this;let A=!1,b=0,T=0,w=null,y=-1,x=null;const R=new ue,L=new ue;let D=null;const F=new jt(0);let k=0,N=e.width,O=e.height,G=1,X=null,K=null;const rt=new ue(0,0,N,O),xt=new ue(0,0,N,O);let ct=!1;const z=new ks;let Z=!1,j=!1;const V=new ee,I=new ee,W=new lt,H=new ue,J={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Q=!1;function tt(){return w===null?G:1}let U=n;function gt(P,Y){return e.getContext(P,Y)}try{const P={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:p,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",_t,!1),e.addEventListener("webglcontextrestored",wt,!1),e.addEventListener("webglcontextcreationerror",bt,!1),U===null){const Y="webgl2";if(U=gt(Y,P),U===null)throw gt(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let pt,Mt,ot,ft,ut,C,E,B,et,nt,it,St,mt,vt,Pt,dt,At,Lt,Dt,yt,Gt,Bt,qt,q;function Tt(){pt=new sh(U),pt.init(),Bt=new Xf(U,pt),Mt=new Qu(U,pt,t,Bt),ot=new Hf(U,pt),Mt.reverseDepthBuffer&&u&&ot.buffers.depth.setReversed(!0),ft=new ch(U),ut=new Rf,C=new Wf(U,pt,ot,ut,Mt,Bt,ft),E=new eh(v),B=new rh(v),et=new mc(U),qt=new ju(U,et),nt=new ah(U,et,ft,qt),it=new uh(U,nt,et,ft),Dt=new lh(U,Mt,C),dt=new th(ut),St=new bf(v,E,B,pt,Mt,qt,dt),mt=new Qf(v,ut),vt=new Cf,Pt=new Ff(pt),Lt=new Zu(v,E,B,ot,it,m,c),At=new Gf(v,it,Mt),q=new td(U,ft,Mt,ot),yt=new Ju(U,pt,ft),Gt=new oh(U,pt,ft),ft.programs=St.programs,v.capabilities=Mt,v.extensions=pt,v.properties=ut,v.renderLists=vt,v.shadowMap=At,v.state=ot,v.info=ft}Tt();const ht=new jf(v,U);this.xr=ht,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const P=pt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=pt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(P){P!==void 0&&(G=P,this.setSize(N,O,!1))},this.getSize=function(P){return P.set(N,O)},this.setSize=function(P,Y,st=!0){if(ht.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=P,O=Y,e.width=Math.floor(P*G),e.height=Math.floor(Y*G),st===!0&&(e.style.width=P+"px",e.style.height=Y+"px"),this.setViewport(0,0,P,Y)},this.getDrawingBufferSize=function(P){return P.set(N*G,O*G).floor()},this.setDrawingBufferSize=function(P,Y,st){N=P,O=Y,G=st,e.width=Math.floor(P*st),e.height=Math.floor(Y*st),this.setViewport(0,0,P,Y)},this.getCurrentViewport=function(P){return P.copy(R)},this.getViewport=function(P){return P.copy(rt)},this.setViewport=function(P,Y,st,at){P.isVector4?rt.set(P.x,P.y,P.z,P.w):rt.set(P,Y,st,at),ot.viewport(R.copy(rt).multiplyScalar(G).round())},this.getScissor=function(P){return P.copy(xt)},this.setScissor=function(P,Y,st,at){P.isVector4?xt.set(P.x,P.y,P.z,P.w):xt.set(P,Y,st,at),ot.scissor(L.copy(xt).multiplyScalar(G).round())},this.getScissorTest=function(){return ct},this.setScissorTest=function(P){ot.setScissorTest(ct=P)},this.setOpaqueSort=function(P){X=P},this.setTransparentSort=function(P){K=P},this.getClearColor=function(P){return P.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor.apply(Lt,arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha.apply(Lt,arguments)},this.clear=function(P=!0,Y=!0,st=!0){let at=0;if(P){let $=!1;if(w!==null){const Et=w.texture.format;$=Et===1033||Et===1031||Et===1029}if($){const Et=w.texture.type,Ct=Et===1009||Et===1014||Et===1012||Et===1020||Et===1017||Et===1018,It=Lt.getClearColor(),Ft=Lt.getClearAlpha(),Vt=It.r,Wt=It.g,Nt=It.b;Ct?(g[0]=Vt,g[1]=Wt,g[2]=Nt,g[3]=Ft,U.clearBufferuiv(U.COLOR,0,g)):(_[0]=Vt,_[1]=Wt,_[2]=Nt,_[3]=Ft,U.clearBufferiv(U.COLOR,0,_))}else at|=U.COLOR_BUFFER_BIT}Y&&(at|=U.DEPTH_BUFFER_BIT),st&&(at|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(at)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",_t,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),vt.dispose(),Pt.dispose(),ut.dispose(),E.dispose(),B.dispose(),it.dispose(),qt.dispose(),q.dispose(),St.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",Xs),ht.removeEventListener("sessionend",qs),Bn.stop()};function _t(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function wt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const P=ft.autoReset,Y=At.enabled,st=At.autoUpdate,at=At.needsUpdate,$=At.type;Tt(),ft.autoReset=P,At.enabled=Y,At.autoUpdate=st,At.needsUpdate=at,At.type=$}function bt(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Ht(P){const Y=P.target;Y.removeEventListener("dispose",Ht),oe(Y)}function oe(P){_e(P),ut.remove(P)}function _e(P){const Y=ut.get(P).programs;Y!==void 0&&(Y.forEach(function(st){St.releaseProgram(st)}),P.isShaderMaterial&&St.releaseShaderCache(P))}this.renderBufferDirect=function(P,Y,st,at,$,Et){Y===null&&(Y=J);const Ct=$.isMesh&&$.matrixWorld.determinant()<0,It=Bo(P,Y,st,at,$);ot.setMaterial(at,Ct);let Ft=st.index,Vt=1;if(at.wireframe===!0){if(Ft=nt.getWireframeAttribute(st),Ft===void 0)return;Vt=2}const Wt=st.drawRange,Nt=st.attributes.position;let Zt=Wt.start*Vt,ie=(Wt.start+Wt.count)*Vt;Et!==null&&(Zt=Math.max(Zt,Et.start*Vt),ie=Math.min(ie,(Et.start+Et.count)*Vt)),Ft!==null?(Zt=Math.max(Zt,0),ie=Math.min(ie,Ft.count)):Nt!=null&&(Zt=Math.max(Zt,0),ie=Math.min(ie,Nt.count));const se=ie-Zt;if(se<0||se===1/0)return;qt.setup($,at,It,st,Ft);let Re,Jt=yt;if(Ft!==null&&(Re=et.get(Ft),Jt=Gt,Jt.setIndex(Re)),$.isMesh)at.wireframe===!0?(ot.setLineWidth(at.wireframeLinewidth*tt()),Jt.setMode(U.LINES)):Jt.setMode(U.TRIANGLES);else if($.isLine){let Ot=at.linewidth;Ot===void 0&&(Ot=1),ot.setLineWidth(Ot*tt()),$.isLineSegments?Jt.setMode(U.LINES):$.isLineLoop?Jt.setMode(U.LINE_LOOP):Jt.setMode(U.LINE_STRIP)}else $.isPoints?Jt.setMode(U.POINTS):$.isSprite&&Jt.setMode(U.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)Jt.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(pt.get("WEBGL_multi_draw"))Jt.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{const Ot=$._multiDrawStarts,cn=$._multiDrawCounts,Qt=$._multiDrawCount,ke=Ft?et.get(Ft).bytesPerElement:1,ti=ut.get(at).currentProgram.getUniforms();for(let Le=0;Le<Qt;Le++)ti.setValue(U,"_gl_DrawID",Le),Jt.render(Ot[Le]/ke,cn[Le])}else if($.isInstancedMesh)Jt.renderInstances(Zt,se,$.count);else if(st.isInstancedBufferGeometry){const Ot=st._maxInstanceCount!==void 0?st._maxInstanceCount:1/0,cn=Math.min(st.instanceCount,Ot);Jt.renderInstances(Zt,se,cn)}else Jt.render(Zt,se)};function Kt(P,Y,st){P.transparent===!0&&P.side===2&&P.forceSinglePass===!1?(P.side=1,P.needsUpdate=!0,tr(P,Y,st),P.side=0,P.needsUpdate=!0,tr(P,Y,st),P.side=2):tr(P,Y,st)}this.compile=function(P,Y,st=null){st===null&&(st=P),l=Pt.get(st),l.init(Y),M.push(l),st.traverseVisible(function($){$.isLight&&$.layers.test(Y.layers)&&(l.pushLight($),$.castShadow&&l.pushShadow($))}),P!==st&&P.traverseVisible(function($){$.isLight&&$.layers.test(Y.layers)&&(l.pushLight($),$.castShadow&&l.pushShadow($))}),l.setupLights();const at=new Set;return P.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;const Et=$.material;if(Et)if(Array.isArray(Et))for(let Ct=0;Ct<Et.length;Ct++){const It=Et[Ct];Kt(It,st,$),at.add(It)}else Kt(Et,st,$),at.add(Et)}),M.pop(),l=null,at},this.compileAsync=function(P,Y,st=null){const at=this.compile(P,Y,st);return new Promise($=>{function Et(){if(at.forEach(function(Ct){ut.get(Ct).currentProgram.isReady()&&at.delete(Ct)}),at.size===0){$(P);return}setTimeout(Et,10)}pt.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let Te=null;function on(P){Te&&Te(P)}function Xs(){Bn.stop()}function qs(){Bn.start()}const Bn=new Mo;Bn.setAnimationLoop(on),typeof self<"u"&&Bn.setContext(self),this.setAnimationLoop=function(P){Te=P,ht.setAnimationLoop(P),P===null?Bn.stop():Bn.start()},ht.addEventListener("sessionstart",Xs),ht.addEventListener("sessionend",qs),this.render=function(P,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(Y),Y=ht.getCamera()),P.isScene===!0&&P.onBeforeRender(v,P,Y,w),l=Pt.get(P,M.length),l.init(Y),M.push(l),I.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),z.setFromProjectionMatrix(I),j=this.localClippingEnabled,Z=dt.init(this.clippingPlanes,j),d=vt.get(P,S.length),d.init(),S.push(d),ht.enabled===!0&&ht.isPresenting===!0){const Et=v.xr.getDepthSensingMesh();Et!==null&&Br(Et,Y,-1/0,v.sortObjects)}Br(P,Y,0,v.sortObjects),d.finish(),v.sortObjects===!0&&d.sort(X,K),Q=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,Q&&Lt.addToRenderList(d,P),this.info.render.frame++,Z===!0&&dt.beginShadows();const st=l.state.shadowsArray;At.render(st,P,Y),Z===!0&&dt.endShadows(),this.info.autoReset===!0&&this.info.reset();const at=d.opaque,$=d.transmissive;if(l.setupLights(),Y.isArrayCamera){const Et=Y.cameras;if($.length>0)for(let Ct=0,It=Et.length;Ct<It;Ct++){const Ft=Et[Ct];$s(at,$,P,Ft)}Q&&Lt.render(P);for(let Ct=0,It=Et.length;Ct<It;Ct++){const Ft=Et[Ct];Ys(d,P,Ft,Ft.viewport)}}else $.length>0&&$s(at,$,P,Y),Q&&Lt.render(P),Ys(d,P,Y);w!==null&&(C.updateMultisampleRenderTarget(w),C.updateRenderTargetMipmap(w)),P.isScene===!0&&P.onAfterRender(v,P,Y),qt.resetDefaultState(),y=-1,x=null,M.pop(),M.length>0?(l=M[M.length-1],Z===!0&&dt.setGlobalState(v.clippingPlanes,l.state.camera)):l=null,S.pop(),S.length>0?d=S[S.length-1]:d=null};function Br(P,Y,st,at){if(P.visible===!1)return;if(P.layers.test(Y.layers)){if(P.isGroup)st=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(Y);else if(P.isLight)l.pushLight(P),P.castShadow&&l.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||z.intersectsSprite(P)){at&&H.setFromMatrixPosition(P.matrixWorld).applyMatrix4(I);const Ct=it.update(P),It=P.material;It.visible&&d.push(P,Ct,It,st,H.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||z.intersectsObject(P))){const Ct=it.update(P),It=P.material;if(at&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),H.copy(P.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),H.copy(Ct.boundingSphere.center)),H.applyMatrix4(P.matrixWorld).applyMatrix4(I)),Array.isArray(It)){const Ft=Ct.groups;for(let Vt=0,Wt=Ft.length;Vt<Wt;Vt++){const Nt=Ft[Vt],Zt=It[Nt.materialIndex];Zt&&Zt.visible&&d.push(P,Ct,Zt,st,H.z,Nt)}}else It.visible&&d.push(P,Ct,It,st,H.z,null)}}const Et=P.children;for(let Ct=0,It=Et.length;Ct<It;Ct++)Br(Et[Ct],Y,st,at)}function Ys(P,Y,st,at){const $=P.opaque,Et=P.transmissive,Ct=P.transparent;l.setupLightsView(st),Z===!0&&dt.setGlobalState(v.clippingPlanes,st),at&&ot.viewport(R.copy(at)),$.length>0&&Qi($,Y,st),Et.length>0&&Qi(Et,Y,st),Ct.length>0&&Qi(Ct,Y,st),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function $s(P,Y,st,at){if((st.isScene===!0?st.overrideMaterial:null)!==null)return;l.state.transmissionRenderTarget[at.id]===void 0&&(l.state.transmissionRenderTarget[at.id]=new Qn(1,1,{generateMipmaps:!0,type:pt.has("EXT_color_buffer_half_float")||pt.has("EXT_color_buffer_float")?1016:1009,minFilter:1008,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$t.workingColorSpace}));const Et=l.state.transmissionRenderTarget[at.id],Ct=at.viewport||R;Et.setSize(Ct.z,Ct.w);const It=v.getRenderTarget();v.setRenderTarget(Et),v.getClearColor(F),k=v.getClearAlpha(),k<1&&v.setClearColor(16777215,.5),v.clear(),Q&&Lt.render(st);const Ft=v.toneMapping;v.toneMapping=0;const Vt=at.viewport;if(at.viewport!==void 0&&(at.viewport=void 0),l.setupLightsView(at),Z===!0&&dt.setGlobalState(v.clippingPlanes,at),Qi(P,st,at),C.updateMultisampleRenderTarget(Et),C.updateRenderTargetMipmap(Et),pt.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let Nt=0,Zt=Y.length;Nt<Zt;Nt++){const ie=Y[Nt],se=ie.object,Re=ie.geometry,Jt=ie.material,Ot=ie.group;if(Jt.side===2&&se.layers.test(at.layers)){const cn=Jt.side;Jt.side=1,Jt.needsUpdate=!0,Ks(se,st,at,Re,Jt,Ot),Jt.side=cn,Jt.needsUpdate=!0,Wt=!0}}Wt===!0&&(C.updateMultisampleRenderTarget(Et),C.updateRenderTargetMipmap(Et))}v.setRenderTarget(It),v.setClearColor(F,k),Vt!==void 0&&(at.viewport=Vt),v.toneMapping=Ft}function Qi(P,Y,st){const at=Y.isScene===!0?Y.overrideMaterial:null;for(let $=0,Et=P.length;$<Et;$++){const Ct=P[$],It=Ct.object,Ft=Ct.geometry,Vt=at===null?Ct.material:at,Wt=Ct.group;It.layers.test(st.layers)&&Ks(It,Y,st,Ft,Vt,Wt)}}function Ks(P,Y,st,at,$,Et){P.onBeforeRender(v,Y,st,at,$,Et),P.modelViewMatrix.multiplyMatrices(st.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),$.onBeforeRender(v,Y,st,at,P,Et),$.transparent===!0&&$.side===2&&$.forceSinglePass===!1?($.side=1,$.needsUpdate=!0,v.renderBufferDirect(st,Y,at,$,P,Et),$.side=0,$.needsUpdate=!0,v.renderBufferDirect(st,Y,at,$,P,Et),$.side=2):v.renderBufferDirect(st,Y,at,$,P,Et),P.onAfterRender(v,Y,st,at,$,Et)}function tr(P,Y,st){Y.isScene!==!0&&(Y=J);const at=ut.get(P),$=l.state.lights,Et=l.state.shadowsArray,Ct=$.state.version,It=St.getParameters(P,$.state,Et,Y,st),Ft=St.getProgramCacheKey(It);let Vt=at.programs;at.environment=P.isMeshStandardMaterial?Y.environment:null,at.fog=Y.fog,at.envMap=(P.isMeshStandardMaterial?B:E).get(P.envMap||at.environment),at.envMapRotation=at.environment!==null&&P.envMap===null?Y.environmentRotation:P.envMapRotation,Vt===void 0&&(P.addEventListener("dispose",Ht),Vt=new Map,at.programs=Vt);let Wt=Vt.get(Ft);if(Wt!==void 0){if(at.currentProgram===Wt&&at.lightsStateVersion===Ct)return js(P,It),Wt}else It.uniforms=St.getUniforms(P),P.onBeforeCompile(It,v),Wt=St.acquireProgram(It,Ft),Vt.set(Ft,Wt),at.uniforms=It.uniforms;const Nt=at.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Nt.clippingPlanes=dt.uniform),js(P,It),at.needsLights=Go(P),at.lightsStateVersion=Ct,at.needsLights&&(Nt.ambientLightColor.value=$.state.ambient,Nt.lightProbe.value=$.state.probe,Nt.directionalLights.value=$.state.directional,Nt.directionalLightShadows.value=$.state.directionalShadow,Nt.spotLights.value=$.state.spot,Nt.spotLightShadows.value=$.state.spotShadow,Nt.rectAreaLights.value=$.state.rectArea,Nt.ltc_1.value=$.state.rectAreaLTC1,Nt.ltc_2.value=$.state.rectAreaLTC2,Nt.pointLights.value=$.state.point,Nt.pointLightShadows.value=$.state.pointShadow,Nt.hemisphereLights.value=$.state.hemi,Nt.directionalShadowMap.value=$.state.directionalShadowMap,Nt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Nt.spotShadowMap.value=$.state.spotShadowMap,Nt.spotLightMatrix.value=$.state.spotLightMatrix,Nt.spotLightMap.value=$.state.spotLightMap,Nt.pointShadowMap.value=$.state.pointShadowMap,Nt.pointShadowMatrix.value=$.state.pointShadowMatrix),at.currentProgram=Wt,at.uniformsList=null,Wt}function Zs(P){if(P.uniformsList===null){const Y=P.currentProgram.getUniforms();P.uniformsList=Rr.seqWithValue(Y.seq,P.uniforms)}return P.uniformsList}function js(P,Y){const st=ut.get(P);st.outputColorSpace=Y.outputColorSpace,st.batching=Y.batching,st.batchingColor=Y.batchingColor,st.instancing=Y.instancing,st.instancingColor=Y.instancingColor,st.instancingMorph=Y.instancingMorph,st.skinning=Y.skinning,st.morphTargets=Y.morphTargets,st.morphNormals=Y.morphNormals,st.morphColors=Y.morphColors,st.morphTargetsCount=Y.morphTargetsCount,st.numClippingPlanes=Y.numClippingPlanes,st.numIntersection=Y.numClipIntersection,st.vertexAlphas=Y.vertexAlphas,st.vertexTangents=Y.vertexTangents,st.toneMapping=Y.toneMapping}function Bo(P,Y,st,at,$){Y.isScene!==!0&&(Y=J),C.resetTextureUnits();const Et=Y.fog,Ct=at.isMeshStandardMaterial?Y.environment:null,It=w===null?v.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:bi,Ft=(at.isMeshStandardMaterial?B:E).get(at.envMap||Ct),Vt=at.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,Wt=!!st.attributes.tangent&&(!!at.normalMap||at.anisotropy>0),Nt=!!st.morphAttributes.position,Zt=!!st.morphAttributes.normal,ie=!!st.morphAttributes.color;let se=0;at.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(se=v.toneMapping);const Re=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,Jt=Re!==void 0?Re.length:0,Ot=ut.get(at),cn=l.state.lights;if(Z===!0&&(j===!0||P!==x)){const Ne=P===x&&at.id===y;dt.setState(at,P,Ne)}let Qt=!1;at.version===Ot.__version?(Ot.needsLights&&Ot.lightsStateVersion!==cn.state.version||Ot.outputColorSpace!==It||$.isBatchedMesh&&Ot.batching===!1||!$.isBatchedMesh&&Ot.batching===!0||$.isBatchedMesh&&Ot.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&Ot.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&Ot.instancing===!1||!$.isInstancedMesh&&Ot.instancing===!0||$.isSkinnedMesh&&Ot.skinning===!1||!$.isSkinnedMesh&&Ot.skinning===!0||$.isInstancedMesh&&Ot.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Ot.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Ot.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Ot.instancingMorph===!1&&$.morphTexture!==null||Ot.envMap!==Ft||at.fog===!0&&Ot.fog!==Et||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==dt.numPlanes||Ot.numIntersection!==dt.numIntersection)||Ot.vertexAlphas!==Vt||Ot.vertexTangents!==Wt||Ot.morphTargets!==Nt||Ot.morphNormals!==Zt||Ot.morphColors!==ie||Ot.toneMapping!==se||Ot.morphTargetsCount!==Jt)&&(Qt=!0):(Qt=!0,Ot.__version=at.version);let ke=Ot.currentProgram;Qt===!0&&(ke=tr(at,Y,$));let ti=!1,Le=!1,Ci=!1;const ae=ke.getUniforms(),Qe=Ot.uniforms;if(ot.useProgram(ke.program)&&(ti=!0,Le=!0,Ci=!0),at.id!==y&&(y=at.id,Le=!0),ti||x!==P){ot.buffers.depth.getReversed()?(V.copy(P.projectionMatrix),Wo(V),Xo(V),ae.setValue(U,"projectionMatrix",V)):ae.setValue(U,"projectionMatrix",P.projectionMatrix),ae.setValue(U,"viewMatrix",P.matrixWorldInverse);const En=ae.map.cameraPosition;En!==void 0&&En.setValue(U,W.setFromMatrixPosition(P.matrixWorld)),Mt.logarithmicDepthBuffer&&ae.setValue(U,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(at.isMeshPhongMaterial||at.isMeshToonMaterial||at.isMeshLambertMaterial||at.isMeshBasicMaterial||at.isMeshStandardMaterial||at.isShaderMaterial)&&ae.setValue(U,"isOrthographic",P.isOrthographicCamera===!0),x!==P&&(x=P,Le=!0,Ci=!0)}if($.isSkinnedMesh){ae.setOptional(U,$,"bindMatrix"),ae.setOptional(U,$,"bindMatrixInverse");const Ne=$.skeleton;Ne&&(Ne.boneTexture===null&&Ne.computeBoneTexture(),ae.setValue(U,"boneTexture",Ne.boneTexture,C))}$.isBatchedMesh&&(ae.setOptional(U,$,"batchingTexture"),ae.setValue(U,"batchingTexture",$._matricesTexture,C),ae.setOptional(U,$,"batchingIdTexture"),ae.setValue(U,"batchingIdTexture",$._indirectTexture,C),ae.setOptional(U,$,"batchingColorTexture"),$._colorsTexture!==null&&ae.setValue(U,"batchingColorTexture",$._colorsTexture,C));const Pi=st.morphAttributes;if((Pi.position!==void 0||Pi.normal!==void 0||Pi.color!==void 0)&&Dt.update($,st,ke),(Le||Ot.receiveShadow!==$.receiveShadow)&&(Ot.receiveShadow=$.receiveShadow,ae.setValue(U,"receiveShadow",$.receiveShadow)),at.isMeshGouraudMaterial&&at.envMap!==null&&(Qe.envMap.value=Ft,Qe.flipEnvMap.value=Ft.isCubeTexture&&Ft.isRenderTargetTexture===!1?-1:1),at.isMeshStandardMaterial&&at.envMap===null&&Y.environment!==null&&(Qe.envMapIntensity.value=Y.environmentIntensity),Le&&(ae.setValue(U,"toneMappingExposure",v.toneMappingExposure),Ot.needsLights&&zo(Qe,Ci),Et&&at.fog===!0&&mt.refreshFogUniforms(Qe,Et),mt.refreshMaterialUniforms(Qe,at,G,O,l.state.transmissionRenderTarget[P.id]),Rr.upload(U,Zs(Ot),Qe,C)),at.isShaderMaterial&&at.uniformsNeedUpdate===!0&&(Rr.upload(U,Zs(Ot),Qe,C),at.uniformsNeedUpdate=!1),at.isSpriteMaterial&&ae.setValue(U,"center",$.center),ae.setValue(U,"modelViewMatrix",$.modelViewMatrix),ae.setValue(U,"normalMatrix",$.normalMatrix),ae.setValue(U,"modelMatrix",$.matrixWorld),at.isShaderMaterial||at.isRawShaderMaterial){const Ne=at.uniformsGroups;for(let En=0,yn=Ne.length;En<yn;En++){const Js=Ne[En];q.update(Js,ke),q.bind(Js,ke)}}return ke}function zo(P,Y){P.ambientLightColor.needsUpdate=Y,P.lightProbe.needsUpdate=Y,P.directionalLights.needsUpdate=Y,P.directionalLightShadows.needsUpdate=Y,P.pointLights.needsUpdate=Y,P.pointLightShadows.needsUpdate=Y,P.spotLights.needsUpdate=Y,P.spotLightShadows.needsUpdate=Y,P.rectAreaLights.needsUpdate=Y,P.hemisphereLights.needsUpdate=Y}function Go(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(P,Y,st){ut.get(P.texture).__webglTexture=Y,ut.get(P.depthTexture).__webglTexture=st;const at=ut.get(P);at.__hasExternalTextures=!0,at.__autoAllocateDepthBuffer=st===void 0,at.__autoAllocateDepthBuffer||pt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),at.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,Y){const st=ut.get(P);st.__webglFramebuffer=Y,st.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(P,Y=0,st=0){w=P,b=Y,T=st;let at=!0,$=null,Et=!1,Ct=!1;if(P){const Ft=ut.get(P);if(Ft.__useDefaultFramebuffer!==void 0)ot.bindFramebuffer(U.FRAMEBUFFER,null),at=!1;else if(Ft.__webglFramebuffer===void 0)C.setupRenderTarget(P);else if(Ft.__hasExternalTextures)C.rebindTextures(P,ut.get(P.texture).__webglTexture,ut.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const Nt=P.depthTexture;if(Ft.__boundDepthTexture!==Nt){if(Nt!==null&&ut.has(Nt)&&(P.width!==Nt.image.width||P.height!==Nt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(P)}}const Vt=P.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(Ct=!0);const Wt=ut.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Wt[Y])?$=Wt[Y][st]:$=Wt[Y],Et=!0):P.samples>0&&C.useMultisampledRTT(P)===!1?$=ut.get(P).__webglMultisampledFramebuffer:Array.isArray(Wt)?$=Wt[st]:$=Wt,R.copy(P.viewport),L.copy(P.scissor),D=P.scissorTest}else R.copy(rt).multiplyScalar(G).floor(),L.copy(xt).multiplyScalar(G).floor(),D=ct;if(ot.bindFramebuffer(U.FRAMEBUFFER,$)&&at&&ot.drawBuffers(P,$),ot.viewport(R),ot.scissor(L),ot.setScissorTest(D),Et){const Ft=ut.get(P.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ft.__webglTexture,st)}else if(Ct){const Ft=ut.get(P.texture),Vt=Y||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ft.__webglTexture,st||0,Vt)}y=-1},this.readRenderTargetPixels=function(P,Y,st,at,$,Et,Ct){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=ut.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ct!==void 0&&(It=It[Ct]),It){ot.bindFramebuffer(U.FRAMEBUFFER,It);try{const Ft=P.texture,Vt=Ft.format,Wt=Ft.type;if(!Mt.textureFormatReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Mt.textureTypeReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=P.width-at&&st>=0&&st<=P.height-$&&U.readPixels(Y,st,at,$,Bt.convert(Vt),Bt.convert(Wt),Et)}finally{const Ft=w!==null?ut.get(w).__webglFramebuffer:null;ot.bindFramebuffer(U.FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(P,Y,st,at,$,Et,Ct){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=ut.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ct!==void 0&&(It=It[Ct]),It){const Ft=P.texture,Vt=Ft.format,Wt=Ft.type;if(!Mt.textureFormatReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Mt.textureTypeReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Y>=0&&Y<=P.width-at&&st>=0&&st<=P.height-$){ot.bindFramebuffer(U.FRAMEBUFFER,It);const Nt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Nt),U.bufferData(U.PIXEL_PACK_BUFFER,Et.byteLength,U.STREAM_READ),U.readPixels(Y,st,at,$,Bt.convert(Vt),Bt.convert(Wt),0);const Zt=w!==null?ut.get(w).__webglFramebuffer:null;ot.bindFramebuffer(U.FRAMEBUFFER,Zt);const ie=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await ko(U,ie,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Nt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Et),U.deleteBuffer(Nt),U.deleteSync(ie),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,Y=null,st=0){P.isTexture!==!0&&(ki("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Y=arguments[0]||null,P=arguments[1]);const at=Math.pow(2,-st),$=Math.floor(P.image.width*at),Et=Math.floor(P.image.height*at),Ct=Y!==null?Y.x:0,It=Y!==null?Y.y:0;C.setTexture2D(P,0),U.copyTexSubImage2D(U.TEXTURE_2D,st,0,0,Ct,It,$,Et),ot.unbindTexture()},this.copyTextureToTexture=function(P,Y,st=null,at=null,$=0){P.isTexture!==!0&&(ki("WebGLRenderer: copyTextureToTexture function signature has changed."),at=arguments[0]||null,P=arguments[1],Y=arguments[2],$=arguments[3]||0,st=null);let Et,Ct,It,Ft,Vt,Wt,Nt,Zt,ie;const se=P.isCompressedTexture?P.mipmaps[$]:P.image;st!==null?(Et=st.max.x-st.min.x,Ct=st.max.y-st.min.y,It=st.isBox3?st.max.z-st.min.z:1,Ft=st.min.x,Vt=st.min.y,Wt=st.isBox3?st.min.z:0):(Et=se.width,Ct=se.height,It=se.depth||1,Ft=0,Vt=0,Wt=0),at!==null?(Nt=at.x,Zt=at.y,ie=at.z):(Nt=0,Zt=0,ie=0);const Re=Bt.convert(Y.format),Jt=Bt.convert(Y.type);let Ot;Y.isData3DTexture?(C.setTexture3D(Y,0),Ot=U.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(C.setTexture2DArray(Y,0),Ot=U.TEXTURE_2D_ARRAY):(C.setTexture2D(Y,0),Ot=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,Y.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,Y.unpackAlignment);const cn=U.getParameter(U.UNPACK_ROW_LENGTH),Qt=U.getParameter(U.UNPACK_IMAGE_HEIGHT),ke=U.getParameter(U.UNPACK_SKIP_PIXELS),ti=U.getParameter(U.UNPACK_SKIP_ROWS),Le=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,se.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,se.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ft),U.pixelStorei(U.UNPACK_SKIP_ROWS,Vt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Wt);const Ci=P.isDataArrayTexture||P.isData3DTexture,ae=Y.isDataArrayTexture||Y.isData3DTexture;if(P.isRenderTargetTexture||P.isDepthTexture){const Qe=ut.get(P),Pi=ut.get(Y),Ne=ut.get(Qe.__renderTarget),En=ut.get(Pi.__renderTarget);ot.bindFramebuffer(U.READ_FRAMEBUFFER,Ne.__webglFramebuffer),ot.bindFramebuffer(U.DRAW_FRAMEBUFFER,En.__webglFramebuffer);for(let yn=0;yn<It;yn++)Ci&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ut.get(P).__webglTexture,$,Wt+yn),P.isDepthTexture?(ae&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ut.get(Y).__webglTexture,$,ie+yn),U.blitFramebuffer(Ft,Vt,Et,Ct,Nt,Zt,Et,Ct,U.DEPTH_BUFFER_BIT,U.NEAREST)):ae?U.copyTexSubImage3D(Ot,$,Nt,Zt,ie+yn,Ft,Vt,Et,Ct):U.copyTexSubImage2D(Ot,$,Nt,Zt,ie+yn,Ft,Vt,Et,Ct);ot.bindFramebuffer(U.READ_FRAMEBUFFER,null),ot.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else ae?P.isDataTexture||P.isData3DTexture?U.texSubImage3D(Ot,$,Nt,Zt,ie,Et,Ct,It,Re,Jt,se.data):Y.isCompressedArrayTexture?U.compressedTexSubImage3D(Ot,$,Nt,Zt,ie,Et,Ct,It,Re,se.data):U.texSubImage3D(Ot,$,Nt,Zt,ie,Et,Ct,It,Re,Jt,se):P.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,$,Nt,Zt,Et,Ct,Re,Jt,se.data):P.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,$,Nt,Zt,se.width,se.height,Re,se.data):U.texSubImage2D(U.TEXTURE_2D,$,Nt,Zt,Et,Ct,Re,Jt,se);U.pixelStorei(U.UNPACK_ROW_LENGTH,cn),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Qt),U.pixelStorei(U.UNPACK_SKIP_PIXELS,ke),U.pixelStorei(U.UNPACK_SKIP_ROWS,ti),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Le),$===0&&Y.generateMipmaps&&U.generateMipmap(Ot),ot.unbindTexture()},this.copyTextureToTexture3D=function(P,Y,st=null,at=null,$=0){return P.isTexture!==!0&&(ki("WebGLRenderer: copyTextureToTexture3D function signature has changed."),st=arguments[0]||null,at=arguments[1]||null,P=arguments[2],Y=arguments[3],$=arguments[4]||0),ki('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,Y,st,at,$)},this.initRenderTarget=function(P){ut.get(P).__webglFramebuffer===void 0&&C.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?C.setTextureCube(P,0):P.isData3DTexture?C.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?C.setTexture2DArray(P,0):C.setTexture2D(P,0),ot.unbindTexture()},this.resetState=function(){b=0,T=0,w=null,ot.reset(),qt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2e3}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=$t._getDrawingBufferColorSpace(t),e.unpackColorSpace=$t._getUnpackColorSpace()}}class Kd extends Se{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new an,this.environmentIntensity=1,this.environmentRotation=new an,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class wr extends ji{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ro extends Se{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new jt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Zd extends Ro{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.groundColor=new jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ps=new ee,Xa=new lt,qa=new lt;class ed{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new te(512,512),this.map=null,this.mapPass=null,this.matrix=new ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ks,this._frameExtents=new te(1,1),this._viewportCount=1,this._viewports=[new ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Xa.setFromMatrixPosition(t.matrixWorld),e.position.copy(Xa),qa.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(qa),e.updateMatrixWorld(),ps.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ps),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ps)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class nd extends ed{constructor(){super(new So(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class jd extends Ro{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.target=new Se,this.shadow=new nd}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Ya=new ee;class Jd{constructor(t,e,n=0,r=1/0){this.ray=new fo(t,e),this.near=n,this.far=r,this.camera=null,this.layers=new Hs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Ya.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ya),this}intersectObject(t,e=!0,n=[]){return Us(t,this,n,e),n.sort($a),n}intersectObjects(t,e=!0,n=[]){for(let r=0,s=t.length;r<s;r++)Us(t[r],this,n,e);return n.sort($a),n}}function $a(i,t){return i.distance-t.distance}function Us(i,t,e,n){let r=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(r=!1),r===!0&&n===!0){const s=i.children;for(let o=0,a=s.length;o<a;o++)Us(s[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");const{min:ms,max:pi,abs:id,sqrt:Is,acos:rd,cos:sd,sin:ad,PI:od,floor:Ka}=Math,_s=i=>i<0?0:i>1?1:i*i*(3-2*i),gs=(i,t,e)=>i+(t-i)*e,Yi=54,mi=Yi,vs=4,Sr=154,Ni=4;function Fs(i,t){const e=((1-t)/(1+t))**2,n=i/(od*(1+t)*(1+3*e/(10+Is(4-3*e))));return[n,n*t]}function cd(i,t,e){const n=pi(.67,ms(1.63,i/18)),r=1+(n-1)*.52,s=9.2*r,o=11.5*r,a=[[54,0,-.9,i,t],[56,i*.07,-1.01,i*.945,t*.995],[59,i*.21,-.86,i*.815,t*.968],[62,i*.345,-.63,i*.671,t*.91],[64,i*.429,-.31,i*.562,t*.828],[66,i*.515,.02,i*.46,t*.755],[69,i*.551,.31,i*.452,t*.717],[75,i*.546,.57,i*.43,t*.677],[84,gs(s,i*.515,.55),.92,7.05*(n*.78+.22),8.14*(n*.79+.21)],[94,s+.33,1.53,5.59*r,6.27*r],[101,s,1.98,5.27*r,5.78*r],[105,s+.04,1.56,5.06*r,5.67*r],[112,s+.21,-.03,5.39*r,6.19*r],[117,s+.52,-.86,5.35*r,6.05*r],[124,s+1.2,-.96,4.41*r,5.05*r],[131,o-.41,-.88,3.37*r,3.96*r],[136,o,-.69,3.13*r,3.84*r],[139,o+.06,-.56,3.55*r,4.07*r],[142,o+.07,-.26,3.38*r,4.45*r],[144,o+.34,.66,3.63*r,5.52*r],[146,o+.71,2.08,4.14*r,7.33*r],[148,o+1.3,5.74,4.48*r,11.12*r],[149.4,o+1.51,7.09,4.69*r,12.41*r],[151.2,o+1.57,7.21,4.66*r,12.54*r],[152.5,o+1.56,7.22,4.41*r,12.03*r],[153.1,o+1.47,7.08,3.78*r,11.22*r],[154,o+1.47,7.08,3.72*r,11.19*r]],c=new Float32Array((1+(Sr-mi)*vs)*Ni);e(c,a,0,Ni,mi,Sr);const h=(m,g)=>gs(c[m],c[m+Ni],g);function p(m){const g=(pi(mi,ms(m,Sr-.001))-mi)*vs,_=Ka(g),d=g-_,l=_*Ni;return[h(l,d),h(l+1,d),h(l+2,d),h(l+3,d)]}function f(m,g,_,d){const l=-m[g+1];if(l>=Sr||l<mi)return!1;const S=(l-mi)*vs,M=Ka(S),v=S-M,A=M*Ni,b=h(A,v),T=h(A+1,v),w=id(m[g]),y=m[g]<0?-1:1,x=h(A+2,v)+d,R=h(A+3,v)+d;if(w>b+x)return!1;const L=(w-b)/x,D=(m[g+2]-T)/R,F=L*L+D*D;if(F>=.99999)return!1;const k=1/Is(pi(F,1e-12));if(F<1e-10)m[g+2]=T+R;else if(b+L*x*k<0){const N=R*Is(pi(0,1-((w-b)/x)**2));m[g+2]=T+(D<0?-1:1)*N}else m[g]=y*(b+L*x*k),m[g+2]=T+D*R*k;return!0}function u(m){const g=[];for(let _=0;_<a.length-1;_++){const d=a[_][0],l=a[_+1][0],S=Math.ceil((l-d)/(d<71?.75:2.1));for(let M=0;M<S;M++)g.push(gs(d,l,M/S))}g.push(153.1);for(const _ of[-1,1])m.loft(g,32,(d,l)=>{const[S,M,v,A]=p(d),b=rd(-ms(1,S/v)),T=(l*2-1)*b,w=sd(T),y=ad(T),x=1-.08*pi(0,-w)*_s((d-143)/4),R=pi(0,S+v*w*x),L=(1-.27*(1-_s(R/7)))*(1-.11*_s((d-149)/4));return[R,-d,M-A*y,L]},_,!1)}return{leg:p,project:f,build:u}}const{abs:Cr,min:wo,max:He,cos:Ze,sin:rn,PI:Nn,sqrt:In}=Math,xn=(i,t,e)=>wo(e,He(t,i)),gn=(i,t,e)=>i+(t-i)*e,re=i=>{const t=xn(i,0,1);return t*t*(3-2*t)},vn=4,$n=-32,xs=155,Un=8,xe=(i,t,e)=>i[t]+e*(i[t+Un]-i[t]);function Ms(i,t,e,n=8,r=-32,s=155){for(let o=1;o<t[0].length;o++){const a=t.slice(1).map((p,f)=>(p[o]-t[f][o])/(p[0]-t[f][0])),c=t.map((p,f)=>{if(f===0)return a[0];if(f===t.length-1)return a[f-1];const u=a[f-1],m=a[f];return u*m<=0?0:2*u*m/(u+m)});let h=0;for(let p=0;p<=(s-r)*vn;p++){const f=p/vn+r;for(;h<t.length-2&&t[h+1][0]<f;)h++;const u=t[h],m=t[h+1],g=m[0]-u[0],_=xn((f-u[0])/g,0,1),d=1-_;i[p*n+e+o-1]=u[o]*(1+2*_)*d*d+m[o]*(1+2*d)*_*_+g*_*d*(d*c[h]-_*c[h+1])}}}function ld(i){const t=.687+(i-100)*.00135,e=((1-t)/(1+t))**2,n=i/(Nn*(1+t)*(1+3*e/(10+In(4-3*e))));return[n,n*t]}function Co(i){return(1+re((i-65)/14))*Nn*.5}function Po(i){return 1.8*re((i-79)/30)}function yi(i,t){return .29*re((i-61)/8)*(t-6.25)}function Do(i,t,e,n){const r=Number.isFinite(i)?xn(i,66,165):100,[s,o]=ld(r),a=r/100,c=20.5+(r-100)*.175,h=1+.065*(a-1),p=1+.32*(a-1),f=1+.49*(a-1),u=1+.23*(a-1),m=n==="pants",g=xn(t||r*.825,48,182),_=xn(e||r+1,60,200),[d,l]=m?Fs(_,.763):[18.35+(a-1)*13.1,13.66+(a-1)*11.3],[S,M]=m?Fs(g,.727):[15.4+(a-1)*(a>1?18.75:11.9),10.9+(a-1)*(a>1?15.3:8.9)],v=m?cd(d,l,Ms):null,A=new Float32Array((1+(xs-$n)*vn)*Un),T=[...[[-31,.035,.04,0],[-30.75,1.94,2.36,0],[-30,3.95,4.78,.08],[-28.5,5.82,7.16,.13],[-26.4,7.02,8.78,.12],[-24.1,7.65,9.6,.12],[-21.2,7.85,9.92,.19],[-18.6,7.74,9.92,.41],[-16.4,7.44,9.77,.7],[-14.2,7.04,9.29,1.05],[-12.2,6.49,8.62,1.56],[-10,5.95,8.05,1.87],[-8.75,5.67,7.69,2.04],[-8,5.59,7.41,1.8],[-7.5,5.58,6.87,1.15]].map(([N,O,G,X])=>[N,O*h,G*h,X]),[-7,5.52*p,5.96*p,.03],[-5.75,5.49*p,5.72*p,-.42],[-2.5,5.7*p,5.86*p,-.48],[-.6,6.18*p,6.17*p,-.22],[0,6.7*p,6.46*p,-.2],[.75,9.56*p,6.88*p,-.25],[2.2,c*.79,7.75*p,-.51],[3.8,c*.94,7.93*p+.098*o,-.65],[6,c*.975,6.3*p+.31*o,-.68],[11,gn(c*.93,s,.42),o*.93,-.31],[19,s,o,.54],[23,s*.995,o*.99,.71],[31,gn(s,S,.47),gn(o,M,.63),.44],[38,gn(s,S,.87),gn(o,M,.94),.21],[42,S,M,.02],[44.5,S+.26,M+.35,-.1],[45,S+.58,M+.67,-.14],[48,S+.87,M+.91,-.32],[52,gn(S+.8,d,.46),gn(M+.85,l,.43),-.52],[61,d,l,-.9],[66,d+.47,l-.05,-.94],[72,d+.9,l*.945,-.7],[79,d+1.15,l*.827,-.03],[88,d+1.38,l*.76,.59],[102,d+1.07,l*.687,1.47],[113,d+.48,l*.633,1.65],[120,d+.56,l*.644,1.04],[130,d+.71,l*.642,-.03],[140,d+.59,l*.617,-.63],[148,d+.62,l*.62,-.64],[155,d+.68,l*.65,-.25]];if(m)for(const N of T)N[0]===52?N[0]=50.8:N[0]>=61&&(N[0]-=61-Yi);Ms(A,T,0);for(let N=(65-$n)*vn;N<A.length/Un;N++){const O=N/vn+$n,G=N*Un;A[G+7]=A[G]-(A[G]-Po(O))/(1-Ze(Co(O)))}const w=c+8.5*f,y=w+6*u,x=m?He(0,d+7.2-y):0,R=y+x,L=[[1.75,.778*c,-.21,0,0],[2.5,.855*c,-.2,2.75*f,3.6*f],[3.75,.946*c,-.12,4.97*f,5.18*f],[5,c,0,5.68*f,5.96*f],[9.5,c+1.31*f,.12,5.96*f,6.12*f],[14,c+2.64*f,.23,5.72*f,5.91*f],[19,c+3.92*f,.11,5.39*f,5.63*f],[24,c+5.3*f,-.5,5.23*f,5.53*f],[30,c+6.96*f,-.87,4.76*f,4.91*f],[36,w,-1,4.34*f,4.5*f],[40,w+1.17*u,-.73,4.47*f,4.72*f],[44,w+2.28*u,.03,4.35*f,4.53*f],[50,w+3.7*u,1.67,3.81*f,3.96*f],[57,R-1*u,3.68,3.01*u,3.38*u],[62,R,5,2.66*u,3.24*u],[64,R+.19,5.47,2.48*u,3.62*u],[68,R+.25,6.14,2.24*u,4.13*u],[71,R,6.4,1.96*u,4*u],[73,R-.42,6.47,1.68*u,3.53*u],[76,R-1.71*u,6.68,1.88*u,3.92*u],[77,R-2.27*u,6.72,1.78*u,3.86*u],[79,R-2.81*u,7.19,1.17*u,3.06*u],[79.75,R-2.95*u,7.46,.97*u,2.53*u],[80.75,R-3*u,7.46,0,0]];if(x)for(const N of L)N[0]<57&&(N[1]+=x*re((N[0]-12)/45));Ms(A,L,3);function D(N){const O=xn(-N,-31,xs-.01),G=(O-$n)*vn,X=Math.floor(G)*Un,K=G-Math.floor(G);return[xe(A,X,K),xe(A,X+1,K),xe(A,X+2,K)]}function F(N,O=1){const G=5+xn(N,0,1)*57,X=(G-$n)*vn,K=Math.floor(X)*Un+3,rt=X-Math.floor(X);return[O*xe(A,K,rt),-G,xe(A,K+1,rt),xe(A,K+3,rt)]}function k(N,O,G=0,X=.35){const K=-N[O+1],rt=v&&K>=Yi,xt=rt&&v.project(N,O,G,X);if(rt&&K>=80.75)return xt;if(K<-31||K>=xs||!Number.isFinite(K))return!1;const ct=(K-$n)*vn,z=Math.floor(ct),Z=ct-z,j=z*Un;let V=N[O],I=N[O+2];const W=V<0?-1:V>0?1:G===-1?-1:1,H=xe(A,j+7,Z),J=m?0:re((K-42)/1.5)*(.36+.12*re((49.5-K)/1.5)),Q=xe(A,j,Z)+X+J-H,tt=xe(A,j+2,Z),U=xe(A,j+1,Z)+X+J,gt=He(0,Cr(V)-H)/Q,pt=(I-tt)/U;let Mt=!!xt;if(!rt&&gt*gt+pt*pt<.99998){const ot=In(gt*gt+pt*pt);ot<1e-6?I=tt+U:(gt>0&&(V=W*(H+gt*Q/ot)),I=tt+(I-tt)/ot),Mt=!0}if(K>1.75&&K<80.75){const ot=re((K-63)/5)*re((75.5-K)/2)*u,ft=W*(xe(A,j+3,Z)-ot*1.01),ut=xe(A,j+4,Z)+ot*.94;if(Cr(V-ft)<8.5*f+X){const C=re((K-72)/3)*re((80.75-K)/1.75)*u,E=xe(A,j+5,Z)+X+ot*1.47+C*.28,B=xe(A,j+6,Z)+X+ot*1.86+C*.54,et=(V+W*yi(K,I)-ft)/E,nt=(I-ut)/B,it=et*et+nt*nt;if(it<.99998){if(it<1e-12)I=ut+B,V=ft-W*yi(K,I);else{const mt=1/In(it);I=ut+nt*B*mt,V=ft+et*E*mt-W*yi(K,I)}Mt=!0;const St=(He(0,Cr(V)-H)/Q)**2;if(!rt&&St<1&&St+((I-tt)/U)**2<.99998){const mt=B*In(He(0,1-((V-ft)/E)**2)),vt=U*In(1-St),Pt=He(ut+mt,tt+vt),dt=wo(ut-mt,tt-vt);I=Pt-I<I-dt?Pt:dt}}}}return Mt?(N[O]=V,N[O+2]=I,!0):!1}return{profile:{chest:r,shoulder:c,arm:F,section:D,project:k,waist:g,hip:_,leg:v==null?void 0:v.leg},body:T,arms:L,data:A,wrist:R,wristSize:u,lower:v}}function ud(i=100,t,e,n){return Do(i,t,e,n).profile}function Lo(){const i=[],t=[],e=[];function n(o,a,c,h){i.push(o,a,c),t.push(h,h,h)}function r(o,a,c,h=1,p=!0){const f=i.length/3,u=p?a:a+1,m=h>0?(g,_,d)=>e.push(g,_,d):(g,_,d)=>e.push(g,d,_);for(let g=0;g<o.length;g++){const _=f+g*u;for(let d=0;d<u;d++){const[l,S,M,v=1]=c(o[g],d/a);if(n(h*l,S,M,v),!g||d>=a)continue;const A=_+d,b=_+(d+1)%u;m(A-u,A,b-u),m(b-u,A,b)}}for(const g of[!0,!1]){const _=g?f:f+u*(o.length-1);let d=0,l=0,S=0;for(let v=0;v<u;v++){const A=(_+v)*3;d+=i[A],l+=i[A+1],S+=i[A+2]}const M=i.length/3;n(d/u,l/u,S/u,t[_*3]);for(let v=0;v<a;v++){const A=_+v,b=_+(v+1)%u;g?m(M,A,b):m(M,b,A)}}}function s(o,a,c){const h=new Sn;h.setAttribute("position",new sn(i,3)),h.setAttribute("color",new sn(t,3)),h.setIndex(e),h.computeVertexNormals(),h.computeBoundingSphere();const p=new wr({color:a,roughness:c,metalness:0,vertexColors:!0}),f=new Je(h,p);return f.name=o,f.castShadow=!0,f.receiveShadow=!0,f}return{loft:r,mesh:s}}function Za(i,t=2){const e=[];for(let n=0;n<i.length-1;n++){const r=i[n][0],s=i[n+1][0],o=Math.max(1,Math.ceil((s-r)/t));for(let a=0;a<o;a++)e.push(gn(r,s,a/o))}return e.push(i.at(-1)[0]),e}function hd(i,t,e,n){const r=[[-2.59,76.92,.72,.33],[-.95,79.12,.82,.16],[.79,79.94,.85,-.02],[2.51,79.34,.81,-.28]],s=[0,.09,.18,.34,.48,.63,.8,.91,.955,.98,.995,1];for(const[o,a,c,h]of r)i.loft(s,12,(p,f)=>{const u=f*2*Nn,m=gn(70.68,a,p),g=c*n*(1.21-.36*p+.037*Ze(p*Nn*4))*In(He(.003,1-xn((p-.887)/.113,0,1)**2)),_=.07-.56*p-(2.49+h)*p**1.75,l=6.37+n*o*(.92+.095*p)+.63*p-.22*p*p+Ze(u)*g;return[e+_*n+rn(u)*g*1.17-yi(m,l),-m,l,.79+.21*re(p/.53)]},t);i.loft(s,14,(o,a)=>{const c=a*2*Nn,h=n*(1.48-.64*o)*(.55+.45*re(o/.26))*In(He(.003,1-xn((o-.878)/.122,0,1)**2)),p=e-n*(.18+2.28*rn(o*1.39)+.25*o),u=6.25+n*(1.35+3.42*rn(o*1.79))+h*Ze(c)*1.25,m=65.07+o*8.26;return[p+h*rn(c)-yi(m,u),-m,u,.77+.23*re(o/.68)]},t)}function fd({profile:i,body:t,arms:e,data:n,wrist:r,wristSize:s,lower:o}){const a=Lo(),c=t.filter(([f])=>f<=(o?Yi:48)),h=Za(c,1.46);a.loft(h,48,(f,u)=>{const[m,g,_]=i.section(-f),d=u*Nn*2,l=Ze(d),S=rn(d),M=re((f+18)/9)*re((-f-6)/2),v=re((f+27)/6)*re((-f-10)/6),A=m*S*(1-.245*M*l*l*He(0,l)),b=_+g*l*(1+.077*v*S*S*He(0,l)),w=1-re((f+8.2)/2.6)*re((2.5-f)/3)*(.12+.16*He(0,l))-.08*re((f+2)/5);return[A,-f,b,w]});const p=Za(e.filter(([f])=>f<=73),2.08);p[0]=2,p.splice(-1,0,71.75,72.4,72.8);for(const f of[-1,1])a.loft(p,24,(u,m)=>{const g=(u-$n)*vn,_=Math.floor(g)*Un+3,d=g-Math.floor(g),l=xe(n,_,d),S=xe(n,_+1,d),M=xe(n,_+2,d),v=xe(n,_+3,d),A=m*2*Nn,b=Ze(A),T=rn(A),w=u>71?In(He(.04,1-((u-71)/2.08)**2)):1,y=S+v*b*w;return[l+M*T*w-yi(u,y),-u,y,.86+.14*re((u-62)/6)]},f),hd(a,f,r,s);return o?(o.build(a),a.mesh("Full dress form",11315620,.68)):a.mesh("Ivory dress form",14802132,.64)}function dd(i){const t=Lo(),e=[44,44.23,44.55,45,46.5,47,47.21,47.46,48,50,52,54,56,59,61,63,65,67,68.5,70,72,74,76,77.5,78.5,79,79.5,80.5,82,84,87,91,95,99,102,106,110,114,117,120,123,127,132,137,141,143,145,147,148,148.45];for(const n of[-1,1])t.loft(e,32,(r,s)=>{const[o,a,c]=i.section(-r),h=re((r-65)/14),p=Co(r),f=Po(r),u=(o-f)/(1-Ze(p)),m=(2*s-1)*p,g=Ze(m),_=rn(m),d=re((r-47)/4)*re((148-r)/3),l=r<47.46?.31-.09*Ze((r-44)*1.89):0,S=(.137*rn(7*m+n*.19*rn(s*Nn)+r*.022)+.088*Ze(12*m-r*.065)+.068*Ze(16*m+rn(r*.16)))*d,M=Math.exp(-m*m*24),v=o+u*(g-1)+g*(l+S),A=c-(a+l+S)*_,b=1-re((Cr(v)-.2)/5),T=(1-.12*M-.27*b*h-.24*(r===47.46?1:0))*(.87+.13*re((r-59)/16));return[v,-r,A,T]},n,!1);return t.mesh("Charcoal trousers",4276552,.9)}function Qd(i=100,t,e,n){const r=Do(i,t,e,n),s=new xi;return s.name="Formline dress form",s.add(fd(r)),r.lower||s.add(dd(r.profile)),{group:s,profile:r.profile}}function pd({m:i,profile:t,xyzAt:e,paths:n,torso:r,point:s,grid:o,neckX:a,neckZ:c,chestZ:h}){const{min:p,max:f,PI:u,sin:m,cos:g}=Math,_=r[0].length,d=[],l=A=>p(1,f(0,A)),S=A=>(A=l(A),A*A*(3-2*A)),M=[.52,.67,.92,1,.97,.94,.9,.94,1,.94,.86,.74,.64,.56],v=f(h,t.section(-19)[1]+1);for(let A=0;A<_;A++){const b=A*2*u/_-u,T=m(b),w=g(b),y=r[0][(_-A)%_],[x,R,L]=e(y),D=S((.93-Math.abs(w))/.64),F=f(0,-w),k=S((w-.48)/.52),N=S((w-.27)/.53),O=f(4.3,5.65+.8*D+.08*(i.hood-38)-1.65*F**6+.23*m(3*b)),G=i.hood*.628*k,X=5.4+.045*(i.hood-38)+F*1.15+(v-c+6.6)*N,K=m(6*b+.5)*.22,rt=[[0,0],[.34,O*.58],[.74,O*.88],[1.42,O],[2.36,O-.28],[X*.57,O*.78+K],[X*.79,O*.59+K],[X*.94,O*.33-.17*G+K],[X,O*.07-.68*G],[X-.35,-.55-G],[X-1.65,-.74-G],[X-2.58,-.4-G*.55],[p(X-3.1,X*.68),.84-.055*G],[p(X-3.45,1.46+1.23*F),.82]];d.push(rt.map(([xt,ct],z)=>{if(z===0)return y;const Z=(1.1+1.9*D)*S((z-3)/5)*S((14-z)/2);return s(x+T*xt,R+ct+Z+.45*S((z-1)/2)-.2*m(z*.45)*k,L-w*xt,z===1||z>=12?.91:z<4?.54:.27,2,M[z])}))}return d.push(d[0]),o(d,2,()=>"hood"),n.push({ids:d.slice(0,-1).map(A=>A[3]),type:"edge",closed:!0},{ids:d[_/2],type:"seam",closed:!0}),d}const{PI:_n,cos:Pn,sin:ce,abs:pn,max:Yt,min:he,hypot:md,pow:Oi}=Math,Bi=_n*2,ve=(i,t,e)=>i+(t-i)*e,gi=i=>he(1,Yt(i,0)),Be=i=>(i=gi(i),i*i*(3-2*i)),_i=(i,t)=>Array.from({length:i},(e,n)=>t(n)),Er=48,zi=32;function _d(i,t){const e=i.dims,n=i.kind==="tee",r=n||i.kind==="sweater",s=n?2:e.band,o=[],a=[],c=[],h=[],p=[],f=[],u=[],m=[],g=[];function _(I,W,H,J,Q,tt=1,U=0){const gt=a.length;return o.push(I,W,H),a.push(J),c.push(Q),u.push(tt),m.push(U),gt}const d=I=>o.slice(I*3,I*3+3),l=(I,W,H)=>{var Q,tt,U;const J=I[0].length;for(let gt=0;gt<I.length;gt++)for(let pt=0;pt<J;pt++){const Mt=I[gt][pt],ot=(pt+1)%J,ft=(pt+2)%J;if(Mt<0)continue;const ut=I[gt][ot],C=(Q=I[gt+1])==null?void 0:Q[pt],E=(tt=I[gt+1])==null?void 0:tt[ot];if(ut>=0&&!(W===2?gt===I.length-1:gt===0&&W)&&h.push([Mt,ut,"stretch"]),C>=0&&h.push([Mt,C,"stretch"]),ut>=0&&C>=0&&E>=0){h.push([Mt,E,"shear"],[ut,C,"shear"]),W===-1?p.push(Mt,ut,C,ut,E,C):!W&&gt===X-1&&pt%24>=8&&pt%24<12?p.push(Mt,C,E,Mt,E,ut):p.push(Mt,C,ut,ut,C,E);const B=H(gt,pt);f.push(B,B)}ut>=0&&I[gt][ft]>=0&&h.push([Mt,I[gt][ft],"bend"]),C>=0&&((U=I[gt+2])==null?void 0:U[pt])>=0&&h.push([Mt,I[gt+2][pt],"bend"])}},S=e.chest-t.chest,M=gi((S+4)/31),A=([.82,1.07,.86,.98,1.12,.99,.74][i.mat]??1)*he(1.24,Yt(.72,1-(i.weight-345)/680)),b=Yt(13.9,e.chest*.133,t.section(-19)[1]+1.68),T=Yt(t.shoulder+2.6,he(e.shoulder*.5,t.shoulder+10)),w=Yt(0,e.shoulder*.5-T),y=3.9+Yt(-1.5,(e.shoulder*.5-t.shoulder-4)*.38)+.22*w,x=Yt(y+8,24.4,he(e.length*.43,24+(e.chest-120)*.106,n?y+e.sleeve*.82:1/0)),R=Yt(t.arm(.17,1)[3]+.7,he(b*.72,14.2)),L=t.arm(gi((x-5)/57),1),D=L[0]-L[3]-.88,F=I=>{const W=t.arm(gi((-I-5)/57),1);return W[0]-W[3]-.95-1.6*Be((-I-25)/12)},k=n?e.band:2.45,N=r?Yt(7.2,.5*e.neck)+k*.72:Yt(8.75,t.section(0)[0]+1.25),O=r?Yt(8,.43*e.neck)+k*.57:Yt(8.4,t.section(0)[1]+1.1);function G(I){const[W,H,J]=t.section(I[1]-.38),Q=md(I[0]/(W+.61),(I[2]-J)/(H+.61));return Q<1&&(I[0]/=Q,I[2]=J+(I[2]-J)/Q),I}const X=4,K=10,rt=26,xt=29;function ct(I,W){const H=Pn(I),J=ce(I),Q=ve(D,T,(H+1)*.5)-J*J*2.35;return[W*Q,ve(-x,-y,(H+1)*.5),-R*J+.15]}const z=_i(xt+1,I=>_i(Er,W=>{const H=Bi*W/Er,J=ce(H),Q=Pn(H),tt=W<=24?W-12:36-W,U=pn(tt),gt=W<=24?1:-1;if(I>X&&I<K&&U<5)return-1;const pt=r?.37-5.95*Yt(0,Q)**1.5-1.7*he(0,Q)**2:1.15-Yt(0,Q)*6.1+he(Q,0)*.22,Mt=[J*N,pt,Q*O-.15];r&&G(Mt);let ot,ft=.01,ut=1,C=0;function E(B){const et=(B-X)/(K-X);if(U<=5){const Pt=U===5?Math.sign(tt)*(5+B-X):B===X?tt:tt>=0?16-tt:-16-tt;return ct(Pt*Bi/zi,gt)}const[nt,it,St]=ct(Math.sign(tt)*(5+B-X)*Bi/zi,gt),mt=(12-U)/7,vt=b*(.84+.16*Be(et))+.4;return[nt*ce(mt*1.11)/ce(1.11),ve(ve(-10.4,-x,et),it,mt*mt),ve(Q>0?vt:-vt+.9,St,mt*mt)]}if(I<=X){const B=I/X,et=E(X);if(ot=Mt.map((nt,it)=>ve(nt,et[it],B)),ot[1]+=ce(B*_n)*(r?.79+.23*pn(J):1.25+pn(J)*.6),ot[2]+=ce(B*_n)*Q*2,I>0){const nt=pn(ot[0])/t.shoulder,it=.89-1.8*Yt(0,nt-.48)-.087*ot[2]**2-12*Yt(0,nt-1.09);ot[1]=Yt(ot[1],it)}ft=I===0?1:I===1?.58:I===2?.24:I===3?.14:.07,ut=.76+.24*B}else if(I<=K)ot=E(I),ft=.035,ut=1-.21*Oi(pn(J),5);else{const B=he(1,(I-K)/(rt-K)),et=Yt(0,(I-rt)/(xt-rt)),nt=ve(e.chest,e.hem,Be((B-.1)/.86)),it=1-.035*ce(B*_n)+.021*ce(B*_n*3),St=Be((B-.85)/.17),mt=n?it+.006*et:it*(1-.09*St-.05*he(1,et*3)),vt=nt*.182*mt,Pt=nt*.133*mt,At=(.17+.95*M)*A*(.5*ce(7*H+1.3*B)+.46*Pn(10*H-.5+2.8*B)+.24*ce(14*H+3.9*B)),Lt=ce(H*3+B*22+1.2*ce(H*5))*.52+ce(H*2-B*28)*.45,Dt=(At*(1.18-B*.4)+Lt*(.35+.94*B*B)*A)*(1-et*.8),yt=ve(-x,-e.length+s,B)-et*s,Gt=(.15*Pn(2*H)+.42*ce(3*H+.8)+.23*ce(6*H+B*4))*(1-.63*et),[Bt,qt]=t.section(yt),q=he(Yt(Bt+.37,vt+Dt),F(yt)+.13*Dt),Tt=Yt(0,vt+Dt-q),ht=[q*J,yt+Gt,.32+(Yt(qt+.37,Pt+Dt)+Tt*(.18+.2*ce(H*2)**2))*Q],_t=E(K);ot=ht.map((wt,bt)=>ve(_t[bt],wt,bt===1?he(1,B*5):Be(B*4.5))),ft=.009+et*.026,ut=1-.17*Oi(pn(J),4)*(1-B)+.02*Pn(4*H),I>=rt&&(ut=I===rt?n?.87:.7:n?.97:.87,C=n?0:1)}return _(...ot,ft,0,ut,C)}));l(z,0,(I,W)=>I<4?"shoulder":I<13?"chest":I>=rt&&!n?"band":I>=rt-3?"hem":"length"),g.push({ids:z[rt],type:n?"seam":"rib",closed:!0},{ids:z[xt],type:"edge",closed:!0});const Z=[];for(const I of[-1,1]){const W=_i(zi,ot=>{const ft=ot-5;let ut,C;return ft<=5?(ut=X,C=ft):ft<=11?(ut=X+(ft-5),C=5):ft<=21?(ut=K,C=16-ft):(ut=K-(ft-21),C=-5),z[ut][I===1?12+C:36-C]}),H=n?9:18,J=n?11:21,Q=[W],tt=Yt(0,he(8,y+e.sleeve-64.7)),U=y+e.sleeve-(n?1.11:3.2)-.62*tt,gt=Yt(n?4.45:.82,x+s+(n?6:12)-U),pt=Yt(1,he(2.55,(U-s-y-12)/Yt(1,x-y-gt))),Mt=Yt(6.4,he(10.8,e.chest*.036+3.7));for(let ot=1;ot<=J;ot++){const ft=he(1,ot/H),ut=Yt(0,(ot-H)/(J-H));Q.push(_i(zi,C=>{const E=(C-5)*Bi/zi,B=Pn(E),et=ce(E),nt=d(W[C]),it=n?ve(nt[1],-U+s-(1-B)*.5*gt,ft)-s*ut:ve(-y,-U+s,ft)-s*ut-(1-B)*ve((x-y)/2,gt*.5,1-Oi(1-ft,pt)),St=gi((-it-5)/57),[mt,,vt,Pt]=t.arm(St,I),dt=ve(Mt,n?e.cuff/_n+.37:e.cuff*.54+.8,Be(ft*.96)),At=Be((ft-.81)/.2),Lt=Yt(0,(ot-H+1)/2),Dt=Be((-it-62)/6),yt=n?Yt(Pt+.71,dt):ve(Yt(Pt+.85,dt),Yt(Pt+.55+Dt*1.1,e.cuff/_n+.43)+.06*(e.cuff-10),gi(Lt)),Gt=A*(n?.64:1)*(1+.16*tt*ce(ft*_n)**2)*(.38*ce(4*E+ft*8)+.3*Pn(6*E-3*ft)+(.43+.26*ft)*ce(ft*23+E*1.6+.5*ce(2*E))+.22*ce(39*ft+3*E)),Bt=yt+(Gt*(1-At*.82)+.34*ce(_n*ft))*(1-ut),qt=Be((ft-.41)/.4),q=Be((.28-B)/1.22)*(1-qt),Tt=ve(Bt,he(Bt,Pt+.55),q),ht=pn(mt)+.55+.36*(1-qt)-Dt*1.22,_t=[I*(ht+Tt*B),it+(n?.11:.34)*ce(3*E+ft*9)*(1-ut),vt-(Bt+.5*q)*et+.16+Dt*.95],wt=1-Oi(1-he(1,ft*2.95),1.8),bt=_t.map((Kt,Te)=>Te===1?ve(nt[Te],Kt,he(1,.58+wt)):ve(nt[Te],Kt,n?Be(ft*1.23):wt)),Ht=F(bt[1])+1.28*he(1,ot/2)+.75*(1+B),oe=Be((.22-B)/.61)*he(1,ot/1.4);bt[0]=I*ve(pn(bt[0]),Yt(Ht,pn(bt[0])),oe);const _e=1-.17*Oi(Yt(0,-B),2)*(1-ft*.5);return _(...bt,.012+.045*At,I,_e*(ot===H?n?.9:.69:ot>H?n?.96:.86:1),ot>=H&&!n?1:0)}))}l(Q,I,ot=>ot>=H?"cuff":"sleeve"),Z.push(Q);for(const[ot,ft]of[[0,"seam"],[H,n?"seam":"rib"],[J,"edge"]])g.push({ids:Q[ot],closed:!0,type:ft})}const j=[];if(r){const I=_i(3,W=>_i(Er,H=>{const J=1-W/3,[Q,tt,U]=d(z[0][H]),gt=Pn(H*Bi/Er),pt=k*(.75-.5*Yt(0,gt)),Mt=Q*(1-J*k*.72/N),ot=U*(1-J*pt/O),ft=tt+J*k*(.14+.69*Yt(0,gt)**1.25-.15*he(0,gt));return _(...G([Mt,ft,ot]),.81,0,W===0?.93:W===1?1:.91,1)}));j.push(...I,z[0]),l(j,2,W=>n&&W>0?"band":"neck"),g.push({ids:j[0],type:"edge",closed:!0},{ids:z[0],type:"rib",closed:!0})}const V=r?[]:pd({m:e,profile:t,xyzAt:d,paths:g,torso:z,point:_,grid:l,neckX:N,neckZ:O,chestZ:b});return{rest:new Float32Array(o),pins:new Float32Array(a),regions:new Int8Array(c),links:h,tri:new Uint16Array(p),fields:f,tone:u,rib:m,torso:z,sleeves:Z,hood:V,paths:g,collar:j,kind:i.kind||"hoodie"}}const{sin:ze,cos:Xn,min:Xi,max:de,abs:gd,PI:yr}=Math,Ae=(i,t,e)=>i+(t-i)*e,Ns=i=>de(0,Xi(1,i)),tn=i=>(i=Ns(i),i*i*(3-2*i)),Gi=(i,t)=>Array.from({length:i},(e,n)=>t(n));function vd(i,t){const e=t!=null&&t.leg?t:ud(i.body,i.bodyWaist,i.bodyHip,"pants"),n=i.dims,r=[],s=[],o=[],a=[],c=[],h=[],p=[],f=[],u=[];function m(ct,z,Z,j,V,I=1,W=0){const H=s.length;return r.push(ct,-z,Z),s.push(j),o.push(V),f.push(I),u.push(W),H}function g(ct,z,Z){var V,I;const j=ct[0].length;for(let W=0;W<ct.length;W++)for(let H=0;H<j;H++){const J=(H+1)%j,Q=ct[W][H],tt=ct[W][J],U=(V=ct[W+1])==null?void 0:V[H],gt=(I=ct[W+1])==null?void 0:I[J];if((!z||W>0)&&a.push([Q,tt,"stretch"],[Q,ct[W][(H+2)%j],"bend"]),U!=null){a.push([Q,U,"stretch"],[Q,gt,"shear"],[tt,U,"shear"]),z<0?c.push(Q,tt,U,tt,gt,U):c.push(Q,U,tt,tt,U,gt);const pt=Z(W,H);h.push(pt,pt)}ct[W+2]&&a.push([Q,ct[W+2][H],"bend"])}}const _=48,d=36,l=3,S=10,M=16,v=29,A=7.6,b=1.78*Math.tanh(de(0,e.waist-n.waist)/30),T=1.53*Math.tanh(de(0,e.hip+5-n.hip)/30),w=de(40,68.8+A-n.rise-.48*de(0,28-n.rise))-b,y=68.8+.82*de(0,n.rise-36.4)-T,x=Xi(y-5.8,de(Yi,w+n.band+4.2)),R=y+n.inseam,L=de(0,R-144),D=R-.82*L,F=tn((n.waist-e.waist+4)/12),k=de(.64,Xi(1.4,1-(i.weight-300)/600)),N=Gi(M+1,ct=>Gi(_,z=>{const Z=z<=_/2?1:-1,V=((z<=_/2?z:_-z)-12)/12,I=ct<=l?0:tn((ct-l)/(S-l)),W=Ns((ct-S)/(M-S)),H=tn(W),J=V*yr*(.5+.22*H),Q=Xn(J),tt=-ze(J),U=ct<=l?w+n.band*ct/l:ct<=S?Ae(w+n.band,x,(ct-l)/(S-l)):Ae(x,y,W)-3.65*H*V*V,[gt,pt]=Fs(Ae(n.waist,n.hip,I),Ae(.727,.763,I)),[Mt,ot,ft]=e.section(-U),[ut,C,E,B]=e.leg(U),et=de(ut+E+.78,n.thigh*.304),nt=yr*(.5+.22*H),it=Ae(de(gt,Mt+.74),et,H)*(Q-Xn(nt))/(1-Xn(nt)),St=Ae(de(pt,ot+.73),de(n.thigh*.173,B+1),H),mt=ze(9*J+.23*Z)+.6*Xn(15*J-.35*W),Pt=((.08+.6*F)*(1-I)*tn((ct-1)/3)+.135*I+.1*H)*k*mt,dt=1-(ct===l?.21:0)-.06*(1-I)-.12*H*V**4;return m(Z*de(0,it+Pt*Q*(1-V*V)),U+.06*I*ze(J*4),Ae(ft,C,H)+(St+Pt)*tt,ct===0?1:ct<=l?.54:ct<6?.11:.028,3,dt,ct<=l?1:0)}));g(N,0,(ct,z)=>ct<l?"band":ct<l+3?"waist":ct>M-4||z===0||z===_-1?"rise":"hip");const O=(ct,z="seam",Z=!1)=>p.push({ids:ct,type:z,closed:Z});O(N[0],"edge",!0),O(N[l],"rib",!0);for(const ct of[0,24])O(N.slice(l).map(z=>z[ct]));const G=N[M][24],X=N[M][0],K=[G,...Gi(d-25,ct=>{const z=(ct+1)/(d-24),Z=Ae(r[G*3+2],r[X*3+2],z);return m(0,y-3.65*(1-2*z)**2,Z,.085,3,.74)}),X];for(let ct=1;ct<K.length;ct++)a.push([K[ct-1],K[ct],"seam"]),ct>1&&a.push([K[ct-2],K[ct],"bend"]);const rt=[];for(const ct of[-1,1]){const z=[...Gi(25,j=>N[M][(_+ct*j)%_]),...K.slice(1,-1)],Z=[z];for(let j=1;j<=v;j++){const V=j/v,I=tn((V-.05)/.37);Z.push(Gi(d,W=>{const H=(W-12)*yr*2/d,J=Xn(H),Q=-ze(H),tt=ct*.34,U=Xi(104,Ae(y,D,.55)),gt=j<=13?Ae(y,U,j/13):j<v?Ae(U,D-1.95,(j-13)/(v-14)):D,pt=z[W]*3,Mt=tn(j/5),ot=gt+(-r[pt+1]-y)*(1-Mt)+(.18*ze(3*H+ct)+.06*Xn(7*H))*V,[ft,ut,C,E]=e.leg(ot),B=j<=13?Ae(n.thigh,n.knee,tn(j/13)):Ae(n.knee,n.opening,(j-13)/(v-13)),et=Ns((B-2*yr*(C+E)*.5+2)/18),nt=de(C+.82,B*.151),it=de(E+.85,B*.166),St=de(ft,nt+.86+.32*I),mt=(.09+.27*et+.05*L)*tn((V-.68)/.26)*(1-tn((V-.92)/.08)),vt=ze(42*V+2.4*ze(H)-tt)+.35*ze(65*V-3.7*ze(H)+tt),Pt=.15*Xn(6*H+tt+.42*ze(8*V))+.17*ze(4*H+.4*ct+V),dt=tn((V-.05)/.26)*gd(Q)**48,At=(.36*dt+mt*vt+Pt*(.52+.64*et)+.17*Math.exp(-((V-.49)**2)*160)*ze(V*44-H*2))*k,Lt=de(.68,St+(nt+At)*J),Dt=ut+(it+At)*Q,yt=1-(1-Xi(1,j/6))**2,Gt=(1-.2*de(0,-J)**3)*(1-(j===v-1?.14:0))*(1+.047*dt);return m(Ae(r[pt],ct*Lt,yt),ot,Ae(r[pt+2],Dt,yt),.009+.046*(1-Mt),4*ct,Gt)}))}g(Z,ct,j=>j<6?"thigh":j===6||j===7?"inseam":j<17?"knee":j<v-4?"inseam":"opening"),O(Z[v-1],"seam",!0),O(Z[v],"edge",!0),O([...N.slice(l).map(j=>j[ct>0?12:36]),...Z.slice(1).map(j=>j[12])]),O(Z.map(j=>j[30])),rt.push(Z)}const xt={band:N[2][0],waist:N[0][3],hip:N[10][5],rise:N[14][0],thigh:rt[1][4][3],knee:rt[1][13][3],inseam:rt[1][20][34],opening:rt[1][v][3]};return{kind:"pants",rest:new Float32Array(r),pins:new Float32Array(s),regions:new Int8Array(o),links:a,tri:new Uint16Array(c),fields:h,tone:f,rib:u,seat:N,legs:rt,paths:p,anchors:xt,sleeves:[],torso:N,hood:[]}}function tp(i,t){return i.kind==="pants"?vd(i,t):_d(i,t)}function xd(i,t){const e=Uint32Array.from({length:t},(g,_)=>_),n=Math.max(0,2*t-1),r=new Float64Array(6*n),s=new Int32Array(n),o=new Int32Array(n),a=new Int32Array(n);let c=0;const h=(g,_)=>i[g*6+_]+i[g*6+_+3];function p(g,_,d,l){let S=g,M=_-1;for(;S<M;){const v=h(e[S+M>>>1],l);let A=S,b=M;for(;A<=b;){for(;h(e[A],l)<v;)A++;for(;h(e[b],l)>v;)b--;if(A<=b){const T=e[A];e[A++]=e[b],e[b--]=T}}if(d<=b)M=b;else if(d>=A)S=A;else break}}function f(g,_){const d=c++;if(_-g===1)a[d]=o[d]=e[g];else{o[d]=-1;let l=0,S=-1;for(let v=0;v<3;v++){let A=1/0,b=-1/0;for(let T=g;T<_;T++){const w=h(e[T],v);A=Math.min(A,w),b=Math.max(b,w)}b-A>S&&(l=v,S=b-A)}const M=g+_>>>1;p(g,_,M,l),f(g,M),f(M,_),a[d]=Math.min(a[d+1],a[s[d+1]])}s[d]=c}function u(){!c&&t&&f(0,t);for(let g=c-1;g>=0;g--){const _=g*6,d=o[g];if(d>=0)for(let l=0;l<6;l++)r[_+l]=i[d*6+l];else{const l=_+6,S=s[g+1]*6;for(let M=0;M<3;M++)r[_+M]=Math.min(r[l+M],r[S+M]),r[_+3+M]=Math.max(r[l+3+M],r[S+3+M])}}}function m(g,_,d,l,S=t,M=0){const v=g[_],A=g[_+1],b=g[_+2],T=g[_+3]+M,w=g[_+4]+M,y=g[_+5]+M;for(let x=0;x<c;){const R=6*x;if(a[x]>=S||r[R]>T||r[R+1]>w||r[R+2]>y||r[R+3]+M<v||r[R+4]+M<A||r[R+5]+M<b){x=s[x];continue}const L=o[x++];if(L>=0&&l(d,L)===!1)return!1}return!0}return{refit:u,visit:m}}const{abs:zt,min:Mi,max:mn,sqrt:Md}=Math;function Ln(i,t,e,n,r,s=!1){const o=3*e,a=3*n,c=3*r,h=t[o]-t[a],p=t[o+1]-t[a+1],f=t[o+2]-t[a+2],u=t[c]-t[a],m=t[c+1]-t[a+1],g=t[c+2]-t[a+2],_=i[o]-i[a]-h,d=i[o+1]-i[a+1]-p,l=i[o+2]-i[a+2]-f,S=i[c]-i[a]-u,M=i[c+1]-i[a+1]-m,v=i[c+2]-i[a+2]-g,A=p*g-f*m,b=f*u-h*g,T=h*m-p*u,w=d*g-l*m+p*v-f*M,y=l*u-_*g+f*S-h*v,x=_*m-d*u+h*M-p*S,R=d*v-l*M,L=l*S-_*v,D=_*M-d*S,F=mn(zt(A),zt(w),zt(R)),k=mn(zt(b),zt(y),zt(L)),N=mn(zt(T),zt(x),zt(D)),O=mn(F,k,N);function G(I){if(!(I>0&&I<=1.000000001))return 2;const W=h+_*I,H=p+d*I,J=f+l*I,Q=u+S*I,tt=m+M*I,U=g+v*I,gt=Q*Q+tt*tt+U*U,pt=128*Number.EPSILON*mn(1,zt(t[o]),zt(t[o+1]),zt(t[o+2]),zt(h),zt(p),zt(f),zt(u),zt(m),zt(g),I*zt(_),I*zt(d),I*zt(l),I*zt(S),I*zt(M),I*zt(v));if(gt<=pt*pt)return s||W*W+H*H+J*J<=pt*pt?Mi(1,I):2;const Mt=(W*Q+H*tt+J*U)/gt;return!s&&(Mt<-1e-8||Mt>1.00000001)?2:(W-Mt*Q)**2+(H-Mt*tt)**2+(J-Mt*U)**2<=(pt*(1+zt(Mt)))**2?Mi(1,I):2}const X=mn(zt(h),zt(p),zt(f),zt(u),zt(m),zt(g),zt(_),zt(d),zt(l),zt(S),zt(M),zt(v)),K=64*Number.EPSILON*X*mn(X,zt(t[o]),zt(t[o+1]),zt(t[o+2]),zt(i[o]),zt(i[o+1]),zt(i[o+2]));if(O===0||!s&&O<=K){let I=function(H,J,Q,tt,U,gt){const pt=tt*tt+U*U+gt*gt;return pt?G(-(H*tt+J*U+Q*gt)/pt):2};if(s)return 2;const W=Mi(I(h,p,f,_,d,l),I(h-u,p-m,f-g,_-S,d-M,l-v));if(O===0||W<=1)return W}const rt=O===F?R:O===k?L:D,xt=O===F?w:O===k?y:x,ct=O===F?A:O===k?b:T;if(zt(ct)>zt(rt)+zt(xt)+O*1e-10)return 2;if(zt(rt)<1e-13*O)return zt(xt)<1e-13*O?2:G(-ct/xt);const z=xt*xt-4*rt*ct,Z=zt(z)<=mn(1e-13*O,8*K)*O;if(z<0&&!Z)return 2;const j=-.5*(xt+(xt<0?-1:1)*Md(mn(0,z))),V=Mi(G(j/rt),G(ct/j));return Z&&V>1?G(-xt/(2*rt)):V}function ja(i,t,e,n,r,s,o){return o?Mi(Ln(i,t,e,r,s),Ln(i,t,n,r,s),Ln(i,t,r,e,n),Ln(i,t,s,e,n)):Mi(Ln(i,t,e,n,r),Ln(i,t,e,r,s),Ln(i,t,e,s,n))}const{abs:Ut,min:Vi,max:Ye,sqrt:Hi}=Math;function Dn(i,t,e,n,r,s,o,a,c){return i*(r*c-s*a)-t*(n*c-s*o)+e*(n*a-r*o)}function Ja(i,t,e,n,r,s,o,a,c,h,p,f,u,m){let g,_;if(Ut(h)>=Ut(p)&&Ut(h)>=Ut(f)){if(h===0)return!1;g=(t*c-e*a)/h,_=(r*e-s*t)/h}else Ut(p)>=Ut(f)?(g=(e*o-i*c)/p,_=(s*i-n*e)/p):(g=(i*a-t*o)/f,_=(n*t-r*i)/f);if(!(_>=-1e-7&&_<=1.0000001))return!1;if(u){if(!(g<=1e-7&&g>=-1.0000001))return!1;m[0]=1+g,m[1]=-g,m[2]=_-1,m[3]=-_}else{if(!(g>=-1e-7&&g+_<=1.0000001))return!1;m[0]=1,m[1]=g+_-1,m[2]=-g,m[3]=-_}return!0}function Sd(i){const t=new Int32Array(4),e=new Float64Array(4),n=new Float64Array(4);function r(o,a,c,h,p,f,u,m,g,_,d){t[0]=c,t[1]=h,t[2]=p,t[3]=f;const l=d/Hi(m*m+g*g+_*_);m*=l,g*=l,_*=l;let S=0,M=0;for(let A=0;A<4;A++){const b=t[A],T=3*b,w=e[A];S+=w*w*a[b],M+=w*(o[T]*m+o[T+1]*g+o[T+2]*_)}if(S<1e-10||M>=u)return!1;let v=0;for(let A=0;A<4;A++)v=Ye(v,Ut(e[A])*a[t[A]]);v>4*S&&(S=v/4);for(let A=0;A<4;A++){const b=t[A],T=3*b,w=a[b]*e[A]*(u-M)/S;o[T]+=m*w,o[T+1]+=g*w,o[T+2]+=_*w}return!0}function s(o,a,c,h,p,f,u,m,g,_=!1){s.initial=!1;const d=3*h,l=3*p,S=3*f,M=3*u,v=m?S:l,A=m?l:S,b=m?d:l,T=a[d]-a[v],w=a[d+1]-a[v+1],y=a[d+2]-a[v+2],x=a[A]-a[b],R=a[A+1]-a[b+1],L=a[A+2]-a[b+2],D=a[M]-a[v],F=a[M+1]-a[v+1],k=a[M+2]-a[v+2],N=o[d]-o[v]-T,O=o[d+1]-o[v+1]-w,G=o[d+2]-o[v+2]-y,X=o[A]-o[b]-x,K=o[A+1]-o[b+1]-R,rt=o[A+2]-o[b+2]-L,xt=o[M]-o[v]-D,ct=o[M+1]-o[v+1]-F,z=o[M+2]-o[v+2]-k,Z=Dn(T,w,y,x,R,L,D,F,k),j=Dn(N,O,G,x,R,L,D,F,k)+Dn(T,w,y,X,K,rt,D,F,k)+Dn(T,w,y,x,R,L,xt,ct,z),V=Dn(N,O,G,X,K,rt,D,F,k)+Dn(N,O,G,x,R,L,xt,ct,z)+Dn(T,w,y,X,K,rt,xt,ct,z),I=Dn(N,O,G,X,K,rt,xt,ct,z),W=Ye(Ut(T),Ut(w),Ut(y),Ut(x),Ut(R),Ut(L),Ut(D),Ut(F),Ut(k),Ut(N),Ut(O),Ut(G),Ut(X),Ut(K),Ut(rt),Ut(xt),Ut(ct),Ut(z),1e-8),H=Ye(W,Ut(a[d]),Ut(a[d+1]),Ut(a[d+2]),Ut(o[d]),Ut(o[d+1]),Ut(o[d+2])),J=Ye(1e-17,96*Number.EPSILON*H*W*W);if(Ut(Z)>Ut(j)+Ut(V)+Ut(I)+J)return!1;if((_||i)&&Ut(Z)<=J){const ot=R*k-L*F,ft=L*D-x*k,ut=x*F-R*D;if(Ut(Z)<=Ye(Ut(ot),Ut(ft),Ut(ut))*32*Number.EPSILON*H&&(s.initial=Ja(T,w,y,x,R,L,D,F,k,ot,ft,ut,m,e)),s.initial&&i){const C=i(a,h,p,f,u,ot,ft,ut,m),E=Ut(j)>J?j:Ut(V)>J?V:I;if(C*E<0){if(_)return 0;if(r(o,c,h,p,f,u,g,ot,ft,ut,C))return!0}}}let Q=2;if(Ye(Ut(Z),Ut(j),Ut(V),Ut(I))<=J&&(Q=ja(o,a,h,p,f,u,m),!(Z||j||V||I)&&Q>1))return!1;let tt=1;n[0]=0;const U=V*V-3*I*j;if(I===0){if(V!==0){const ot=-j/(2*V);ot>0&&ot<1&&(n[tt++]=ot)}}else if(U>0){const ot=-V-(V<0?-1:1)*Hi(U),ft=ot/(3*I),ut=j/ot;Vi(ft,ut)>0&&Vi(ft,ut)<1&&(n[tt++]=Vi(ft,ut)),Ye(ft,ut)>0&&Ye(ft,ut)<1&&(n[tt++]=Ye(ft,ut))}n[tt++]=1;let gt=Z;for(let ot=1;ot<tt;ot++){let ft=n[ot-1],ut=n[ot];const C=gt;if(gt=((I*ut+V)*ut+j)*ut+Z,Ut(gt)<=16*Number.EPSILON*(((Ut(I)*ut+Ut(V))*ut+Ut(j))*ut+Ut(Z))&&(gt=0),C===0)continue;const E=C>0&&gt>0||C<0&&gt<0;if(E&&(ot===tt-1||Ut(gt)>J||Ye(Ut(Z),Ut(j),Ut(V),Ut(I))<=J))continue;let B=C,et=E?0:gt;for(let q=0;et!==0&&q<(_?36:25);q++){const Tt=(ft+ut)*.5,ht=((I*Tt+V)*Tt+j)*Tt+Z;if(ht===0){ft=ut=Tt;break}ht>0==C>0?(ft=Tt,B=ht):(ut=Tt,et=ht)}const nt=ft+(ut-ft)*(B/(B-et));if(!(nt>0&&nt<=1))continue;if(nt>=Q)break;const it=T+nt*N,St=w+nt*O,mt=y+nt*G,vt=x+nt*X,Pt=R+nt*K,dt=L+nt*rt,At=D+nt*xt,Lt=F+nt*ct,Dt=k+nt*z;let yt=Pt*Dt-dt*Lt,Gt=dt*At-vt*Dt,Bt=vt*Lt-Pt*At;const qt=yt*yt+Gt*Gt+Bt*Bt;if(!qt){m&&(Q=Vi(Q,ja(o,a,h,p,f,u,!0)));continue}if(!(E&&Ut(it*yt+St*Gt+mt*Bt)>Vi(1e-8,32*Number.EPSILON*H)*Hi(qt))&&Ja(it,St,mt,vt,Pt,dt,At,Lt,Dt,yt,Gt,Bt,m,e)&&!(m&&qt<1e-18*(vt*vt+Pt*Pt+dt*dt)*(At*At+Lt*Lt+Dt*Dt)&&Ye(Ut(St*dt-mt*Pt),Ut(mt*vt-it*dt),Ut(it*Pt-St*vt))>1.000001*Hi(qt)+128*Number.EPSILON*H*Hi(vt*vt+Pt*Pt+dt*dt))){if(_)return nt;if(r(o,c,h,p,f,u,g,yt,Gt,Bt,C<0?-1:1))return!0}}if(Q>1)return!1;if(_)return Q;const pt=Q*.975;let Mt=!1;for(const ot of[h,p,f,u])if(c[ot])for(let ft=3*ot;ft<3*ot+3;ft++)o[ft]!==a[ft]&&(Mt=!0),o[ft]=a[ft]+(o[ft]-a[ft])*pt;return Mt}return s}const{min:Uo,max:Qa,abs:Ss}=Math;function Ed(i,t){const e=new Int32Array(t).fill(-1),n=new Int32Array(i.length);for(let r=0;r<i.length;r++){const s=i[r];n[r]=e[s],e[s]=r}return function(s,o,a,c,h,p,f,u,m){let g=0,_=0;const d=1e-9*Qa(Ss(p),Ss(f),Ss(u));for(let l=0;l<=+m;l++){const S=l?c:o,M=l?h:a,v=3*S;for(let A=e[S];A!==-1;A=n[A]){const b=A%3,T=i[A+(b===2?-2:1)],w=i[A+(b===0?2:-1)];if(!(m&&T!==M&&w!==M))for(let y=0;y<(m?1:2);y++){const x=3*(y||m&&T===M?w:T),R=((s[x]-s[v])*p+(s[x+1]-s[v+1])*f+(s[x+2]-s[v+2])*u)*(l?-1:1);g=Uo(g,R),_=Qa(_,R)}}}return+(_>d)-+(g<-d)}}function yd(i,t,e,n,r){const s=3*e,o=3*n,a=3*r,c=t[o]-t[s],h=t[o+1]-t[s+1],p=t[o+2]-t[s+2],f=t[a]-t[s],u=t[a+1]-t[s+1],m=t[a+2]-t[s+2],g=h*m-p*u,_=p*f-c*m,d=c*u-h*f,l=i[o]-i[s],S=i[o+1]-i[s+1],M=i[o+2]-i[s+2],v=i[a]-i[s],A=i[a+1]-i[s+1],b=i[a+2]-i[s+2],T=g*(h*b-p*A+S*m-M*u)+_*(p*v-c*b+M*f-l*m)+d*(c*A-h*v+l*u-S*f),w=g*(S*b-M*A)+_*(M*v-l*b)+d*(l*A-S*v);return T>0&&w>0?2:Ln(i,t,e,n,r,!0)}function Td(i){const t=i.length,e=new Int32Array(t),n=new Float64Array(t),r=new Float64Array(4*t);function s(p){for(;e[p]!==p;)e[p]=e[e[p]],p=e[p];return p}function o(){e.fill(-1)}function a(p){return e[p]<0&&(e[p]=p,n[p]=1),s(p)}function c(p,f,u,m,g){const _=a(p),d=a(f),l=a(u),S=a(m);e[d]=e[l]=e[S]=_,n[_]=Uo(g,n[_],n[d],n[l],n[S])}function h(p,f,u){r.fill(0);for(let m=0;m<t;m++)if(e[m]>=0){const g=s(m)*4,_=3*m;if(i[m]){if(r[g+3]>=0){const d=1/i[m];for(let l=0;l<3;l++)r[g+l]+=(p[_+l]-f[_+l])*d;r[g+3]+=d}}else{for(let d=0;d<3;d++)r[g+d]=p[_+d]-f[_+d];r[g+3]=-1}}for(let m=0;m<t;m++)if(e[m]>=0&&i[m]){const g=s(m),_=4*g,d=3*m,l=u>=5?0:n[g]*.93,S=r[_+3]<0?1:u>=7?0:1/r[_+3];for(let M=0;M<3;M++){const v=p[d+M]-f[d+M];p[d+M]=f[d+M]+l*v+(1-l)*r[_+M]*S}}}return{clear:o,limit:c,apply:h}}const{min:Me,max:le,sqrt:Es,abs:Tr}=Math;function Os(i,t){if(i[2]!=="seam")return!1;const e=3*i[0],n=3*i[1];return(i[3]??(t?Math.hypot(t[e]-t[n],t[e+1]-t[n+1],t[e+2]-t[n+2]):1/0))<1e-5}function Ad(i,t){var e,n,r;if(((e=i.tri)==null?void 0:e.length)!==((n=t.tri)==null?void 0:n.length))return!1;if(!((r=i.tri)!=null&&r.length))return!0;if(i.tri!==t.tri){for(let s=0;s<i.tri.length;s++)if(i.tri[s]!==t.tri[s])return!1}if(i.links.length!==t.links.length)return!1;for(let s=0;s<i.links.length;s++){const o=i.links[s],a=t.links[s];if(!(o[2]!=="seam"&&a[2]!=="seam")&&(Os(o,i.rest)!==Os(a,t.rest)||o[0]!==a[0]||o[1]!==a[1]))return!1}return!0}function bd(i,t){const e=i.tri;if(e.length%3)throw new RangeError("Incomplete triangle");const n=[],r=[],s=[],o=new Set,a=Int32Array.from({length:t},(f,u)=>u);function c(f){for(;a[f]!==f;)a[f]=a[a[f]],f=a[f];return f}for(const f of i.links)Os(f,i.rest)&&(a[c(f[0])]=c(f[1]));for(let f=0;f<t;f++)a[f]=c(f);const h=new Uint8Array(t),p=[];for(let f=0;f<e.length;){const u=f;if(f+5<e.length){let _=0;for(let d=3;d<6;d++)_+=+(e[f+d]===e[f]||e[f+d]===e[f+1]||e[f+d]===e[f+2]);_===2&&(f+=3)}f+=3;const m=r.length,g=s.length;for(let _=u;_<f;_+=3)for(let d=0;d<3;d++){const l=e[_+d],S=e[_+(d+1)%3];if(!(Number.isInteger(l)&&l>=0&&l<t))throw new RangeError("Invalid triangle index");h[l]||(h[l]=1,r.push(l));const M=Me(l,S)*t+le(l,S);o.has(M)||(o.add(M),s.push(l,S)),n.push(l)}p.push(u,f,m,r.length,g,s.length)}for(let f=0;f<t;f++)h[f]||(p.push(e.length,e.length,r.length,r.length+1,s.length,s.length),r.push(f));return{faces:Int32Array.from(n),points:Int32Array.from(r),edges:Int32Array.from(s),tiles:Int32Array.from(p),group:a}}function Ar(i){let t=new Int32Array(i),e=0;return{clear(){e=0},add(n,r,s,o){if(e+4>t.length){const a=new Int32Array(t.length*2);a.set(t),t=a}t[e++]=n,t[e++]=r,t[e++]=s,t[e++]=o},get size(){return e},get ids(){return t}}}function Rd(i,t){const{tiles:e,points:n,edges:r,faces:s,group:o}=bd(i,t),a=new Float64Array(6*t),c=new Float64Array(3*r.length),h=new Float64Array(e.length),p=xd(h,e.length/6),f=[Ar(4*t),Ar(16*t)],u=[Ar(2*t),Ar(8*t)],m=new Uint8Array(t),g=new Uint8Array(e.length/6),_=a.slice();let d,l,S=!1,M=!1,v=0;function A(w,y){for(let x=e[w+2];x<e[w+3];x++){const R=n[x],L=6*R,D=o[R],F=a[L]-v,k=a[L+1]-v,N=a[L+2]-v,O=a[L+3]+v,G=a[L+4]+v,X=a[L+5]+v;for(let K=e[y];K<e[y+1];K+=3){const rt=s[K],xt=s[K+1],ct=s[K+2];if(D===o[rt]||D===o[xt]||D===o[ct])continue;const z=6*rt,Z=6*xt,j=6*ct;O<Me(a[z],a[Z],a[j])||F>le(a[z+3],a[Z+3],a[j+3])||G<Me(a[z+1],a[Z+1],a[j+1])||k>le(a[z+4],a[Z+4],a[j+4])||X<Me(a[z+2],a[Z+2],a[j+2])||N>le(a[z+5],a[Z+5],a[j+5])||d.add(R,rt,xt,ct)}}}function b(w,y){if(S&&w<y&&g[y])return;const x=w*6,R=y*6;A(x,R),x!==R&&A(R,x);for(let L=e[x+4];L<e[x+5];L+=2){const D=r[L],F=r[L+1],k=3*L,N=o[D],O=o[F],G=c[k]-v,X=c[k+1]-v,K=c[k+2]-v,rt=c[k+3]+v,xt=c[k+4]+v,ct=c[k+5]+v;for(let z=e[R+4];z<(x===R?L:e[R+5]);z+=2){const Z=3*z;if(c[Z]>rt||c[Z+3]<G||c[Z+1]>xt||c[Z+4]<X||c[Z+2]>ct||c[Z+5]<K)continue;const j=r[z],V=r[z+1];N===o[j]||N===o[V]||O===o[j]||O===o[V]||l.add(D,F,j,V)}}}function T(w,y,x){const R=(v-x)*.5;if(S){let D=0;for(;D<w.length;D++){const F=D+D-D%3,k=Me(w[D],y[D]),N=le(w[D],y[D]);if(k<a[F]-R||N>a[F+3]+R||!m[D/3|0]&&(k<_[F]-R||N>_[F+3]+R))break}if(D===w.length)return!1}if(S=!1,M){let D=0;for(let F=0;F<t;F++){const k=F*3,N=k*2;let O=0;for(;O<3&&!(le(w[k+O],y[k+O])>_[N+O+3]+R||Me(w[k+O],y[k+O])<_[N+O]-R);O++);if(m[F]=+(O<3),D+=m[F],D>.21*t)break}if(!D)return!1;S=D<=.21*t}M=!0,S||(v=x+.26);const L=S?u:f;d=L[0],l=L[1],d.clear(),l.clear();for(let D=0;D<w.length;D++){const F=D+D-D%3;a[F]=Me(w[D],y[D]),a[F+3]=le(w[D],y[D])}S||_.set(a);for(let D=0;D<r.length;D+=2){const F=6*r[D],k=6*r[D+1],N=3*D;for(let O=0;O<3;O++)c[N+O]=Me(a[F+O],a[k+O]),c[N+O+3]=le(a[F+3+O],a[k+3+O])}for(let D=0;D<e.length;D+=6){const F=e[D],k=e[D+1];if(S){let N=F===k?m[n[e[D+2]]]:0;for(let O=F;O<k;O++)N|=m[s[O]];g[D/6]=N}for(let N=0;N<3;N++){let O=1/0,G=-1/0;for(let X=F;X<k;X++){const K=6*s[X]+N;O=Me(O,a[K]),G=le(G,a[K+3])}if(F===k){const X=6*n[e[D+2]]+N;O=a[X],G=a[X+3]}h[D+N]=O,h[D+3+N]=G}}p.refit();for(let D=0;D<e.length;D+=6)(!S||g[D/6])&&p.visit(h,D,D/6,b,S?g.length:D/6+1,v);return!0}return{update:T,base:f,extra:u,moved:m,get partial(){return S}}}function Io(){return{candidatePairs:0,faceContacts:0,edgeContacts:0,swept:0,refits:0,limited:0,rejected:0}}function to(i,t){const e=Rd(i,t.length),n=Sd(Ed(i.tri,t.length)),r=Io(),s=[new Uint8Array(t.length),new Uint8Array(t.length)],o=Td(t);let a=s[0];function c(){r.candidatePairs=r.faceContacts=r.edgeContacts=r.swept=r.refits=r.limited=r.rejected=0}let h=0;function p(u,m,g,_,d,l,S,M,v,A){const b=d*3,T=l*3,w=S*3,y=M*3,x=v?b:w;let R=!0;for(let L=0;L<3;L++){const D=v?Me(u[b+L],u[T+L],m[b+L],m[T+L]):Me(u[b+L],m[b+L]),F=v?le(u[b+L],u[T+L],m[b+L],m[T+L]):le(u[b+L],m[b+L]),k=v?Me(u[w+L],u[y+L],m[w+L],m[y+L]):Me(u[T+L],u[w+L],u[y+L],m[T+L],m[w+L],m[y+L]),N=v?le(u[w+L],u[y+L],m[w+L],m[y+L]):le(u[T+L],u[w+L],u[y+L],m[T+L],m[w+L],m[y+L]);if(D>N+_||k>F+_)return;(D>N||k>F)&&(R=!1)}if(A){if(!R)return;const L=n(u,m,t,d,l,S,M,v,_,!0);if(L===!1||!(t[d]||t[l]||t[S]||t[M]))return;o.limit(d,l,S,M,L),h=le(h,_),r.limited++}else if(R&&n(u,m,t,d,l,S,M,v,_))r.swept++,h=le(h,_);else{const L=u[T]-u[x],D=u[T+1]-u[x+1],F=u[T+2]-u[x+2],k=u[y]-u[w],N=u[y+1]-u[w+1],O=u[y+2]-u[w+2],G=u[b]-u[w],X=u[b+1]-u[w+1],K=u[b+2]-u[w+2],rt=L*L+D*D+F*F,xt=k*k+N*N+O*O,ct=L*k+D*N+F*O,z=G*L+X*D+K*F,Z=G*k+X*N+K*O,j=rt*xt-ct*ct;let V,I,W,H;if(v){if(Me(rt,xt)<1e-12)return;let B=j>1e-12?Me(1,le(0,(ct*Z-xt*z)/j)):0;const et=Me(1,le(0,(Z+B*ct)/xt));B=Me(1,le(0,(ct*et-z)/rt)),V=1-B,I=B,W=et-1,H=-et}else if(j<1e-12||(I=(Z*ct-xt*z)/j,H=(z*ct-rt*Z)/j,V=1,W=-1-I-H,le(I,W,H)>1e-6))return;let J=u[b]*V+u[T]*I+u[w]*W+u[y]*H,Q=u[b+1]*V+u[T+1]*I+u[w+1]*W+u[y+1]*H,tt=u[b+2]*V+u[T+2]*I+u[w+2]*W+u[y+2]*H;const U=J*J+Q*Q+tt*tt;if(U>=_*_)return;const gt=Es(U);if(gt<1e-8){J=m[b]*V+m[T]*I+m[w]*W+m[y]*H,Q=m[b+1]*V+m[T+1]*I+m[w+1]*W+m[y+1]*H,tt=m[b+2]*V+m[T+2]*I+m[w+2]*W+m[y+2]*H;let B=Es(J*J+Q*Q+tt*tt);if(B<1e-8&&(J=D*O-F*N,Q=F*k-L*O,tt=L*N-D*k,B=Es(J*J+Q*Q+tt*tt),B<1e-8))return;J/=B,Q/=B,tt/=B}else J/=gt,Q/=gt,tt/=gt;const pt=V*V*t[d]+I*I*t[l]+W*W*t[S]+H*H*t[M];if(pt<1e-9)return;const Mt=le(pt,.25*le(Tr(V)*t[d],Tr(I)*t[l],Tr(W)*t[S],Tr(H)*t[M])),ot=(_-gt)/Mt,ft=ot*V*t[d],ut=ot*I*t[l],C=ot*W*t[S],E=ot*H*t[M];u[b]+=J*ft,u[b+1]+=Q*ft,u[b+2]+=tt*ft,u[T]+=J*ut,u[T+1]+=Q*ut,u[T+2]+=tt*ut,u[w]+=J*C,u[w+1]+=Q*C,u[w+2]+=tt*C,u[y]+=J*E,u[y+1]+=Q*E,u[y+2]+=tt*E,h=le(h,_-gt)}a[d]=a[l]=a[S]=a[M]=1,g[d]=g[l]=g[S]=g[M]=1,v?r.edgeContacts++:r.faceContacts++}function f(u,m,g,_,d){let l=0;for(let S=0;S<18;S++){e.update(u,m,_)&&r.refits++;const{base:M,extra:v,moved:A,partial:b}=e;r.candidatePairs=(M[0].size+M[1].size+(b?v[0].size+v[1].size:0))/4;const T=S>=2?S:0,w=s[1-S%2];a=s[S%2],a.fill(0),o.clear(),h=0;for(let R=0;R<2;R++)for(let L=0;L<=+b;L++){const D=(L?v:M)[R],F=D.ids;for(let k=0;k<D.size;k+=4){const N=F[k],O=F[k+1],G=F[k+2],X=F[k+3];S&&!(w[N]|w[O]|w[G]|w[X])||b&&L!==(A[N]|A[O]|A[G]|A[X])||p(u,m,g,_,N,O,G,X,!!R,T)}}const y=i.tri;let x=!1;for(let R=0;R<y.length;R+=3){const L=y[R],D=y[R+1],F=y[R+2];if(S&&!(w[L]|w[D]|w[F]|a[L]|a[D]|a[F])||!(t[L]||t[D]||t[F]))continue;const k=yd(u,m,L,D,F);k>1||(o.limit(L,D,F,F,k),a[L]=a[D]=a[F]=1,g[L]=g[D]=g[F]=1,r.limited++,x=!0,h=le(h,_))}if(!h)return l;(T||x)&&o.apply(u,m,S),d&&d(a),l=le(l,h)}return r.rejected++,u.set(m),!1}return{solve:f,stats:r,reset:c}}const{min:Kn,max:Jn,sqrt:Ve,exp:ys,imul:Ts,floor:Zn}=Math,As=(i,t,e)=>Kn(e,Jn(t,i)),wd=981,Cd={stretch:0,shear:1,bend:2,seam:3},eo=[[.036,.49,3.7,545,10,.27,.54],[.112,1.3,12.9,434,8.1,.18,.43],[.057,.69,6.1,471,12,.38,.64],[.083,1.02,8.7,402,9.2,.31,.55],[.165,1.49,15.6,368,8.5,.24,.32],[.195,1.63,12.5,337,10.6,.34,.52],[.041,.73,6.4,490,9.7,.3,.41]];function no(i,t){if(!Number.isInteger(t)||t<1||i.rest.length!==3*t||i.pins&&i.pins.length!==t||i.regions&&i.regions.length!==t)throw new RangeError("Cloth vertex layout changed. Rebuild the solver.");for(let e=0;e<3*t;e++)if(!Number.isFinite(i.rest[e]))throw new RangeError("Invalid fit coordinate")}function io(i){return{start:new Uint32Array(i),end:new Uint32Array(i),compliance:new Float32Array(i),lambda:new Float32Array(i),current:new Float32Array(i),goal:new Float32Array(i)}}function bs(i,t,e){const n=i[t]-i[e],r=i[t+1]-i[e+1],s=i[t+2]-i[e+2];return Ve(n*n+r*r+s*s)}function Rs(i,t,e,n,r){const{start:s,end:o,current:a,compliance:c,lambda:h}=e,p=r?-1:1,f=r?-1:s.length;for(let u=r?s.length-1:0;u!==f;u+=p){const m=s[u],g=o[u],_=i[g]-i[m],d=i[g+1]-i[m+1],l=i[g+2]-i[m+2],S=Ve(_*_+d*d+l*l);if(S<1e-7)continue;const M=t[m/3],v=t[g/3],A=c[u]*n,b=(S-a[u]-A*h[u])/(M+v+A);h[u]+=b;const T=M*b/S,w=v*b/S;i[m]+=T*_,i[m+1]+=T*d,i[m+2]+=T*l,i[g]-=w*_,i[g+1]-=w*d,i[g+2]-=w*l}}function Pd(i){const t=1<<Math.ceil(Math.log2(Jn(128,4*i))),e=t-1,n=new Int32Array(t),r=new Int32Array(i),s=(o,a,c)=>(Ts(o,73856093)^Ts(a,19349663)^Ts(c,83492791))&e;return function(a,c,h,p,f){n.fill(-1);const u=.5/f,m=f*f;for(let g=0,_=0;g<i;g++,_+=3){const d=a[_],l=a[_+1],S=a[_+2],M=h[g],v=Zn(d*u-.5),A=Zn(l*u-.5),b=Zn(S*u-.5);for(let w=0;w<8;w++){const y=s(v+(w&1),A+(w>>1&1),b+(w>>2));for(let x=n[y];x!==-1;x=r[x]){if(h[x]===M)continue;const R=3*x,L=c[g]+c[x];if(L<1e-7)continue;let D=a[R]-a[_],F=a[R+1]-a[_+1],k=a[R+2]-a[_+2];const N=D*D+F*F+k*k;if(N>=m)continue;const O=p[R]-p[_],G=p[R+1]-p[_+1],X=p[R+2]-p[_+2],K=O*O+G*G+X*X;if(K<=m*4)continue;let rt=Ve(N);rt<1e-5&&(D=O,F=G,k=X,rt=Ve(K));const xt=.86*(f-Ve(N))/(L*rt),ct=c[g]*xt,z=c[x]*xt;a[_]-=ct*D,a[_+1]-=ct*F,a[_+2]-=ct*k,a[R]+=z*D,a[R+1]+=z*F,a[R+2]+=z*k}}const T=s(Zn(a[_]*u),Zn(a[_+1]*u),Zn(a[_+2]*u));r[g]=n[T],n[T]=g}}}function ep(i,t,e={}){var j;const n=i.rest.length/3;no(i,n);const r=new Float32Array(i.rest),s=new Float32Array(3*n),o=new Float32Array(3*n),a=new Float32Array(3*n),c=r.slice(),h=r.slice(),p=new Float32Array(n),f=new Float32Array(n),u=new Int8Array(n),m=new Uint8Array(n),g=Pd(n),_=r.slice(),d=Io();let l=(j=i.tri)!=null&&j.length?to(i,p):null,S=io(i.links.length),M=!1;const v=c.slice();let A=S.current.slice(),b=0,T=0,w=0,y=0,x=!1,R=-1,L=[],D=[0,0,0];function F(V,I){var ut,C;const W=eo[e.mat]||eo[0],H=As(Number(e.weight)||360,125,600)/360,[J,Q,tt,U,gt,pt,Mt]=W,ot=[J*H,Q*H,tt*H,.0018];w=Mt+.14*(H-1),b=gt/Ve(H),T=pt,y=U/Ve(H),h.set(V.rest),M=!1;for(let E=0;E<n;E++){const B=As(((ut=V.pins)==null?void 0:ut[E])||0,0,1);p[E]=1-B,f[E]=3100*B/Jn(1e-4,1-B),u[E]=((C=V.regions)==null?void 0:C[E])??0,u[E]!==u[0]&&(M=!0)}const ft=S.start.length!==V.links.length;ft&&(S=io(V.links.length),A=S.current.slice());for(let E=0;E<V.links.length;E++){const B=V.links[E],et=B[0],nt=B[1],it=Cd[B[2]];if(!(et>=0&&et<n&&nt>=0&&nt<n&&Number.isInteger(et)&&Number.isInteger(nt)&&Number.isInteger(it)))throw new RangeError("Invalid cloth link");const St=et*3,mt=nt*3,vt=B[3]??bs(h,St,mt);if(!Number.isFinite(vt)||vt<0)throw new RangeError("Invalid rest length");I?S.current[E]=vt:(ft||S.start[E]!==St||S.end[E]!==mt)&&(S.current[E]=bs(c,St,mt)),S.start[E]=St,S.end[E]=mt,S.goal[E]=vt,S.compliance[E]=ot[it]}x=!I}function k(V,I=t,W=e){var J;no(V,n);let H=0;for(const Q of["chest","waist","hip"]){const tt=(I==null?void 0:I[Q])-(t==null?void 0:t[Q]);Number.isFinite(tt)&&(H=Jn(H,Math.abs(tt)))}if(t=I,e=W,F(V,!1),Ad(i,V)||(l=(J=V.tri)!=null&&J.length?to(V,p):null),i=V,H>3){const Q=Kn(.65,3/H);for(let tt=0;tt<r.length;tt++)r[tt]=h[tt]+(r[tt]-c[tt])*Q,s[tt]*=Q;c.set(h),S.current.set(S.goal),x=!1,rt(),l&&(l.reset(),l.solve(r,h,m,w*.3,rt)===!1&&(s.fill(0),rt()))}R>=0&&(L=N(R))}function N(V){const I=[];for(let W=0;W<n;W++){if(!p[W]||u[W]!==u[V])continue;const H=bs(h,3*W,3*V)/10;H<1&&I.push(3*W,p[W]*(1-H*H)**2)}return I}function O(V,I){if(I==null){R=-1,L=[];return}if(!(Number.isInteger(V)&&V>=0&&V<n))throw new RangeError("Invalid grab point");!Number.isFinite(I[0])||!Number.isFinite(I[1])||!Number.isFinite(I[2])||(V!==R&&(L=N(V)),R=V,D[0]=I[0],D[1]=I[1],D[2]=I[2])}function G(V){const I=3*R;let W=D[0]-c[I],H=D[1]-c[I+1],J=D[2]-c[I+2];const Q=Kn(1,15/(Ve(W*W+H*H+J*J)||1));W=c[I]+Q*W-r[I],H=c[I+1]+Q*H-r[I+1],J=c[I+2]+Q*J-r[I+2];const tt=Kn(1-ys(-47*V),130*V/(Ve(W*W+H*H+J*J)||1));for(let U=0;U<L.length;U+=2){const gt=L[U],pt=L[U+1]*tt;r[gt]+=pt*W,r[gt+1]+=pt*H,r[gt+2]+=pt*J}}const X=new Float32Array(3);function K(V,I,W,H,J){return X[0]=V,X[1]=I,X[2]=W,t.project(X,0,H,J)}function rt(V){if(t!=null&&t.project)for(let I=0,W=0;I<n;I++,W+=3){if(V&&!V[I])continue;const H=r[W],J=r[W+1],Q=r[W+2],tt=u[I],U=t.shoulder?As((J+11)*.25,0,1):0;if(!U){t.project(r,W,tt,w)&&(m[I]=1);continue}const gt=U*(tt===2?.9:.74),pt=w+U*(tt===2?.83:.75);r[W+1]=J-gt;const Mt=t.project(r,W,tt,pt);if(r[W+1]=J,!Mt||(m[I]=1,J>3))continue;const ot=r[W]-H,ft=r[W+2]-Q,ut=J-gt;let C=0,E=Kn(3.5-ut,Ve(ot*ot+ft*ft)),B=ot*ot+ft*ft,et=r[W],nt=J,it=r[W+2];const St=.61803398875;let mt=E*(1-St),vt=E*St;K(H,ut+mt,Q,tt,pt);let Pt=(X[0]-H)**2+mt*mt+(X[2]-Q)**2;Pt<B&&(B=Pt,et=X[0],nt=J+mt,it=X[2]),K(H,ut+vt,Q,tt,pt);let dt=(X[0]-H)**2+vt*vt+(X[2]-Q)**2;dt<B&&(B=dt,et=X[0],nt=J+vt,it=X[2]);for(let At=0;At<22&&E-C>14e-5;At++){const Lt=Pt<dt;Lt?(E=vt,vt=mt,dt=Pt,mt=E-St*(E-C)):(C=mt,mt=vt,Pt=dt,vt=C+St*(E-C));const Dt=Lt?mt:vt;K(H,ut+Dt,Q,tt,pt);const yt=(X[0]-H)**2+Dt*Dt+(X[2]-Q)**2;yt<B&&(B=yt,et=X[0],nt=J+Dt,it=X[2]),Lt?Pt=yt:dt=yt}r[W]=et,r[W+1]=nt,r[W+2]=it}}function xt(V){const I=1-ys(-26*V);let W=0;for(let H=0,J=0;H<n;H++,J+=3){const Q=h[J]-c[J],tt=h[J+1]-c[J+1],U=h[J+2]-c[J+2],gt=Q*Q+tt*tt+U*U;W=Jn(W,gt);const pt=1-.31*p[H]/(1+gt/80),Mt=gt<1e-7?1:I;r[J]+=pt*Mt*Q,r[J+1]+=pt*Mt*tt,r[J+2]+=pt*Mt*U,c[J]+=Mt*Q,c[J+1]+=Mt*tt,c[J+2]+=Mt*U}for(let H=0;H<S.current.length;H++){const J=S.goal[H]-S.current[H];W=Jn(W,J*J),S.current[H]+=J*I}W<1e-6&&(c.set(h),S.current.set(S.goal),x=!1)}function ct(V,I=!1){l&&_.set(r);const W=x&&l;W&&(v.set(c),A.set(S.current)),x&&xt(V),a.set(r);const H=V*V,J=ys(-b*V),Q=1/(3600*H);for(let tt=0,U=0;tt<n;tt++,U+=3){if(!p[tt]){r[U]=c[U],r[U+1]=c[U+1],r[U+2]=c[U+2];continue}const gt=1/(1+H*(f[tt]+y)),pt=1/(1+H*(f[tt]+.38*y));r[U]=c[U]+(r[U]-c[U]+s[U]*V*J)*pt,r[U+1]=c[U+1]+(r[U+1]-c[U+1]+s[U+1]*V*J-wd*H)*gt,r[U+2]=c[U+2]+(r[U+2]-c[U+2]+s[U+2]*V*J)*pt}if(m.fill(0),S.lambda.fill(0),R>=0&&G(V),Rs(r,p,S,Q,!1),Rs(r,p,S,Q,!0),rt(),M&&g(r,p,u,c,2*w),Rs(r,p,S,Q,!1),rt(),l&&l.solve(r,_,m,w*.3,rt)===!1){if(W&&(c.set(v),S.current.set(A),x=!0),!I)ct(V*.5,!0),ct(V*.5,!0);else for(let tt=0;tt<s.length;tt++)m[tt/3|0]&&(s[tt]*=.25);return}for(let tt=0,U=0;tt<n;tt++,U+=3){const gt=r[U]-a[U],pt=r[U+1]-a[U+1],Mt=r[U+2]-a[U+2],ot=Ve(gt*gt+pt*pt+Mt*Mt),ft=p[tt]?(m[tt]?1-T:1)*Kn(1/V,175/(ot||1)):0;s[U]=gt*ft,s[U+1]=pt*ft,s[U+2]=Mt*ft}}let z=.5;function Z(V=1/60){if(!Number.isFinite(V)||V<=0)return 0;l==null||l.reset(),z+=Kn(2,V*60);const I=Zn(z);if(z-=I,!I)return 0;o.set(r);for(let H=0;H<I;H++)ct(1/60);let W=0;for(let H=0;H<r.length;H+=3){const J=r[H]-o[H],Q=r[H+1]-o[H+1],tt=r[H+2]-o[H+2];W=Jn(W,J*J+Q*Q+tt*tt)}return Ve(W)}return F(i,!0),rt(),{positions:r,step:Z,retarget:k,grab:O,get contactStats(){return(l==null?void 0:l.stats)??d}}}const{min:Fn,max:Si,sin:Dd,cos:ro,PI:so,floor:Ld,sqrt:ws,abs:Ud}=Math;function Id(){const n=new Float32Array(1395),r=new Uint8Array(1395),s=new Int32Array(3*1395).fill(-1),o=[],a=[];let c=1395;function h(A,b,T){s[T]=c++,o.push(A),a.push(b)}for(let A=0;A<31;A++)for(let b=0;b<45;b++){const T=A*45+b;b+1<45&&h(T,T+1,T*3),A+1<31&&h(T,T+45,T*3+1),b+1<45&&A+1<31&&h(T+1,T+45,T*3+2)}const p=new Float32Array(c-1395),f=new Float32Array(1395*2),u=new Float32Array(1395),m=new Float32Array(c*3),g=[],_=[];for(let A=0;A<1395;A++)f[2*A]=A%45/2-11,f[2*A+1]=10+Ld(A/45)/2;function d(A,b,T,w,y,x){const R=r[A],L=r[b],D=r[T];if(R+L+D===3){_.push(A,b,T);return}!R&&!L&&!D||(g.length=0,R&&g.push(A),R!==L&&g.push(s[w]),L&&g.push(b),L!==D&&g.push(s[y]),D&&g.push(T),D!==R&&g.push(s[x]),_.push(g[0],g[1],g[2]),g.length===4&&_.push(g[0],g[2],g[3]))}let l,S;function M(A,b){if(A===l&&b===S)return!1;l=A,S=b,_.length=0;for(let T=0;T<1395;T++){const w=f[2*T+1],y=f[2*T],x=Si(0,Fn(1,1-(24.94-w)/b)),R=Fn(1,x/.69),L=A*(.58+.42*R*(.42+.58*R)),D=Fn(w-(24.94-b),24.94-w,L-Ud(y));n[T]=D,r[T]=+(D>0);const F=y/L;u[T]=.33+Dd(so*x)*(.53+.096*ro(F*so)+.1*ro(F*7));const k=D<=0?.68:D<.39?1.1:1;m.fill(k,3*T,3*T+3)}for(let T=0;T<o.length;T++){const w=o[T],y=a[T],x=n[w],R=n[y];p[T]=r[w]===r[y]?.5:Si(.003,Fn(.997,x/(x-R))),m.fill(.64,(1395+T)*3,(1395+T+1)*3)}for(let T=0;T+1<31;T++)for(let w=0;w+1<45;w++){const y=T*45+w,x=y+1,R=y+45;d(y,R,x,3*y+1,3*y+2,3*y),d(x,R,R+1,3*y+2,3*R,3*x+1)}return!0}function v(A,b){for(let T=0;T<1395;T++)b(A,3*T,f[T*2+1],f[T*2],u[T]);for(let T=0;T<p.length;T++){const w=3*o[T],y=3*a[T],x=3*(1395+T),R=p[T];A[x]=A[w]+R*(A[y]-A[w]),A[x+1]=A[w+1]+R*(A[y+1]-A[w+1]),A[x+2]=A[w+2]+R*(A[y+2]-A[w+2])}}return{ids:_,count:c,colors:m,render:v,resize:M}}function Fd(){const i=[],t=[],e=new Map;function n(s,o){const a=[];for(let c=0;c<s.length;c++){const[h,p]=s[c],[f,u]=s[(c+1)%s.length],m=o(h,p),g=o(f,u);m>=0&&a.push([h,p]),m*g<0&&a.push([h+(f-h)*m/(m-g),p+(u-p)*m/(m-g)])}return a}for(let s=0;s<3;s++){const o=7.9+.4*s;for(let a=7;a<=8;a++)for(let c=2;c<=3;c++)for(const h of[1,-1]){let p=[[2.68,o],[2.68,o+.24],[3.75-s*.33,o+.24],[4-s*.33,o]];for(const u of[m=>m-c,m=>c+1-m,(m,g)=>g-a,(m,g)=>a+1-g,(m,g)=>h*(a+c+1-g-m)])p=n(p,u);if(p.length<3)continue;const f=p.map(([u,m])=>{const g=Math.round(u*1e6)+"/"+Math.round(m*1e6);return e.has(g)||(e.set(g,i.length/2),i.push(u,m)),e.get(g)});for(let u=2;u<p.length;u++){const m=f[0],g=f[u-1],_=f[u];m!==g&&m!==_&&g!==_&&t.push(m,g,_)}}}function r(s,o){for(let a=0;a<i.length;a+=2)o(s,3*a/2,i[a+1],i[a],.11)}return{ids:t,count:i.length/2,render:r}}function Nd({torso:i,tri:t}){var u,m,g;const e=new Uint8Array(i.length*48);for(let _=7;_<=25;_++)for(let d=-11;d<=11;d++){const l=i[_][(d+48)%48];l>=0&&(e[l]=1)}const n=[],r=Array.from(e,()=>[]);for(let _=0;_<t.length;_+=3){const d=t[_],l=t[_+1],S=t[_+2];if(!e[d]&&!e[l]&&!e[S])continue;const M=n.length;n.push(3*d,3*l,3*S),(u=r[d])==null||u.push(M),(m=r[l])==null||m.push(M),(g=r[S])==null||g.push(M)}const s=r.map((_,d)=>e[d]?{id:d*3,ring:_}:null).filter(Boolean),o=new Float32Array(n.length),a=new Float32Array(n.length),c=new Float32Array(e.length*3),h=new Float32Array(e.length*3),p=h.slice();function f(_,d){for(const{id:l,ring:S}of s){let M=_[l];for(const v of S)for(let A=v;A<v+3;A++)e[n[A]/3]&&(M=Fn(M,_[n[A]]*1.6+.02));d[l]=M}}return function(d,l){for(let S=0;S<n.length;S+=3){const M=n[S],v=n[S+1],A=n[S+2],b=d[v]-d[M],T=d[v+1]-d[M+1],w=d[v+2]-d[M+2],y=d[A]-d[M],x=d[A+1]-d[M+1],R=d[A+2]-d[M+2],L=T*R-w*x,D=w*y-b*R,F=b*x-T*y,k=ws(L*L+D*D+F*F),N=1/Si(1e-12,k);o[S]=L*N,o[S+1]=D*N,o[S+2]=F*N,a[S]=k/ws(Si(1e-12,b*b+T*T+w*w,y*y+x*x+R*R,(b-y)**2+(T-x)**2+(w-R)**2))}for(const{id:S,ring:M}of s){let y=function(x,R,L){const D=1/Si(1e-12,ws(x*x+R*R+L*L));x*=D,R*=D,L*=D;let F=1;for(let k=0;k<M.length;k++){const N=M[k];if(F=Fn(F,o[N]*x+o[N+1]*R+o[N+2]*L),F<=T)return}v=x,A=R,b=L,T=F},v=0,A=0,b=0,T=-1/0,w=1/0;for(const x of M)w=Fn(w,a[x]);if(y(l[S],l[S+1],l[S+2]),T<.42)for(let x=0;x<M.length;x++){const R=M[x],L=o[R],D=o[R+1],F=o[R+2];for(let k=0;k<x;k++){const N=M[k],O=o[N],G=o[N+1],X=o[N+2];y(L+O,D+G,F+X);for(let K=0;K<k;K++){const rt=M[K],xt=o[rt]-L,ct=o[rt+1]-D,z=o[rt+2]-F,Z=(G-D)*z-(X-F)*ct,j=(X-F)*xt-(O-L)*z,V=(O-L)*ct-(G-D)*xt,I=Z*L+j*D+V*F<0?-1:1;y(Z*I,j*I,V*I)}}}c[S]=v,c[S+1]=A,c[S+2]=b,h[S]=T<.015?0:Fn(1,.65*w*T*Si(.12,T))}f(h,p),f(p,h);for(const{id:S}of s){const M=h[S];c[S]*=M,c[S+1]*=M,c[S+2]*=M}return c}}const{floor:Cs,sin:Fo,cos:No,PI:Od,min:Pr,max:qi,hypot:Bd}=Math,Bs=Od*2,zd=["#303038","#e9e2d6","#26344d"],Gd=(i,t)=>Array.from({length:i},(e,n)=>t(n)),br=(i,t,e)=>{const n=new Je(i,t);return n.name=e,n.frustumCulled=!1,n.castShadow=n.receiveShadow=!0,n};function Dr(i,t,e){const n=new Sn,r=new Fe(new Float32Array(i*3),3);return r.setUsage(35048),n.setAttribute("position",r),e&&n.setAttribute("color",new sn(e,3)),n.setIndex(new Fr(t,1)),n}function Lr(i){i.attributes.position.needsUpdate=!0,i.computeVertexNormals(),i.computeBoundingSphere()}function Vd(i,t){i.customProgramCacheKey=()=>t;const r=t==="sweater"?`
    vec3 panel = abs(cross(dFdx(yarn),dFdy(yarn)));
    float towardSide = smoothstep(.26,.74,panel.x/(panel.x+panel.z+0.0000001));
    vec2 needles = yarn.xz*1.39;
    vec2 arcs = abs(fract(needles)-.5);
    vec2 loops = cos((yarn.y*1.72-arcs*1.38)*6.283185);
    vec2 wales = cos(needles*6.283185);
    vec2 stitch = .155*loops+.098*wales+.052*loops*wales;
    float weave = mix(stitch.x,stitch.y,towardSide);
    diffuseColor.rgb *= 1.0 + (1.-smoothstep(.18,.48,scale))*weave*(1.-smoothstep(.05,.85,ribData.x));`:t==="pants"?`
    float twill=cos((yarn.x*.65+yarn.y*.71+yarn.z*.51)*29.8);
    diffuseColor.rgb*=1.+.07*(1.-smoothstep(.065,.185,scale))*twill;`:"";return i.onBeforeCompile=s=>{s.vertexShader=`attribute vec3 flatPos; attribute vec4 ribs; varying vec3 yarn; varying vec4 ribData;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 yarn=flatPos;ribData=ribs;`),s.fragmentShader=`varying vec3 yarn; varying vec4 ribData;
`+s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
    float scale=max(length(dFdx(yarn)),length(dFdy(yarn)));
    float ribAngle=atan(ribData.z,ribData.y+0.0000001);
    float rib=cos(ribAngle*ribData.w)*smoothstep(.34,.90,ribData.x);
    float detail=fract(sin(dot(floor(yarn*14.0),vec3(12.9898,78.233,24.412)))*43758.545)-.5;
    diffuseColor.rgb *= 1.+.082*detail+.145*rib*(1.-smoothstep(.14,.54,scale));
    ${r}`)},i}function Hd(i){const t=[],e=[];let r=0;const s=i.paths.map(h=>{const p=r,f=h.ids.length;r+=f*5;for(let u=0;u<f;u++)for(let m=0;m<5;m++){const g=m===0?1.18:m===1||m===4?.91:.72;if(e.push(g,g,g),!h.closed&&u===f-1)continue;const _=p+u*5,d=p+(u+1)%f*5,l=(m+1)%5;t.push(_+m,d+m,_+l,_+l,d+m,d+l)}return{...h,start:p,n:f,r:h.type==="seam"?.115:h.type==="rib"?.16:.19}}),o=Dr(r,t,e),a=o.attributes.position.array;function c(h,p){for(const{start:f,ids:u,n:m,r:g,closed:_}of s)for(let d=0;d<m;d++){const l=u[_?(d+m-1)%m:qi(0,d-1)]*3,S=u[_?(d+1)%m:Pr(m-1,d+1)]*3,M=u[d]*3,v=p[M],A=p[M+1],b=p[M+2],T=h[S]-h[l],w=h[S+1]-h[l+1],y=h[S+2]-h[l+2],x=A*y-b*w,R=b*T-v*y,L=v*w-A*T,D=1/qi(.001,Bd(x,R,L));for(let F=0;F<5;F++){const k=(f+d*5+F)*3,N=F*Bs/5,O=g*(No(N)+.18),G=g*Fo(N)*D;a[k]=h[M]+O*v+G*x,a[k+1]=h[M+1]+O*A+G*R,a[k+2]=h[M+2]+O*b+G*L}}Lr(o)}return{g:o,update:c}}function np(i,t){const e=new xi,n=t.kind||"hoodie",r=n==="pants",s=i.tone.flatMap(O=>[O,O,O]),o=Vd(new wr({side:2,vertexColors:!0,roughness:.94}),n),a=new wr({side:2,vertexColors:!0,roughness:.94}),c=new wr({side:2,roughness:.65}),h=Dr(i.pins.length,i.tri,s);h.setAttribute("flatPos",new Fe(i.rest.slice(),3));const p=new Float32Array(i.pins.length*4),f=(O,G)=>{for(let X=0;X<O.length;X++){const K=O[X],rt=Bs*X/O.length;p[K*4]=i.rib[K],p[K*4+1]=No(rt),p[K*4+2]=Fo(rt),p[K*4+3]=G}};if(r)for(const O of i.seat.slice(0,5))f(O,168);else{for(const O of i.torso.slice(24))f(O,190);for(const O of i.sleeves)for(const G of O.slice(16))f(G,44);for(const O of i.collar||[])f(O,84)}h.setAttribute("ribs",new Fe(p,4));const u=br(h,o,{tee:"T-shirt",hoodie:"Hoodie",sweater:"Sweater",pants:"Pants"}[n]),m=Hd(i),g=br(m.g,a,"Stitching"),_=n==="hoodie"?Id():null,d=Fd(),l=n==="hoodie"?Nd(i):null;let S;const M=br(Dr((_==null?void 0:_.count)||0,[],_==null?void 0:_.colors),a,"Kangaroo pocket"),v=br(Dr(d.count,d.ids),c,"Embroidery");e.add(u,g,M,v);let A=t.dims;const b=i.fields,T=h.attributes.position.array,w=Gd(i.pins.length,()=>[]);for(let[O,G,X]of i.links)X==="stretch"&&(w[O].push(G*3),w[G].push(O*3));function y(O,G){const X=zd[O.color];o.color.set(X),a.color.set(X).multiplyScalar(.88),c.color.set(X).multiplyScalar(O.color===1?.75:1.85),M.visible=n==="hoodie"&&!!O.pocket,v.visible=!r&&!!O.embroidery,G&&(A=O.dims,h.attributes.flatPos.array.set(G.rest),h.attributes.flatPos.needsUpdate=!0)}y(t);function x(O,G,X,K,rt){const xt=i.torso,ct=Pr(25,qi(4,X)),z=Cs(ct),Z=ct-z,j=K+48,V=Cs(j)%48,I=(V+1)%48,W=j-Cs(j),H=xt[z][V]*3,J=xt[z][I]*3,Q=xt[z+1][V]*3,tt=xt[z+1][I]*3,U=W+Z>1,gt=U?tt:H,pt=U?W+Z-1:1-W-Z,Mt=U?1-Z:W,ot=U?1-W:Z,ft=S||h.attributes.normal.array;for(let ut=0;ut<3;ut++){const C=ft[gt+ut]*pt+ft[J+ut]*Mt+ft[Q+ut]*ot;O[G+ut]=T[gt+ut]*pt+T[J+ut]*Mt+T[Q+ut]*ot+C*rt}}let R=t.dims.pocket,L=t.dims.length,D=t.dims.hem;const F=new Float32Array(T.length);function k(){const O=h.attributes.normal.array;F.set(O);for(let G=0;G<w.length;G++){const X=G*3,K=w[G],rt=F[X],xt=F[X+1],ct=F[X+2];let z=rt,Z=xt,j=ct;for(let I=0;I<K.length;I++){const W=K[I],H=F[W],J=F[W+1],Q=F[W+2],tt=.123*qi(0,rt*H+xt*J+ct*Q);z+=tt*H,Z+=tt*J,j+=tt*Q}const V=1/Math.sqrt(z*z+Z*Z+j*j+1e-20);O[X]=z*V,O[X+1]=Z*V,O[X+2]=j*V}h.attributes.normal.needsUpdate=!0}function N(O,G,X=!1){T.set(O),Lr(h),k(),m.update(T,h.attributes.normal.array);const K=A;if(l&&(M.visible||v.visible)&&(S=l(T,h.attributes.normal.array)),M.visible){const rt=X?1:.31;R+=(K.pocket-R)*rt,L+=(K.length-L)*rt,D+=(K.hem-D)*rt;const xt=Pr(1.35,R/(D*.326))*48/Bs,ct=Pr(14.8,16*.57*R/qi(13,L-K.band-24)),z=M.geometry;_.resize(xt,ct)&&(z.index.count===_.ids.length?(z.index.array.set(_.ids),z.index.needsUpdate=!0):(z.dispose(),z.setIndex(new Fr(_.ids,1))),z.attributes.color.array.set(_.colors),z.attributes.color.needsUpdate=!0),_.render(z.attributes.position.array,x),Lr(z)}v.visible&&(d.render(v.geometry.attributes.position.array,x),Lr(v.geometry))}return{group:e,main:u,pocket:M,fields:b,style:y,update:N}}const{abs:Oo,ceil:ao,floor:oo,max:Pe,min:nn,round:Ti,sqrt:zs}=Math,Gs=new Float32Array(8193);for(let i=0;i<Gs.length;i++){const t=i/8192;Gs[i]=255*(t<=.0031308?12.92*t:1.055*t**(1/2.4)-.055)}const Ps=i=>Gs[nn(8192,Pe(0,Ti(i*8192)))],je=304,kd=new ee().set(.59,0,.807,0,.532,.752,-.389,0,.607,-.66,-.443,0,0,0,0,1);function Wd(i,t,e){const n=t.array,r=e.elements,s=je/190,o=je*.5-.5;for(let a=0,c=0;a<n.length;a+=3,c+=6){const h=n[a],p=n[a+1],f=n[a+2];i[c]=o+s*(r[0]*h+r[4]*p+r[8]*f+r[12]),i[c+1]=o+s*(r[1]*h+r[5]*p+r[9]*f+r[13]),i[c+2]=r[2]*h+r[6]*p+r[10]*f+r[14]}}function Xd(i,t,e,n){if(n<.07)return 0;const r=Ti(i[t]),s=Ti(i[t+1]);if(r<2||s<2||r>=je-2||s>=je-2)return 0;const o=r+s*je,a=i[t+2]-.2,c=a-1.1/n;return(.45*(e[o]<a-.49/n)+.1375*((e[o-1]<c)+(e[o+1]<c)+(e[o-je]<c)+(e[o+je]<c)))*nn(1,(n-.07)*4)}function qd(i,t,e,n,r,s,o,a,c){const{position:h,normal:p,color:f}=t.attributes,u=h.array,m=p==null?void 0:p.array,g=e.vertexColors&&(f==null?void 0:f.array),_=n.elements,d=r.elements,l=e.color,S=l.r,M=l.g,v=l.b,b=.008+.034*(1-(e.roughness??.85)),T=!e.isMeshBasicMaterial,w=e.polygonOffset?e.polygonOffsetUnits*1e-6:0,y=(s-1)*.5,x=(o-1)*.5;for(let R=0,L=0,D=0;R<u.length;R+=3,L+=6,D+=(f==null?void 0:f.itemSize)||3){const F=u[R],k=u[R+1],N=u[R+2];i[L]=y+(_[0]*F+_[4]*k+_[8]*N+_[12])*s*.5,i[L+1]=x-(_[1]*F+_[5]*k+_[9]*N+_[13])*o*.5,i[L+2]=_[2]*F+_[6]*k+_[10]*N+_[14]+w;let O=1,G=0;if(T){let X=0,K=0,rt=1;if(m){const W=m[R],H=m[R+1],J=m[R+2];X=d[0]*W+d[3]*H+d[6]*J,K=d[1]*W+d[4]*H+d[7]*J,rt=d[2]*W+d[5]*H+d[8]*J;const Q=(rt<0?-1:1)/(zs(X*X+K*K+rt*rt)||1);X*=Q,K*=Q,rt*=Q}const xt=Pe(0,-.607*X+.66*K+.443*rt),ct=Pe(0,.83*X+.12*K+.544*rt),z=Pe(0,Oo(X)*.77+K*.42-rt*.46),Z=a?Xd(a,L,c,xt):0;O=(.27+.095*K+.24*ct+.39*z*z)*(1-.19*Z)+.84*xt*(1-.83*Z);const j=Pe(0,-.357*X+.389*K+.849*rt),V=j*j,I=V*V;G=(b*I*I*V+.017*z*z*z)*(1-.65*Z)}i[L+3]=Ps((S*O+G)*(g?g[D]:1)),i[L+4]=Ps((M*O+G)*(g?g[D+1]:1)),i[L+5]=Ps((v*O+G)*(g?g[D+2]:1))}}function co(i,t,e,n,r,s,o,a,c){for(let h=e;h+2<n;h+=3){let p=t?t[h]*6:h*6,f=t?t[h+1]*6:p+6,u=t?t[h+2]*6:p+12;if(i[p+1]>i[f+1]){const W=p;p=f,f=W}if(i[f+1]>i[u+1]){const W=f;f=u,u=W}if(i[p+1]>i[f+1]){const W=p;p=f,f=W}const m=i[p],g=i[p+1],_=i[f+1],d=i[u+1],l=Pe(0,ao(g)),S=nn(a-1,oo(d));if(l>S)continue;const M=i[f]-m,v=_-g,A=i[u]-m,b=d-g,T=M*b-A*v;if(!(Oo(T)>1e-7))continue;const w=i[p+2],y=i[f+2]-w,x=i[u+2]-w,R=i[p+3],L=i[p+4],D=i[p+5],F=i[f+3]-R,k=i[f+4]-L,N=i[f+5]-D,O=i[u+3]-R,G=i[u+4]-L,X=i[u+5]-D,K=A/b,rt=v?M/v:0,xt=b===v?0:(A-M)/(b-v),ct=b/T,z=-v/T,Z=-A/T,j=M/T,V=y*ct+x*z,I=y*Z+x*j;for(let W=l;W<=S;W++){const H=W-g,J=m+H*K,Q=W<_||_===d?m+H*rt:i[f]+(W-_)*xt,tt=Pe(0,ao(nn(J,Q)-1e-6)),U=nn(o-1,oo(Pe(J,Q)+1e-6));if(tt>U)continue;const gt=tt-m;let pt=w+gt*V+H*I;if(!s){for(let ft=W*o+tt,ut=W*o+U;ft<=ut;ft++,pt+=V)pt<r[ft]&&(r[ft]=pt);continue}let Mt=gt*ct+H*Z,ot=gt*z+H*j;for(let ft=W*o+tt,ut=W*o+U;ft<=ut;ft++,pt+=V,Mt+=ct,ot+=z){if(pt>r[ft]||pt<-1||pt>1)continue;r[ft]=pt;const C=ft*4;s[C]=R+Mt*F+ot*O,s[C+1]=L+Mt*k+ot*G,s[C+2]=D+Mt*N+ot*X,s[C+3]=c}}}}function ip(i){const t=i.getContext("2d",{alpha:!0});if(!t)throw new Error("Canvas 2D unavailable");let e,n,r,s,o=new Float32Array(0);const a=new ee,c=new ee,h=new kt,p=new ee,f=new ee,u=new ee().makeTranslation(0,25,0),m=new WeakMap,g=new Float32Array(je*je);function _(M,v,A=!1){M=Pe(1,M),v=Pe(1,v);const b=A?nn(1,zs(27e4/(M*v))):nn(Pe(1.2,globalThis.devicePixelRatio||1),1.7,zs(59e4/(M*v))),T=Pe(1,Ti(M*b)),w=Pe(1,Ti(v*b));e&&r===T&&s===w||(i.width=r=T,i.height=s=w,e=t.createImageData(r,s),n=new Float32Array(r*s))}function d(M,v,A,b,T){var x;if(!(v!=null&&v.visible)||!v.color||v.isShadowMaterial||v.opacity<=0||b<=A)return;const w=M.attributes.position.count*6;w>o.length&&(o=new Float32Array(w)),qd(o,M,v,c,h,r,s,T,g);const y=v.transparent?Ti(255*v.opacity):255;co(o,(x=M.index)==null?void 0:x.array,A,b,n,e.data,r,s,y)}function l(M,v){e&&(e.data.fill(0),n.fill(1/0),M.updateMatrixWorld(),v.updateMatrixWorld(),g.fill(1/0),p.copy(v.matrixWorldInverse).setPosition(0,0,0).multiply(u).premultiply(kd),M.traverseVisible(A=>{var y,x,R,L;if(!A.isMesh||A.userData.skipSoftware||!A.layers.test(v.layers)||!(A.castShadow||A.receiveShadow))return;const b=A.geometry,T=b.attributes.position;if(!T||((y=A.material)==null?void 0:y.visible)===!1||(x=A.material)!=null&&x.isShadowMaterial)return;let w=m.get(A);if((!w||w.length<T.count*6)&&(w=new Float32Array(T.count*6),m.set(A,w)),Wd(w,T,f.multiplyMatrices(p,A.matrixWorld)),A.castShadow){const D=b.drawRange.start,F=nn(D+b.drawRange.count,((R=b.index)==null?void 0:R.count)??T.count);co(w,(L=b.index)==null?void 0:L.array,D,F,g,null,je,je,255)}}),M.traverseVisible(A=>{var R;if(!A.isMesh||A.userData.skipSoftware||!A.layers.test(v.layers))return;const b=A.geometry,T=A.material;if(!b.attributes.position)return;a.multiplyMatrices(v.matrixWorldInverse,A.matrixWorld),c.multiplyMatrices(v.projectionMatrix,a),h.getNormalMatrix(a);const w=b.drawRange.start,y=nn(w+b.drawRange.count,((R=b.index)==null?void 0:R.count)??b.attributes.position.count),x=A.receiveShadow?m.get(A):null;if(Array.isArray(T))for(const L of b.groups)d(b,T[L.materialIndex],Pe(w,L.start),nn(y,L.start+L.count),x);else d(b,T,w,y,x)}),t.putImageData(e,0,0))}function S(){e=n=null,o=new Float32Array(0),i.width=i.height=1}return{setSize:_,render:l,dispose:S}}export{Zi as B,jd as D,Zd as H,So as O,Yd as P,Jd as R,Kd as S,lt as V,$d as W,Qd as a,np as b,ep as c,tp as g,ip as s};
