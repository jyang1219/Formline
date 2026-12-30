/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Zd=2;const We="srgb",Ci="srgb-linear",zr="linear",ie="srgb";const ta="300 es";class Pi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const r=this._listeners[t];if(r!==void 0){const s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}}const Ae=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],kr=Math.PI/180,Fs=180/Math.PI;function Ji(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ae[i&255]+Ae[i>>8&255]+Ae[i>>16&255]+Ae[i>>24&255]+"-"+Ae[t&255]+Ae[t>>8&255]+"-"+Ae[t>>16&15|64]+Ae[t>>24&255]+"-"+Ae[e&63|128]+Ae[e>>8&255]+"-"+Ae[e>>16&255]+Ae[e>>24&255]+Ae[n&255]+Ae[n>>8&255]+Ae[n>>16&255]+Ae[n>>24&255]).toLowerCase()}function Le(i,t,e){return Math.max(t,Math.min(e,i))}function Wo(i,t){return(i%t+t)%t}function Wr(i,t,e){return(1-e)*i+e*t}function Ii(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function De(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class ee{constructor(t=0,e=0){ee.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*r+t.x,this.y=s*r+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class kt{constructor(t,e,n,r,s,o,a,c,h){kt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,c,h)}set(t,e,n,r,s,o,a,c,h){const p=this.elements;return p[0]=t,p[1]=r,p[2]=a,p[3]=e,p[4]=s,p[5]=c,p[6]=n,p[7]=o,p[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[3],c=n[6],h=n[1],p=n[4],f=n[7],l=n[2],m=n[5],g=n[8],_=r[0],d=r[3],u=r[6],S=r[1],y=r[4],M=r[7],C=r[2],R=r[5],T=r[8];return s[0]=o*_+a*S+c*C,s[3]=o*d+a*y+c*R,s[6]=o*u+a*M+c*T,s[1]=h*_+p*S+f*C,s[4]=h*d+p*y+f*R,s[7]=h*u+p*M+f*T,s[2]=l*_+m*S+g*C,s[5]=l*d+m*y+g*R,s[8]=l*u+m*M+g*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],h=t[7],p=t[8];return e*o*p-e*a*h-n*s*p+n*a*c+r*s*h-r*o*c}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],h=t[7],p=t[8],f=p*o-a*h,l=a*c-p*s,m=h*s-o*c,g=e*f+n*l+r*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=f*_,t[1]=(r*h-p*n)*_,t[2]=(a*n-r*o)*_,t[3]=l*_,t[4]=(p*e-r*c)*_,t[5]=(r*s-a*e)*_,t[6]=m*_,t[7]=(n*c-h*e)*_,t[8]=(o*e-n*s)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,o,a){const c=Math.cos(s),h=Math.sin(s);return this.set(n*c,n*h,-n*(c*o+h*a)+o+t,-r*h,r*c,-r*(-h*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Xr.makeScale(t,e)),this}rotate(t){return this.premultiply(Xr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Xr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Xr=new kt;function ho(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Or(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Xo(){const i=Or("canvas");return i.style.display="block",i}const ea={};function Yi(i){i in ea||(ea[i]=!0,console.warn(i))}function qo(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function Yo(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function $o(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Zt={enabled:!0,workingColorSpace:Ci,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ie&&(i.r=yn(i.r),i.g=yn(i.g),i.b=yn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ie&&(i.r=Ai(i.r),i.g=Ai(i.g),i.b=Ai(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===""?zr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function yn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ai(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const na=[.64,.33,.3,.6,.15,.06],ia=[.2126,.7152,.0722],ra=[.3127,.329],sa=new kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),aa=new kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Zt.define({[Ci]:{primaries:na,whitePoint:ra,transfer:zr,toXYZ:sa,fromXYZ:aa,luminanceCoefficients:ia,workingColorSpaceConfig:{unpackColorSpace:We},outputColorSpaceConfig:{drawingBufferColorSpace:We}},[We]:{primaries:na,whitePoint:ra,transfer:ie,toXYZ:sa,fromXYZ:aa,luminanceCoefficients:ia,outputColorSpaceConfig:{drawingBufferColorSpace:We}}});let si;class Zo{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{si===void 0&&(si=Or("canvas")),si.width=t.width,si.height=t.height;const n=si.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=si}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Or("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=yn(s[o]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(yn(e[n]/255)*255):e[n]=yn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Ko=0;class fo{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ko++}),this.uuid=Ji(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(qr(r[o].image)):s.push(qr(r[o]))}else s=qr(r);n.url=s}return e||(t.images[this.uuid]=n),n}}function qr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Zo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let jo=0;class Ie extends Pi{constructor(t=Ie.DEFAULT_IMAGE,e=Ie.DEFAULT_MAPPING,n=1001,r=1001,s=1006,o=1008,a=1023,c=1009,h=Ie.DEFAULT_ANISOTROPY,p=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jo++}),this.uuid=Ji(),this.name="",this.source=new fo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ee(0,0),this.repeat=new ee(1,1),this.center=new ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1e3:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1e3:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ie.DEFAULT_IMAGE=null;Ie.DEFAULT_MAPPING=300;Ie.DEFAULT_ANISOTROPY=1;class fe{constructor(t=0,e=0,n=0,r=1){fe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s;const c=t.elements,h=c[0],p=c[4],f=c[8],l=c[1],m=c[5],g=c[9],_=c[2],d=c[6],u=c[10];if(Math.abs(p-l)<.01&&Math.abs(f-_)<.01&&Math.abs(g-d)<.01){if(Math.abs(p+l)<.1&&Math.abs(f+_)<.1&&Math.abs(g+d)<.1&&Math.abs(h+m+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(h+1)/2,M=(m+1)/2,C=(u+1)/2,R=(p+l)/4,T=(f+_)/4,w=(g+d)/4;return y>M&&y>C?y<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(y),r=R/n,s=T/n):M>C?M<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),n=R/r,s=w/r):C<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(C),n=T/s,r=w/s),this.set(n,r,s,e),this}let S=Math.sqrt((d-g)*(d-g)+(f-_)*(f-_)+(l-p)*(l-p));return Math.abs(S)<.001&&(S=1),this.x=(d-g)/S,this.y=(f-_)/S,this.z=(l-p)/S,this.w=Math.acos((h+m+u-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Jo extends Pi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new fe(0,0,t,e),this.scissorTest=!1,this.viewport=new fe(0,0,t,e);const r={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new Ie(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,r=t.textures.length;n<r;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new fo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ei extends Jo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class po extends Ie{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Qo extends Ie{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Qi{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,o,a){let c=n[r+0],h=n[r+1],p=n[r+2],f=n[r+3];const l=s[o+0],m=s[o+1],g=s[o+2],_=s[o+3];if(a===0){t[e+0]=c,t[e+1]=h,t[e+2]=p,t[e+3]=f;return}if(a===1){t[e+0]=l,t[e+1]=m,t[e+2]=g,t[e+3]=_;return}if(f!==_||c!==l||h!==m||p!==g){let d=1-a;const u=c*l+h*m+p*g+f*_,S=u>=0?1:-1,y=1-u*u;if(y>Number.EPSILON){const C=Math.sqrt(y),R=Math.atan2(C,u*S);d=Math.sin(d*R)/C,a=Math.sin(a*R)/C}const M=a*S;if(c=c*d+l*M,h=h*d+m*M,p=p*d+g*M,f=f*d+_*M,d===1-a){const C=1/Math.sqrt(c*c+h*h+p*p+f*f);c*=C,h*=C,p*=C,f*=C}}t[e]=c,t[e+1]=h,t[e+2]=p,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,r,s,o){const a=n[r],c=n[r+1],h=n[r+2],p=n[r+3],f=s[o],l=s[o+1],m=s[o+2],g=s[o+3];return t[e]=a*g+p*f+c*m-h*l,t[e+1]=c*g+p*l+h*f-a*m,t[e+2]=h*g+p*m+a*l-c*f,t[e+3]=p*g-a*f-c*l-h*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,c=Math.sin,h=a(n/2),p=a(r/2),f=a(s/2),l=c(n/2),m=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=l*p*f+h*m*g,this._y=h*m*f-l*p*g,this._z=h*p*g+l*m*f,this._w=h*p*f-l*m*g;break;case"YXZ":this._x=l*p*f+h*m*g,this._y=h*m*f-l*p*g,this._z=h*p*g-l*m*f,this._w=h*p*f+l*m*g;break;case"ZXY":this._x=l*p*f-h*m*g,this._y=h*m*f+l*p*g,this._z=h*p*g+l*m*f,this._w=h*p*f-l*m*g;break;case"ZYX":this._x=l*p*f-h*m*g,this._y=h*m*f+l*p*g,this._z=h*p*g-l*m*f,this._w=h*p*f+l*m*g;break;case"YZX":this._x=l*p*f+h*m*g,this._y=h*m*f+l*p*g,this._z=h*p*g-l*m*f,this._w=h*p*f-l*m*g;break;case"XZY":this._x=l*p*f-h*m*g,this._y=h*m*f-l*p*g,this._z=h*p*g+l*m*f,this._w=h*p*f+l*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],r=e[4],s=e[8],o=e[1],a=e[5],c=e[9],h=e[2],p=e[6],f=e[10],l=n+a+f;if(l>0){const m=.5/Math.sqrt(l+1);this._w=.25/m,this._x=(p-c)*m,this._y=(s-h)*m,this._z=(o-r)*m}else if(n>a&&n>f){const m=2*Math.sqrt(1+n-a-f);this._w=(p-c)/m,this._x=.25*m,this._y=(r+o)/m,this._z=(s+h)/m}else if(a>f){const m=2*Math.sqrt(1+a-n-f);this._w=(s-h)/m,this._x=(r+o)/m,this._y=.25*m,this._z=(c+p)/m}else{const m=2*Math.sqrt(1+f-n-a);this._w=(o-r)/m,this._x=(s+h)/m,this._y=(c+p)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Le(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,r=t._y,s=t._z,o=t._w,a=e._x,c=e._y,h=e._z,p=e._w;return this._x=n*p+o*a+r*h-s*c,this._y=r*p+o*c+s*a-n*h,this._z=s*p+o*h+n*c-r*a,this._w=o*p-n*a-r*c-s*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,r=this._y,s=this._z,o=this._w;let a=o*t._w+n*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;const c=1-a*a;if(c<=Number.EPSILON){const m=1-e;return this._w=m*o+e*this._w,this._x=m*n+e*this._x,this._y=m*r+e*this._y,this._z=m*s+e*this._z,this.normalize(),this}const h=Math.sqrt(c),p=Math.atan2(h,a),f=Math.sin((1-e)*p)/h,l=Math.sin(e*p)/h;return this._w=o*f+this._w*l,this._x=n*f+this._x*l,this._y=r*f+this._y*l,this._z=s*f+this._z*l,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class lt{constructor(t=0,e=0,n=0){lt.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(oa.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(oa.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,r=this.z,s=t.x,o=t.y,a=t.z,c=t.w,h=2*(o*r-a*n),p=2*(a*e-s*r),f=2*(s*n-o*e);return this.x=e+c*h+o*f-a*p,this.y=n+c*p+a*h-s*f,this.z=r+c*f+s*p-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,r=t.y,s=t.z,o=e.x,a=e.y,c=e.z;return this.x=r*c-s*a,this.y=s*o-n*c,this.z=n*a-r*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Yr.copy(this).projectOnVector(t),this.sub(Yr)}reflect(t){return this.sub(Yr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Yr=new lt,oa=new Qi;class tr{constructor(t=new lt(1/0,1/0,1/0),e=new lt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint($e.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint($e.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=$e.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,$e):$e.fromBufferAttribute(s,o),$e.applyMatrix4(t.matrixWorld),this.expandByPoint($e);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),sr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),sr.copy(n.boundingBox)),sr.applyMatrix4(t.matrixWorld),this.union(sr)}const r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,$e),$e.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Fi),ar.subVectors(this.max,Fi),ai.subVectors(t.a,Fi),oi.subVectors(t.b,Fi),ci.subVectors(t.c,Fi),Rn.subVectors(oi,ai),wn.subVectors(ci,oi),Gn.subVectors(ai,ci);let e=[0,-Rn.z,Rn.y,0,-wn.z,wn.y,0,-Gn.z,Gn.y,Rn.z,0,-Rn.x,wn.z,0,-wn.x,Gn.z,0,-Gn.x,-Rn.y,Rn.x,0,-wn.y,wn.x,0,-Gn.y,Gn.x,0];return!$r(e,ai,oi,ci,ar)||(e=[1,0,0,0,1,0,0,0,1],!$r(e,ai,oi,ci,ar))?!1:(or.crossVectors(Rn,wn),e=[or.x,or.y,or.z],$r(e,ai,oi,ci,ar))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,$e).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize($e).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(fn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),fn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),fn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),fn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),fn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),fn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),fn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),fn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(fn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const fn=[new lt,new lt,new lt,new lt,new lt,new lt,new lt,new lt],$e=new lt,sr=new tr,ai=new lt,oi=new lt,ci=new lt,Rn=new lt,wn=new lt,Gn=new lt,Fi=new lt,ar=new lt,or=new lt,Vn=new lt;function $r(i,t,e,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Vn.fromArray(i,s);const a=r.x*Math.abs(Vn.x)+r.y*Math.abs(Vn.y)+r.z*Math.abs(Vn.z),c=t.dot(Vn),h=e.dot(Vn),p=n.dot(Vn);if(Math.max(-Math.max(c,h,p),Math.min(c,h,p))>a)return!1}return!0}const tc=new tr,Ni=new lt,Zr=new lt;class Ws{constructor(t=new lt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):tc.setFromPoints(t).getCenter(n);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ni.subVectors(t,this.center);const e=Ni.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(Ni,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Zr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ni.copy(t.center).add(Zr)),this.expandByPoint(Ni.copy(t.center).sub(Zr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const dn=new lt,Kr=new lt,cr=new lt,Cn=new lt,jr=new lt,lr=new lt,Jr=new lt;class mo{constructor(t=new lt,e=new lt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,dn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=dn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(dn.copy(this.origin).addScaledVector(this.direction,e),dn.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){Kr.copy(t).add(e).multiplyScalar(.5),cr.copy(e).sub(t).normalize(),Cn.copy(this.origin).sub(Kr);const s=t.distanceTo(e)*.5,o=-this.direction.dot(cr),a=Cn.dot(this.direction),c=-Cn.dot(cr),h=Cn.lengthSq(),p=Math.abs(1-o*o);let f,l,m,g;if(p>0)if(f=o*c-a,l=o*a-c,g=s*p,f>=0)if(l>=-g)if(l<=g){const _=1/p;f*=_,l*=_,m=f*(f+o*l+2*a)+l*(o*f+l+2*c)+h}else l=s,f=Math.max(0,-(o*l+a)),m=-f*f+l*(l+2*c)+h;else l=-s,f=Math.max(0,-(o*l+a)),m=-f*f+l*(l+2*c)+h;else l<=-g?(f=Math.max(0,-(-o*s+a)),l=f>0?-s:Math.min(Math.max(-s,-c),s),m=-f*f+l*(l+2*c)+h):l<=g?(f=0,l=Math.min(Math.max(-s,-c),s),m=l*(l+2*c)+h):(f=Math.max(0,-(o*s+a)),l=f>0?s:Math.min(Math.max(-s,-c),s),m=-f*f+l*(l+2*c)+h);else l=o>0?-s:s,f=Math.max(0,-(o*l+a)),m=-f*f+l*(l+2*c)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Kr).addScaledVector(cr,l),m}intersectSphere(t,e){dn.subVectors(t.center,this.origin);const n=dn.dot(this.direction),r=dn.dot(dn)-n*n,s=t.radius*t.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,o,a,c;const h=1/this.direction.x,p=1/this.direction.y,f=1/this.direction.z,l=this.origin;return h>=0?(n=(t.min.x-l.x)*h,r=(t.max.x-l.x)*h):(n=(t.max.x-l.x)*h,r=(t.min.x-l.x)*h),p>=0?(s=(t.min.y-l.y)*p,o=(t.max.y-l.y)*p):(s=(t.max.y-l.y)*p,o=(t.min.y-l.y)*p),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(t.min.z-l.z)*f,c=(t.max.z-l.z)*f):(a=(t.max.z-l.z)*f,c=(t.min.z-l.z)*f),n>c||a>r)||((a>n||n!==n)&&(n=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,dn)!==null}intersectTriangle(t,e,n,r,s){jr.subVectors(e,t),lr.subVectors(n,t),Jr.crossVectors(jr,lr);let o=this.direction.dot(Jr),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Cn.subVectors(this.origin,t);const c=a*this.direction.dot(lr.crossVectors(Cn,lr));if(c<0)return null;const h=a*this.direction.dot(jr.cross(Cn));if(h<0||c+h>o)return null;const p=-a*Cn.dot(Jr);return p<0?null:this.at(p/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ne{constructor(t,e,n,r,s,o,a,c,h,p,f,l,m,g,_,d){ne.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,c,h,p,f,l,m,g,_,d)}set(t,e,n,r,s,o,a,c,h,p,f,l,m,g,_,d){const u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=r,u[1]=s,u[5]=o,u[9]=a,u[13]=c,u[2]=h,u[6]=p,u[10]=f,u[14]=l,u[3]=m,u[7]=g,u[11]=_,u[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ne().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,r=1/li.setFromMatrixColumn(t,0).length(),s=1/li.setFromMatrixColumn(t,1).length(),o=1/li.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,r=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(r),h=Math.sin(r),p=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){const l=o*p,m=o*f,g=a*p,_=a*f;e[0]=c*p,e[4]=-c*f,e[8]=h,e[1]=m+g*h,e[5]=l-_*h,e[9]=-a*c,e[2]=_-l*h,e[6]=g+m*h,e[10]=o*c}else if(t.order==="YXZ"){const l=c*p,m=c*f,g=h*p,_=h*f;e[0]=l+_*a,e[4]=g*a-m,e[8]=o*h,e[1]=o*f,e[5]=o*p,e[9]=-a,e[2]=m*a-g,e[6]=_+l*a,e[10]=o*c}else if(t.order==="ZXY"){const l=c*p,m=c*f,g=h*p,_=h*f;e[0]=l-_*a,e[4]=-o*f,e[8]=g+m*a,e[1]=m+g*a,e[5]=o*p,e[9]=_-l*a,e[2]=-o*h,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const l=o*p,m=o*f,g=a*p,_=a*f;e[0]=c*p,e[4]=g*h-m,e[8]=l*h+_,e[1]=c*f,e[5]=_*h+l,e[9]=m*h-g,e[2]=-h,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const l=o*c,m=o*h,g=a*c,_=a*h;e[0]=c*p,e[4]=_-l*f,e[8]=g*f+m,e[1]=f,e[5]=o*p,e[9]=-a*p,e[2]=-h*p,e[6]=m*f+g,e[10]=l-_*f}else if(t.order==="XZY"){const l=o*c,m=o*h,g=a*c,_=a*h;e[0]=c*p,e[4]=-f,e[8]=h*p,e[1]=l*f+_,e[5]=o*p,e[9]=m*f-g,e[2]=g*f-m,e[6]=a*p,e[10]=_*f+l}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ec,t,nc)}lookAt(t,e,n){const r=this.elements;return Oe.subVectors(t,e),Oe.lengthSq()===0&&(Oe.z=1),Oe.normalize(),Pn.crossVectors(n,Oe),Pn.lengthSq()===0&&(Math.abs(n.z)===1?Oe.x+=1e-4:Oe.z+=1e-4,Oe.normalize(),Pn.crossVectors(n,Oe)),Pn.normalize(),ur.crossVectors(Oe,Pn),r[0]=Pn.x,r[4]=ur.x,r[8]=Oe.x,r[1]=Pn.y,r[5]=ur.y,r[9]=Oe.y,r[2]=Pn.z,r[6]=ur.z,r[10]=Oe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[4],c=n[8],h=n[12],p=n[1],f=n[5],l=n[9],m=n[13],g=n[2],_=n[6],d=n[10],u=n[14],S=n[3],y=n[7],M=n[11],C=n[15],R=r[0],T=r[4],w=r[8],E=r[12],x=r[1],b=r[5],L=r[9],D=r[13],I=r[2],G=r[6],O=r[10],F=r[14],B=r[3],W=r[7],J=r[11],at=r[15];return s[0]=o*R+a*x+c*I+h*B,s[4]=o*T+a*b+c*G+h*W,s[8]=o*w+a*L+c*O+h*J,s[12]=o*E+a*D+c*F+h*at,s[1]=p*R+f*x+l*I+m*B,s[5]=p*T+f*b+l*G+m*W,s[9]=p*w+f*L+l*O+m*J,s[13]=p*E+f*D+l*F+m*at,s[2]=g*R+_*x+d*I+u*B,s[6]=g*T+_*b+d*G+u*W,s[10]=g*w+_*L+d*O+u*J,s[14]=g*E+_*D+d*F+u*at,s[3]=S*R+y*x+M*I+C*B,s[7]=S*T+y*b+M*G+C*W,s[11]=S*w+y*L+M*O+C*J,s[15]=S*E+y*D+M*F+C*at,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],o=t[1],a=t[5],c=t[9],h=t[13],p=t[2],f=t[6],l=t[10],m=t[14],g=t[3],_=t[7],d=t[11],u=t[15];return g*(+s*c*f-r*h*f-s*a*l+n*h*l+r*a*m-n*c*m)+_*(+e*c*m-e*h*l+s*o*l-r*o*m+r*h*p-s*c*p)+d*(+e*h*f-e*a*m-s*o*f+n*o*m+s*a*p-n*h*p)+u*(-r*a*p-e*c*f+e*a*l+r*o*f-n*o*l+n*c*p)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],h=t[7],p=t[8],f=t[9],l=t[10],m=t[11],g=t[12],_=t[13],d=t[14],u=t[15],S=f*d*h-_*l*h+_*c*m-a*d*m-f*c*u+a*l*u,y=g*l*h-p*d*h-g*c*m+o*d*m+p*c*u-o*l*u,M=p*_*h-g*f*h+g*a*m-o*_*m-p*a*u+o*f*u,C=g*f*c-p*_*c-g*a*l+o*_*l+p*a*d-o*f*d,R=e*S+n*y+r*M+s*C;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/R;return t[0]=S*T,t[1]=(_*l*s-f*d*s-_*r*m+n*d*m+f*r*u-n*l*u)*T,t[2]=(a*d*s-_*c*s+_*r*h-n*d*h-a*r*u+n*c*u)*T,t[3]=(f*c*s-a*l*s-f*r*h+n*l*h+a*r*m-n*c*m)*T,t[4]=y*T,t[5]=(p*d*s-g*l*s+g*r*m-e*d*m-p*r*u+e*l*u)*T,t[6]=(g*c*s-o*d*s-g*r*h+e*d*h+o*r*u-e*c*u)*T,t[7]=(o*l*s-p*c*s+p*r*h-e*l*h-o*r*m+e*c*m)*T,t[8]=M*T,t[9]=(g*f*s-p*_*s-g*n*m+e*_*m+p*n*u-e*f*u)*T,t[10]=(o*_*s-g*a*s+g*n*h-e*_*h-o*n*u+e*a*u)*T,t[11]=(p*a*s-o*f*s-p*n*h+e*f*h+o*n*m-e*a*m)*T,t[12]=C*T,t[13]=(p*_*r-g*f*r+g*n*l-e*_*l-p*n*d+e*f*d)*T,t[14]=(g*a*r-o*_*r-g*n*c+e*_*c+o*n*d-e*a*d)*T,t[15]=(o*f*r-p*a*r+p*n*c-e*f*c-o*n*l+e*a*l)*T,this}scale(t){const e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),r=Math.sin(e),s=1-n,o=t.x,a=t.y,c=t.z,h=s*o,p=s*a;return this.set(h*o+n,h*a-r*c,h*c+r*a,0,h*a+r*c,p*a+n,p*c-r*o,0,h*c-r*a,p*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,o){return this.set(1,n,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){const r=this.elements,s=e._x,o=e._y,a=e._z,c=e._w,h=s+s,p=o+o,f=a+a,l=s*h,m=s*p,g=s*f,_=o*p,d=o*f,u=a*f,S=c*h,y=c*p,M=c*f,C=n.x,R=n.y,T=n.z;return r[0]=(1-(_+u))*C,r[1]=(m+M)*C,r[2]=(g-y)*C,r[3]=0,r[4]=(m-M)*R,r[5]=(1-(l+u))*R,r[6]=(d+S)*R,r[7]=0,r[8]=(g+y)*T,r[9]=(d-S)*T,r[10]=(1-(l+_))*T,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){const r=this.elements;let s=li.set(r[0],r[1],r[2]).length();const o=li.set(r[4],r[5],r[6]).length(),a=li.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],Ze.copy(this);const h=1/s,p=1/o,f=1/a;return Ze.elements[0]*=h,Ze.elements[1]*=h,Ze.elements[2]*=h,Ze.elements[4]*=p,Ze.elements[5]*=p,Ze.elements[6]*=p,Ze.elements[8]*=f,Ze.elements[9]*=f,Ze.elements[10]*=f,e.setFromRotationMatrix(Ze),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,r,s,o,a=2e3){const c=this.elements,h=2*s/(e-t),p=2*s/(n-r),f=(e+t)/(e-t),l=(n+r)/(n-r);let m,g;if(a===2e3)m=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===2001)m=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=p,c[9]=l,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,r,s,o,a=2e3){const c=this.elements,h=1/(e-t),p=1/(n-r),f=1/(o-s),l=(e+t)*h,m=(n+r)*p;let g,_;if(a===2e3)g=(o+s)*f,_=-2*f;else if(a===2001)g=s*f,_=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*h,c[4]=0,c[8]=0,c[12]=-l,c[1]=0,c[5]=2*p,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const li=new lt,Ze=new ne,ec=new lt(0,0,0),nc=new lt(1,1,1),Pn=new lt,ur=new lt,Oe=new lt,ca=new ne,la=new Qi;class ln{constructor(t=0,e=0,n=0,r=ln.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const r=t.elements,s=r[0],o=r[4],a=r[8],c=r[1],h=r[5],p=r[9],f=r[2],l=r[6],m=r[10];switch(e){case"XYZ":this._y=Math.asin(Le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-p,m),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(l,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Le(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(Le(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Le(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(l,m),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(Le(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-p,h),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(l,h),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-p,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ca.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ca,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return la.setFromEuler(this),this.setFromQuaternion(la,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ln.DEFAULT_ORDER="XYZ";class Xs{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let ic=0;const ua=new lt,ui=new Qi,pn=new ne,hr=new lt,Oi=new lt,rc=new lt,sc=new Qi,ha=new lt(1,0,0),fa=new lt(0,1,0),da=new lt(0,0,1),pa={type:"added"},ac={type:"removed"},hi={type:"childadded",child:null},Qr={type:"childremoved",child:null};class Te extends Pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ic++}),this.uuid=Ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Te.DEFAULT_UP.clone();const t=new lt,e=new ln,n=new Qi,r=new lt(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ne},normalMatrix:{value:new kt}}),this.matrix=new ne,this.matrixWorld=new ne,this.matrixAutoUpdate=Te.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ui.setFromAxisAngle(t,e),this.quaternion.multiply(ui),this}rotateOnWorldAxis(t,e){return ui.setFromAxisAngle(t,e),this.quaternion.premultiply(ui),this}rotateX(t){return this.rotateOnAxis(ha,t)}rotateY(t){return this.rotateOnAxis(fa,t)}rotateZ(t){return this.rotateOnAxis(da,t)}translateOnAxis(t,e){return ua.copy(t).applyQuaternion(this.quaternion),this.position.add(ua.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ha,t)}translateY(t){return this.translateOnAxis(fa,t)}translateZ(t){return this.translateOnAxis(da,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(pn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?hr.copy(t):hr.set(t,e,n);const r=this.parent;this.updateWorldMatrix(!0,!1),Oi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pn.lookAt(Oi,hr,this.up):pn.lookAt(hr,Oi,this.up),this.quaternion.setFromRotationMatrix(pn),r&&(pn.extractRotation(r.matrixWorld),ui.setFromRotationMatrix(pn),this.quaternion.premultiply(ui.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(pa),hi.child=t,this.dispatchEvent(hi),hi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ac),Qr.child=t,this.dispatchEvent(Qr),Qr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),pn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),pn.multiply(t.parent.matrixWorld)),t.applyMatrix4(pn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(pa),hi.child=t,this.dispatchEvent(hi),hi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oi,t,rc),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oi,sc,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let h=0,p=c.length;h<p;h++){const f=c[h];s(t.shapes,f)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,h=this.material.length;c<h;c++)a.push(s(t.materials,this.material[c]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];r.animations.push(s(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),h=o(t.textures),p=o(t.images),f=o(t.shapes),l=o(t.skeletons),m=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),h.length>0&&(n.textures=h),p.length>0&&(n.images=p),f.length>0&&(n.shapes=f),l.length>0&&(n.skeletons=l),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){const c=[];for(const h in a){const p=a[h];delete p.metadata,c.push(p)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const r=t.children[n];this.add(r.clone())}return this}}Te.DEFAULT_UP=new lt(0,1,0);Te.DEFAULT_MATRIX_AUTO_UPDATE=!0;Te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ke=new lt,mn=new lt,ts=new lt,_n=new lt,fi=new lt,di=new lt,ma=new lt,es=new lt,ns=new lt,is=new lt,rs=new fe,ss=new fe,as=new fe;class Qe{constructor(t=new lt,e=new lt,n=new lt){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),Ke.subVectors(t,e),r.cross(Ke);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){Ke.subVectors(r,e),mn.subVectors(n,e),ts.subVectors(t,e);const o=Ke.dot(Ke),a=Ke.dot(mn),c=Ke.dot(ts),h=mn.dot(mn),p=mn.dot(ts),f=o*h-a*a;if(f===0)return s.set(0,0,0),null;const l=1/f,m=(h*c-a*p)*l,g=(o*p-a*c)*l;return s.set(1-m-g,g,m)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,_n)===null?!1:_n.x>=0&&_n.y>=0&&_n.x+_n.y<=1}static getInterpolation(t,e,n,r,s,o,a,c){return this.getBarycoord(t,e,n,r,_n)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,_n.x),c.addScaledVector(o,_n.y),c.addScaledVector(a,_n.z),c)}static getInterpolatedAttribute(t,e,n,r,s,o){return rs.setScalar(0),ss.setScalar(0),as.setScalar(0),rs.fromBufferAttribute(t,e),ss.fromBufferAttribute(t,n),as.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(rs,s.x),o.addScaledVector(ss,s.y),o.addScaledVector(as,s.z),o}static isFrontFacing(t,e,n,r){return Ke.subVectors(n,e),mn.subVectors(t,e),Ke.cross(mn).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ke.subVectors(this.c,this.b),mn.subVectors(this.a,this.b),Ke.cross(mn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Qe.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Qe.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return Qe.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return Qe.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Qe.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,r=this.b,s=this.c;let o,a;fi.subVectors(r,n),di.subVectors(s,n),es.subVectors(t,n);const c=fi.dot(es),h=di.dot(es);if(c<=0&&h<=0)return e.copy(n);ns.subVectors(t,r);const p=fi.dot(ns),f=di.dot(ns);if(p>=0&&f<=p)return e.copy(r);const l=c*f-p*h;if(l<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(fi,o);is.subVectors(t,s);const m=fi.dot(is),g=di.dot(is);if(g>=0&&m<=g)return e.copy(s);const _=m*h-c*g;if(_<=0&&h>=0&&g<=0)return a=h/(h-g),e.copy(n).addScaledVector(di,a);const d=p*g-m*f;if(d<=0&&f-p>=0&&m-g>=0)return ma.subVectors(s,r),a=(f-p)/(f-p+(m-g)),e.copy(r).addScaledVector(ma,a);const u=1/(d+_+l);return o=_*u,a=l*u,e.copy(n).addScaledVector(fi,o).addScaledVector(di,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const _o={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Dn={h:0,s:0,l:0},fr={h:0,s:0,l:0};function os(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class jt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=We){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Zt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,r=Zt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Zt.toWorkingColorSpace(this,r),this}setHSL(t,e,n,r=Zt.workingColorSpace){if(t=Wo(t,1),e=Le(e,0,1),n=Le(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=os(o,s,t+1/3),this.g=os(o,s,t),this.b=os(o,s,t-1/3)}return Zt.toWorkingColorSpace(this,r),this}setStyle(t,e=We){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=We){const n=_o[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=yn(t.r),this.g=yn(t.g),this.b=yn(t.b),this}copyLinearToSRGB(t){return this.r=Ai(t.r),this.g=Ai(t.g),this.b=Ai(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=We){return Zt.fromWorkingColorSpace(be.copy(this),t),Math.round(Le(be.r*255,0,255))*65536+Math.round(Le(be.g*255,0,255))*256+Math.round(Le(be.b*255,0,255))}getHexString(t=We){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Zt.workingColorSpace){Zt.fromWorkingColorSpace(be.copy(this),e);const n=be.r,r=be.g,s=be.b,o=Math.max(n,r,s),a=Math.min(n,r,s);let c,h;const p=(a+o)/2;if(a===o)c=0,h=0;else{const f=o-a;switch(h=p<=.5?f/(o+a):f/(2-o-a),o){case n:c=(r-s)/f+(r<s?6:0);break;case r:c=(s-n)/f+2;break;case s:c=(n-r)/f+4;break}c/=6}return t.h=c,t.s=h,t.l=p,t}getRGB(t,e=Zt.workingColorSpace){return Zt.fromWorkingColorSpace(be.copy(this),e),t.r=be.r,t.g=be.g,t.b=be.b,t}getStyle(t=We){Zt.fromWorkingColorSpace(be.copy(this),t);const e=be.r,n=be.g,r=be.b;return t!==We?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(Dn),this.setHSL(Dn.h+t,Dn.s+e,Dn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Dn),t.getHSL(fr);const n=Wr(Dn.h,fr.h,e),r=Wr(Dn.s,fr.s,e),s=Wr(Dn.l,fr.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const be=new jt;jt.NAMES=_o;let oc=0;class er extends Pi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:oc++}),this.uuid=Ji(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new jt(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const o=[];for(const a in s){const c=s[a];delete c.metadata,o.push(c)}return o}if(e){const s=r(t.textures),o=r(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class go extends er{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const me=new lt,dr=new ee;class ze{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)dr.fromBufferAttribute(this,e),dr.applyMatrix3(t),this.setXY(e,dr.x,dr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.applyMatrix3(t),this.setXYZ(e,me.x,me.y,me.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.applyMatrix4(t),this.setXYZ(e,me.x,me.y,me.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.applyNormalMatrix(t),this.setXYZ(e,me.x,me.y,me.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.transformDirection(t),this.setXYZ(e,me.x,me.y,me.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ii(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=De(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ii(e,this.array)),e}setX(t,e){return this.normalized&&(e=De(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ii(e,this.array)),e}setY(t,e){return this.normalized&&(e=De(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ii(e,this.array)),e}setZ(t,e){return this.normalized&&(e=De(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ii(e,this.array)),e}setW(t,e){return this.normalized&&(e=De(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=De(e,this.array),n=De(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=De(e,this.array),n=De(n,this.array),r=De(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=De(e,this.array),n=De(n,this.array),r=De(r,this.array),s=De(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==35044&&(t.usage=this.usage),t}}class Gr extends ze{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class vo extends ze{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class cn extends ze{constructor(t,e,n){super(new Float32Array(t),e,n)}}let cc=0;const Ve=new ne,cs=new Te,pi=new lt,Be=new tr,Bi=new tr,xe=new lt;class Tn extends Pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cc++}),this.uuid=Ji(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ho(t)?vo:Gr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new kt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ve.makeRotationFromQuaternion(t),this.applyMatrix4(Ve),this}rotateX(t){return Ve.makeRotationX(t),this.applyMatrix4(Ve),this}rotateY(t){return Ve.makeRotationY(t),this.applyMatrix4(Ve),this}rotateZ(t){return Ve.makeRotationZ(t),this.applyMatrix4(Ve),this}translate(t,e,n){return Ve.makeTranslation(t,e,n),this.applyMatrix4(Ve),this}scale(t,e,n){return Ve.makeScale(t,e,n),this.applyMatrix4(Ve),this}lookAt(t){return cs.lookAt(t),cs.updateMatrix(),this.applyMatrix4(cs.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pi).negate(),this.translate(pi.x,pi.y,pi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let r=0,s=t.length;r<s;r++){const o=t[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new cn(n,3))}else{for(let n=0,r=e.count;n<r;n++){const s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new tr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new lt(-1/0,-1/0,-1/0),new lt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){const s=e[n];Be.setFromBufferAttribute(s),this.morphTargetsRelative?(xe.addVectors(this.boundingBox.min,Be.min),this.boundingBox.expandByPoint(xe),xe.addVectors(this.boundingBox.max,Be.max),this.boundingBox.expandByPoint(xe)):(this.boundingBox.expandByPoint(Be.min),this.boundingBox.expandByPoint(Be.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ws);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new lt,1/0);return}if(t){const n=this.boundingSphere.center;if(Be.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];Bi.setFromBufferAttribute(a),this.morphTargetsRelative?(xe.addVectors(Be.min,Bi.min),Be.expandByPoint(xe),xe.addVectors(Be.max,Bi.max),Be.expandByPoint(xe)):(Be.expandByPoint(Bi.min),Be.expandByPoint(Bi.max))}Be.getCenter(n);let r=0;for(let s=0,o=t.count;s<o;s++)xe.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(xe));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],c=this.morphTargetsRelative;for(let h=0,p=a.count;h<p;h++)xe.fromBufferAttribute(a,h),c&&(pi.fromBufferAttribute(t,h),xe.add(pi)),r=Math.max(r,n.distanceToSquared(xe))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ze(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let w=0;w<n.count;w++)a[w]=new lt,c[w]=new lt;const h=new lt,p=new lt,f=new lt,l=new ee,m=new ee,g=new ee,_=new lt,d=new lt;function u(w,E,x){h.fromBufferAttribute(n,w),p.fromBufferAttribute(n,E),f.fromBufferAttribute(n,x),l.fromBufferAttribute(s,w),m.fromBufferAttribute(s,E),g.fromBufferAttribute(s,x),p.sub(h),f.sub(h),m.sub(l),g.sub(l);const b=1/(m.x*g.y-g.x*m.y);isFinite(b)&&(_.copy(p).multiplyScalar(g.y).addScaledVector(f,-m.y).multiplyScalar(b),d.copy(f).multiplyScalar(m.x).addScaledVector(p,-g.x).multiplyScalar(b),a[w].add(_),a[E].add(_),a[x].add(_),c[w].add(d),c[E].add(d),c[x].add(d))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let w=0,E=S.length;w<E;++w){const x=S[w],b=x.start,L=x.count;for(let D=b,I=b+L;D<I;D+=3)u(t.getX(D+0),t.getX(D+1),t.getX(D+2))}const y=new lt,M=new lt,C=new lt,R=new lt;function T(w){C.fromBufferAttribute(r,w),R.copy(C);const E=a[w];y.copy(E),y.sub(C.multiplyScalar(C.dot(E))).normalize(),M.crossVectors(R,E);const b=M.dot(c[w])<0?-1:1;o.setXYZW(w,y.x,y.y,y.z,b)}for(let w=0,E=S.length;w<E;++w){const x=S[w],b=x.start,L=x.count;for(let D=b,I=b+L;D<I;D+=3)T(t.getX(D+0)),T(t.getX(D+1)),T(t.getX(D+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ze(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let l=0,m=n.count;l<m;l++)n.setXYZ(l,0,0,0);const r=new lt,s=new lt,o=new lt,a=new lt,c=new lt,h=new lt,p=new lt,f=new lt;if(t)for(let l=0,m=t.count;l<m;l+=3){const g=t.getX(l+0),_=t.getX(l+1),d=t.getX(l+2);r.fromBufferAttribute(e,g),s.fromBufferAttribute(e,_),o.fromBufferAttribute(e,d),p.subVectors(o,s),f.subVectors(r,s),p.cross(f),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),h.fromBufferAttribute(n,d),a.add(p),c.add(p),h.add(p),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(d,h.x,h.y,h.z)}else for(let l=0,m=e.count;l<m;l+=3)r.fromBufferAttribute(e,l+0),s.fromBufferAttribute(e,l+1),o.fromBufferAttribute(e,l+2),p.subVectors(o,s),f.subVectors(r,s),p.cross(f),n.setXYZ(l+0,p.x,p.y,p.z),n.setXYZ(l+1,p.x,p.y,p.z),n.setXYZ(l+2,p.x,p.y,p.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)xe.fromBufferAttribute(t,e),xe.normalize(),t.setXYZ(e,xe.x,xe.y,xe.z)}toNonIndexed(){function t(a,c){const h=a.array,p=a.itemSize,f=a.normalized,l=new h.constructor(c.length*p);let m=0,g=0;for(let _=0,d=c.length;_<d;_++){a.isInterleavedBufferAttribute?m=c[_]*a.data.stride+a.offset:m=c[_]*p;for(let u=0;u<p;u++)l[g++]=h[m++]}return new ze(l,p,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Tn,n=this.index.array,r=this.attributes;for(const a in r){const c=r[a],h=t(c,n);e.setAttribute(a,h)}const s=this.morphAttributes;for(const a in s){const c=[],h=s[a];for(let p=0,f=h.length;p<f;p++){const l=h[p],m=t(l,n);c.push(m)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const h=o[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const h in c)c[h]!==void 0&&(t[h]=c[h]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const h=n[c];t.data.attributes[c]=h.toJSON(t.data)}const r={};let s=!1;for(const c in this.morphAttributes){const h=this.morphAttributes[c],p=[];for(let f=0,l=h.length;f<l;f++){const m=h[f];p.push(m.toJSON(t.data))}p.length>0&&(r[c]=p,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const r=t.attributes;for(const h in r){const p=r[h];this.setAttribute(h,p.clone(e))}const s=t.morphAttributes;for(const h in s){const p=[],f=s[h];for(let l=0,m=f.length;l<m;l++)p.push(f[l].clone(e));this.morphAttributes[h]=p}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let h=0,p=o.length;h<p;h++){const f=o[h];this.addGroup(f.start,f.count,f.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const _a=new ne,Hn=new mo,pr=new Ws,ga=new lt,mr=new lt,_r=new lt,gr=new lt,ls=new lt,vr=new lt,va=new lt,xr=new lt;class en extends Te{constructor(t=new Tn,e=new go){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(r,t);const a=this.morphTargetInfluences;if(s&&a){vr.set(0,0,0);for(let c=0,h=s.length;c<h;c++){const p=a[c],f=s[c];p!==0&&(ls.fromBufferAttribute(f,t),o?vr.addScaledVector(ls,p):vr.addScaledVector(ls.sub(e),p))}e.add(vr)}return e}raycast(t,e){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),pr.copy(n.boundingSphere),pr.applyMatrix4(s),Hn.copy(t.ray).recast(t.near),!(pr.containsPoint(Hn.origin)===!1&&(Hn.intersectSphere(pr,ga)===null||Hn.origin.distanceToSquared(ga)>(t.far-t.near)**2))&&(_a.copy(s).invert(),Hn.copy(t.ray).applyMatrix4(_a),!(n.boundingBox!==null&&Hn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Hn)))}_computeIntersections(t,e,n){let r;const s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,h=s.attributes.uv,p=s.attributes.uv1,f=s.attributes.normal,l=s.groups,m=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=l.length;g<_;g++){const d=l[g],u=o[d.materialIndex],S=Math.max(d.start,m.start),y=Math.min(a.count,Math.min(d.start+d.count,m.start+m.count));for(let M=S,C=y;M<C;M+=3){const R=a.getX(M),T=a.getX(M+1),w=a.getX(M+2);r=Mr(this,u,t,n,h,p,f,R,T,w),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=d.materialIndex,e.push(r))}}else{const g=Math.max(0,m.start),_=Math.min(a.count,m.start+m.count);for(let d=g,u=_;d<u;d+=3){const S=a.getX(d),y=a.getX(d+1),M=a.getX(d+2);r=Mr(this,o,t,n,h,p,f,S,y,M),r&&(r.faceIndex=Math.floor(d/3),e.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=l.length;g<_;g++){const d=l[g],u=o[d.materialIndex],S=Math.max(d.start,m.start),y=Math.min(c.count,Math.min(d.start+d.count,m.start+m.count));for(let M=S,C=y;M<C;M+=3){const R=M,T=M+1,w=M+2;r=Mr(this,u,t,n,h,p,f,R,T,w),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=d.materialIndex,e.push(r))}}else{const g=Math.max(0,m.start),_=Math.min(c.count,m.start+m.count);for(let d=g,u=_;d<u;d+=3){const S=d,y=d+1,M=d+2;r=Mr(this,o,t,n,h,p,f,S,y,M),r&&(r.faceIndex=Math.floor(d/3),e.push(r))}}}}function lc(i,t,e,n,r,s,o,a){let c;if(t.side===1?c=n.intersectTriangle(o,s,r,!0,a):c=n.intersectTriangle(r,s,o,t.side===0,a),c===null)return null;xr.copy(a),xr.applyMatrix4(i.matrixWorld);const h=e.ray.origin.distanceTo(xr);return h<e.near||h>e.far?null:{distance:h,point:xr.clone(),object:i}}function Mr(i,t,e,n,r,s,o,a,c,h){i.getVertexPosition(a,mr),i.getVertexPosition(c,_r),i.getVertexPosition(h,gr);const p=lc(i,t,e,n,mr,_r,gr,va);if(p){const f=new lt;Qe.getBarycoord(va,mr,_r,gr,f),r&&(p.uv=Qe.getInterpolatedAttribute(r,a,c,h,f,new ee)),s&&(p.uv1=Qe.getInterpolatedAttribute(s,a,c,h,f,new ee)),o&&(p.normal=Qe.getInterpolatedAttribute(o,a,c,h,f,new lt),p.normal.dot(n.direction)>0&&p.normal.multiplyScalar(-1));const l={a,b:c,c:h,normal:new lt,materialIndex:0};Qe.getNormal(mr,_r,gr,l.normal),p.face=l,p.barycoord=f}return p}class nr extends Tn{constructor(t=1,e=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const c=[],h=[],p=[],f=[];let l=0,m=0;g("z","y","x",-1,-1,n,e,t,o,s,0),g("z","y","x",1,-1,n,e,-t,o,s,1),g("x","z","y",1,1,t,n,e,r,o,2),g("x","z","y",1,-1,t,n,-e,r,o,3),g("x","y","z",1,-1,t,e,n,r,s,4),g("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new cn(h,3)),this.setAttribute("normal",new cn(p,3)),this.setAttribute("uv",new cn(f,2));function g(_,d,u,S,y,M,C,R,T,w,E){const x=M/T,b=C/w,L=M/2,D=C/2,I=R/2,G=T+1,O=w+1;let F=0,B=0;const W=new lt;for(let J=0;J<O;J++){const at=J*b-D;for(let gt=0;gt<G;gt++){const Mt=gt*x-L;W[_]=Mt*S,W[d]=at*y,W[u]=I,h.push(W.x,W.y,W.z),W[_]=0,W[d]=0,W[u]=R>0?1:-1,p.push(W.x,W.y,W.z),f.push(gt/T),f.push(1-J/w),F+=1}}for(let J=0;J<w;J++)for(let at=0;at<T;at++){const gt=l+at+G*J,Mt=l+at+G*(J+1),X=l+(at+1)+G*(J+1),it=l+(at+1)+G*J;c.push(gt,Mt,it),c.push(Mt,X,it),B+=6}a.addGroup(m,B,E),m+=B,l+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nr(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function wi(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const r=i[e][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone():Array.isArray(r)?t[e][n]=r.slice():t[e][n]=r}}return t}function we(i){const t={};for(let e=0;e<i.length;e++){const n=wi(i[e]);for(const r in n)t[r]=n[r]}return t}function uc(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function xo(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Zt.workingColorSpace}const hc={clone:wi,merge:we};var fc=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dc=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class zn extends er{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fc,this.fragmentShader=dc,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=wi(t.uniforms),this.uniformsGroups=uc(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Mo extends Te{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ne,this.projectionMatrix=new ne,this.projectionMatrixInverse=new ne,this.coordinateSystem=2e3}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ln=new lt,xa=new ee,Ma=new ee;class Je extends Mo{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Fs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(kr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Fs*2*Math.atan(Math.tan(kr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ln.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ln.x,Ln.y).multiplyScalar(-t/Ln.z),Ln.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ln.x,Ln.y).multiplyScalar(-t/Ln.z)}getViewSize(t,e){return this.getViewBounds(t,xa,Ma),e.subVectors(Ma,xa)}setViewOffset(t,e,n,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(kr*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,h=o.fullHeight;s+=o.offsetX*r/c,e-=o.offsetY*n/h,r*=o.width/c,n*=o.height/h}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const mi=-90,_i=1;class pc extends Te{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Je(mi,_i,t,e);r.layers=this.layers,this.add(r);const s=new Je(mi,_i,t,e);s.layers=this.layers,this.add(s);const o=new Je(mi,_i,t,e);o.layers=this.layers,this.add(o);const a=new Je(mi,_i,t,e);a.layers=this.layers,this.add(a);const c=new Je(mi,_i,t,e);c.layers=this.layers,this.add(c);const h=new Je(mi,_i,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,r,s,o,a,c]=e;for(const h of e)this.remove(h);if(t===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,c,h,p]=this.children,f=t.getRenderTarget(),l=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,r),t.render(e,s),t.setRenderTarget(n,1,r),t.render(e,o),t.setRenderTarget(n,2,r),t.render(e,a),t.setRenderTarget(n,3,r),t.render(e,c),t.setRenderTarget(n,4,r),t.render(e,h),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,r),t.render(e,p),t.setRenderTarget(f,l,m),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class So extends Ie{constructor(t,e,n,r,s,o,a,c,h,p){t=t!==void 0?t:[],e=e!==void 0?e:301,super(t,e,n,r,s,o,a,c,h,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class mc extends ei{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new So(r,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:1006}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new nr(5,5,5),s=new zn({name:"CubemapFromEquirect",uniforms:wi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=e;const o=new en(r,s),a=e.minFilter;return e.minFilter===1008&&(e.minFilter=1006),new pc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,r){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,r);t.setRenderTarget(s)}}const us=new lt,_c=new lt,gc=new kt;class Yn{constructor(t=new lt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const r=us.subVectors(n,e).cross(_c.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(us),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||gc.getNormalMatrix(t),r=this.coplanarPoint(us).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const kn=new Ws,Sr=new lt;class qs{constructor(t=new Yn,e=new Yn,n=new Yn,r=new Yn,s=new Yn,o=new Yn){this.planes=[t,e,n,r,s,o]}set(t,e,n,r,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=2e3){const n=this.planes,r=t.elements,s=r[0],o=r[1],a=r[2],c=r[3],h=r[4],p=r[5],f=r[6],l=r[7],m=r[8],g=r[9],_=r[10],d=r[11],u=r[12],S=r[13],y=r[14],M=r[15];if(n[0].setComponents(c-s,l-h,d-m,M-u).normalize(),n[1].setComponents(c+s,l+h,d+m,M+u).normalize(),n[2].setComponents(c+o,l+p,d+g,M+S).normalize(),n[3].setComponents(c-o,l-p,d-g,M-S).normalize(),n[4].setComponents(c-a,l-f,d-_,M-y).normalize(),e===2e3)n[5].setComponents(c+a,l+f,d+_,M+y).normalize();else if(e===2001)n[5].setComponents(a,f,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),kn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),kn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(kn)}intersectsSprite(t){return kn.center.set(0,0,0),kn.radius=.7071067811865476,kn.applyMatrix4(t.matrixWorld),this.intersectsSphere(kn)}intersectsSphere(t){const e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const r=e[n];if(Sr.x=r.normal.x>0?t.max.x:t.min.x,Sr.y=r.normal.y>0?t.max.y:t.min.y,Sr.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Sr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Eo(){let i=null,t=!1,e=null,n=null;function r(s,o){e(s,o),n=i.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function vc(i){const t=new WeakMap;function e(a,c){const h=a.array,p=a.usage,f=h.byteLength,l=i.createBuffer();i.bindBuffer(c,l),i.bufferData(c,h,p),a.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:l,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,h){const p=c.array,f=c.updateRanges;if(i.bindBuffer(h,a),f.length===0)i.bufferSubData(h,0,p);else{f.sort((m,g)=>m.start-g.start);let l=0;for(let m=1;m<f.length;m++){const g=f[l],_=f[m];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++l,f[l]=_)}f.length=l+1;for(let m=0,g=f.length;m<g;m++){const _=f[m];i.bufferSubData(h,_.start*p.BYTES_PER_ELEMENT,p,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const p=t.get(a);(!p||p.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const h=t.get(a);if(h===void 0)t.set(a,e(a,c));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,a,c),h.version=a.version}}return{get:r,remove:s,update:o}}class Vr extends Tn{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};const s=t/2,o=e/2,a=Math.floor(n),c=Math.floor(r),h=a+1,p=c+1,f=t/a,l=e/c,m=[],g=[],_=[],d=[];for(let u=0;u<p;u++){const S=u*l-o;for(let y=0;y<h;y++){const M=y*f-s;g.push(M,-S,0),_.push(0,0,1),d.push(y/a),d.push(1-u/c)}}for(let u=0;u<c;u++)for(let S=0;S<a;S++){const y=S+h*u,M=S+h*(u+1),C=S+1+h*(u+1),R=S+1+h*u;m.push(y,M,R),m.push(M,C,R)}this.setIndex(m),this.setAttribute("position",new cn(g,3)),this.setAttribute("normal",new cn(_,3)),this.setAttribute("uv",new cn(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vr(t.width,t.height,t.widthSegments,t.heightSegments)}}var xc=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Mc=`#ifdef USE_ALPHAHASH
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
#endif`,Sc=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ec=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yc=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Tc=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ac=`#ifdef USE_AOMAP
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
#endif`,bc=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Rc=`#ifdef USE_BATCHING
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
#endif`,wc=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cc=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pc=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Dc=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Lc=`#ifdef USE_IRIDESCENCE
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
#endif`,Uc=`#ifdef USE_BUMPMAP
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
#endif`,Ic=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Fc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Nc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Oc=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bc=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,zc=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Gc=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Vc=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Hc=`#define PI 3.141592653589793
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
} // validated`,kc=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Wc=`vec3 transformedNormal = objectNormal;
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
#endif`,Xc=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qc=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yc=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$c=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zc="gl_FragColor = linearToOutputTexel( gl_FragColor );",Kc=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jc=`#ifdef USE_ENVMAP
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
#endif`,Jc=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Qc=`#ifdef USE_ENVMAP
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
#endif`,tl=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,el=`#ifdef USE_ENVMAP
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
#endif`,nl=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,il=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rl=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sl=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,al=`#ifdef USE_GRADIENTMAP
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
}`,ol=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cl=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ll=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ul=`uniform bool receiveShadow;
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
#endif`,hl=`#ifdef USE_ENVMAP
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
#endif`,fl=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pl=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ml=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_l=`PhysicalMaterial material;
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
#endif`,gl=`struct PhysicalMaterial {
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
}`,vl=`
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
#endif`,xl=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ml=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sl=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,El=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yl=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tl=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Al=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bl=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Rl=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wl=`#if defined( USE_POINTS_UV )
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
#endif`,Cl=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Pl=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Dl=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ll=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ul=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Il=`#ifdef USE_MORPHTARGETS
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
#endif`,Fl=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nl=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ol=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Bl=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zl=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gl=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Vl=`#ifdef USE_NORMALMAP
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
#endif`,Hl=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,kl=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wl=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xl=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ql=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Yl=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$l=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zl=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Kl=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jl=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jl=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ql=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,eu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nu=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,iu=`float getShadowMask() {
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
}`,ru=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,su=`#ifdef USE_SKINNING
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
#endif`,au=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ou=`#ifdef USE_SKINNING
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
#endif`,cu=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lu=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,uu=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hu=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fu=`#ifdef USE_TRANSMISSION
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
#endif`,du=`#ifdef USE_TRANSMISSION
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
#endif`,pu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_u=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gu=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const vu=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xu=`uniform sampler2D t2D;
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
}`,Mu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Su=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Eu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yu=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tu=`#include <common>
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
}`,Au=`#if DEPTH_PACKING == 3200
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
}`,bu=`#define DISTANCE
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
}`,Ru=`#define DISTANCE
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
}`,wu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cu=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pu=`uniform float scale;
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
}`,Du=`uniform vec3 diffuse;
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
}`,Lu=`#include <common>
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
}`,Uu=`uniform vec3 diffuse;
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
}`,Iu=`#define LAMBERT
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
}`,Fu=`#define LAMBERT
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
}`,Nu=`#define MATCAP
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
}`,Ou=`#define MATCAP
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
}`,Bu=`#define NORMAL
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
}`,zu=`#define NORMAL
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
}`,Gu=`#define PHONG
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
}`,Vu=`#define PHONG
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
}`,Hu=`#define STANDARD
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
}`,ku=`#define STANDARD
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
}`,Wu=`#define TOON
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
}`,Xu=`#define TOON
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
}`,qu=`uniform float size;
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
}`,Yu=`uniform vec3 diffuse;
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
}`,$u=`#include <common>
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
}`,Zu=`uniform vec3 color;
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
}`,Ku=`uniform float rotation;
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
}`,ju=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:xc,alphahash_pars_fragment:Mc,alphamap_fragment:Sc,alphamap_pars_fragment:Ec,alphatest_fragment:yc,alphatest_pars_fragment:Tc,aomap_fragment:Ac,aomap_pars_fragment:bc,batching_pars_vertex:Rc,batching_vertex:wc,begin_vertex:Cc,beginnormal_vertex:Pc,bsdfs:Dc,iridescence_fragment:Lc,bumpmap_pars_fragment:Uc,clipping_planes_fragment:Ic,clipping_planes_pars_fragment:Fc,clipping_planes_pars_vertex:Nc,clipping_planes_vertex:Oc,color_fragment:Bc,color_pars_fragment:zc,color_pars_vertex:Gc,color_vertex:Vc,common:Hc,cube_uv_reflection_fragment:kc,defaultnormal_vertex:Wc,displacementmap_pars_vertex:Xc,displacementmap_vertex:qc,emissivemap_fragment:Yc,emissivemap_pars_fragment:$c,colorspace_fragment:Zc,colorspace_pars_fragment:Kc,envmap_fragment:jc,envmap_common_pars_fragment:Jc,envmap_pars_fragment:Qc,envmap_pars_vertex:tl,envmap_physical_pars_fragment:hl,envmap_vertex:el,fog_vertex:nl,fog_pars_vertex:il,fog_fragment:rl,fog_pars_fragment:sl,gradientmap_pars_fragment:al,lightmap_pars_fragment:ol,lights_lambert_fragment:cl,lights_lambert_pars_fragment:ll,lights_pars_begin:ul,lights_toon_fragment:fl,lights_toon_pars_fragment:dl,lights_phong_fragment:pl,lights_phong_pars_fragment:ml,lights_physical_fragment:_l,lights_physical_pars_fragment:gl,lights_fragment_begin:vl,lights_fragment_maps:xl,lights_fragment_end:Ml,logdepthbuf_fragment:Sl,logdepthbuf_pars_fragment:El,logdepthbuf_pars_vertex:yl,logdepthbuf_vertex:Tl,map_fragment:Al,map_pars_fragment:bl,map_particle_fragment:Rl,map_particle_pars_fragment:wl,metalnessmap_fragment:Cl,metalnessmap_pars_fragment:Pl,morphinstance_vertex:Dl,morphcolor_vertex:Ll,morphnormal_vertex:Ul,morphtarget_pars_vertex:Il,morphtarget_vertex:Fl,normal_fragment_begin:Nl,normal_fragment_maps:Ol,normal_pars_fragment:Bl,normal_pars_vertex:zl,normal_vertex:Gl,normalmap_pars_fragment:Vl,clearcoat_normal_fragment_begin:Hl,clearcoat_normal_fragment_maps:kl,clearcoat_pars_fragment:Wl,iridescence_pars_fragment:Xl,opaque_fragment:ql,packing:Yl,premultiplied_alpha_fragment:$l,project_vertex:Zl,dithering_fragment:Kl,dithering_pars_fragment:jl,roughnessmap_fragment:Jl,roughnessmap_pars_fragment:Ql,shadowmap_pars_fragment:tu,shadowmap_pars_vertex:eu,shadowmap_vertex:nu,shadowmask_pars_fragment:iu,skinbase_vertex:ru,skinning_pars_vertex:su,skinning_vertex:au,skinnormal_vertex:ou,specularmap_fragment:cu,specularmap_pars_fragment:lu,tonemapping_fragment:uu,tonemapping_pars_fragment:hu,transmission_fragment:fu,transmission_pars_fragment:du,uv_pars_fragment:pu,uv_pars_vertex:mu,uv_vertex:_u,worldpos_vertex:gu,background_vert:vu,background_frag:xu,backgroundCube_vert:Mu,backgroundCube_frag:Su,cube_vert:Eu,cube_frag:yu,depth_vert:Tu,depth_frag:Au,distanceRGBA_vert:bu,distanceRGBA_frag:Ru,equirect_vert:wu,equirect_frag:Cu,linedashed_vert:Pu,linedashed_frag:Du,meshbasic_vert:Lu,meshbasic_frag:Uu,meshlambert_vert:Iu,meshlambert_frag:Fu,meshmatcap_vert:Nu,meshmatcap_frag:Ou,meshnormal_vert:Bu,meshnormal_frag:zu,meshphong_vert:Gu,meshphong_frag:Vu,meshphysical_vert:Hu,meshphysical_frag:ku,meshtoon_vert:Wu,meshtoon_frag:Xu,points_vert:qu,points_frag:Yu,shadow_vert:$u,shadow_frag:Zu,sprite_vert:Ku,sprite_frag:ju},Ct={common:{diffuse:{value:new jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new kt}},envmap:{envMap:{value:null},envMapRotation:{value:new kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new kt},normalScale:{value:new ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0},uvTransform:{value:new kt}},sprite:{diffuse:{value:new jt(16777215)},opacity:{value:1},center:{value:new ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}}},rn={basic:{uniforms:we([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:we([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new jt(0)}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:we([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new jt(0)},specular:{value:new jt(1118481)},shininess:{value:30}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:we([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:we([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new jt(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:we([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:we([Ct.points,Ct.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:we([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:we([Ct.common,Ct.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:we([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:we([Ct.sprite,Ct.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new kt}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distanceRGBA:{uniforms:we([Ct.common,Ct.displacementmap,{referencePosition:{value:new lt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distanceRGBA_vert,fragmentShader:qt.distanceRGBA_frag},shadow:{uniforms:we([Ct.lights,Ct.fog,{color:{value:new jt(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};rn.physical={uniforms:we([rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new kt},clearcoatNormalScale:{value:new ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new kt},sheen:{value:0},sheenColor:{value:new jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new kt},transmissionSamplerSize:{value:new ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new kt},attenuationDistance:{value:0},attenuationColor:{value:new jt(0)},specularColor:{value:new jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new kt},anisotropyVector:{value:new ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new kt}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};const Er={r:0,b:0,g:0},Wn=new ln,Ju=new ne;function Qu(i,t,e,n,r,s,o){const a=new jt(0);let c=s===!0?0:1,h,p,f=null,l=0,m=null;function g(S){let y=S.isScene===!0?S.background:null;return y&&y.isTexture&&(y=(S.backgroundBlurriness>0?e:t).get(y)),y}function _(S){let y=!1;const M=g(S);M===null?u(a,c):M&&M.isColor&&(u(M,1),y=!0);const C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function d(S,y){const M=g(y);M&&(M.isCubeTexture||M.mapping===306)?(p===void 0&&(p=new en(new nr(1,1,1),new zn({name:"BackgroundCubeMaterial",uniforms:wi(rn.backgroundCube.uniforms),vertexShader:rn.backgroundCube.vertexShader,fragmentShader:rn.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(C,R,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(p)),Wn.copy(y.backgroundRotation),Wn.x*=-1,Wn.y*=-1,Wn.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Wn.y*=-1,Wn.z*=-1),p.material.uniforms.envMap.value=M,p.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,p.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(Ju.makeRotationFromEuler(Wn)),p.material.toneMapped=Zt.getTransfer(M.colorSpace)!==ie,(f!==M||l!==M.version||m!==i.toneMapping)&&(p.material.needsUpdate=!0,f=M,l=M.version,m=i.toneMapping),p.layers.enableAll(),S.unshift(p,p.geometry,p.material,0,0,null)):M&&M.isTexture&&(h===void 0&&(h=new en(new Vr(2,2),new zn({name:"BackgroundMaterial",uniforms:wi(rn.background.uniforms),vertexShader:rn.background.vertexShader,fragmentShader:rn.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(h)),h.material.uniforms.t2D.value=M,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.toneMapped=Zt.getTransfer(M.colorSpace)!==ie,M.matrixAutoUpdate===!0&&M.updateMatrix(),h.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||l!==M.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,f=M,l=M.version,m=i.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null))}function u(S,y){S.getRGB(Er,xo(i)),n.buffers.color.setClear(Er.r,Er.g,Er.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(S,y=1){a.set(S),c=y,u(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,u(a,c)},render:_,addToRenderList:d}}function th(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=l(null);let s=r,o=!1;function a(x,b,L,D,I){let G=!1;const O=f(D,L,b);s!==O&&(s=O,h(s.object)),G=m(x,D,L,I),G&&g(x,D,L,I),I!==null&&t.update(I,i.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,M(x,b,L,D),I!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function c(){return i.createVertexArray()}function h(x){return i.bindVertexArray(x)}function p(x){return i.deleteVertexArray(x)}function f(x,b,L){const D=L.wireframe===!0;let I=n[x.id];I===void 0&&(I={},n[x.id]=I);let G=I[b.id];G===void 0&&(G={},I[b.id]=G);let O=G[D];return O===void 0&&(O=l(c()),G[D]=O),O}function l(x){const b=[],L=[],D=[];for(let I=0;I<e;I++)b[I]=0,L[I]=0,D[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:L,attributeDivisors:D,object:x,attributes:{},index:null}}function m(x,b,L,D){const I=s.attributes,G=b.attributes;let O=0;const F=L.getAttributes();for(const B in F)if(F[B].location>=0){const J=I[B];let at=G[B];if(at===void 0&&(B==="instanceMatrix"&&x.instanceMatrix&&(at=x.instanceMatrix),B==="instanceColor"&&x.instanceColor&&(at=x.instanceColor)),J===void 0||J.attribute!==at||at&&J.data!==at.data)return!0;O++}return s.attributesNum!==O||s.index!==D}function g(x,b,L,D){const I={},G=b.attributes;let O=0;const F=L.getAttributes();for(const B in F)if(F[B].location>=0){let J=G[B];J===void 0&&(B==="instanceMatrix"&&x.instanceMatrix&&(J=x.instanceMatrix),B==="instanceColor"&&x.instanceColor&&(J=x.instanceColor));const at={};at.attribute=J,J&&J.data&&(at.data=J.data),I[B]=at,O++}s.attributes=I,s.attributesNum=O,s.index=D}function _(){const x=s.newAttributes;for(let b=0,L=x.length;b<L;b++)x[b]=0}function d(x){u(x,0)}function u(x,b){const L=s.newAttributes,D=s.enabledAttributes,I=s.attributeDivisors;L[x]=1,D[x]===0&&(i.enableVertexAttribArray(x),D[x]=1),I[x]!==b&&(i.vertexAttribDivisor(x,b),I[x]=b)}function S(){const x=s.newAttributes,b=s.enabledAttributes;for(let L=0,D=b.length;L<D;L++)b[L]!==x[L]&&(i.disableVertexAttribArray(L),b[L]=0)}function y(x,b,L,D,I,G,O){O===!0?i.vertexAttribIPointer(x,b,L,I,G):i.vertexAttribPointer(x,b,L,D,I,G)}function M(x,b,L,D){_();const I=D.attributes,G=L.getAttributes(),O=b.defaultAttributeValues;for(const F in G){const B=G[F];if(B.location>=0){let W=I[F];if(W===void 0&&(F==="instanceMatrix"&&x.instanceMatrix&&(W=x.instanceMatrix),F==="instanceColor"&&x.instanceColor&&(W=x.instanceColor)),W!==void 0){const J=W.normalized,at=W.itemSize,gt=t.get(W);if(gt===void 0)continue;const Mt=gt.buffer,X=gt.type,it=gt.bytesPerElement,ut=X===i.INT||X===i.UNSIGNED_INT||W.gpuType===1013;if(W.isInterleavedBufferAttribute){const V=W.data,q=V.stride,nt=W.offset;if(V.isInstancedInterleavedBuffer){for(let z=0;z<B.locationSize;z++)u(B.location+z,V.meshPerAttribute);x.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let z=0;z<B.locationSize;z++)d(B.location+z);i.bindBuffer(i.ARRAY_BUFFER,Mt);for(let z=0;z<B.locationSize;z++)y(B.location+z,at/B.locationSize,X,J,q*it,(nt+at/B.locationSize*z)*it,ut)}else{if(W.isInstancedBufferAttribute){for(let V=0;V<B.locationSize;V++)u(B.location+V,W.meshPerAttribute);x.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let V=0;V<B.locationSize;V++)d(B.location+V);i.bindBuffer(i.ARRAY_BUFFER,Mt);for(let V=0;V<B.locationSize;V++)y(B.location+V,at/B.locationSize,X,J,at*it,at/B.locationSize*V*it,ut)}}else if(O!==void 0){const J=O[F];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(B.location,J);break;case 3:i.vertexAttrib3fv(B.location,J);break;case 4:i.vertexAttrib4fv(B.location,J);break;default:i.vertexAttrib1fv(B.location,J)}}}}S()}function C(){w();for(const x in n){const b=n[x];for(const L in b){const D=b[L];for(const I in D)p(D[I].object),delete D[I];delete b[L]}delete n[x]}}function R(x){if(n[x.id]===void 0)return;const b=n[x.id];for(const L in b){const D=b[L];for(const I in D)p(D[I].object),delete D[I];delete b[L]}delete n[x.id]}function T(x){for(const b in n){const L=n[b];if(L[x.id]===void 0)continue;const D=L[x.id];for(const I in D)p(D[I].object),delete D[I];delete L[x.id]}}function w(){E(),o=!0,s!==r&&(s=r,h(s.object))}function E(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:w,resetDefaultState:E,dispose:C,releaseStatesOfGeometry:R,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:d,disableUnusedAttributes:S}}function eh(i,t,e){let n;function r(h){n=h}function s(h,p){i.drawArrays(n,h,p),e.update(p,n,1)}function o(h,p,f){f!==0&&(i.drawArraysInstanced(n,h,p,f),e.update(p,n,f))}function a(h,p,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,p,0,f);let m=0;for(let g=0;g<f;g++)m+=p[g];e.update(m,n,1)}function c(h,p,f,l){if(f===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<h.length;g++)o(h[g],p[g],l[g]);else{m.multiDrawArraysInstancedWEBGL(n,h,0,p,0,l,0,f);let g=0;for(let _=0;_<f;_++)g+=p[_]*l[_];e.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function nh(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(T){return!(T!==1023&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const w=T===1016&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==1009&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==1015&&!w)}function c(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp";const p=c(h);p!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",p,"instead."),h=p);const f=e.logarithmicDepthBuffer===!0,l=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:f,reverseDepthBuffer:l,maxTextures:m,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:d,maxAttributes:u,maxVertexUniforms:S,maxVaryings:y,maxFragmentUniforms:M,vertexTextures:C,maxSamples:R}}function ih(i){const t=this;let e=null,n=0,r=!1,s=!1;const o=new Yn,a=new kt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,l){const m=f.length!==0||l||n!==0||r;return r=l,n=f.length,m},this.beginShadows=function(){s=!0,p(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,l){e=p(f,l,0)},this.setState=function(f,l,m){const g=f.clippingPlanes,_=f.clipIntersection,d=f.clipShadows,u=i.get(f);if(!r||g===null||g.length===0||s&&!d)s?p(null):h();else{const S=s?0:n,y=S*4;let M=u.clippingState||null;c.value=M,M=p(g,l,y,m);for(let C=0;C!==y;++C)M[C]=e[C];u.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function h(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function p(f,l,m,g){const _=f!==null?f.length:0;let d=null;if(_!==0){if(d=c.value,g!==!0||d===null){const u=m+_*4,S=l.matrixWorldInverse;a.getNormalMatrix(S),(d===null||d.length<u)&&(d=new Float32Array(u));for(let y=0,M=m;y!==_;++y,M+=4)o.copy(f[y]).applyMatrix4(S,a),o.normal.toArray(d,M),d[M+3]=o.constant}c.value=d,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,d}}function rh(i){let t=new WeakMap;function e(o,a){return a===303?o.mapping=301:a===304&&(o.mapping=302),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===303||a===304)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const h=new mc(c.height);return h.fromEquirectangularTexture(i,o),t.set(o,h),o.addEventListener("dispose",r),e(h.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}class yo extends Mo{constructor(t=-1,e=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-t,o=n+t,a=r+e,c=r-e;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=h*this.view.offsetX,o=s+h*this.view.width,a-=p*this.view.offsetY,c=a-p*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Ei=4,Sa=[.125,.215,.35,.446,.526,.582],Jn=20,hs=new yo,Ea=new jt;let fs=null,ds=0,ps=0,ms=!1;const $n=(1+Math.sqrt(5))/2,gi=1/$n,ya=[new lt(-$n,gi,0),new lt($n,gi,0),new lt(-gi,0,$n),new lt(gi,0,$n),new lt(0,$n,-gi),new lt(0,$n,gi),new lt(-1,1,-1),new lt(1,1,-1),new lt(-1,1,1),new lt(1,1,1)];class Ta{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,r=100){fs=this._renderer.getRenderTarget(),ds=this._renderer.getActiveCubeFace(),ps=this._renderer.getActiveMipmapLevel(),ms=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,r,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ra(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ba(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(fs,ds,ps),this._renderer.xr.enabled=ms,t.scissorTest=!1,yr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===301||t.mapping===302?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),fs=this._renderer.getRenderTarget(),ds=this._renderer.getActiveCubeFace(),ps=this._renderer.getActiveMipmapLevel(),ms=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:1006,minFilter:1006,generateMipmaps:!1,type:1016,format:1023,colorSpace:Ci,depthBuffer:!1},r=Aa(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Aa(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=sh(s)),this._blurMaterial=ah(s,t,e)}return r}_compileMaterial(t){const e=new en(this._lodPlanes[0],t);this._renderer.compile(e,hs)}_sceneToCubeUV(t,e,n,r){const a=new Je(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],p=this._renderer,f=p.autoClear,l=p.toneMapping;p.getClearColor(Ea),p.toneMapping=0,p.autoClear=!1;const m=new go({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),g=new en(new nr,m);let _=!1;const d=t.background;d?d.isColor&&(m.color.copy(d),t.background=null,_=!0):(m.color.copy(Ea),_=!0);for(let u=0;u<6;u++){const S=u%3;S===0?(a.up.set(0,c[u],0),a.lookAt(h[u],0,0)):S===1?(a.up.set(0,0,c[u]),a.lookAt(0,h[u],0)):(a.up.set(0,c[u],0),a.lookAt(0,0,h[u]));const y=this._cubeSize;yr(r,S*y,u>2?y:0,y,y),p.setRenderTarget(r),_&&p.render(g,a),p.render(t,a)}g.geometry.dispose(),g.material.dispose(),p.toneMapping=l,p.autoClear=f,t.background=d}_textureToCubeUV(t,e){const n=this._renderer,r=t.mapping===301||t.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ra()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ba());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new en(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const c=this._cubeSize;yr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,hs)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=ya[(r-s-1)%ya.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,r,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,r,"latitudinal",s),this._halfBlur(o,t,n,n,r,"longitudinal",s)}_halfBlur(t,e,n,r,s,o,a){const c=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const p=3,f=new en(this._lodPlanes[r],h),l=h.uniforms,m=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*Jn-1),_=s/g,d=isFinite(s)?1+Math.floor(p*_):Jn;d>Jn&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${Jn}`);const u=[];let S=0;for(let T=0;T<Jn;++T){const w=T/_,E=Math.exp(-w*w/2);u.push(E),T===0?S+=E:T<d&&(S+=2*E)}for(let T=0;T<u.length;T++)u[T]=u[T]/S;l.envMap.value=t.texture,l.samples.value=d,l.weights.value=u,l.latitudinal.value=o==="latitudinal",a&&(l.poleAxis.value=a);const{_lodMax:y}=this;l.dTheta.value=g,l.mipInt.value=y-n;const M=this._sizeLods[r],C=3*M*(r>y-Ei?r-y+Ei:0),R=4*(this._cubeSize-M);yr(e,C,R,3*M,2*M),c.setRenderTarget(e),c.render(f,hs)}}function sh(i){const t=[],e=[],n=[];let r=i;const s=i-Ei+1+Sa.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);e.push(a);let c=1/a;o>i-Ei?c=Sa[o-i+Ei-1]:o===0&&(c=0),n.push(c);const h=1/(a-2),p=-h,f=1+h,l=[p,p,f,p,f,f,p,p,f,f,p,f],m=6,g=6,_=3,d=2,u=1,S=new Float32Array(_*g*m),y=new Float32Array(d*g*m),M=new Float32Array(u*g*m);for(let R=0;R<m;R++){const T=R%3*2/3-1,w=R>2?0:-1,E=[T,w,0,T+2/3,w,0,T+2/3,w+1,0,T,w,0,T+2/3,w+1,0,T,w+1,0];S.set(E,_*g*R),y.set(l,d*g*R);const x=[R,R,R,R,R,R];M.set(x,u*g*R)}const C=new Tn;C.setAttribute("position",new ze(S,_)),C.setAttribute("uv",new ze(y,d)),C.setAttribute("faceIndex",new ze(M,u)),t.push(C),r>Ei&&r--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Aa(i,t,e){const n=new ei(i,t,e);return n.texture.mapping=306,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function yr(i,t,e,n,r){i.viewport.set(t,e,n,r),i.scissor.set(t,e,n,r)}function ah(i,t,e){const n=new Float32Array(Jn),r=new lt(0,1,0);return new zn({name:"SphericalGaussianBlur",defines:{n:Jn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Ys(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function ba(){return new zn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ys(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Ra(){return new zn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ys(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Ys(){return`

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
	`}function oh(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,h=c===303||c===304,p=c===301||c===302;if(h||p){let f=t.get(a);const l=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==l)return e===null&&(e=new Ta(i)),f=h?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{const m=a.image;return h&&m&&m.height>0||p&&m&&r(m)?(e===null&&(e=new Ta(i)),f=h?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let c=0;const h=6;for(let p=0;p<h;p++)a[p]!==void 0&&c++;return c===h}function s(a){const c=a.target;c.removeEventListener("dispose",s);const h=t.get(c);h!==void 0&&(t.delete(c),h.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function ch(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const r=e(n);return r===null&&Yi("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function lh(i,t,e,n){const r={},s=new WeakMap;function o(f){const l=f.target;l.index!==null&&t.remove(l.index);for(const g in l.attributes)t.remove(l.attributes[g]);for(const g in l.morphAttributes){const _=l.morphAttributes[g];for(let d=0,u=_.length;d<u;d++)t.remove(_[d])}l.removeEventListener("dispose",o),delete r[l.id];const m=s.get(l);m&&(t.remove(m),s.delete(l)),n.releaseStatesOfGeometry(l),l.isInstancedBufferGeometry===!0&&delete l._maxInstanceCount,e.memory.geometries--}function a(f,l){return r[l.id]===!0||(l.addEventListener("dispose",o),r[l.id]=!0,e.memory.geometries++),l}function c(f){const l=f.attributes;for(const g in l)t.update(l[g],i.ARRAY_BUFFER);const m=f.morphAttributes;for(const g in m){const _=m[g];for(let d=0,u=_.length;d<u;d++)t.update(_[d],i.ARRAY_BUFFER)}}function h(f){const l=[],m=f.index,g=f.attributes.position;let _=0;if(m!==null){const S=m.array;_=m.version;for(let y=0,M=S.length;y<M;y+=3){const C=S[y+0],R=S[y+1],T=S[y+2];l.push(C,R,R,T,T,C)}}else if(g!==void 0){const S=g.array;_=g.version;for(let y=0,M=S.length/3-1;y<M;y+=3){const C=y+0,R=y+1,T=y+2;l.push(C,R,R,T,T,C)}}else return;const d=new(ho(l)?vo:Gr)(l,1);d.version=_;const u=s.get(f);u&&t.remove(u),s.set(f,d)}function p(f){const l=s.get(f);if(l){const m=f.index;m!==null&&l.version<m.version&&h(f)}else h(f);return s.get(f)}return{get:a,update:c,getWireframeAttribute:p}}function uh(i,t,e){let n;function r(l){n=l}let s,o;function a(l){s=l.type,o=l.bytesPerElement}function c(l,m){i.drawElements(n,m,s,l*o),e.update(m,n,1)}function h(l,m,g){g!==0&&(i.drawElementsInstanced(n,m,s,l*o,g),e.update(m,n,g))}function p(l,m,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,s,l,0,g);let d=0;for(let u=0;u<g;u++)d+=m[u];e.update(d,n,1)}function f(l,m,g,_){if(g===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let u=0;u<l.length;u++)h(l[u]/o,m[u],_[u]);else{d.multiDrawElementsInstancedWEBGL(n,m,0,s,l,0,_,0,g);let u=0;for(let S=0;S<g;S++)u+=m[S]*_[S];e.update(u,n,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=h,this.renderMultiDraw=p,this.renderMultiDrawInstances=f}function hh(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(s/3);break;case i.LINES:e.lines+=a*(s/2);break;case i.LINE_STRIP:e.lines+=a*(s-1);break;case i.LINE_LOOP:e.lines+=a*s;break;case i.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function fh(i,t,e){const n=new WeakMap,r=new fe;function s(o,a,c){const h=o.morphTargetInfluences,p=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=p!==void 0?p.length:0;let l=n.get(a);if(l===void 0||l.count!==f){let E=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",E)};l!==void 0&&l.texture.dispose();const m=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let y=0;m===!0&&(y=1),g===!0&&(y=2),_===!0&&(y=3);let M=a.attributes.position.count*y,C=1;M>t.maxTextureSize&&(C=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);const R=new Float32Array(M*C*4*f),T=new po(R,M,C,f);T.type=1015,T.needsUpdate=!0;const w=y*4;for(let x=0;x<f;x++){const b=d[x],L=u[x],D=S[x],I=M*C*4*x;for(let G=0;G<b.count;G++){const O=G*w;m===!0&&(r.fromBufferAttribute(b,G),R[I+O+0]=r.x,R[I+O+1]=r.y,R[I+O+2]=r.z,R[I+O+3]=0),g===!0&&(r.fromBufferAttribute(L,G),R[I+O+4]=r.x,R[I+O+5]=r.y,R[I+O+6]=r.z,R[I+O+7]=0),_===!0&&(r.fromBufferAttribute(D,G),R[I+O+8]=r.x,R[I+O+9]=r.y,R[I+O+10]=r.z,R[I+O+11]=D.itemSize===4?r.w:1)}}l={count:f,texture:T,size:new ee(M,C)},n.set(a,l),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let m=0;for(let _=0;_<h.length;_++)m+=h[_];const g=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",h)}c.getUniforms().setValue(i,"morphTargetsTexture",l.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",l.size)}return{update:s}}function dh(i,t,e,n){let r=new WeakMap;function s(c){const h=n.render.frame,p=c.geometry,f=t.get(c,p);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const l=c.skeleton;r.get(l)!==h&&(l.update(),r.set(l,h))}return f}function o(){r=new WeakMap}function a(c){const h=c.target;h.removeEventListener("dispose",a),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:s,dispose:o}}class To extends Ie{constructor(t,e,n,r,s,o,a,c,h,p=1026){if(p!==1026&&p!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&p===1026&&(n=1014),n===void 0&&p===1027&&(n=1020),super(null,r,s,o,a,c,p,n,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:1003,this.minFilter=c!==void 0?c:1003,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Ao=new Ie,wa=new To(1,1),bo=new po,Ro=new Qo,wo=new So,Ca=[],Pa=[],Da=new Float32Array(16),La=new Float32Array(9),Ua=new Float32Array(4);function Di(i,t,e){const n=i[0];if(n<=0||n>0)return i;const r=t*e;let s=Ca[r];if(s===void 0&&(s=new Float32Array(r),Ca[r]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(s,a)}return s}function ge(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ve(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Hr(i,t){let e=Pa[t];e===void 0&&(e=new Int32Array(t),Pa[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ph(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function mh(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ge(e,t))return;i.uniform2fv(this.addr,t),ve(e,t)}}function _h(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ge(e,t))return;i.uniform3fv(this.addr,t),ve(e,t)}}function gh(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ge(e,t))return;i.uniform4fv(this.addr,t),ve(e,t)}}function vh(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ge(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ve(e,t)}else{if(ge(e,n))return;Ua.set(n),i.uniformMatrix2fv(this.addr,!1,Ua),ve(e,n)}}function xh(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ge(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ve(e,t)}else{if(ge(e,n))return;La.set(n),i.uniformMatrix3fv(this.addr,!1,La),ve(e,n)}}function Mh(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ge(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ve(e,t)}else{if(ge(e,n))return;Da.set(n),i.uniformMatrix4fv(this.addr,!1,Da),ve(e,n)}}function Sh(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Eh(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ge(e,t))return;i.uniform2iv(this.addr,t),ve(e,t)}}function yh(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ge(e,t))return;i.uniform3iv(this.addr,t),ve(e,t)}}function Th(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ge(e,t))return;i.uniform4iv(this.addr,t),ve(e,t)}}function Ah(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function bh(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ge(e,t))return;i.uniform2uiv(this.addr,t),ve(e,t)}}function Rh(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ge(e,t))return;i.uniform3uiv(this.addr,t),ve(e,t)}}function wh(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ge(e,t))return;i.uniform4uiv(this.addr,t),ve(e,t)}}function Ch(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(wa.compareFunction=515,s=wa):s=Ao,e.setTexture2D(t||s,r)}function Ph(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||Ro,r)}function Dh(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTextureCube(t||wo,r)}function Lh(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||bo,r)}function Uh(i){switch(i){case 5126:return ph;case 35664:return mh;case 35665:return _h;case 35666:return gh;case 35674:return vh;case 35675:return xh;case 35676:return Mh;case 5124:case 35670:return Sh;case 35667:case 35671:return Eh;case 35668:case 35672:return yh;case 35669:case 35673:return Th;case 5125:return Ah;case 36294:return bh;case 36295:return Rh;case 36296:return wh;case 35678:case 36198:case 36298:case 36306:case 35682:return Ch;case 35679:case 36299:case 36307:return Ph;case 35680:case 36300:case 36308:case 36293:return Dh;case 36289:case 36303:case 36311:case 36292:return Lh}}function Ih(i,t){i.uniform1fv(this.addr,t)}function Fh(i,t){const e=Di(t,this.size,2);i.uniform2fv(this.addr,e)}function Nh(i,t){const e=Di(t,this.size,3);i.uniform3fv(this.addr,e)}function Oh(i,t){const e=Di(t,this.size,4);i.uniform4fv(this.addr,e)}function Bh(i,t){const e=Di(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function zh(i,t){const e=Di(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Gh(i,t){const e=Di(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Vh(i,t){i.uniform1iv(this.addr,t)}function Hh(i,t){i.uniform2iv(this.addr,t)}function kh(i,t){i.uniform3iv(this.addr,t)}function Wh(i,t){i.uniform4iv(this.addr,t)}function Xh(i,t){i.uniform1uiv(this.addr,t)}function qh(i,t){i.uniform2uiv(this.addr,t)}function Yh(i,t){i.uniform3uiv(this.addr,t)}function $h(i,t){i.uniform4uiv(this.addr,t)}function Zh(i,t,e){const n=this.cache,r=t.length,s=Hr(e,r);ge(n,s)||(i.uniform1iv(this.addr,s),ve(n,s));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||Ao,s[o])}function Kh(i,t,e){const n=this.cache,r=t.length,s=Hr(e,r);ge(n,s)||(i.uniform1iv(this.addr,s),ve(n,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||Ro,s[o])}function jh(i,t,e){const n=this.cache,r=t.length,s=Hr(e,r);ge(n,s)||(i.uniform1iv(this.addr,s),ve(n,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||wo,s[o])}function Jh(i,t,e){const n=this.cache,r=t.length,s=Hr(e,r);ge(n,s)||(i.uniform1iv(this.addr,s),ve(n,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||bo,s[o])}function Qh(i){switch(i){case 5126:return Ih;case 35664:return Fh;case 35665:return Nh;case 35666:return Oh;case 35674:return Bh;case 35675:return zh;case 35676:return Gh;case 5124:case 35670:return Vh;case 35667:case 35671:return Hh;case 35668:case 35672:return kh;case 35669:case 35673:return Wh;case 5125:return Xh;case 36294:return qh;case 36295:return Yh;case 36296:return $h;case 35678:case 36198:case 36298:case 36306:case 35682:return Zh;case 35679:case 36299:case 36307:return Kh;case 35680:case 36300:case 36308:case 36293:return jh;case 36289:case 36303:case 36311:case 36292:return Jh}}class tf{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Uh(e.type)}}class ef{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Qh(e.type)}}class nf{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(t,e[a.id],n)}}}const _s=/(\w+)(\])?(\[|\.)?/g;function Ia(i,t){i.seq.push(t),i.map[t.id]=t}function rf(i,t,e){const n=i.name,r=n.length;for(_s.lastIndex=0;;){const s=_s.exec(n),o=_s.lastIndex;let a=s[1];const c=s[2]==="]",h=s[3];if(c&&(a=a|0),h===void 0||h==="["&&o+2===r){Ia(e,h===void 0?new tf(a,i,t):new ef(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new nf(a),Ia(e,f)),e=f}}}class Dr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=t.getActiveUniform(e,r),o=t.getUniformLocation(e,s.name);rf(s,o,this)}}setValue(t,e,n,r){const s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){const r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,o=e.length;s!==o;++s){const a=e[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,r)}}static seqWithValue(t,e){const n=[];for(let r=0,s=t.length;r!==s;++r){const o=t[r];o.id in e&&n.push(o)}return n}}function Fa(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const sf=37297;let af=0;function of(i,t){const e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Na=new kt;function cf(i){Zt._getMatrix(Na,Zt.workingColorSpace,i);const t=`mat3( ${Na.elements.map(e=>e.toFixed(4))} )`;switch(Zt.getTransfer(i)){case zr:return[t,"LinearTransferOETF"];case ie:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Oa(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=i.getShaderInfoLog(t).trim();if(n&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const o=parseInt(s[1]);return e.toUpperCase()+`

`+r+`

`+of(i.getShaderSource(t),o)}else return r}function lf(i,t){const e=cf(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function uf(i,t){let e;switch(t){case 1:e="Linear";break;case 2:e="Reinhard";break;case 3:e="Cineon";break;case 4:e="ACESFilmic";break;case 6:e="AgX";break;case 7:e="Neutral";break;case 5:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Tr=new lt;function hf(){Zt.getLuminanceCoefficients(Tr);const i=Tr.x.toFixed(4),t=Tr.y.toFixed(4),e=Tr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ff(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($i).join(`
`)}function df(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function pf(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(t,r),o=s.name;let a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function $i(i){return i!==""}function Ba(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function za(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const mf=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ns(i){return i.replace(mf,gf)}const _f=new Map;function gf(i,t){let e=qt[t];if(e===void 0){const n=_f.get(t);if(n!==void 0)e=qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ns(e)}const vf=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ga(i){return i.replace(vf,xf)}function xf(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Va(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Mf(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===1?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===2?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===3&&(t="SHADOWMAP_TYPE_VSM"),t}function Sf(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case 301:case 302:t="ENVMAP_TYPE_CUBE";break;case 306:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Ef(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case 302:t="ENVMAP_MODE_REFRACTION";break}return t}function yf(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case 0:t="ENVMAP_BLENDING_MULTIPLY";break;case 1:t="ENVMAP_BLENDING_MIX";break;case 2:t="ENVMAP_BLENDING_ADD";break}return t}function Tf(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Af(i,t,e,n){const r=i.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=Mf(e),h=Sf(e),p=Ef(e),f=yf(e),l=Tf(e),m=ff(e),g=df(s),_=r.createProgram();let d,u,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter($i).join(`
`),d.length>0&&(d+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter($i).join(`
`),u.length>0&&(u+=`
`)):(d=[Va(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+p:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($i).join(`
`),u=[Va(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+p:"",e.envMap?"#define "+f:"",l?"#define CUBEUV_TEXEL_WIDTH "+l.texelWidth:"",l?"#define CUBEUV_TEXEL_HEIGHT "+l.texelHeight:"",l?"#define CUBEUV_MAX_MIP "+l.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==0?"#define TONE_MAPPING":"",e.toneMapping!==0?qt.tonemapping_pars_fragment:"",e.toneMapping!==0?uf("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,lf("linearToOutputTexel",e.outputColorSpace),hf(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter($i).join(`
`)),o=Ns(o),o=Ba(o,e),o=za(o,e),a=Ns(a),a=Ba(a,e),a=za(a,e),o=Ga(o),a=Ga(a),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,d=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,u=["#define varying in",e.glslVersion===ta?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ta?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);const y=S+d+o,M=S+u+a,C=Fa(r,r.VERTEX_SHADER,y),R=Fa(r,r.FRAGMENT_SHADER,M);r.attachShader(_,C),r.attachShader(_,R),e.index0AttributeName!==void 0?r.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function T(b){if(i.debug.checkShaderErrors){const L=r.getProgramInfoLog(_).trim(),D=r.getShaderInfoLog(C).trim(),I=r.getShaderInfoLog(R).trim();let G=!0,O=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,_,C,R);else{const F=Oa(r,C,"vertex"),B=Oa(r,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+L+`
`+F+`
`+B)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(D===""||I==="")&&(O=!1);O&&(b.diagnostics={runnable:G,programLog:L,vertexShader:{log:D,prefix:d},fragmentShader:{log:I,prefix:u}})}r.deleteShader(C),r.deleteShader(R),w=new Dr(r,_),E=pf(r,_)}let w;this.getUniforms=function(){return w===void 0&&T(this),w};let E;this.getAttributes=function(){return E===void 0&&T(this),E};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=r.getProgramParameter(_,sf)),x},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=af++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=C,this.fragmentShader=R,this}let bf=0;class Rf{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new wf(t),e.set(t,n)),n}}class wf{constructor(t){this.id=bf++,this.code=t,this.usedTimes=0}}function Cf(i,t,e,n,r,s,o){const a=new Xs,c=new Rf,h=new Set,p=[],f=r.logarithmicDepthBuffer,l=r.vertexTextures;let m=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(E){return h.add(E),E===0?"uv":`uv${E}`}function d(E,x,b,L,D){const I=L.fog,G=D.geometry,O=E.isMeshStandardMaterial?L.environment:null,F=(E.isMeshStandardMaterial?e:t).get(E.envMap||O),B=F&&F.mapping===306?F.image.height:null,W=g[E.type];E.precision!==null&&(m=r.getMaxPrecision(E.precision),m!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",m,"instead."));const J=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,at=J!==void 0?J.length:0;let gt=0;G.morphAttributes.position!==void 0&&(gt=1),G.morphAttributes.normal!==void 0&&(gt=2),G.morphAttributes.color!==void 0&&(gt=3);let Mt,X,it,ut;if(W){const Yt=rn[W];Mt=Yt.vertexShader,X=Yt.fragmentShader}else Mt=E.vertexShader,X=E.fragmentShader,c.update(E),it=c.getVertexShaderID(E),ut=c.getFragmentShaderID(E);const V=i.getRenderTarget(),q=i.state.buffers.depth.getReversed(),nt=D.isInstancedMesh===!0,z=D.isBatchedMesh===!0,rt=!!E.map,tt=!!E.matcap,et=!!F,U=!!E.aoMap,yt=!!E.lightMap,vt=!!E.bumpMap,xt=!!E.normalMap,j=!!E.displacementMap,ft=!!E.emissiveMap,Q=!!E.metalnessMap,A=!!E.roughnessMap,v=E.anisotropy>0,N=E.clearcoat>0,Y=E.dispersion>0,H=E.iridescence>0,K=E.sheen>0,mt=E.transmission>0,dt=v&&!!E.anisotropyMap,ht=N&&!!E.clearcoatMap,bt=N&&!!E.clearcoatNormalMap,pt=N&&!!E.clearcoatRoughnessMap,Et=H&&!!E.iridescenceMap,Pt=H&&!!E.iridescenceThicknessMap,Dt=K&&!!E.sheenColorMap,At=K&&!!E.sheenRoughnessMap,zt=!!E.specularMap,It=!!E.specularColorMap,Wt=!!E.specularIntensityMap,k=mt&&!!E.transmissionMap,St=mt&&!!E.thicknessMap,ct=!!E.gradientMap,_t=!!E.alphaMap,wt=E.alphaTest>0,Rt=!!E.alphaHash,Vt=!!E.extensions;let Jt=0;E.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Jt=i.toneMapping);const ce={shaderID:W,shaderType:E.type,shaderName:E.name,vertexShader:Mt,fragmentShader:X,defines:E.defines,customVertexShaderID:it,customFragmentShaderID:ut,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:m,batching:z,batchingColor:z&&D._colorsTexture!==null,instancing:nt,instancingColor:nt&&D.instanceColor!==null,instancingMorph:nt&&D.morphTexture!==null,supportsVertexTextures:l,outputColorSpace:V===null?i.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:Ci,alphaToCoverage:!!E.alphaToCoverage,map:rt,matcap:tt,envMap:et,envMapMode:et&&F.mapping,envMapCubeUVHeight:B,aoMap:U,lightMap:yt,bumpMap:vt,normalMap:xt,displacementMap:l&&j,emissiveMap:ft,normalMapObjectSpace:xt&&E.normalMapType===1,normalMapTangentSpace:xt&&E.normalMapType===0,metalnessMap:Q,roughnessMap:A,anisotropy:v,anisotropyMap:dt,clearcoat:N,clearcoatMap:ht,clearcoatNormalMap:bt,clearcoatRoughnessMap:pt,dispersion:Y,iridescence:H,iridescenceMap:Et,iridescenceThicknessMap:Pt,sheen:K,sheenColorMap:Dt,sheenRoughnessMap:At,specularMap:zt,specularColorMap:It,specularIntensityMap:Wt,transmission:mt,transmissionMap:k,thicknessMap:St,gradientMap:ct,opaque:E.transparent===!1&&E.blending===1&&E.alphaToCoverage===!1,alphaMap:_t,alphaTest:wt,alphaHash:Rt,combine:E.combine,mapUv:rt&&_(E.map.channel),aoMapUv:U&&_(E.aoMap.channel),lightMapUv:yt&&_(E.lightMap.channel),bumpMapUv:vt&&_(E.bumpMap.channel),normalMapUv:xt&&_(E.normalMap.channel),displacementMapUv:j&&_(E.displacementMap.channel),emissiveMapUv:ft&&_(E.emissiveMap.channel),metalnessMapUv:Q&&_(E.metalnessMap.channel),roughnessMapUv:A&&_(E.roughnessMap.channel),anisotropyMapUv:dt&&_(E.anisotropyMap.channel),clearcoatMapUv:ht&&_(E.clearcoatMap.channel),clearcoatNormalMapUv:bt&&_(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pt&&_(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Et&&_(E.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&_(E.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&_(E.sheenColorMap.channel),sheenRoughnessMapUv:At&&_(E.sheenRoughnessMap.channel),specularMapUv:zt&&_(E.specularMap.channel),specularColorMapUv:It&&_(E.specularColorMap.channel),specularIntensityMapUv:Wt&&_(E.specularIntensityMap.channel),transmissionMapUv:k&&_(E.transmissionMap.channel),thicknessMapUv:St&&_(E.thicknessMap.channel),alphaMapUv:_t&&_(E.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(xt||v),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!G.attributes.uv&&(rt||_t),fog:!!I,useFog:E.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:q,skinning:D.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:gt,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&b.length>0,shadowMapType:i.shadowMap.type,toneMapping:Jt,decodeVideoTexture:rt&&E.map.isVideoTexture===!0&&Zt.getTransfer(E.map.colorSpace)===ie,decodeVideoTextureEmissive:ft&&E.emissiveMap.isVideoTexture===!0&&Zt.getTransfer(E.emissiveMap.colorSpace)===ie,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===2,flipSided:E.side===1,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Vt&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&E.extensions.multiDraw===!0||z)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return ce.vertexUv1s=h.has(1),ce.vertexUv2s=h.has(2),ce.vertexUv3s=h.has(3),h.clear(),ce}function u(E){const x=[];if(E.shaderID?x.push(E.shaderID):(x.push(E.customVertexShaderID),x.push(E.customFragmentShaderID)),E.defines!==void 0)for(const b in E.defines)x.push(b),x.push(E.defines[b]);return E.isRawShaderMaterial===!1&&(S(x,E),y(x,E),x.push(i.outputColorSpace)),x.push(E.customProgramCacheKey),x.join()}function S(E,x){E.push(x.precision),E.push(x.outputColorSpace),E.push(x.envMapMode),E.push(x.envMapCubeUVHeight),E.push(x.mapUv),E.push(x.alphaMapUv),E.push(x.lightMapUv),E.push(x.aoMapUv),E.push(x.bumpMapUv),E.push(x.normalMapUv),E.push(x.displacementMapUv),E.push(x.emissiveMapUv),E.push(x.metalnessMapUv),E.push(x.roughnessMapUv),E.push(x.anisotropyMapUv),E.push(x.clearcoatMapUv),E.push(x.clearcoatNormalMapUv),E.push(x.clearcoatRoughnessMapUv),E.push(x.iridescenceMapUv),E.push(x.iridescenceThicknessMapUv),E.push(x.sheenColorMapUv),E.push(x.sheenRoughnessMapUv),E.push(x.specularMapUv),E.push(x.specularColorMapUv),E.push(x.specularIntensityMapUv),E.push(x.transmissionMapUv),E.push(x.thicknessMapUv),E.push(x.combine),E.push(x.fogExp2),E.push(x.sizeAttenuation),E.push(x.morphTargetsCount),E.push(x.morphAttributeCount),E.push(x.numDirLights),E.push(x.numPointLights),E.push(x.numSpotLights),E.push(x.numSpotLightMaps),E.push(x.numHemiLights),E.push(x.numRectAreaLights),E.push(x.numDirLightShadows),E.push(x.numPointLightShadows),E.push(x.numSpotLightShadows),E.push(x.numSpotLightShadowsWithMaps),E.push(x.numLightProbes),E.push(x.shadowMapType),E.push(x.toneMapping),E.push(x.numClippingPlanes),E.push(x.numClipIntersection),E.push(x.depthPacking)}function y(E,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reverseDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),E.push(a.mask)}function M(E){const x=g[E.type];let b;if(x){const L=rn[x];b=hc.clone(L.uniforms)}else b=E.uniforms;return b}function C(E,x){let b;for(let L=0,D=p.length;L<D;L++){const I=p[L];if(I.cacheKey===x){b=I,++b.usedTimes;break}}return b===void 0&&(b=new Af(i,x,E,s),p.push(b)),b}function R(E){if(--E.usedTimes===0){const x=p.indexOf(E);p[x]=p[p.length-1],p.pop(),E.destroy()}}function T(E){c.remove(E)}function w(){c.dispose()}return{getParameters:d,getProgramCacheKey:u,getUniforms:M,acquireProgram:C,releaseProgram:R,releaseShaderCache:T,programs:p,dispose:w}}function Pf(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,c){i.get(o)[a]=c}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function Df(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Ha(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ka(){const i=[];let t=0;const e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function o(f,l,m,g,_,d){let u=i[t];return u===void 0?(u={id:f.id,object:f,geometry:l,material:m,groupOrder:g,renderOrder:f.renderOrder,z:_,group:d},i[t]=u):(u.id=f.id,u.object=f,u.geometry=l,u.material=m,u.groupOrder=g,u.renderOrder=f.renderOrder,u.z=_,u.group=d),t++,u}function a(f,l,m,g,_,d){const u=o(f,l,m,g,_,d);m.transmission>0?n.push(u):m.transparent===!0?r.push(u):e.push(u)}function c(f,l,m,g,_,d){const u=o(f,l,m,g,_,d);m.transmission>0?n.unshift(u):m.transparent===!0?r.unshift(u):e.unshift(u)}function h(f,l){e.length>1&&e.sort(f||Df),n.length>1&&n.sort(l||Ha),r.length>1&&r.sort(l||Ha)}function p(){for(let f=t,l=i.length;f<l;f++){const m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:a,unshift:c,finish:p,sort:h}}function Lf(){let i=new WeakMap;function t(n,r){const s=i.get(n);let o;return s===void 0?(o=new ka,i.set(n,[o])):r>=s.length?(o=new ka,s.push(o)):o=s[r],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Uf(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new lt,color:new jt};break;case"SpotLight":e={position:new lt,direction:new lt,color:new jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new lt,color:new jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new lt,skyColor:new jt,groundColor:new jt};break;case"RectAreaLight":e={color:new jt,position:new lt,halfWidth:new lt,halfHeight:new lt};break}return i[t.id]=e,e}}}function If(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Ff=0;function Nf(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Of(i){const t=new Uf,e=If(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new lt);const r=new lt,s=new ne,o=new ne;function a(h){let p=0,f=0,l=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let m=0,g=0,_=0,d=0,u=0,S=0,y=0,M=0,C=0,R=0,T=0;h.sort(Nf);for(let E=0,x=h.length;E<x;E++){const b=h[E],L=b.color,D=b.intensity,I=b.distance,G=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)p+=L.r*D,f+=L.g*D,l+=L.b*D;else if(b.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(b.sh.coefficients[O],D);T++}else if(b.isDirectionalLight){const O=t.get(b);if(O.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){const F=b.shadow,B=e.get(b);B.shadowIntensity=F.intensity,B.shadowBias=F.bias,B.shadowNormalBias=F.normalBias,B.shadowRadius=F.radius,B.shadowMapSize=F.mapSize,n.directionalShadow[m]=B,n.directionalShadowMap[m]=G,n.directionalShadowMatrix[m]=b.shadow.matrix,S++}n.directional[m]=O,m++}else if(b.isSpotLight){const O=t.get(b);O.position.setFromMatrixPosition(b.matrixWorld),O.color.copy(L).multiplyScalar(D),O.distance=I,O.coneCos=Math.cos(b.angle),O.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),O.decay=b.decay,n.spot[_]=O;const F=b.shadow;if(b.map&&(n.spotLightMap[C]=b.map,C++,F.updateMatrices(b),b.castShadow&&R++),n.spotLightMatrix[_]=F.matrix,b.castShadow){const B=e.get(b);B.shadowIntensity=F.intensity,B.shadowBias=F.bias,B.shadowNormalBias=F.normalBias,B.shadowRadius=F.radius,B.shadowMapSize=F.mapSize,n.spotShadow[_]=B,n.spotShadowMap[_]=G,M++}_++}else if(b.isRectAreaLight){const O=t.get(b);O.color.copy(L).multiplyScalar(D),O.halfWidth.set(b.width*.5,0,0),O.halfHeight.set(0,b.height*.5,0),n.rectArea[d]=O,d++}else if(b.isPointLight){const O=t.get(b);if(O.color.copy(b.color).multiplyScalar(b.intensity),O.distance=b.distance,O.decay=b.decay,b.castShadow){const F=b.shadow,B=e.get(b);B.shadowIntensity=F.intensity,B.shadowBias=F.bias,B.shadowNormalBias=F.normalBias,B.shadowRadius=F.radius,B.shadowMapSize=F.mapSize,B.shadowCameraNear=F.camera.near,B.shadowCameraFar=F.camera.far,n.pointShadow[g]=B,n.pointShadowMap[g]=G,n.pointShadowMatrix[g]=b.shadow.matrix,y++}n.point[g]=O,g++}else if(b.isHemisphereLight){const O=t.get(b);O.skyColor.copy(b.color).multiplyScalar(D),O.groundColor.copy(b.groundColor).multiplyScalar(D),n.hemi[u]=O,u++}}d>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ct.LTC_FLOAT_1,n.rectAreaLTC2=Ct.LTC_FLOAT_2):(n.rectAreaLTC1=Ct.LTC_HALF_1,n.rectAreaLTC2=Ct.LTC_HALF_2)),n.ambient[0]=p,n.ambient[1]=f,n.ambient[2]=l;const w=n.hash;(w.directionalLength!==m||w.pointLength!==g||w.spotLength!==_||w.rectAreaLength!==d||w.hemiLength!==u||w.numDirectionalShadows!==S||w.numPointShadows!==y||w.numSpotShadows!==M||w.numSpotMaps!==C||w.numLightProbes!==T)&&(n.directional.length=m,n.spot.length=_,n.rectArea.length=d,n.point.length=g,n.hemi.length=u,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=M+C-R,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=T,w.directionalLength=m,w.pointLength=g,w.spotLength=_,w.rectAreaLength=d,w.hemiLength=u,w.numDirectionalShadows=S,w.numPointShadows=y,w.numSpotShadows=M,w.numSpotMaps=C,w.numLightProbes=T,n.version=Ff++)}function c(h,p){let f=0,l=0,m=0,g=0,_=0;const d=p.matrixWorldInverse;for(let u=0,S=h.length;u<S;u++){const y=h[u];if(y.isDirectionalLight){const M=n.directional[f];M.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(d),f++}else if(y.isSpotLight){const M=n.spot[m];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(d),M.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(d),m++}else if(y.isRectAreaLight){const M=n.rectArea[g];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(d),o.identity(),s.copy(y.matrixWorld),s.premultiply(d),o.extractRotation(s),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){const M=n.point[l];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(d),l++}else if(y.isHemisphereLight){const M=n.hemi[_];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(d),_++}}}return{setup:a,setupView:c,state:n}}function Wa(i){const t=new Of(i),e=[],n=[];function r(p){h.camera=p,e.length=0,n.length=0}function s(p){e.push(p)}function o(p){n.push(p)}function a(){t.setup(e)}function c(p){t.setupView(e,p)}const h={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:h,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function Bf(i){let t=new WeakMap;function e(r,s=0){const o=t.get(r);let a;return o===void 0?(a=new Wa(i),t.set(r,[a])):s>=o.length?(a=new Wa(i),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class zf extends er{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Gf extends er{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Vf=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Hf=`uniform sampler2D shadow_pass;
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
}`;function kf(i,t,e){let n=new qs;const r=new ee,s=new ee,o=new fe,a=new zf({depthPacking:3201}),c=new Gf,h={},p=e.maxTextureSize,f={0:1,1:0,2:2},l=new zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ee},radius:{value:4}},vertexShader:Vf,fragmentShader:Hf}),m=l.clone();m.defines.HORIZONTAL_PASS=1;const g=new Tn;g.setAttribute("position",new ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new en(g,l),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let u=this.type;this.render=function(R,T,w){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||R.length===0)return;const E=i.getRenderTarget(),x=i.getActiveCubeFace(),b=i.getActiveMipmapLevel(),L=i.state;L.setBlending(0),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const D=u!==3&&this.type===3,I=u===3&&this.type!==3;for(let G=0,O=R.length;G<O;G++){const F=R[G],B=F.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",F,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;r.copy(B.mapSize);const W=B.getFrameExtents();if(r.multiply(W),s.copy(B.mapSize),(r.x>p||r.y>p)&&(r.x>p&&(s.x=Math.floor(p/W.x),r.x=s.x*W.x,B.mapSize.x=s.x),r.y>p&&(s.y=Math.floor(p/W.y),r.y=s.y*W.y,B.mapSize.y=s.y)),B.map===null||D===!0||I===!0){const at=this.type!==3?{minFilter:1003,magFilter:1003}:{};B.map!==null&&B.map.dispose(),B.map=new ei(r.x,r.y,at),B.map.texture.name=F.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();const J=B.getViewportCount();for(let at=0;at<J;at++){const gt=B.getViewport(at);o.set(s.x*gt.x,s.y*gt.y,s.x*gt.z,s.y*gt.w),L.viewport(o),B.updateMatrices(F,at),n=B.getFrustum(),M(T,w,B.camera,F,this.type)}B.isPointLightShadow!==!0&&this.type===3&&S(B,w),B.needsUpdate=!1}u=this.type,d.needsUpdate=!1,i.setRenderTarget(E,x,b)};function S(R,T){const w=t.update(_);l.defines.VSM_SAMPLES!==R.blurSamples&&(l.defines.VSM_SAMPLES=R.blurSamples,m.defines.VSM_SAMPLES=R.blurSamples,l.needsUpdate=!0,m.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new ei(r.x,r.y)),l.uniforms.shadow_pass.value=R.map.texture,l.uniforms.resolution.value=R.mapSize,l.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(T,null,w,l,_,null),m.uniforms.shadow_pass.value=R.mapPass.texture,m.uniforms.resolution.value=R.mapSize,m.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(T,null,w,m,_,null)}function y(R,T,w,E){let x=null;const b=w.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(b!==void 0)x=b;else if(x=w.isPointLight===!0?c:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const L=x.uuid,D=T.uuid;let I=h[L];I===void 0&&(I={},h[L]=I);let G=I[D];G===void 0&&(G=x.clone(),I[D]=G,T.addEventListener("dispose",C)),x=G}if(x.visible=T.visible,x.wireframe=T.wireframe,E===3?x.side=T.shadowSide!==null?T.shadowSide:T.side:x.side=T.shadowSide!==null?T.shadowSide:f[T.side],x.alphaMap=T.alphaMap,x.alphaTest=T.alphaTest,x.map=T.map,x.clipShadows=T.clipShadows,x.clippingPlanes=T.clippingPlanes,x.clipIntersection=T.clipIntersection,x.displacementMap=T.displacementMap,x.displacementScale=T.displacementScale,x.displacementBias=T.displacementBias,x.wireframeLinewidth=T.wireframeLinewidth,x.linewidth=T.linewidth,w.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const L=i.properties.get(x);L.light=w}return x}function M(R,T,w,E,x){if(R.visible===!1)return;if(R.layers.test(T.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&x===3)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,R.matrixWorld);const D=t.update(R),I=R.material;if(Array.isArray(I)){const G=D.groups;for(let O=0,F=G.length;O<F;O++){const B=G[O],W=I[B.materialIndex];if(W&&W.visible){const J=y(R,W,E,x);R.onBeforeShadow(i,R,T,w,D,J,B),i.renderBufferDirect(w,null,D,J,R,B),R.onAfterShadow(i,R,T,w,D,J,B)}}}else if(I.visible){const G=y(R,I,E,x);R.onBeforeShadow(i,R,T,w,D,G,null),i.renderBufferDirect(w,null,D,G,R,null),R.onAfterShadow(i,R,T,w,D,G,null)}}const L=R.children;for(let D=0,I=L.length;D<I;D++)M(L[D],T,w,E,x)}function C(R){R.target.removeEventListener("dispose",C);for(const w in h){const E=h[w],x=R.target.uuid;x in E&&(E[x].dispose(),delete E[x])}}}const Wf={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3};function Xf(i,t){function e(){let k=!1;const St=new fe;let ct=null;const _t=new fe(0,0,0,0);return{setMask:function(wt){ct!==wt&&!k&&(i.colorMask(wt,wt,wt,wt),ct=wt)},setLocked:function(wt){k=wt},setClear:function(wt,Rt,Vt,Jt,ce){ce===!0&&(wt*=Jt,Rt*=Jt,Vt*=Jt),St.set(wt,Rt,Vt,Jt),_t.equals(St)===!1&&(i.clearColor(wt,Rt,Vt,Jt),_t.copy(St))},reset:function(){k=!1,ct=null,_t.set(-1,0,0,0)}}}function n(){let k=!1,St=!1,ct=null,_t=null,wt=null;return{setReversed:function(Rt){if(St!==Rt){const Vt=t.get("EXT_clip_control");St?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT);const Jt=wt;wt=null,this.setClear(Jt)}St=Rt},getReversed:function(){return St},setTest:function(Rt){Rt?V(i.DEPTH_TEST):q(i.DEPTH_TEST)},setMask:function(Rt){ct!==Rt&&!k&&(i.depthMask(Rt),ct=Rt)},setFunc:function(Rt){if(St&&(Rt=Wf[Rt]),_t!==Rt){switch(Rt){case 0:i.depthFunc(i.NEVER);break;case 1:i.depthFunc(i.ALWAYS);break;case 2:i.depthFunc(i.LESS);break;case 3:i.depthFunc(i.LEQUAL);break;case 4:i.depthFunc(i.EQUAL);break;case 5:i.depthFunc(i.GEQUAL);break;case 6:i.depthFunc(i.GREATER);break;case 7:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_t=Rt}},setLocked:function(Rt){k=Rt},setClear:function(Rt){wt!==Rt&&(St&&(Rt=1-Rt),i.clearDepth(Rt),wt=Rt)},reset:function(){k=!1,ct=null,_t=null,wt=null,St=!1}}}function r(){let k=!1,St=null,ct=null,_t=null,wt=null,Rt=null,Vt=null,Jt=null,ce=null;return{setTest:function(Yt){k||(Yt?V(i.STENCIL_TEST):q(i.STENCIL_TEST))},setMask:function(Yt){St!==Yt&&!k&&(i.stencilMask(Yt),St=Yt)},setFunc:function(Yt,he,Ce){(ct!==Yt||_t!==he||wt!==Ce)&&(i.stencilFunc(Yt,he,Ce),ct=Yt,_t=he,wt=Ce)},setOp:function(Yt,he,Ce){(Rt!==Yt||Vt!==he||Jt!==Ce)&&(i.stencilOp(Yt,he,Ce),Rt=Yt,Vt=he,Jt=Ce)},setLocked:function(Yt){k=Yt},setClear:function(Yt){ce!==Yt&&(i.clearStencil(Yt),ce=Yt)},reset:function(){k=!1,St=null,ct=null,_t=null,wt=null,Rt=null,Vt=null,Jt=null,ce=null}}}const s=new e,o=new n,a=new r,c=new WeakMap,h=new WeakMap;let p={},f={},l=new WeakMap,m=[],g=null,_=!1,d=null,u=null,S=null,y=null,M=null,C=null,R=null,T=new jt(0,0,0),w=0,E=!1,x=null,b=null,L=null,D=null,I=null;const G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,F=0;const B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(B)[1]),O=F>=1):B.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),O=F>=2);let W=null,J={};const at=i.getParameter(i.SCISSOR_BOX),gt=i.getParameter(i.VIEWPORT),Mt=new fe().fromArray(at),X=new fe().fromArray(gt);function it(k,St,ct,_t){const wt=new Uint8Array(4),Rt=i.createTexture();i.bindTexture(k,Rt),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Vt=0;Vt<ct;Vt++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(St,0,i.RGBA,1,1,_t,0,i.RGBA,i.UNSIGNED_BYTE,wt):i.texImage2D(St+Vt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,wt);return Rt}const ut={};ut[i.TEXTURE_2D]=it(i.TEXTURE_2D,i.TEXTURE_2D,1),ut[i.TEXTURE_CUBE_MAP]=it(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ut[i.TEXTURE_2D_ARRAY]=it(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ut[i.TEXTURE_3D]=it(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),V(i.DEPTH_TEST),o.setFunc(3),vt(!1),xt(1),V(i.CULL_FACE),U(0);function V(k){p[k]!==!0&&(i.enable(k),p[k]=!0)}function q(k){p[k]!==!1&&(i.disable(k),p[k]=!1)}function nt(k,St){return f[k]!==St?(i.bindFramebuffer(k,St),f[k]=St,k===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=St),k===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=St),!0):!1}function z(k,St){let ct=m,_t=!1;if(k){ct=l.get(St),ct===void 0&&(ct=[],l.set(St,ct));const wt=k.textures;if(ct.length!==wt.length||ct[0]!==i.COLOR_ATTACHMENT0){for(let Rt=0,Vt=wt.length;Rt<Vt;Rt++)ct[Rt]=i.COLOR_ATTACHMENT0+Rt;ct.length=wt.length,_t=!0}}else ct[0]!==i.BACK&&(ct[0]=i.BACK,_t=!0);_t&&i.drawBuffers(ct)}function rt(k){return g!==k?(i.useProgram(k),g=k,!0):!1}const tt={100:i.FUNC_ADD,101:i.FUNC_SUBTRACT,102:i.FUNC_REVERSE_SUBTRACT};tt[103]=i.MIN,tt[104]=i.MAX;const et={200:i.ZERO,201:i.ONE,202:i.SRC_COLOR,204:i.SRC_ALPHA,210:i.SRC_ALPHA_SATURATE,208:i.DST_COLOR,206:i.DST_ALPHA,203:i.ONE_MINUS_SRC_COLOR,205:i.ONE_MINUS_SRC_ALPHA,209:i.ONE_MINUS_DST_COLOR,207:i.ONE_MINUS_DST_ALPHA,211:i.CONSTANT_COLOR,212:i.ONE_MINUS_CONSTANT_COLOR,213:i.CONSTANT_ALPHA,214:i.ONE_MINUS_CONSTANT_ALPHA};function U(k,St,ct,_t,wt,Rt,Vt,Jt,ce,Yt){if(k===0){_===!0&&(q(i.BLEND),_=!1);return}if(_===!1&&(V(i.BLEND),_=!0),k!==5){if(k!==d||Yt!==E){if((u!==100||M!==100)&&(i.blendEquation(i.FUNC_ADD),u=100,M=100),Yt)switch(k){case 1:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFunc(i.ONE,i.ONE);break;case 3:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case 4:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case 1:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case 3:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case 4:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}S=null,y=null,C=null,R=null,T.set(0,0,0),w=0,d=k,E=Yt}return}wt=wt||St,Rt=Rt||ct,Vt=Vt||_t,(St!==u||wt!==M)&&(i.blendEquationSeparate(tt[St],tt[wt]),u=St,M=wt),(ct!==S||_t!==y||Rt!==C||Vt!==R)&&(i.blendFuncSeparate(et[ct],et[_t],et[Rt],et[Vt]),S=ct,y=_t,C=Rt,R=Vt),(Jt.equals(T)===!1||ce!==w)&&(i.blendColor(Jt.r,Jt.g,Jt.b,ce),T.copy(Jt),w=ce),d=k,E=!1}function yt(k,St){k.side===2?q(i.CULL_FACE):V(i.CULL_FACE);let ct=k.side===1;St&&(ct=!ct),vt(ct),k.blending===1&&k.transparent===!1?U(0):U(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),s.setMask(k.colorWrite);const _t=k.stencilWrite;a.setTest(_t),_t&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),ft(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?V(i.SAMPLE_ALPHA_TO_COVERAGE):q(i.SAMPLE_ALPHA_TO_COVERAGE)}function vt(k){x!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),x=k)}function xt(k){k!==0?(V(i.CULL_FACE),k!==b&&(k===1?i.cullFace(i.BACK):k===2?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):q(i.CULL_FACE),b=k}function j(k){k!==L&&(O&&i.lineWidth(k),L=k)}function ft(k,St,ct){k?(V(i.POLYGON_OFFSET_FILL),(D!==St||I!==ct)&&(i.polygonOffset(St,ct),D=St,I=ct)):q(i.POLYGON_OFFSET_FILL)}function Q(k){k?V(i.SCISSOR_TEST):q(i.SCISSOR_TEST)}function A(k){k===void 0&&(k=i.TEXTURE0+G-1),W!==k&&(i.activeTexture(k),W=k)}function v(k,St,ct){ct===void 0&&(W===null?ct=i.TEXTURE0+G-1:ct=W);let _t=J[ct];_t===void 0&&(_t={type:void 0,texture:void 0},J[ct]=_t),(_t.type!==k||_t.texture!==St)&&(W!==ct&&(i.activeTexture(ct),W=ct),i.bindTexture(k,St||ut[k]),_t.type=k,_t.texture=St)}function N(){const k=J[W];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function Y(){try{i.compressedTexImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function H(){try{i.compressedTexImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function K(){try{i.texSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function mt(){try{i.texSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function dt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ht(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function bt(){try{i.texStorage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function pt(){try{i.texStorage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Et(){try{i.texImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Pt(){try{i.texImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Dt(k){Mt.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),Mt.copy(k))}function At(k){X.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),X.copy(k))}function zt(k,St){let ct=h.get(St);ct===void 0&&(ct=new WeakMap,h.set(St,ct));let _t=ct.get(k);_t===void 0&&(_t=i.getUniformBlockIndex(St,k.name),ct.set(k,_t))}function It(k,St){const _t=h.get(St).get(k);c.get(St)!==_t&&(i.uniformBlockBinding(St,_t,k.__bindingPointIndex),c.set(St,_t))}function Wt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),p={},W=null,J={},f={},l=new WeakMap,m=[],g=null,_=!1,d=null,u=null,S=null,y=null,M=null,C=null,R=null,T=new jt(0,0,0),w=0,E=!1,x=null,b=null,L=null,D=null,I=null,Mt.set(0,0,i.canvas.width,i.canvas.height),X.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:V,disable:q,bindFramebuffer:nt,drawBuffers:z,useProgram:rt,setBlending:U,setMaterial:yt,setFlipSided:vt,setCullFace:xt,setLineWidth:j,setPolygonOffset:ft,setScissorTest:Q,activeTexture:A,bindTexture:v,unbindTexture:N,compressedTexImage2D:Y,compressedTexImage3D:H,texImage2D:Et,texImage3D:Pt,updateUBOMapping:zt,uniformBlockBinding:It,texStorage2D:bt,texStorage3D:pt,texSubImage2D:K,texSubImage3D:mt,compressedTexSubImage2D:dt,compressedTexSubImage3D:ht,scissor:Dt,viewport:At,reset:Wt}}function Xa(i,t,e,n){const r=qf(n);switch(e){case 1021:return i*t;case 1024:return i*t;case 1025:return i*t*2;case 1028:return i*t/r.components*r.byteLength;case 1029:return i*t/r.components*r.byteLength;case 1030:return i*t*2/r.components*r.byteLength;case 1031:return i*t*2/r.components*r.byteLength;case 1022:return i*t*3/r.components*r.byteLength;case 1023:return i*t*4/r.components*r.byteLength;case 1033:return i*t*4/r.components*r.byteLength;case 33776:case 33777:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(i,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(i,8)*Math.max(t,8)/2;case 36196:case 37492:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case 37496:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(i/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(i/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function qf(i){switch(i){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Yf(i,t,e,n,r,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new ee,p=new WeakMap;let f;const l=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,v){return m?new OffscreenCanvas(A,v):Or("canvas")}function _(A,v,N){let Y=1;const H=Q(A);if((H.width>N||H.height>N)&&(Y=N/Math.max(H.width,H.height)),Y<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const K=Math.floor(Y*H.width),mt=Math.floor(Y*H.height);f===void 0&&(f=g(K,mt));const dt=v?g(K,mt):f;return dt.width=K,dt.height=mt,dt.getContext("2d").drawImage(A,0,0,K,mt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+H.width+"x"+H.height+") to ("+K+"x"+mt+")."),dt}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+H.width+"x"+H.height+")."),A;return A}function d(A){return A.generateMipmaps}function u(A){i.generateMipmap(A)}function S(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(A,v,N,Y,H=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let K=v;if(v===i.RED&&(N===i.FLOAT&&(K=i.R32F),N===i.HALF_FLOAT&&(K=i.R16F),N===i.UNSIGNED_BYTE&&(K=i.R8)),v===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&(K=i.R8UI),N===i.UNSIGNED_SHORT&&(K=i.R16UI),N===i.UNSIGNED_INT&&(K=i.R32UI),N===i.BYTE&&(K=i.R8I),N===i.SHORT&&(K=i.R16I),N===i.INT&&(K=i.R32I)),v===i.RG&&(N===i.FLOAT&&(K=i.RG32F),N===i.HALF_FLOAT&&(K=i.RG16F),N===i.UNSIGNED_BYTE&&(K=i.RG8)),v===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&(K=i.RG8UI),N===i.UNSIGNED_SHORT&&(K=i.RG16UI),N===i.UNSIGNED_INT&&(K=i.RG32UI),N===i.BYTE&&(K=i.RG8I),N===i.SHORT&&(K=i.RG16I),N===i.INT&&(K=i.RG32I)),v===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&(K=i.RGB8UI),N===i.UNSIGNED_SHORT&&(K=i.RGB16UI),N===i.UNSIGNED_INT&&(K=i.RGB32UI),N===i.BYTE&&(K=i.RGB8I),N===i.SHORT&&(K=i.RGB16I),N===i.INT&&(K=i.RGB32I)),v===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),N===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),N===i.UNSIGNED_INT&&(K=i.RGBA32UI),N===i.BYTE&&(K=i.RGBA8I),N===i.SHORT&&(K=i.RGBA16I),N===i.INT&&(K=i.RGBA32I)),v===i.RGB&&N===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),v===i.RGBA){const mt=H?zr:Zt.getTransfer(Y);N===i.FLOAT&&(K=i.RGBA32F),N===i.HALF_FLOAT&&(K=i.RGBA16F),N===i.UNSIGNED_BYTE&&(K=mt===ie?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function M(A,v){let N;return A?v===null||v===1014||v===1020?N=i.DEPTH24_STENCIL8:v===1015?N=i.DEPTH32F_STENCIL8:v===1012&&(N=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===1014||v===1020?N=i.DEPTH_COMPONENT24:v===1015?N=i.DEPTH_COMPONENT32F:v===1012&&(N=i.DEPTH_COMPONENT16),N}function C(A,v){return d(A)===!0||A.isFramebufferTexture&&A.minFilter!==1003&&A.minFilter!==1006?Math.log2(Math.max(v.width,v.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?v.mipmaps.length:1}function R(A){const v=A.target;v.removeEventListener("dispose",R),w(v),v.isVideoTexture&&p.delete(v)}function T(A){const v=A.target;v.removeEventListener("dispose",T),x(v)}function w(A){const v=n.get(A);if(v.__webglInit===void 0)return;const N=A.source,Y=l.get(N);if(Y){const H=Y[v.__cacheKey];H.usedTimes--,H.usedTimes===0&&E(A),Object.keys(Y).length===0&&l.delete(N)}n.remove(A)}function E(A){const v=n.get(A);i.deleteTexture(v.__webglTexture);const N=A.source,Y=l.get(N);delete Y[v.__cacheKey],o.memory.textures--}function x(A){const v=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(v.__webglFramebuffer[Y]))for(let H=0;H<v.__webglFramebuffer[Y].length;H++)i.deleteFramebuffer(v.__webglFramebuffer[Y][H]);else i.deleteFramebuffer(v.__webglFramebuffer[Y]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[Y])}else{if(Array.isArray(v.__webglFramebuffer))for(let Y=0;Y<v.__webglFramebuffer.length;Y++)i.deleteFramebuffer(v.__webglFramebuffer[Y]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let Y=0;Y<v.__webglColorRenderbuffer.length;Y++)v.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[Y]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const N=A.textures;for(let Y=0,H=N.length;Y<H;Y++){const K=n.get(N[Y]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),o.memory.textures--),n.remove(N[Y])}n.remove(A)}let b=0;function L(){b=0}function D(){const A=b;return A>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+r.maxTextures),b+=1,A}function I(A){const v=[];return v.push(A.wrapS),v.push(A.wrapT),v.push(A.wrapR||0),v.push(A.magFilter),v.push(A.minFilter),v.push(A.anisotropy),v.push(A.internalFormat),v.push(A.format),v.push(A.type),v.push(A.generateMipmaps),v.push(A.premultiplyAlpha),v.push(A.flipY),v.push(A.unpackAlignment),v.push(A.colorSpace),v.join()}function G(A,v){const N=n.get(A);if(A.isVideoTexture&&j(A),A.isRenderTargetTexture===!1&&A.version>0&&N.__version!==A.version){const Y=A.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(N,A,v);return}}e.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+v)}function O(A,v){const N=n.get(A);if(A.version>0&&N.__version!==A.version){X(N,A,v);return}e.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+v)}function F(A,v){const N=n.get(A);if(A.version>0&&N.__version!==A.version){X(N,A,v);return}e.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+v)}function B(A,v){const N=n.get(A);if(A.version>0&&N.__version!==A.version){it(N,A,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+v)}const W={1e3:i.REPEAT,1001:i.CLAMP_TO_EDGE,1002:i.MIRRORED_REPEAT},J={1003:i.NEAREST,1004:i.NEAREST_MIPMAP_NEAREST,1005:i.NEAREST_MIPMAP_LINEAR,1006:i.LINEAR,1007:i.LINEAR_MIPMAP_NEAREST,1008:i.LINEAR_MIPMAP_LINEAR},at={512:i.NEVER,519:i.ALWAYS,513:i.LESS,515:i.LEQUAL,514:i.EQUAL,518:i.GEQUAL,516:i.GREATER,517:i.NOTEQUAL};function gt(A,v){if(v.type===1015&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===1006||v.magFilter===1007||v.magFilter===1005||v.magFilter===1008||v.minFilter===1006||v.minFilter===1007||v.minFilter===1005||v.minFilter===1008)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,W[v.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,W[v.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,W[v.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,J[v.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,J[v.minFilter]),v.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,at[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===1003||v.minFilter!==1005&&v.minFilter!==1008||v.type===1015&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){const N=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,r.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Mt(A,v){let N=!1;A.__webglInit===void 0&&(A.__webglInit=!0,v.addEventListener("dispose",R));const Y=v.source;let H=l.get(Y);H===void 0&&(H={},l.set(Y,H));const K=I(v);if(K!==A.__cacheKey){H[K]===void 0&&(H[K]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,N=!0),H[K].usedTimes++;const mt=H[A.__cacheKey];mt!==void 0&&(H[A.__cacheKey].usedTimes--,mt.usedTimes===0&&E(v)),A.__cacheKey=K,A.__webglTexture=H[K].texture}return N}function X(A,v,N){let Y=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(Y=i.TEXTURE_3D);const H=Mt(A,v),K=v.source;e.bindTexture(Y,A.__webglTexture,i.TEXTURE0+N);const mt=n.get(K);if(K.version!==mt.__version||H===!0){e.activeTexture(i.TEXTURE0+N);const dt=Zt.getPrimaries(Zt.workingColorSpace),ht=v.colorSpace===""?null:Zt.getPrimaries(v.colorSpace),bt=v.colorSpace===""||dt===ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);let pt=_(v.image,!1,r.maxTextureSize);pt=ft(v,pt);const Et=s.convert(v.format,v.colorSpace),Pt=s.convert(v.type);let Dt=y(v.internalFormat,Et,Pt,v.colorSpace,v.isVideoTexture);gt(Y,v);let At;const zt=v.mipmaps,It=v.isVideoTexture!==!0,Wt=mt.__version===void 0||H===!0,k=K.dataReady,St=C(v,pt);if(v.isDepthTexture)Dt=M(v.format===1027,v.type),Wt&&(It?e.texStorage2D(i.TEXTURE_2D,1,Dt,pt.width,pt.height):e.texImage2D(i.TEXTURE_2D,0,Dt,pt.width,pt.height,0,Et,Pt,null));else if(v.isDataTexture)if(zt.length>0){It&&Wt&&e.texStorage2D(i.TEXTURE_2D,St,Dt,zt[0].width,zt[0].height);for(let ct=0,_t=zt.length;ct<_t;ct++)At=zt[ct],It?k&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,At.width,At.height,Et,Pt,At.data):e.texImage2D(i.TEXTURE_2D,ct,Dt,At.width,At.height,0,Et,Pt,At.data);v.generateMipmaps=!1}else It?(Wt&&e.texStorage2D(i.TEXTURE_2D,St,Dt,pt.width,pt.height),k&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,pt.width,pt.height,Et,Pt,pt.data)):e.texImage2D(i.TEXTURE_2D,0,Dt,pt.width,pt.height,0,Et,Pt,pt.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){It&&Wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,St,Dt,zt[0].width,zt[0].height,pt.depth);for(let ct=0,_t=zt.length;ct<_t;ct++)if(At=zt[ct],v.format!==1023)if(Et!==null)if(It){if(k)if(v.layerUpdates.size>0){const wt=Xa(At.width,At.height,v.format,v.type);for(const Rt of v.layerUpdates){const Vt=At.data.subarray(Rt*wt/At.data.BYTES_PER_ELEMENT,(Rt+1)*wt/At.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,Rt,At.width,At.height,1,Et,Vt)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,At.width,At.height,pt.depth,Et,At.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ct,Dt,At.width,At.height,pt.depth,0,At.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else It?k&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,At.width,At.height,pt.depth,Et,Pt,At.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ct,Dt,At.width,At.height,pt.depth,0,Et,Pt,At.data)}else{It&&Wt&&e.texStorage2D(i.TEXTURE_2D,St,Dt,zt[0].width,zt[0].height);for(let ct=0,_t=zt.length;ct<_t;ct++)At=zt[ct],v.format!==1023?Et!==null?It?k&&e.compressedTexSubImage2D(i.TEXTURE_2D,ct,0,0,At.width,At.height,Et,At.data):e.compressedTexImage2D(i.TEXTURE_2D,ct,Dt,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):It?k&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,At.width,At.height,Et,Pt,At.data):e.texImage2D(i.TEXTURE_2D,ct,Dt,At.width,At.height,0,Et,Pt,At.data)}else if(v.isDataArrayTexture)if(It){if(Wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,St,Dt,pt.width,pt.height,pt.depth),k)if(v.layerUpdates.size>0){const ct=Xa(pt.width,pt.height,v.format,v.type);for(const _t of v.layerUpdates){const wt=pt.data.subarray(_t*ct/pt.data.BYTES_PER_ELEMENT,(_t+1)*ct/pt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,_t,pt.width,pt.height,1,Et,Pt,wt)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,pt.width,pt.height,pt.depth,Et,Pt,pt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Dt,pt.width,pt.height,pt.depth,0,Et,Pt,pt.data);else if(v.isData3DTexture)It?(Wt&&e.texStorage3D(i.TEXTURE_3D,St,Dt,pt.width,pt.height,pt.depth),k&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,pt.width,pt.height,pt.depth,Et,Pt,pt.data)):e.texImage3D(i.TEXTURE_3D,0,Dt,pt.width,pt.height,pt.depth,0,Et,Pt,pt.data);else if(v.isFramebufferTexture){if(Wt)if(It)e.texStorage2D(i.TEXTURE_2D,St,Dt,pt.width,pt.height);else{let ct=pt.width,_t=pt.height;for(let wt=0;wt<St;wt++)e.texImage2D(i.TEXTURE_2D,wt,Dt,ct,_t,0,Et,Pt,null),ct>>=1,_t>>=1}}else if(zt.length>0){if(It&&Wt){const ct=Q(zt[0]);e.texStorage2D(i.TEXTURE_2D,St,Dt,ct.width,ct.height)}for(let ct=0,_t=zt.length;ct<_t;ct++)At=zt[ct],It?k&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,Et,Pt,At):e.texImage2D(i.TEXTURE_2D,ct,Dt,Et,Pt,At);v.generateMipmaps=!1}else if(It){if(Wt){const ct=Q(pt);e.texStorage2D(i.TEXTURE_2D,St,Dt,ct.width,ct.height)}k&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Et,Pt,pt)}else e.texImage2D(i.TEXTURE_2D,0,Dt,Et,Pt,pt);d(v)&&u(Y),mt.__version=K.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function it(A,v,N){if(v.image.length!==6)return;const Y=Mt(A,v),H=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+N);const K=n.get(H);if(H.version!==K.__version||Y===!0){e.activeTexture(i.TEXTURE0+N);const mt=Zt.getPrimaries(Zt.workingColorSpace),dt=v.colorSpace===""?null:Zt.getPrimaries(v.colorSpace),ht=v.colorSpace===""||mt===dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);const bt=v.isCompressedTexture||v.image[0].isCompressedTexture,pt=v.image[0]&&v.image[0].isDataTexture,Et=[];for(let _t=0;_t<6;_t++)!bt&&!pt?Et[_t]=_(v.image[_t],!0,r.maxCubemapSize):Et[_t]=pt?v.image[_t].image:v.image[_t],Et[_t]=ft(v,Et[_t]);const Pt=Et[0],Dt=s.convert(v.format,v.colorSpace),At=s.convert(v.type),zt=y(v.internalFormat,Dt,At,v.colorSpace),It=v.isVideoTexture!==!0,Wt=K.__version===void 0||Y===!0,k=H.dataReady;let St=C(v,Pt);gt(i.TEXTURE_CUBE_MAP,v);let ct;if(bt){It&&Wt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,St,zt,Pt.width,Pt.height);for(let _t=0;_t<6;_t++){ct=Et[_t].mipmaps;for(let wt=0;wt<ct.length;wt++){const Rt=ct[wt];v.format!==1023?Dt!==null?It?k&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,wt,0,0,Rt.width,Rt.height,Dt,Rt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,wt,zt,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):It?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,wt,0,0,Rt.width,Rt.height,Dt,At,Rt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,wt,zt,Rt.width,Rt.height,0,Dt,At,Rt.data)}}}else{if(ct=v.mipmaps,It&&Wt){ct.length>0&&St++;const _t=Q(Et[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,St,zt,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(pt){It?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,Et[_t].width,Et[_t].height,Dt,At,Et[_t].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,zt,Et[_t].width,Et[_t].height,0,Dt,At,Et[_t].data);for(let wt=0;wt<ct.length;wt++){const Vt=ct[wt].image[_t].image;It?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,wt+1,0,0,Vt.width,Vt.height,Dt,At,Vt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,wt+1,zt,Vt.width,Vt.height,0,Dt,At,Vt.data)}}else{It?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,Dt,At,Et[_t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,zt,Dt,At,Et[_t]);for(let wt=0;wt<ct.length;wt++){const Rt=ct[wt];It?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,wt+1,0,0,Dt,At,Rt.image[_t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,wt+1,zt,Dt,At,Rt.image[_t])}}}d(v)&&u(i.TEXTURE_CUBE_MAP),K.__version=H.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function ut(A,v,N,Y,H,K){const mt=s.convert(N.format,N.colorSpace),dt=s.convert(N.type),ht=y(N.internalFormat,mt,dt,N.colorSpace),bt=n.get(v),pt=n.get(N);if(pt.__renderTarget=v,!bt.__hasExternalTextures){const Et=Math.max(1,v.width>>K),Pt=Math.max(1,v.height>>K);H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?e.texImage3D(H,K,ht,Et,Pt,v.depth,0,mt,dt,null):e.texImage2D(H,K,ht,Et,Pt,0,mt,dt,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),xt(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,H,pt.__webglTexture,0,vt(v)):(H===i.TEXTURE_2D||H>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&H<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,H,pt.__webglTexture,K),e.bindFramebuffer(i.FRAMEBUFFER,null)}function V(A,v,N){if(i.bindRenderbuffer(i.RENDERBUFFER,A),v.depthBuffer){const Y=v.depthTexture,H=Y&&Y.isDepthTexture?Y.type:null,K=M(v.stencilBuffer,H),mt=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=vt(v);xt(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,dt,K,v.width,v.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,dt,K,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,K,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,mt,i.RENDERBUFFER,A)}else{const Y=v.textures;for(let H=0;H<Y.length;H++){const K=Y[H],mt=s.convert(K.format,K.colorSpace),dt=s.convert(K.type),ht=y(K.internalFormat,mt,dt,K.colorSpace),bt=vt(v);N&&xt(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,bt,ht,v.width,v.height):xt(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,bt,ht,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,ht,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function q(A,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Y=n.get(v.depthTexture);Y.__renderTarget=v,(!Y.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),G(v.depthTexture,0);const H=Y.__webglTexture,K=vt(v);if(v.depthTexture.format===1026)xt(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,H,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,H,0);else if(v.depthTexture.format===1027)xt(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,H,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,H,0);else throw new Error("Unknown depthTexture format")}function nt(A){const v=n.get(A),N=A.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==A.depthTexture){const Y=A.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),Y){const H=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,Y.removeEventListener("dispose",H)};Y.addEventListener("dispose",H),v.__depthDisposeCallback=H}v.__boundDepthTexture=Y}if(A.depthTexture&&!v.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");q(v.__webglFramebuffer,A)}else if(N){v.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[Y]),v.__webglDepthbuffer[Y]===void 0)v.__webglDepthbuffer[Y]=i.createRenderbuffer(),V(v.__webglDepthbuffer[Y],A,!1);else{const H=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=v.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,H,i.RENDERBUFFER,K)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),V(v.__webglDepthbuffer,A,!1);else{const Y=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,H=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,H),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,H)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function z(A,v,N){const Y=n.get(A);v!==void 0&&ut(Y.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&nt(A)}function rt(A){const v=A.texture,N=n.get(A),Y=n.get(v);A.addEventListener("dispose",T);const H=A.textures,K=A.isWebGLCubeRenderTarget===!0,mt=H.length>1;if(mt||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=v.version,o.memory.textures++),K){N.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(v.mipmaps&&v.mipmaps.length>0){N.__webglFramebuffer[dt]=[];for(let ht=0;ht<v.mipmaps.length;ht++)N.__webglFramebuffer[dt][ht]=i.createFramebuffer()}else N.__webglFramebuffer[dt]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){N.__webglFramebuffer=[];for(let dt=0;dt<v.mipmaps.length;dt++)N.__webglFramebuffer[dt]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(mt)for(let dt=0,ht=H.length;dt<ht;dt++){const bt=n.get(H[dt]);bt.__webglTexture===void 0&&(bt.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&xt(A)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let dt=0;dt<H.length;dt++){const ht=H[dt];N.__webglColorRenderbuffer[dt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[dt]);const bt=s.convert(ht.format,ht.colorSpace),pt=s.convert(ht.type),Et=y(ht.internalFormat,bt,pt,ht.colorSpace,A.isXRRenderTarget===!0),Pt=vt(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt,Et,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,N.__webglColorRenderbuffer[dt])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),V(N.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),gt(i.TEXTURE_CUBE_MAP,v);for(let dt=0;dt<6;dt++)if(v.mipmaps&&v.mipmaps.length>0)for(let ht=0;ht<v.mipmaps.length;ht++)ut(N.__webglFramebuffer[dt][ht],A,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,ht);else ut(N.__webglFramebuffer[dt],A,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);d(v)&&u(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(mt){for(let dt=0,ht=H.length;dt<ht;dt++){const bt=H[dt],pt=n.get(bt);e.bindTexture(i.TEXTURE_2D,pt.__webglTexture),gt(i.TEXTURE_2D,bt),ut(N.__webglFramebuffer,A,bt,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,0),d(bt)&&u(i.TEXTURE_2D)}e.unbindTexture()}else{let dt=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(dt=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(dt,Y.__webglTexture),gt(dt,v),v.mipmaps&&v.mipmaps.length>0)for(let ht=0;ht<v.mipmaps.length;ht++)ut(N.__webglFramebuffer[ht],A,v,i.COLOR_ATTACHMENT0,dt,ht);else ut(N.__webglFramebuffer,A,v,i.COLOR_ATTACHMENT0,dt,0);d(v)&&u(dt),e.unbindTexture()}A.depthBuffer&&nt(A)}function tt(A){const v=A.textures;for(let N=0,Y=v.length;N<Y;N++){const H=v[N];if(d(H)){const K=S(A),mt=n.get(H).__webglTexture;e.bindTexture(K,mt),u(K),e.unbindTexture()}}}const et=[],U=[];function yt(A){if(A.samples>0){if(xt(A)===!1){const v=A.textures,N=A.width,Y=A.height;let H=i.COLOR_BUFFER_BIT;const K=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=n.get(A),dt=v.length>1;if(dt)for(let ht=0;ht<v.length;ht++)e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,mt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let ht=0;ht<v.length;ht++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(H|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(H|=i.STENCIL_BUFFER_BIT)),dt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,mt.__webglColorRenderbuffer[ht]);const bt=n.get(v[ht]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,bt,0)}i.blitFramebuffer(0,0,N,Y,0,0,N,Y,H,i.NEAREST),c===!0&&(et.length=0,U.length=0,et.push(i.COLOR_ATTACHMENT0+ht),A.depthBuffer&&A.resolveDepthBuffer===!1&&(et.push(K),U.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,U)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,et))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),dt)for(let ht=0;ht<v.length;ht++){e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,mt.__webglColorRenderbuffer[ht]);const bt=n.get(v[ht]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,bt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){const v=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function vt(A){return Math.min(r.maxSamples,A.samples)}function xt(A){const v=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function j(A){const v=o.render.frame;p.get(A)!==v&&(p.set(A,v),A.update())}function ft(A,v){const N=A.colorSpace,Y=A.format,H=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||N!==Ci&&N!==""&&(Zt.getTransfer(N)===ie?(Y!==1023||H!==1009)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),v}function Q(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(h.width=A.naturalWidth||A.width,h.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(h.width=A.displayWidth,h.height=A.displayHeight):(h.width=A.width,h.height=A.height),h}this.allocateTextureUnit=D,this.resetTextureUnits=L,this.setTexture2D=G,this.setTexture2DArray=O,this.setTexture3D=F,this.setTextureCube=B,this.rebindTextures=z,this.setupRenderTarget=rt,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=nt,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=xt}function $f(i,t){function e(n,r=""){let s;const o=Zt.getTransfer(r);if(n===1009)return i.UNSIGNED_BYTE;if(n===1017)return i.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return i.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===1010)return i.BYTE;if(n===1011)return i.SHORT;if(n===1012)return i.UNSIGNED_SHORT;if(n===1013)return i.INT;if(n===1014)return i.UNSIGNED_INT;if(n===1015)return i.FLOAT;if(n===1016)return i.HALF_FLOAT;if(n===1021)return i.ALPHA;if(n===1022)return i.RGB;if(n===1023)return i.RGBA;if(n===1024)return i.LUMINANCE;if(n===1025)return i.LUMINANCE_ALPHA;if(n===1026)return i.DEPTH_COMPONENT;if(n===1027)return i.DEPTH_STENCIL;if(n===1028)return i.RED;if(n===1029)return i.RED_INTEGER;if(n===1030)return i.RG;if(n===1031)return i.RG_INTEGER;if(n===1033)return i.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779)if(o===ie)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===33776)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===33776)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===35840||n===35841||n===35842||n===35843)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===35840)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===36196||n===37492||n===37496)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===36196||n===37492)return o===ie?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===37496)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===37808)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===36492||n===36494||n===36495)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===36492)return o===ie?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===36283||n===36284||n===36285||n===36286)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===36492)return s.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===1020?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class Zf extends Je{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class yi extends Te{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Kf={type:"move"};class gs{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new lt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new lt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new lt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new lt),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,o=null;const a=this._targetRay,c=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(const _ of t.hand.values()){const d=e.getJointPose(_,n),u=this._getHandJoint(h,_);d!==null&&(u.matrix.fromArray(d.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=d.radius),u.visible=d!==null}const p=h.joints["index-finger-tip"],f=h.joints["thumb-tip"],l=p.position.distanceTo(f.position),m=.02,g=.005;h.inputState.pinching&&l>m+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&l<=m-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Kf)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new yi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const jf=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Jf=`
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

}`;class Qf{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const r=new Ie,s=t.properties.get(r);s.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new zn({vertexShader:jf,fragmentShader:Jf,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new en(new Vr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class td extends Pi{constructor(t,e){super();const n=this;let r=null,s=1,o=null,a="local-floor",c=1,h=null,p=null,f=null,l=null,m=null,g=null;const _=new Qf,d=e.getContextAttributes();let u=null,S=null;const y=[],M=[],C=new ee;let R=null;const T=new Je;T.viewport=new fe;const w=new Je;w.viewport=new fe;const E=[T,w],x=new Zf;let b=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let it=y[X];return it===void 0&&(it=new gs,y[X]=it),it.getTargetRaySpace()},this.getControllerGrip=function(X){let it=y[X];return it===void 0&&(it=new gs,y[X]=it),it.getGripSpace()},this.getHand=function(X){let it=y[X];return it===void 0&&(it=new gs,y[X]=it),it.getHandSpace()};function D(X){const it=M.indexOf(X.inputSource);if(it===-1)return;const ut=y[it];ut!==void 0&&(ut.update(X.inputSource,X.frame,h||o),ut.dispatchEvent({type:X.type,data:X.inputSource}))}function I(){r.removeEventListener("select",D),r.removeEventListener("selectstart",D),r.removeEventListener("selectend",D),r.removeEventListener("squeeze",D),r.removeEventListener("squeezestart",D),r.removeEventListener("squeezeend",D),r.removeEventListener("end",I),r.removeEventListener("inputsourceschange",G);for(let X=0;X<y.length;X++){const it=M[X];it!==null&&(M[X]=null,y[X].disconnect(it))}b=null,L=null,_.reset(),t.setRenderTarget(u),m=null,l=null,f=null,r=null,S=null,Mt.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(X){h=X},this.getBaseLayer=function(){return l!==null?l:m},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(X){if(r=X,r!==null){if(u=t.getRenderTarget(),r.addEventListener("select",D),r.addEventListener("selectstart",D),r.addEventListener("selectend",D),r.addEventListener("squeeze",D),r.addEventListener("squeezestart",D),r.addEventListener("squeezeend",D),r.addEventListener("end",I),r.addEventListener("inputsourceschange",G),d.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(C),r.renderState.layers===void 0){const it={antialias:d.antialias,alpha:!0,depth:d.depth,stencil:d.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,e,it),r.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),S=new ei(m.framebufferWidth,m.framebufferHeight,{format:1023,type:1009,colorSpace:t.outputColorSpace,stencilBuffer:d.stencil})}else{let it=null,ut=null,V=null;d.depth&&(V=d.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,it=d.stencil?1027:1026,ut=d.stencil?1020:1014);const q={colorFormat:e.RGBA8,depthFormat:V,scaleFactor:s};f=new XRWebGLBinding(r,e),l=f.createProjectionLayer(q),r.updateRenderState({layers:[l]}),t.setPixelRatio(1),t.setSize(l.textureWidth,l.textureHeight,!1),S=new ei(l.textureWidth,l.textureHeight,{format:1023,type:1009,depthTexture:new To(l.textureWidth,l.textureHeight,ut,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:d.stencil,colorSpace:t.outputColorSpace,samples:d.antialias?4:0,resolveDepthBuffer:l.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),h=null,o=await r.requestReferenceSpace(a),Mt.setContext(r),Mt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function G(X){for(let it=0;it<X.removed.length;it++){const ut=X.removed[it],V=M.indexOf(ut);V>=0&&(M[V]=null,y[V].disconnect(ut))}for(let it=0;it<X.added.length;it++){const ut=X.added[it];let V=M.indexOf(ut);if(V===-1){for(let nt=0;nt<y.length;nt++)if(nt>=M.length){M.push(ut),V=nt;break}else if(M[nt]===null){M[nt]=ut,V=nt;break}if(V===-1)break}const q=y[V];q&&q.connect(ut)}}const O=new lt,F=new lt;function B(X,it,ut){O.setFromMatrixPosition(it.matrixWorld),F.setFromMatrixPosition(ut.matrixWorld);const V=O.distanceTo(F),q=it.projectionMatrix.elements,nt=ut.projectionMatrix.elements,z=q[14]/(q[10]-1),rt=q[14]/(q[10]+1),tt=(q[9]+1)/q[5],et=(q[9]-1)/q[5],U=(q[8]-1)/q[0],yt=(nt[8]+1)/nt[0],vt=z*U,xt=z*yt,j=V/(-U+yt),ft=j*-U;if(it.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(ft),X.translateZ(j),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),q[10]===-1)X.projectionMatrix.copy(it.projectionMatrix),X.projectionMatrixInverse.copy(it.projectionMatrixInverse);else{const Q=z+j,A=rt+j,v=vt-ft,N=xt+(V-ft),Y=tt*rt/A*Q,H=et*rt/A*Q;X.projectionMatrix.makePerspective(v,N,Y,H,Q,A),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function W(X,it){it===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(it.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(r===null)return;let it=X.near,ut=X.far;_.texture!==null&&(_.depthNear>0&&(it=_.depthNear),_.depthFar>0&&(ut=_.depthFar)),x.near=w.near=T.near=it,x.far=w.far=T.far=ut,(b!==x.near||L!==x.far)&&(r.updateRenderState({depthNear:x.near,depthFar:x.far}),b=x.near,L=x.far),T.layers.mask=X.layers.mask|2,w.layers.mask=X.layers.mask|4,x.layers.mask=T.layers.mask|w.layers.mask;const V=X.parent,q=x.cameras;W(x,V);for(let nt=0;nt<q.length;nt++)W(q[nt],V);q.length===2?B(x,T,w):x.projectionMatrix.copy(T.projectionMatrix),J(X,x,V)};function J(X,it,ut){ut===null?X.matrix.copy(it.matrixWorld):(X.matrix.copy(ut.matrixWorld),X.matrix.invert(),X.matrix.multiply(it.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(it.projectionMatrix),X.projectionMatrixInverse.copy(it.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Fs*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(l===null&&m===null))return c},this.setFoveation=function(X){c=X,l!==null&&(l.fixedFoveation=X),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=X)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(x)};let at=null;function gt(X,it){if(p=it.getViewerPose(h||o),g=it,p!==null){const ut=p.views;m!==null&&(t.setRenderTargetFramebuffer(S,m.framebuffer),t.setRenderTarget(S));let V=!1;ut.length!==x.cameras.length&&(x.cameras.length=0,V=!0);for(let nt=0;nt<ut.length;nt++){const z=ut[nt];let rt=null;if(m!==null)rt=m.getViewport(z);else{const et=f.getViewSubImage(l,z);rt=et.viewport,nt===0&&(t.setRenderTargetTextures(S,et.colorTexture,l.ignoreDepthValues?void 0:et.depthStencilTexture),t.setRenderTarget(S))}let tt=E[nt];tt===void 0&&(tt=new Je,tt.layers.enable(nt),tt.viewport=new fe,E[nt]=tt),tt.matrix.fromArray(z.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(z.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(rt.x,rt.y,rt.width,rt.height),nt===0&&(x.matrix.copy(tt.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),V===!0&&x.cameras.push(tt)}const q=r.enabledFeatures;if(q&&q.includes("depth-sensing")){const nt=f.getDepthInformation(ut[0]);nt&&nt.isValid&&nt.texture&&_.init(t,nt,r.renderState)}}for(let ut=0;ut<y.length;ut++){const V=M[ut],q=y[ut];V!==null&&q!==void 0&&q.update(V,it,h||o)}at&&at(X,it),it.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:it}),g=null}const Mt=new Eo;Mt.setAnimationLoop(gt),this.setAnimationLoop=function(X){at=X},this.dispose=function(){}}}const Xn=new ln,ed=new ne;function nd(i,t){function e(d,u){d.matrixAutoUpdate===!0&&d.updateMatrix(),u.value.copy(d.matrix)}function n(d,u){u.color.getRGB(d.fogColor.value,xo(i)),u.isFog?(d.fogNear.value=u.near,d.fogFar.value=u.far):u.isFogExp2&&(d.fogDensity.value=u.density)}function r(d,u,S,y,M){u.isMeshBasicMaterial||u.isMeshLambertMaterial?s(d,u):u.isMeshToonMaterial?(s(d,u),f(d,u)):u.isMeshPhongMaterial?(s(d,u),p(d,u)):u.isMeshStandardMaterial?(s(d,u),l(d,u),u.isMeshPhysicalMaterial&&m(d,u,M)):u.isMeshMatcapMaterial?(s(d,u),g(d,u)):u.isMeshDepthMaterial?s(d,u):u.isMeshDistanceMaterial?(s(d,u),_(d,u)):u.isMeshNormalMaterial?s(d,u):u.isLineBasicMaterial?(o(d,u),u.isLineDashedMaterial&&a(d,u)):u.isPointsMaterial?c(d,u,S,y):u.isSpriteMaterial?h(d,u):u.isShadowMaterial?(d.color.value.copy(u.color),d.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function s(d,u){d.opacity.value=u.opacity,u.color&&d.diffuse.value.copy(u.color),u.emissive&&d.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(d.map.value=u.map,e(u.map,d.mapTransform)),u.alphaMap&&(d.alphaMap.value=u.alphaMap,e(u.alphaMap,d.alphaMapTransform)),u.bumpMap&&(d.bumpMap.value=u.bumpMap,e(u.bumpMap,d.bumpMapTransform),d.bumpScale.value=u.bumpScale,u.side===1&&(d.bumpScale.value*=-1)),u.normalMap&&(d.normalMap.value=u.normalMap,e(u.normalMap,d.normalMapTransform),d.normalScale.value.copy(u.normalScale),u.side===1&&d.normalScale.value.negate()),u.displacementMap&&(d.displacementMap.value=u.displacementMap,e(u.displacementMap,d.displacementMapTransform),d.displacementScale.value=u.displacementScale,d.displacementBias.value=u.displacementBias),u.emissiveMap&&(d.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,d.emissiveMapTransform)),u.specularMap&&(d.specularMap.value=u.specularMap,e(u.specularMap,d.specularMapTransform)),u.alphaTest>0&&(d.alphaTest.value=u.alphaTest);const S=t.get(u),y=S.envMap,M=S.envMapRotation;y&&(d.envMap.value=y,Xn.copy(M),Xn.x*=-1,Xn.y*=-1,Xn.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Xn.y*=-1,Xn.z*=-1),d.envMapRotation.value.setFromMatrix4(ed.makeRotationFromEuler(Xn)),d.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=u.reflectivity,d.ior.value=u.ior,d.refractionRatio.value=u.refractionRatio),u.lightMap&&(d.lightMap.value=u.lightMap,d.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,d.lightMapTransform)),u.aoMap&&(d.aoMap.value=u.aoMap,d.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,d.aoMapTransform))}function o(d,u){d.diffuse.value.copy(u.color),d.opacity.value=u.opacity,u.map&&(d.map.value=u.map,e(u.map,d.mapTransform))}function a(d,u){d.dashSize.value=u.dashSize,d.totalSize.value=u.dashSize+u.gapSize,d.scale.value=u.scale}function c(d,u,S,y){d.diffuse.value.copy(u.color),d.opacity.value=u.opacity,d.size.value=u.size*S,d.scale.value=y*.5,u.map&&(d.map.value=u.map,e(u.map,d.uvTransform)),u.alphaMap&&(d.alphaMap.value=u.alphaMap,e(u.alphaMap,d.alphaMapTransform)),u.alphaTest>0&&(d.alphaTest.value=u.alphaTest)}function h(d,u){d.diffuse.value.copy(u.color),d.opacity.value=u.opacity,d.rotation.value=u.rotation,u.map&&(d.map.value=u.map,e(u.map,d.mapTransform)),u.alphaMap&&(d.alphaMap.value=u.alphaMap,e(u.alphaMap,d.alphaMapTransform)),u.alphaTest>0&&(d.alphaTest.value=u.alphaTest)}function p(d,u){d.specular.value.copy(u.specular),d.shininess.value=Math.max(u.shininess,1e-4)}function f(d,u){u.gradientMap&&(d.gradientMap.value=u.gradientMap)}function l(d,u){d.metalness.value=u.metalness,u.metalnessMap&&(d.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,d.metalnessMapTransform)),d.roughness.value=u.roughness,u.roughnessMap&&(d.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,d.roughnessMapTransform)),u.envMap&&(d.envMapIntensity.value=u.envMapIntensity)}function m(d,u,S){d.ior.value=u.ior,u.sheen>0&&(d.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),d.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(d.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,d.sheenColorMapTransform)),u.sheenRoughnessMap&&(d.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,d.sheenRoughnessMapTransform))),u.clearcoat>0&&(d.clearcoat.value=u.clearcoat,d.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(d.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,d.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(d.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===1&&d.clearcoatNormalScale.value.negate())),u.dispersion>0&&(d.dispersion.value=u.dispersion),u.iridescence>0&&(d.iridescence.value=u.iridescence,d.iridescenceIOR.value=u.iridescenceIOR,d.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(d.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,d.iridescenceMapTransform)),u.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),u.transmission>0&&(d.transmission.value=u.transmission,d.transmissionSamplerMap.value=S.texture,d.transmissionSamplerSize.value.set(S.width,S.height),u.transmissionMap&&(d.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,d.transmissionMapTransform)),d.thickness.value=u.thickness,u.thicknessMap&&(d.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=u.attenuationDistance,d.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(d.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(d.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=u.specularIntensity,d.specularColor.value.copy(u.specularColor),u.specularColorMap&&(d.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,d.specularColorMapTransform)),u.specularIntensityMap&&(d.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,u){u.matcap&&(d.matcap.value=u.matcap)}function _(d,u){const S=t.get(u).light;d.referencePosition.value.setFromMatrixPosition(S.matrixWorld),d.nearDistance.value=S.shadow.camera.near,d.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function id(i,t,e,n){let r={},s={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,y){const M=y.program;n.uniformBlockBinding(S,M)}function h(S,y){let M=r[S.id];M===void 0&&(g(S),M=p(S),r[S.id]=M,S.addEventListener("dispose",d));const C=y.program;n.updateUBOMapping(S,C);const R=t.render.frame;s[S.id]!==R&&(l(S),s[S.id]=R)}function p(S){const y=f();S.__bindingPointIndex=y;const M=i.createBuffer(),C=S.__size,R=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,C,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,M),M}function f(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function l(S){const y=r[S.id],M=S.uniforms,C=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let R=0,T=M.length;R<T;R++){const w=Array.isArray(M[R])?M[R]:[M[R]];for(let E=0,x=w.length;E<x;E++){const b=w[E];if(m(b,R,E,C)===!0){const L=b.__offset,D=Array.isArray(b.value)?b.value:[b.value];let I=0;for(let G=0;G<D.length;G++){const O=D[G],F=_(O);typeof O=="number"||typeof O=="boolean"?(b.__data[0]=O,i.bufferSubData(i.UNIFORM_BUFFER,L+I,b.__data)):O.isMatrix3?(b.__data[0]=O.elements[0],b.__data[1]=O.elements[1],b.__data[2]=O.elements[2],b.__data[3]=0,b.__data[4]=O.elements[3],b.__data[5]=O.elements[4],b.__data[6]=O.elements[5],b.__data[7]=0,b.__data[8]=O.elements[6],b.__data[9]=O.elements[7],b.__data[10]=O.elements[8],b.__data[11]=0):(O.toArray(b.__data,I),I+=F.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,b.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(S,y,M,C){const R=S.value,T=y+"_"+M;if(C[T]===void 0)return typeof R=="number"||typeof R=="boolean"?C[T]=R:C[T]=R.clone(),!0;{const w=C[T];if(typeof R=="number"||typeof R=="boolean"){if(w!==R)return C[T]=R,!0}else if(w.equals(R)===!1)return w.copy(R),!0}return!1}function g(S){const y=S.uniforms;let M=0;const C=16;for(let T=0,w=y.length;T<w;T++){const E=Array.isArray(y[T])?y[T]:[y[T]];for(let x=0,b=E.length;x<b;x++){const L=E[x],D=Array.isArray(L.value)?L.value:[L.value];for(let I=0,G=D.length;I<G;I++){const O=D[I],F=_(O),B=M%C,W=B%F.boundary,J=B+W;M+=W,J!==0&&C-J<F.storage&&(M+=C-J),L.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=M,M+=F.storage}}}const R=M%C;return R>0&&(M+=C-R),S.__size=M,S.__cache={},this}function _(S){const y={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(y.boundary=4,y.storage=4):S.isVector2?(y.boundary=8,y.storage=8):S.isVector3||S.isColor?(y.boundary=16,y.storage=12):S.isVector4?(y.boundary=16,y.storage=16):S.isMatrix3?(y.boundary=48,y.storage=48):S.isMatrix4?(y.boundary=64,y.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),y}function d(S){const y=S.target;y.removeEventListener("dispose",d);const M=o.indexOf(y.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function u(){for(const S in r)i.deleteBuffer(r[S]);o=[],r={},s={}}return{bind:c,update:h,dispose:u}}class Kd{constructor(t={}){const{canvas:e=Xo(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:l=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;const g=new Uint32Array(4),_=new Int32Array(4);let d=null,u=null;const S=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=We,this.toneMapping=0,this.toneMappingExposure=1;const M=this;let C=!1,R=0,T=0,w=null,E=-1,x=null;const b=new fe,L=new fe;let D=null;const I=new jt(0);let G=0,O=e.width,F=e.height,B=1,W=null,J=null;const at=new fe(0,0,O,F),gt=new fe(0,0,O,F);let Mt=!1;const X=new qs;let it=!1,ut=!1;const V=new ne,q=new ne,nt=new lt,z=new fe,rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let tt=!1;function et(){return w===null?B:1}let U=n;function yt(P,$){return e.getContext(P,$)}try{const P={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:p,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",_t,!1),e.addEventListener("webglcontextrestored",wt,!1),e.addEventListener("webglcontextcreationerror",Rt,!1),U===null){const $="webgl2";if(U=yt($,P),U===null)throw yt($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let vt,xt,j,ft,Q,A,v,N,Y,H,K,mt,dt,ht,bt,pt,Et,Pt,Dt,At,zt,It,Wt,k;function St(){vt=new ch(U),vt.init(),It=new $f(U,vt),xt=new nh(U,vt,t,It),j=new Xf(U,vt),xt.reverseDepthBuffer&&l&&j.buffers.depth.setReversed(!0),ft=new hh(U),Q=new Pf,A=new Yf(U,vt,j,Q,xt,It,ft),v=new rh(M),N=new oh(M),Y=new vc(U),Wt=new th(U,Y),H=new lh(U,Y,ft,Wt),K=new dh(U,H,Y,ft),Dt=new fh(U,xt,A),pt=new ih(Q),mt=new Cf(M,v,N,vt,xt,Wt,pt),dt=new nd(M,Q),ht=new Lf,bt=new Bf(vt),Pt=new Qu(M,v,N,j,K,m,c),Et=new kf(M,K,xt),k=new id(U,ft,xt,j),At=new eh(U,vt,ft),zt=new uh(U,vt,ft),ft.programs=mt.programs,M.capabilities=xt,M.extensions=vt,M.properties=Q,M.renderLists=ht,M.shadowMap=Et,M.state=j,M.info=ft}St();const ct=new td(M,U);this.xr=ct,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const P=vt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=vt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(P){P!==void 0&&(B=P,this.setSize(O,F,!1))},this.getSize=function(P){return P.set(O,F)},this.setSize=function(P,$,st=!0){if(ct.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=P,F=$,e.width=Math.floor(P*B),e.height=Math.floor($*B),st===!0&&(e.style.width=P+"px",e.style.height=$+"px"),this.setViewport(0,0,P,$)},this.getDrawingBufferSize=function(P){return P.set(O*B,F*B).floor()},this.setDrawingBufferSize=function(P,$,st){O=P,F=$,B=st,e.width=Math.floor(P*st),e.height=Math.floor($*st),this.setViewport(0,0,P,$)},this.getCurrentViewport=function(P){return P.copy(b)},this.getViewport=function(P){return P.copy(at)},this.setViewport=function(P,$,st,ot){P.isVector4?at.set(P.x,P.y,P.z,P.w):at.set(P,$,st,ot),j.viewport(b.copy(at).multiplyScalar(B).round())},this.getScissor=function(P){return P.copy(gt)},this.setScissor=function(P,$,st,ot){P.isVector4?gt.set(P.x,P.y,P.z,P.w):gt.set(P,$,st,ot),j.scissor(L.copy(gt).multiplyScalar(B).round())},this.getScissorTest=function(){return Mt},this.setScissorTest=function(P){j.setScissorTest(Mt=P)},this.setOpaqueSort=function(P){W=P},this.setTransparentSort=function(P){J=P},this.getClearColor=function(P){return P.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor.apply(Pt,arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha.apply(Pt,arguments)},this.clear=function(P=!0,$=!0,st=!0){let ot=0;if(P){let Z=!1;if(w!==null){const Tt=w.texture.format;Z=Tt===1033||Tt===1031||Tt===1029}if(Z){const Tt=w.texture.type,Lt=Tt===1009||Tt===1014||Tt===1012||Tt===1020||Tt===1017||Tt===1018,Ft=Pt.getClearColor(),Nt=Pt.getClearAlpha(),Ht=Ft.r,Xt=Ft.g,Ot=Ft.b;Lt?(g[0]=Ht,g[1]=Xt,g[2]=Ot,g[3]=Nt,U.clearBufferuiv(U.COLOR,0,g)):(_[0]=Ht,_[1]=Xt,_[2]=Ot,_[3]=Nt,U.clearBufferiv(U.COLOR,0,_))}else ot|=U.COLOR_BUFFER_BIT}$&&(ot|=U.DEPTH_BUFFER_BIT),st&&(ot|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(ot)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",_t,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),ht.dispose(),bt.dispose(),Q.dispose(),v.dispose(),N.dispose(),K.dispose(),Wt.dispose(),k.dispose(),mt.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",ni),ct.removeEventListener("sessionend",ii),Fe.stop()};function _t(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function wt(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const P=ft.autoReset,$=Et.enabled,st=Et.autoUpdate,ot=Et.needsUpdate,Z=Et.type;St(),ft.autoReset=P,Et.enabled=$,Et.autoUpdate=st,Et.needsUpdate=ot,Et.type=Z}function Rt(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Vt(P){const $=P.target;$.removeEventListener("dispose",Vt),Jt($)}function Jt(P){ce(P),Q.remove(P)}function ce(P){const $=Q.get(P).programs;$!==void 0&&($.forEach(function(st){mt.releaseProgram(st)}),P.isShaderMaterial&&mt.releaseShaderCache(P))}this.renderBufferDirect=function(P,$,st,ot,Z,Tt){$===null&&($=rt);const Lt=Z.isMesh&&Z.matrixWorld.determinant()<0,Ft=Vo(P,$,st,ot,Z);j.setMaterial(ot,Lt);let Nt=st.index,Ht=1;if(ot.wireframe===!0){if(Nt=H.getWireframeAttribute(st),Nt===void 0)return;Ht=2}const Xt=st.drawRange,Ot=st.attributes.position;let Kt=Xt.start*Ht,re=(Xt.start+Xt.count)*Ht;Tt!==null&&(Kt=Math.max(Kt,Tt.start*Ht),re=Math.min(re,(Tt.start+Tt.count)*Ht)),Nt!==null?(Kt=Math.max(Kt,0),re=Math.min(re,Nt.count)):Ot!=null&&(Kt=Math.max(Kt,0),re=Math.min(re,Ot.count));const ae=re-Kt;if(ae<0||ae===1/0)return;Wt.setup(Z,ot,Ft,st,Nt);let Pe,Qt=At;if(Nt!==null&&(Pe=Y.get(Nt),Qt=zt,Qt.setIndex(Pe)),Z.isMesh)ot.wireframe===!0?(j.setLineWidth(ot.wireframeLinewidth*et()),Qt.setMode(U.LINES)):Qt.setMode(U.TRIANGLES);else if(Z.isLine){let Bt=ot.linewidth;Bt===void 0&&(Bt=1),j.setLineWidth(Bt*et()),Z.isLineSegments?Qt.setMode(U.LINES):Z.isLineLoop?Qt.setMode(U.LINE_LOOP):Qt.setMode(U.LINE_STRIP)}else Z.isPoints?Qt.setMode(U.POINTS):Z.isSprite&&Qt.setMode(U.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)Qt.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(vt.get("WEBGL_multi_draw"))Qt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{const Bt=Z._multiDrawStarts,hn=Z._multiDrawCounts,te=Z._multiDrawCount,Ye=Nt?Y.get(Nt).bytesPerElement:1,ri=Q.get(ot).currentProgram.getUniforms();for(let Ne=0;Ne<te;Ne++)ri.setValue(U,"_gl_DrawID",Ne),Qt.render(Bt[Ne]/Ye,hn[Ne])}else if(Z.isInstancedMesh)Qt.renderInstances(Kt,ae,Z.count);else if(st.isInstancedBufferGeometry){const Bt=st._maxInstanceCount!==void 0?st._maxInstanceCount:1/0,hn=Math.min(st.instanceCount,Bt);Qt.renderInstances(Kt,ae,hn)}else Qt.render(Kt,ae)};function Yt(P,$,st){P.transparent===!0&&P.side===2&&P.forceSinglePass===!1?(P.side=1,P.needsUpdate=!0,rr(P,$,st),P.side=0,P.needsUpdate=!0,rr(P,$,st),P.side=2):rr(P,$,st)}this.compile=function(P,$,st=null){st===null&&(st=P),u=bt.get(st),u.init($),y.push(u),st.traverseVisible(function(Z){Z.isLight&&Z.layers.test($.layers)&&(u.pushLight(Z),Z.castShadow&&u.pushShadow(Z))}),P!==st&&P.traverseVisible(function(Z){Z.isLight&&Z.layers.test($.layers)&&(u.pushLight(Z),Z.castShadow&&u.pushShadow(Z))}),u.setupLights();const ot=new Set;return P.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;const Tt=Z.material;if(Tt)if(Array.isArray(Tt))for(let Lt=0;Lt<Tt.length;Lt++){const Ft=Tt[Lt];Yt(Ft,st,Z),ot.add(Ft)}else Yt(Tt,st,Z),ot.add(Tt)}),y.pop(),u=null,ot},this.compileAsync=function(P,$,st=null){const ot=this.compile(P,$,st);return new Promise(Z=>{function Tt(){if(ot.forEach(function(Lt){Q.get(Lt).currentProgram.isReady()&&ot.delete(Lt)}),ot.size===0){Z(P);return}setTimeout(Tt,10)}vt.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let he=null;function Ce(P){he&&he(P)}function ni(){Fe.stop()}function ii(){Fe.start()}const Fe=new Eo;Fe.setAnimationLoop(Ce),typeof self<"u"&&Fe.setContext(self),this.setAnimationLoop=function(P){he=P,ct.setAnimationLoop(P),P===null?Fe.stop():Fe.start()},ct.addEventListener("sessionstart",ni),ct.addEventListener("sessionend",ii),this.render=function(P,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(ct.cameraAutoUpdate===!0&&ct.updateCamera($),$=ct.getCamera()),P.isScene===!0&&P.onBeforeRender(M,P,$,w),u=bt.get(P,y.length),u.init($),y.push(u),q.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),X.setFromProjectionMatrix(q),ut=this.localClippingEnabled,it=pt.init(this.clippingPlanes,ut),d=ht.get(P,S.length),d.init(),S.push(d),ct.enabled===!0&&ct.isPresenting===!0){const Tt=M.xr.getDepthSensingMesh();Tt!==null&&un(Tt,$,-1/0,M.sortObjects)}un(P,$,0,M.sortObjects),d.finish(),M.sortObjects===!0&&d.sort(W,J),tt=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,tt&&Pt.addToRenderList(d,P),this.info.render.frame++,it===!0&&pt.beginShadows();const st=u.state.shadowsArray;Et.render(st,P,$),it===!0&&pt.endShadows(),this.info.autoReset===!0&&this.info.reset();const ot=d.opaque,Z=d.transmissive;if(u.setupLights(),$.isArrayCamera){const Tt=$.cameras;if(Z.length>0)for(let Lt=0,Ft=Tt.length;Lt<Ft;Lt++){const Nt=Tt[Lt];Zs(ot,Z,P,Nt)}tt&&Pt.render(P);for(let Lt=0,Ft=Tt.length;Lt<Ft;Lt++){const Nt=Tt[Lt];$s(d,P,Nt,Nt.viewport)}}else Z.length>0&&Zs(ot,Z,P,$),tt&&Pt.render(P),$s(d,P,$);w!==null&&(A.updateMultisampleRenderTarget(w),A.updateRenderTargetMipmap(w)),P.isScene===!0&&P.onAfterRender(M,P,$),Wt.resetDefaultState(),E=-1,x=null,y.pop(),y.length>0?(u=y[y.length-1],it===!0&&pt.setGlobalState(M.clippingPlanes,u.state.camera)):u=null,S.pop(),S.length>0?d=S[S.length-1]:d=null};function un(P,$,st,ot){if(P.visible===!1)return;if(P.layers.test($.layers)){if(P.isGroup)st=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update($);else if(P.isLight)u.pushLight(P),P.castShadow&&u.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||X.intersectsSprite(P)){ot&&z.setFromMatrixPosition(P.matrixWorld).applyMatrix4(q);const Lt=K.update(P),Ft=P.material;Ft.visible&&d.push(P,Lt,Ft,st,z.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||X.intersectsObject(P))){const Lt=K.update(P),Ft=P.material;if(ot&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),z.copy(P.boundingSphere.center)):(Lt.boundingSphere===null&&Lt.computeBoundingSphere(),z.copy(Lt.boundingSphere.center)),z.applyMatrix4(P.matrixWorld).applyMatrix4(q)),Array.isArray(Ft)){const Nt=Lt.groups;for(let Ht=0,Xt=Nt.length;Ht<Xt;Ht++){const Ot=Nt[Ht],Kt=Ft[Ot.materialIndex];Kt&&Kt.visible&&d.push(P,Lt,Kt,st,z.z,Ot)}}else Ft.visible&&d.push(P,Lt,Ft,st,z.z,null)}}const Tt=P.children;for(let Lt=0,Ft=Tt.length;Lt<Ft;Lt++)un(Tt[Lt],$,st,ot)}function $s(P,$,st,ot){const Z=P.opaque,Tt=P.transmissive,Lt=P.transparent;u.setupLightsView(st),it===!0&&pt.setGlobalState(M.clippingPlanes,st),ot&&j.viewport(b.copy(ot)),Z.length>0&&ir(Z,$,st),Tt.length>0&&ir(Tt,$,st),Lt.length>0&&ir(Lt,$,st),j.buffers.depth.setTest(!0),j.buffers.depth.setMask(!0),j.buffers.color.setMask(!0),j.setPolygonOffset(!1)}function Zs(P,$,st,ot){if((st.isScene===!0?st.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[ot.id]===void 0&&(u.state.transmissionRenderTarget[ot.id]=new ei(1,1,{generateMipmaps:!0,type:vt.has("EXT_color_buffer_half_float")||vt.has("EXT_color_buffer_float")?1016:1009,minFilter:1008,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Zt.workingColorSpace}));const Tt=u.state.transmissionRenderTarget[ot.id],Lt=ot.viewport||b;Tt.setSize(Lt.z,Lt.w);const Ft=M.getRenderTarget();M.setRenderTarget(Tt),M.getClearColor(I),G=M.getClearAlpha(),G<1&&M.setClearColor(16777215,.5),M.clear(),tt&&Pt.render(st);const Nt=M.toneMapping;M.toneMapping=0;const Ht=ot.viewport;if(ot.viewport!==void 0&&(ot.viewport=void 0),u.setupLightsView(ot),it===!0&&pt.setGlobalState(M.clippingPlanes,ot),ir(P,st,ot),A.updateMultisampleRenderTarget(Tt),A.updateRenderTargetMipmap(Tt),vt.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let Ot=0,Kt=$.length;Ot<Kt;Ot++){const re=$[Ot],ae=re.object,Pe=re.geometry,Qt=re.material,Bt=re.group;if(Qt.side===2&&ae.layers.test(ot.layers)){const hn=Qt.side;Qt.side=1,Qt.needsUpdate=!0,Ks(ae,st,ot,Pe,Qt,Bt),Qt.side=hn,Qt.needsUpdate=!0,Xt=!0}}Xt===!0&&(A.updateMultisampleRenderTarget(Tt),A.updateRenderTargetMipmap(Tt))}M.setRenderTarget(Ft),M.setClearColor(I,G),Ht!==void 0&&(ot.viewport=Ht),M.toneMapping=Nt}function ir(P,$,st){const ot=$.isScene===!0?$.overrideMaterial:null;for(let Z=0,Tt=P.length;Z<Tt;Z++){const Lt=P[Z],Ft=Lt.object,Nt=Lt.geometry,Ht=ot===null?Lt.material:ot,Xt=Lt.group;Ft.layers.test(st.layers)&&Ks(Ft,$,st,Nt,Ht,Xt)}}function Ks(P,$,st,ot,Z,Tt){P.onBeforeRender(M,$,st,ot,Z,Tt),P.modelViewMatrix.multiplyMatrices(st.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),Z.onBeforeRender(M,$,st,ot,P,Tt),Z.transparent===!0&&Z.side===2&&Z.forceSinglePass===!1?(Z.side=1,Z.needsUpdate=!0,M.renderBufferDirect(st,$,ot,Z,P,Tt),Z.side=0,Z.needsUpdate=!0,M.renderBufferDirect(st,$,ot,Z,P,Tt),Z.side=2):M.renderBufferDirect(st,$,ot,Z,P,Tt),P.onAfterRender(M,$,st,ot,Z,Tt)}function rr(P,$,st){$.isScene!==!0&&($=rt);const ot=Q.get(P),Z=u.state.lights,Tt=u.state.shadowsArray,Lt=Z.state.version,Ft=mt.getParameters(P,Z.state,Tt,$,st),Nt=mt.getProgramCacheKey(Ft);let Ht=ot.programs;ot.environment=P.isMeshStandardMaterial?$.environment:null,ot.fog=$.fog,ot.envMap=(P.isMeshStandardMaterial?N:v).get(P.envMap||ot.environment),ot.envMapRotation=ot.environment!==null&&P.envMap===null?$.environmentRotation:P.envMapRotation,Ht===void 0&&(P.addEventListener("dispose",Vt),Ht=new Map,ot.programs=Ht);let Xt=Ht.get(Nt);if(Xt!==void 0){if(ot.currentProgram===Xt&&ot.lightsStateVersion===Lt)return Js(P,Ft),Xt}else Ft.uniforms=mt.getUniforms(P),P.onBeforeCompile(Ft,M),Xt=mt.acquireProgram(Ft,Nt),Ht.set(Nt,Xt),ot.uniforms=Ft.uniforms;const Ot=ot.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Ot.clippingPlanes=pt.uniform),Js(P,Ft),ot.needsLights=ko(P),ot.lightsStateVersion=Lt,ot.needsLights&&(Ot.ambientLightColor.value=Z.state.ambient,Ot.lightProbe.value=Z.state.probe,Ot.directionalLights.value=Z.state.directional,Ot.directionalLightShadows.value=Z.state.directionalShadow,Ot.spotLights.value=Z.state.spot,Ot.spotLightShadows.value=Z.state.spotShadow,Ot.rectAreaLights.value=Z.state.rectArea,Ot.ltc_1.value=Z.state.rectAreaLTC1,Ot.ltc_2.value=Z.state.rectAreaLTC2,Ot.pointLights.value=Z.state.point,Ot.pointLightShadows.value=Z.state.pointShadow,Ot.hemisphereLights.value=Z.state.hemi,Ot.directionalShadowMap.value=Z.state.directionalShadowMap,Ot.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Ot.spotShadowMap.value=Z.state.spotShadowMap,Ot.spotLightMatrix.value=Z.state.spotLightMatrix,Ot.spotLightMap.value=Z.state.spotLightMap,Ot.pointShadowMap.value=Z.state.pointShadowMap,Ot.pointShadowMatrix.value=Z.state.pointShadowMatrix),ot.currentProgram=Xt,ot.uniformsList=null,Xt}function js(P){if(P.uniformsList===null){const $=P.currentProgram.getUniforms();P.uniformsList=Dr.seqWithValue($.seq,P.uniforms)}return P.uniformsList}function Js(P,$){const st=Q.get(P);st.outputColorSpace=$.outputColorSpace,st.batching=$.batching,st.batchingColor=$.batchingColor,st.instancing=$.instancing,st.instancingColor=$.instancingColor,st.instancingMorph=$.instancingMorph,st.skinning=$.skinning,st.morphTargets=$.morphTargets,st.morphNormals=$.morphNormals,st.morphColors=$.morphColors,st.morphTargetsCount=$.morphTargetsCount,st.numClippingPlanes=$.numClippingPlanes,st.numIntersection=$.numClipIntersection,st.vertexAlphas=$.vertexAlphas,st.vertexTangents=$.vertexTangents,st.toneMapping=$.toneMapping}function Vo(P,$,st,ot,Z){$.isScene!==!0&&($=rt),A.resetTextureUnits();const Tt=$.fog,Lt=ot.isMeshStandardMaterial?$.environment:null,Ft=w===null?M.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Ci,Nt=(ot.isMeshStandardMaterial?N:v).get(ot.envMap||Lt),Ht=ot.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,Xt=!!st.attributes.tangent&&(!!ot.normalMap||ot.anisotropy>0),Ot=!!st.morphAttributes.position,Kt=!!st.morphAttributes.normal,re=!!st.morphAttributes.color;let ae=0;ot.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(ae=M.toneMapping);const Pe=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,Qt=Pe!==void 0?Pe.length:0,Bt=Q.get(ot),hn=u.state.lights;if(it===!0&&(ut===!0||P!==x)){const Ge=P===x&&ot.id===E;pt.setState(ot,P,Ge)}let te=!1;ot.version===Bt.__version?(Bt.needsLights&&Bt.lightsStateVersion!==hn.state.version||Bt.outputColorSpace!==Ft||Z.isBatchedMesh&&Bt.batching===!1||!Z.isBatchedMesh&&Bt.batching===!0||Z.isBatchedMesh&&Bt.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&Bt.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&Bt.instancing===!1||!Z.isInstancedMesh&&Bt.instancing===!0||Z.isSkinnedMesh&&Bt.skinning===!1||!Z.isSkinnedMesh&&Bt.skinning===!0||Z.isInstancedMesh&&Bt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Bt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Bt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Bt.instancingMorph===!1&&Z.morphTexture!==null||Bt.envMap!==Nt||ot.fog===!0&&Bt.fog!==Tt||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==pt.numPlanes||Bt.numIntersection!==pt.numIntersection)||Bt.vertexAlphas!==Ht||Bt.vertexTangents!==Xt||Bt.morphTargets!==Ot||Bt.morphNormals!==Kt||Bt.morphColors!==re||Bt.toneMapping!==ae||Bt.morphTargetsCount!==Qt)&&(te=!0):(te=!0,Bt.__version=ot.version);let Ye=Bt.currentProgram;te===!0&&(Ye=rr(ot,$,Z));let ri=!1,Ne=!1,Li=!1;const oe=Ye.getUniforms(),nn=Bt.uniforms;if(j.useProgram(Ye.program)&&(ri=!0,Ne=!0,Li=!0),ot.id!==E&&(E=ot.id,Ne=!0),ri||x!==P){j.buffers.depth.getReversed()?(V.copy(P.projectionMatrix),Yo(V),$o(V),oe.setValue(U,"projectionMatrix",V)):oe.setValue(U,"projectionMatrix",P.projectionMatrix),oe.setValue(U,"viewMatrix",P.matrixWorldInverse);const An=oe.map.cameraPosition;An!==void 0&&An.setValue(U,nt.setFromMatrixPosition(P.matrixWorld)),xt.logarithmicDepthBuffer&&oe.setValue(U,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(ot.isMeshPhongMaterial||ot.isMeshToonMaterial||ot.isMeshLambertMaterial||ot.isMeshBasicMaterial||ot.isMeshStandardMaterial||ot.isShaderMaterial)&&oe.setValue(U,"isOrthographic",P.isOrthographicCamera===!0),x!==P&&(x=P,Ne=!0,Li=!0)}if(Z.isSkinnedMesh){oe.setOptional(U,Z,"bindMatrix"),oe.setOptional(U,Z,"bindMatrixInverse");const Ge=Z.skeleton;Ge&&(Ge.boneTexture===null&&Ge.computeBoneTexture(),oe.setValue(U,"boneTexture",Ge.boneTexture,A))}Z.isBatchedMesh&&(oe.setOptional(U,Z,"batchingTexture"),oe.setValue(U,"batchingTexture",Z._matricesTexture,A),oe.setOptional(U,Z,"batchingIdTexture"),oe.setValue(U,"batchingIdTexture",Z._indirectTexture,A),oe.setOptional(U,Z,"batchingColorTexture"),Z._colorsTexture!==null&&oe.setValue(U,"batchingColorTexture",Z._colorsTexture,A));const Ui=st.morphAttributes;if((Ui.position!==void 0||Ui.normal!==void 0||Ui.color!==void 0)&&Dt.update(Z,st,Ye),(Ne||Bt.receiveShadow!==Z.receiveShadow)&&(Bt.receiveShadow=Z.receiveShadow,oe.setValue(U,"receiveShadow",Z.receiveShadow)),ot.isMeshGouraudMaterial&&ot.envMap!==null&&(nn.envMap.value=Nt,nn.flipEnvMap.value=Nt.isCubeTexture&&Nt.isRenderTargetTexture===!1?-1:1),ot.isMeshStandardMaterial&&ot.envMap===null&&$.environment!==null&&(nn.envMapIntensity.value=$.environmentIntensity),Ne&&(oe.setValue(U,"toneMappingExposure",M.toneMappingExposure),Bt.needsLights&&Ho(nn,Li),Tt&&ot.fog===!0&&dt.refreshFogUniforms(nn,Tt),dt.refreshMaterialUniforms(nn,ot,B,F,u.state.transmissionRenderTarget[P.id]),Dr.upload(U,js(Bt),nn,A)),ot.isShaderMaterial&&ot.uniformsNeedUpdate===!0&&(Dr.upload(U,js(Bt),nn,A),ot.uniformsNeedUpdate=!1),ot.isSpriteMaterial&&oe.setValue(U,"center",Z.center),oe.setValue(U,"modelViewMatrix",Z.modelViewMatrix),oe.setValue(U,"normalMatrix",Z.normalMatrix),oe.setValue(U,"modelMatrix",Z.matrixWorld),ot.isShaderMaterial||ot.isRawShaderMaterial){const Ge=ot.uniformsGroups;for(let An=0,bn=Ge.length;An<bn;An++){const Qs=Ge[An];k.update(Qs,Ye),k.bind(Qs,Ye)}}return Ye}function Ho(P,$){P.ambientLightColor.needsUpdate=$,P.lightProbe.needsUpdate=$,P.directionalLights.needsUpdate=$,P.directionalLightShadows.needsUpdate=$,P.pointLights.needsUpdate=$,P.pointLightShadows.needsUpdate=$,P.spotLights.needsUpdate=$,P.spotLightShadows.needsUpdate=$,P.rectAreaLights.needsUpdate=$,P.hemisphereLights.needsUpdate=$}function ko(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(P,$,st){Q.get(P.texture).__webglTexture=$,Q.get(P.depthTexture).__webglTexture=st;const ot=Q.get(P);ot.__hasExternalTextures=!0,ot.__autoAllocateDepthBuffer=st===void 0,ot.__autoAllocateDepthBuffer||vt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ot.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,$){const st=Q.get(P);st.__webglFramebuffer=$,st.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(P,$=0,st=0){w=P,R=$,T=st;let ot=!0,Z=null,Tt=!1,Lt=!1;if(P){const Nt=Q.get(P);if(Nt.__useDefaultFramebuffer!==void 0)j.bindFramebuffer(U.FRAMEBUFFER,null),ot=!1;else if(Nt.__webglFramebuffer===void 0)A.setupRenderTarget(P);else if(Nt.__hasExternalTextures)A.rebindTextures(P,Q.get(P.texture).__webglTexture,Q.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const Ot=P.depthTexture;if(Nt.__boundDepthTexture!==Ot){if(Ot!==null&&Q.has(Ot)&&(P.width!==Ot.image.width||P.height!==Ot.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(P)}}const Ht=P.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(Lt=!0);const Xt=Q.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Xt[$])?Z=Xt[$][st]:Z=Xt[$],Tt=!0):P.samples>0&&A.useMultisampledRTT(P)===!1?Z=Q.get(P).__webglMultisampledFramebuffer:Array.isArray(Xt)?Z=Xt[st]:Z=Xt,b.copy(P.viewport),L.copy(P.scissor),D=P.scissorTest}else b.copy(at).multiplyScalar(B).floor(),L.copy(gt).multiplyScalar(B).floor(),D=Mt;if(j.bindFramebuffer(U.FRAMEBUFFER,Z)&&ot&&j.drawBuffers(P,Z),j.viewport(b),j.scissor(L),j.setScissorTest(D),Tt){const Nt=Q.get(P.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+$,Nt.__webglTexture,st)}else if(Lt){const Nt=Q.get(P.texture),Ht=$||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Nt.__webglTexture,st||0,Ht)}E=-1},this.readRenderTargetPixels=function(P,$,st,ot,Z,Tt,Lt){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=Q.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Lt!==void 0&&(Ft=Ft[Lt]),Ft){j.bindFramebuffer(U.FRAMEBUFFER,Ft);try{const Nt=P.texture,Ht=Nt.format,Xt=Nt.type;if(!xt.textureFormatReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!xt.textureTypeReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=P.width-ot&&st>=0&&st<=P.height-Z&&U.readPixels($,st,ot,Z,It.convert(Ht),It.convert(Xt),Tt)}finally{const Nt=w!==null?Q.get(w).__webglFramebuffer:null;j.bindFramebuffer(U.FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(P,$,st,ot,Z,Tt,Lt){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=Q.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Lt!==void 0&&(Ft=Ft[Lt]),Ft){const Nt=P.texture,Ht=Nt.format,Xt=Nt.type;if(!xt.textureFormatReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!xt.textureTypeReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if($>=0&&$<=P.width-ot&&st>=0&&st<=P.height-Z){j.bindFramebuffer(U.FRAMEBUFFER,Ft);const Ot=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Ot),U.bufferData(U.PIXEL_PACK_BUFFER,Tt.byteLength,U.STREAM_READ),U.readPixels($,st,ot,Z,It.convert(Ht),It.convert(Xt),0);const Kt=w!==null?Q.get(w).__webglFramebuffer:null;j.bindFramebuffer(U.FRAMEBUFFER,Kt);const re=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await qo(U,re,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Ot),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Tt),U.deleteBuffer(Ot),U.deleteSync(re),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,$=null,st=0){P.isTexture!==!0&&(Yi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),$=arguments[0]||null,P=arguments[1]);const ot=Math.pow(2,-st),Z=Math.floor(P.image.width*ot),Tt=Math.floor(P.image.height*ot),Lt=$!==null?$.x:0,Ft=$!==null?$.y:0;A.setTexture2D(P,0),U.copyTexSubImage2D(U.TEXTURE_2D,st,0,0,Lt,Ft,Z,Tt),j.unbindTexture()},this.copyTextureToTexture=function(P,$,st=null,ot=null,Z=0){P.isTexture!==!0&&(Yi("WebGLRenderer: copyTextureToTexture function signature has changed."),ot=arguments[0]||null,P=arguments[1],$=arguments[2],Z=arguments[3]||0,st=null);let Tt,Lt,Ft,Nt,Ht,Xt,Ot,Kt,re;const ae=P.isCompressedTexture?P.mipmaps[Z]:P.image;st!==null?(Tt=st.max.x-st.min.x,Lt=st.max.y-st.min.y,Ft=st.isBox3?st.max.z-st.min.z:1,Nt=st.min.x,Ht=st.min.y,Xt=st.isBox3?st.min.z:0):(Tt=ae.width,Lt=ae.height,Ft=ae.depth||1,Nt=0,Ht=0,Xt=0),ot!==null?(Ot=ot.x,Kt=ot.y,re=ot.z):(Ot=0,Kt=0,re=0);const Pe=It.convert($.format),Qt=It.convert($.type);let Bt;$.isData3DTexture?(A.setTexture3D($,0),Bt=U.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(A.setTexture2DArray($,0),Bt=U.TEXTURE_2D_ARRAY):(A.setTexture2D($,0),Bt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,$.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,$.unpackAlignment);const hn=U.getParameter(U.UNPACK_ROW_LENGTH),te=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Ye=U.getParameter(U.UNPACK_SKIP_PIXELS),ri=U.getParameter(U.UNPACK_SKIP_ROWS),Ne=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,ae.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ae.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Nt),U.pixelStorei(U.UNPACK_SKIP_ROWS,Ht),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Xt);const Li=P.isDataArrayTexture||P.isData3DTexture,oe=$.isDataArrayTexture||$.isData3DTexture;if(P.isRenderTargetTexture||P.isDepthTexture){const nn=Q.get(P),Ui=Q.get($),Ge=Q.get(nn.__renderTarget),An=Q.get(Ui.__renderTarget);j.bindFramebuffer(U.READ_FRAMEBUFFER,Ge.__webglFramebuffer),j.bindFramebuffer(U.DRAW_FRAMEBUFFER,An.__webglFramebuffer);for(let bn=0;bn<Ft;bn++)Li&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Q.get(P).__webglTexture,Z,Xt+bn),P.isDepthTexture?(oe&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Q.get($).__webglTexture,Z,re+bn),U.blitFramebuffer(Nt,Ht,Tt,Lt,Ot,Kt,Tt,Lt,U.DEPTH_BUFFER_BIT,U.NEAREST)):oe?U.copyTexSubImage3D(Bt,Z,Ot,Kt,re+bn,Nt,Ht,Tt,Lt):U.copyTexSubImage2D(Bt,Z,Ot,Kt,re+bn,Nt,Ht,Tt,Lt);j.bindFramebuffer(U.READ_FRAMEBUFFER,null),j.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else oe?P.isDataTexture||P.isData3DTexture?U.texSubImage3D(Bt,Z,Ot,Kt,re,Tt,Lt,Ft,Pe,Qt,ae.data):$.isCompressedArrayTexture?U.compressedTexSubImage3D(Bt,Z,Ot,Kt,re,Tt,Lt,Ft,Pe,ae.data):U.texSubImage3D(Bt,Z,Ot,Kt,re,Tt,Lt,Ft,Pe,Qt,ae):P.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Z,Ot,Kt,Tt,Lt,Pe,Qt,ae.data):P.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Z,Ot,Kt,ae.width,ae.height,Pe,ae.data):U.texSubImage2D(U.TEXTURE_2D,Z,Ot,Kt,Tt,Lt,Pe,Qt,ae);U.pixelStorei(U.UNPACK_ROW_LENGTH,hn),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,te),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ye),U.pixelStorei(U.UNPACK_SKIP_ROWS,ri),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ne),Z===0&&$.generateMipmaps&&U.generateMipmap(Bt),j.unbindTexture()},this.copyTextureToTexture3D=function(P,$,st=null,ot=null,Z=0){return P.isTexture!==!0&&(Yi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),st=arguments[0]||null,ot=arguments[1]||null,P=arguments[2],$=arguments[3],Z=arguments[4]||0),Yi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,$,st,ot,Z)},this.initRenderTarget=function(P){Q.get(P).__webglFramebuffer===void 0&&A.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?A.setTextureCube(P,0):P.isData3DTexture?A.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?A.setTexture2DArray(P,0):A.setTexture2D(P,0),j.unbindTexture()},this.resetState=function(){R=0,T=0,w=null,j.reset(),Wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2e3}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Zt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Zt._getUnpackColorSpace()}}class jd extends Te{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ln,this.environmentIntensity=1,this.environmentRotation=new ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Lr extends er{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Co extends Te{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new jt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Jd extends Co{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.groundColor=new jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const vs=new ne,qa=new lt,Ya=new lt;class rd{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ee(512,512),this.map=null,this.mapPass=null,this.matrix=new ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qs,this._frameExtents=new ee(1,1),this._viewportCount=1,this._viewports=[new fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;qa.setFromMatrixPosition(t.matrixWorld),e.position.copy(qa),Ya.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ya),e.updateMatrixWorld(),vs.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vs),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(vs)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class sd extends rd{constructor(){super(new yo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Qd extends Co{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.target=new Te,this.shadow=new sd}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const $a=new ne;class tp{constructor(t,e,n=0,r=1/0){this.ray=new mo(t,e),this.near=n,this.far=r,this.camera=null,this.layers=new Xs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return $a.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4($a),this}intersectObject(t,e=!0,n=[]){return Os(t,this,n,e),n.sort(Za),n}intersectObjects(t,e=!0,n=[]){for(let r=0,s=t.length;r<s;r++)Os(t[r],this,n,e);return n.sort(Za),n}}function Za(i,t){return i.distance-t.distance}function Os(i,t,e,n){let r=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(r=!1),r===!0&&n===!0){const s=i.children;for(let o=0,a=s.length;o<a;o++)Os(s[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");const{min:xs,max:vi,abs:ad,sqrt:Bs,acos:od,cos:cd,sin:ld,PI:ud,floor:Ka}=Math,Ms=i=>i<0?0:i>1?1:i*i*(3-2*i),Ss=(i,t,e)=>i+(t-i)*e,ji=54,xi=ji,Es=4,Ar=154,zi=4;function Br(i,t){const e=((1-t)/(1+t))**2,n=i/(ud*(1+t)*(1+3*e/(10+Bs(4-3*e))));return[n,n*t]}function hd(i,t,e){const n=vi(.67,xs(1.63,i/18)),r=1+(n-1)*.52,s=9.2*r,o=11.5*r,a=[[54,0,-.9,i,t],[56,i*.07,-1.01,i*.945,t*.995],[59,i*.21,-.86,i*.815,t*.968],[62,i*.345,-.63,i*.671,t*.91],[64,i*.429,-.31,i*.562,t*.828],[66,i*.515,.02,i*.46,t*.755],[69,i*.551,.31,i*.452,t*.717],[75,i*.546,.57,i*.43,t*.677],[84,Ss(s,i*.515,.55),.92,7.05*(n*.78+.22),8.14*(n*.79+.21)],[94,s+.33,1.53,5.59*r,6.27*r],[101,s,1.98,5.27*r,5.78*r],[105,s+.04,1.56,5.06*r,5.67*r],[112,s+.21,-.03,5.39*r,6.19*r],[117,s+.52,-.86,5.35*r,6.05*r],[124,s+1.2,-.96,4.41*r,5.05*r],[131,o-.41,-.88,3.37*r,3.96*r],[136,o,-.69,3.13*r,3.84*r],[139,o+.06,-.56,3.55*r,4.07*r],[142,o+.07,-.26,3.38*r,4.45*r],[144,o+.34,.66,3.63*r,5.52*r],[146,o+.71,2.08,4.14*r,7.33*r],[148,o+1.3,5.74,4.48*r,11.12*r],[149.4,o+1.51,7.09,4.69*r,12.41*r],[151.2,o+1.57,7.21,4.66*r,12.54*r],[152.5,o+1.56,7.22,4.41*r,12.03*r],[153.1,o+1.47,7.08,3.78*r,11.22*r],[154,o+1.47,7.08,3.72*r,11.19*r]],c=new Float32Array((1+(Ar-xi)*Es)*zi);e(c,a,0,zi,xi,Ar);const h=(m,g)=>Ss(c[m],c[m+zi],g);function p(m){const g=(vi(xi,xs(m,Ar-.001))-xi)*Es,_=Ka(g),d=g-_,u=_*zi;return[h(u,d),h(u+1,d),h(u+2,d),h(u+3,d)]}function f(m,g,_,d){const u=-m[g+1];if(u>=Ar||u<xi)return!1;const S=(u-xi)*Es,y=Ka(S),M=S-y,C=y*zi,R=h(C,M),T=h(C+1,M),w=ad(m[g]),E=m[g]<0?-1:1,x=h(C+2,M)+d,b=h(C+3,M)+d;if(w>R+x)return!1;const L=(w-R)/x,D=(m[g+2]-T)/b,I=L*L+D*D;if(I>=.99999)return!1;const G=1/Bs(vi(I,1e-12));if(I<1e-10)m[g+2]=T+b;else if(R+L*x*G<0){const O=b*Bs(vi(0,1-((w-R)/x)**2));m[g+2]=T+(D<0?-1:1)*O}else m[g]=E*(R+L*x*G),m[g+2]=T+D*b*G;return!0}function l(m){const g=[];for(let _=0;_<a.length-1;_++){const d=a[_][0],u=a[_+1][0],S=Math.ceil((u-d)/(d<71?.75:2.1));for(let y=0;y<S;y++)g.push(Ss(d,u,y/S))}g.push(153.1);for(const _ of[-1,1])m.loft(g,32,(d,u)=>{const[S,y,M,C]=p(d),R=od(-xs(1,S/M)),T=(u*2-1)*R,w=cd(T),E=ld(T),x=1-.08*vi(0,-w)*Ms((d-143)/4),b=vi(0,S+M*w*x),L=(1-.27*(1-Ms(b/7)))*(1-.11*Ms((d-149)/4));return[b,-d,y-C*E,L]},_,!1)}return{leg:p,project:f,build:l}}const{abs:Ur,min:Po,max:qe,cos:tn,sin:an,PI:Bn,sqrt:On}=Math,Sn=(i,t,e)=>Po(e,qe(t,i)),xn=(i,t,e)=>i+(t-i)*e,se=i=>{const t=Sn(i,0,1);return t*t*(3-2*t)},Mn=4,Zn=-32,ys=155,Nn=8,Ee=(i,t,e)=>i[t]+e*(i[t+Nn]-i[t]);function Ts(i,t,e,n=8,r=-32,s=155){for(let o=1;o<t[0].length;o++){const a=t.slice(1).map((p,f)=>(p[o]-t[f][o])/(p[0]-t[f][0])),c=t.map((p,f)=>{if(f===0)return a[0];if(f===t.length-1)return a[f-1];const l=a[f-1],m=a[f];return l*m<=0?0:2*l*m/(l+m)});let h=0;for(let p=0;p<=(s-r)*Mn;p++){const f=p/Mn+r;for(;h<t.length-2&&t[h+1][0]<f;)h++;const l=t[h],m=t[h+1],g=m[0]-l[0],_=Sn((f-l[0])/g,0,1),d=1-_;i[p*n+e+o-1]=l[o]*(1+2*_)*d*d+m[o]*(1+2*d)*_*_+g*_*d*(d*c[h]-_*c[h+1])}}}function fd(i){const t=.687+(i-100)*.00135,e=((1-t)/(1+t))**2,n=i/(Bn*(1+t)*(1+3*e/(10+On(4-3*e))));return[n,n*t]}function Do(i){return(1+se((i-65)/14))*Bn*.5}function Lo(i){return 1.8*se((i-79)/30)}function bi(i,t){return .29*se((i-61)/8)*(t-6.25)}function Uo(i,t,e,n){const r=Number.isFinite(i)?Sn(i,66,165):100,[s,o]=fd(r),a=r/100,c=20.5+(r-100)*.175,h=1+.065*(a-1),p=1+.32*(a-1),f=1+.49*(a-1),l=1+.23*(a-1),m=n==="pants",g=Sn(t||r*.825,48,182),_=Sn(e||r+1,60,200),[d,u]=m?Br(_,.763):[18.35+(a-1)*13.1,13.66+(a-1)*11.3],[S,y]=m?Br(g,.727):[15.4+(a-1)*(a>1?18.75:11.9),10.9+(a-1)*(a>1?15.3:8.9)],M=m?hd(d,u,Ts):null,C=new Float32Array((1+(ys-Zn)*Mn)*Nn),T=[...[[-31,.035,.04,0],[-30.75,1.94,2.36,0],[-30,3.95,4.78,.08],[-28.5,5.82,7.16,.13],[-26.4,7.02,8.78,.12],[-24.1,7.65,9.6,.12],[-21.2,7.85,9.92,.19],[-18.6,7.74,9.92,.41],[-16.4,7.44,9.77,.7],[-14.2,7.04,9.29,1.05],[-12.2,6.49,8.62,1.56],[-10,5.95,8.05,1.87],[-8.75,5.67,7.69,2.04],[-8,5.59,7.41,1.8],[-7.5,5.58,6.87,1.15]].map(([O,F,B,W])=>[O,F*h,B*h,W]),[-7,5.52*p,5.96*p,.03],[-5.75,5.49*p,5.72*p,-.42],[-2.5,5.7*p,5.86*p,-.48],[-.6,6.18*p,6.17*p,-.22],[0,6.7*p,6.46*p,-.2],[.75,9.56*p,6.88*p,-.25],[2.2,c*.79,7.75*p,-.51],[3.8,c*.94,7.93*p+.098*o,-.65],[6,c*.975,6.3*p+.31*o,-.68],[11,xn(c*.93,s,.42),o*.93,-.31],[19,s,o,.54],[23,s*.995,o*.99,.71],[31,xn(s,S,.47),xn(o,y,.63),.44],[38,xn(s,S,.87),xn(o,y,.94),.21],[42,S,y,.02],[44.5,S+.26,y+.35,-.1],[45,S+.58,y+.67,-.14],[48,S+.87,y+.91,-.32],[52,xn(S+.8,d,.46),xn(y+.85,u,.43),-.52],[61,d,u,-.9],[66,d+.47,u-.05,-.94],[72,d+.9,u*.945,-.7],[79,d+1.15,u*.827,-.03],[88,d+1.38,u*.76,.59],[102,d+1.07,u*.687,1.47],[113,d+.48,u*.633,1.65],[120,d+.56,u*.644,1.04],[130,d+.71,u*.642,-.03],[140,d+.59,u*.617,-.63],[148,d+.62,u*.62,-.64],[155,d+.68,u*.65,-.25]];if(m)for(const O of T)O[0]===52?O[0]=50.8:O[0]>=61&&(O[0]-=61-ji);Ts(C,T,0);for(let O=(65-Zn)*Mn;O<C.length/Nn;O++){const F=O/Mn+Zn,B=O*Nn;C[B+7]=C[B]-(C[B]-Lo(F))/(1-tn(Do(F)))}const w=c+8.5*f,E=w+6*l,x=m?qe(0,d+7.2-E):0,b=E+x,L=[[1.75,.778*c,-.21,0,0],[2.5,.855*c,-.2,2.75*f,3.6*f],[3.75,.946*c,-.12,4.97*f,5.18*f],[5,c,0,5.68*f,5.96*f],[9.5,c+1.31*f,.12,5.96*f,6.12*f],[14,c+2.64*f,.23,5.72*f,5.91*f],[19,c+3.92*f,.11,5.39*f,5.63*f],[24,c+5.3*f,-.5,5.23*f,5.53*f],[30,c+6.96*f,-.87,4.76*f,4.91*f],[36,w,-1,4.34*f,4.5*f],[40,w+1.17*l,-.73,4.47*f,4.72*f],[44,w+2.28*l,.03,4.35*f,4.53*f],[50,w+3.7*l,1.67,3.81*f,3.96*f],[57,b-1*l,3.68,3.01*l,3.38*l],[62,b,5,2.66*l,3.24*l],[64,b+.19,5.47,2.48*l,3.62*l],[68,b+.25,6.14,2.24*l,4.13*l],[71,b,6.4,1.96*l,4*l],[73,b-.42,6.47,1.68*l,3.53*l],[76,b-1.71*l,6.68,1.88*l,3.92*l],[77,b-2.27*l,6.72,1.78*l,3.86*l],[79,b-2.81*l,7.19,1.17*l,3.06*l],[79.75,b-2.95*l,7.46,.97*l,2.53*l],[80.75,b-3*l,7.46,0,0]];if(x)for(const O of L)O[0]<57&&(O[1]+=x*se((O[0]-12)/45));Ts(C,L,3);function D(O){const F=Sn(-O,-31,ys-.01),B=(F-Zn)*Mn,W=Math.floor(B)*Nn,J=B-Math.floor(B);return[Ee(C,W,J),Ee(C,W+1,J),Ee(C,W+2,J)]}function I(O,F=1){const B=5+Sn(O,0,1)*57,W=(B-Zn)*Mn,J=Math.floor(W)*Nn+3,at=W-Math.floor(W);return[F*Ee(C,J,at),-B,Ee(C,J+1,at),Ee(C,J+3,at)]}function G(O,F,B=0,W=.35){const J=-O[F+1],at=M&&J>=ji,gt=at&&M.project(O,F,B,W);if(at&&J>=80.75)return gt;if(J<-31||J>=ys||!Number.isFinite(J))return!1;const Mt=(J-Zn)*Mn,X=Math.floor(Mt),it=Mt-X,ut=X*Nn;let V=O[F],q=O[F+2];const nt=V<0?-1:V>0?1:B===-1?-1:1,z=Ee(C,ut+7,it),rt=m?0:se((J-42)/1.5)*(.36+.12*se((49.5-J)/1.5)),tt=Ee(C,ut,it)+W+rt-z,et=Ee(C,ut+2,it),U=Ee(C,ut+1,it)+W+rt,yt=qe(0,Ur(V)-z)/tt,vt=(q-et)/U;let xt=!!gt;if(!at&&yt*yt+vt*vt<.99998){const j=On(yt*yt+vt*vt);j<1e-6?q=et+U:(yt>0&&(V=nt*(z+yt*tt/j)),q=et+(q-et)/j),xt=!0}if(J>1.75&&J<80.75){const j=se((J-63)/5)*se((75.5-J)/2)*l,ft=nt*(Ee(C,ut+3,it)-j*1.01),Q=Ee(C,ut+4,it)+j*.94;if(Ur(V-ft)<8.5*f+W){const A=se((J-72)/3)*se((80.75-J)/1.75)*l,v=Ee(C,ut+5,it)+W+j*1.47+A*.28,N=Ee(C,ut+6,it)+W+j*1.86+A*.54,Y=(V+nt*bi(J,q)-ft)/v,H=(q-Q)/N,K=Y*Y+H*H;if(K<.99998){if(K<1e-12)q=Q+N,V=ft-nt*bi(J,q);else{const dt=1/On(K);q=Q+H*N*dt,V=ft+Y*v*dt-nt*bi(J,q)}xt=!0;const mt=(qe(0,Ur(V)-z)/tt)**2;if(!at&&mt<1&&mt+((q-et)/U)**2<.99998){const dt=N*On(qe(0,1-((V-ft)/v)**2)),ht=U*On(1-mt),bt=qe(Q+dt,et+ht),pt=Po(Q-dt,et-ht);q=bt-q<q-pt?bt:pt}}}}return xt?(O[F]=V,O[F+2]=q,!0):!1}return{profile:{chest:r,shoulder:c,arm:I,section:D,project:G,waist:g,hip:_,leg:M==null?void 0:M.leg},body:T,arms:L,data:C,wrist:b,wristSize:l,lower:M}}function dd(i=100,t,e,n){return Uo(i,t,e,n).profile}function Io(){const i=[],t=[],e=[];function n(o,a,c,h){i.push(o,a,c),t.push(h,h,h)}function r(o,a,c,h=1,p=!0){const f=i.length/3,l=p?a:a+1,m=h>0?(g,_,d)=>e.push(g,_,d):(g,_,d)=>e.push(g,d,_);for(let g=0;g<o.length;g++){const _=f+g*l;for(let d=0;d<l;d++){const[u,S,y,M=1]=c(o[g],d/a);if(n(h*u,S,y,M),!g||d>=a)continue;const C=_+d,R=_+(d+1)%l;m(C-l,C,R-l),m(R-l,C,R)}}for(const g of[!0,!1]){const _=g?f:f+l*(o.length-1);let d=0,u=0,S=0;for(let M=0;M<l;M++){const C=(_+M)*3;d+=i[C],u+=i[C+1],S+=i[C+2]}const y=i.length/3;n(d/l,u/l,S/l,t[_*3]);for(let M=0;M<a;M++){const C=_+M,R=_+(M+1)%l;g?m(y,C,R):m(y,R,C)}}}function s(o,a,c){const h=new Tn;h.setAttribute("position",new cn(i,3)),h.setAttribute("color",new cn(t,3)),h.setIndex(e),h.computeVertexNormals(),h.computeBoundingSphere();const p=new Lr({color:a,roughness:c,metalness:0,vertexColors:!0}),f=new en(h,p);return f.name=o,f.castShadow=!0,f.receiveShadow=!0,f}return{loft:r,mesh:s}}function ja(i,t=2){const e=[];for(let n=0;n<i.length-1;n++){const r=i[n][0],s=i[n+1][0],o=Math.max(1,Math.ceil((s-r)/t));for(let a=0;a<o;a++)e.push(xn(r,s,a/o))}return e.push(i.at(-1)[0]),e}function pd(i,t,e,n){const r=[[-2.59,76.92,.72,.33],[-.95,79.12,.82,.16],[.79,79.94,.85,-.02],[2.51,79.34,.81,-.28]],s=[0,.09,.18,.34,.48,.63,.8,.91,.955,.98,.995,1];for(const[o,a,c,h]of r)i.loft(s,12,(p,f)=>{const l=f*2*Bn,m=xn(70.68,a,p),g=c*n*(1.21-.36*p+.037*tn(p*Bn*4))*On(qe(.003,1-Sn((p-.887)/.113,0,1)**2)),_=.07-.56*p-(2.49+h)*p**1.75,u=6.37+n*o*(.92+.095*p)+.63*p-.22*p*p+tn(l)*g;return[e+_*n+an(l)*g*1.17-bi(m,u),-m,u,.79+.21*se(p/.53)]},t);i.loft(s,14,(o,a)=>{const c=a*2*Bn,h=n*(1.48-.64*o)*(.55+.45*se(o/.26))*On(qe(.003,1-Sn((o-.878)/.122,0,1)**2)),p=e-n*(.18+2.28*an(o*1.39)+.25*o),l=6.25+n*(1.35+3.42*an(o*1.79))+h*tn(c)*1.25,m=65.07+o*8.26;return[p+h*an(c)-bi(m,l),-m,l,.77+.23*se(o/.68)]},t)}function md({profile:i,body:t,arms:e,data:n,wrist:r,wristSize:s,lower:o}){const a=Io(),c=t.filter(([f])=>f<=(o?ji:48)),h=ja(c,1.46);a.loft(h,48,(f,l)=>{const[m,g,_]=i.section(-f),d=l*Bn*2,u=tn(d),S=an(d),y=se((f+18)/9)*se((-f-6)/2),M=se((f+27)/6)*se((-f-10)/6),C=m*S*(1-.245*y*u*u*qe(0,u)),R=_+g*u*(1+.077*M*S*S*qe(0,u)),w=1-se((f+8.2)/2.6)*se((2.5-f)/3)*(.12+.16*qe(0,u))-.08*se((f+2)/5);return[C,-f,R,w]});const p=ja(e.filter(([f])=>f<=73),2.08);p[0]=2,p.splice(-1,0,71.75,72.4,72.8);for(const f of[-1,1])a.loft(p,24,(l,m)=>{const g=(l-Zn)*Mn,_=Math.floor(g)*Nn+3,d=g-Math.floor(g),u=Ee(n,_,d),S=Ee(n,_+1,d),y=Ee(n,_+2,d),M=Ee(n,_+3,d),C=m*2*Bn,R=tn(C),T=an(C),w=l>71?On(qe(.04,1-((l-71)/2.08)**2)):1,E=S+M*R*w;return[u+y*T*w-bi(l,E),-l,E,.86+.14*se((l-62)/6)]},f),pd(a,f,r,s);return o?(o.build(a),a.mesh("Full dress form",11315620,.68)):a.mesh("Ivory dress form",14802132,.64)}function _d(i){const t=Io(),e=[44,44.23,44.55,45,46.5,47,47.21,47.46,48,50,52,54,56,59,61,63,65,67,68.5,70,72,74,76,77.5,78.5,79,79.5,80.5,82,84,87,91,95,99,102,106,110,114,117,120,123,127,132,137,141,143,145,147,148,148.45];for(const n of[-1,1])t.loft(e,32,(r,s)=>{const[o,a,c]=i.section(-r),h=se((r-65)/14),p=Do(r),f=Lo(r),l=(o-f)/(1-tn(p)),m=(2*s-1)*p,g=tn(m),_=an(m),d=se((r-47)/4)*se((148-r)/3),u=r<47.46?.31-.09*tn((r-44)*1.89):0,S=(.137*an(7*m+n*.19*an(s*Bn)+r*.022)+.088*tn(12*m-r*.065)+.068*tn(16*m+an(r*.16)))*d,y=Math.exp(-m*m*24),M=o+l*(g-1)+g*(u+S),C=c-(a+u+S)*_,R=1-se((Ur(M)-.2)/5),T=(1-.12*y-.27*R*h-.24*(r===47.46?1:0))*(.87+.13*se((r-59)/16));return[M,-r,C,T]},n,!1);return t.mesh("Charcoal trousers",4276552,.9)}function ep(i=100,t,e,n){const r=Uo(i,t,e,n),s=new yi;return s.name="Formline dress form",s.add(md(r)),r.lower||s.add(_d(r.profile)),{group:s,profile:r.profile}}function gd({m:i,profile:t,xyzAt:e,paths:n,torso:r,point:s,grid:o,neckX:a,neckZ:c,chestZ:h}){const{min:p,max:f,PI:l,sin:m,cos:g}=Math,_=r[0].length,d=[],u=C=>p(1,f(0,C)),S=C=>(C=u(C),C*C*(3-2*C)),y=[.52,.67,.92,1,.97,.94,.9,.94,1,.94,.86,.74,.64,.56],M=f(h,t.section(-19)[1]+1);for(let C=0;C<_;C++){const R=C*2*l/_-l,T=m(R),w=g(R),E=r[0][(_-C)%_],[x,b,L]=e(E),D=S((.93-Math.abs(w))/.64),I=f(0,-w),G=S((w-.48)/.52),O=S((w-.27)/.53),F=S((.36-w)/.78),B=f(4.3,5.65+(-.4+1.2*F)*D+.08*(i.hood-38)-1.65*I**6+.23*m(3*R)),W=i.hood*.628*G,J=5.4+.045*(i.hood-38)+I*1.15+(M-c+2.8)*O,gt=2.32*(G*G),Mt=m(6*R+.5)*.22,X=[[0,0],[.34,B*.58],[.74,B*.88],[1.42,B],[2.36,B-.28],[J*.57,B*.78+Mt-.12*W],[J*.79,B*.59+Mt-.24*W],[J*.94,B*.33-.43*W+Mt],[J-.38*gt,B*.07-.74*W],[J-.35-gt,-.55-W],[J-1.65-gt,-.74-W],[J-2.58-.61*gt,-.4-W*.56],[p(J-3.1,J*.68),.84-.19*W],[p(J-3.45,1.46+1.23*I),.82]];d.push(X.map(([it,ut],V)=>{if(V===0)return E;const q=(1.1+(.6+1.3*F)*D)*S((V-3)/5)*S((14-V)/2);return s(x+T*it,b+ut+q+.45*S((V-1)/2)-.2*m(V*.45)*G,L-w*it,V===1||V>=12?.91:V<4?.54:.27,2,y[V])}))}return d.push(d[0]),o(d,2,()=>"hood"),n.push({ids:d.slice(0,-1).map(C=>C[3]),type:"edge",closed:!0},{ids:d[_/2],type:"seam",closed:!0}),d}const{PI:vn,cos:Un,sin:le,abs:He,max:$t,min:de,hypot:Ja,pow:Gi}=Math,Vi=vn*2,_e=(i,t,e)=>i+(t-i)*e,Si=i=>de(1,$t(i,0)),Me=i=>(i=Si(i),i*i*(3-2*i)),Mi=(i,t)=>Array.from({length:i},(e,n)=>t(n)),br=48,Hi=32;function vd(i,t){const e=i.dims,n=i.kind==="tee",r=n||i.kind==="sweater",s=n?2:e.band,o=[],a=[],c=[],h=[],p=[],f=[],l=[],m=[],g=[];function _(z,rt,tt,et,U,yt=1,vt=0){const xt=a.length;return o.push(z,rt,tt),a.push(et),c.push(U),l.push(yt),m.push(vt),xt}const d=z=>o.slice(z*3,z*3+3),u=(z,rt,tt)=>{var U,yt,vt;const et=z[0].length;for(let xt=0;xt<z.length;xt++)for(let j=0;j<et;j++){const ft=z[xt][j],Q=(j+1)%et,A=(j+2)%et;if(ft<0)continue;const v=z[xt][Q],N=(U=z[xt+1])==null?void 0:U[j],Y=(yt=z[xt+1])==null?void 0:yt[Q];if(v>=0&&!(rt===2?xt===z.length-1:xt===0&&rt)&&h.push([ft,v,"stretch"]),N>=0&&h.push([ft,N,"stretch"]),v>=0&&N>=0&&Y>=0){h.push([ft,Y,"shear"],[v,N,"shear"]),rt===-1?p.push(ft,v,N,v,Y,N):!rt&&xt===at-1&&j%24>=8&&j%24<12?p.push(ft,N,Y,ft,Y,v):p.push(ft,N,v,v,N,Y);const H=tt(xt,j);f.push(H,H)}v>=0&&z[xt][A]>=0&&h.push([ft,z[xt][A],"bend"]),N>=0&&((vt=z[xt+2])==null?void 0:vt[j])>=0&&h.push([ft,z[xt+2][j],"bend"])}},S=e.chest-t.chest,y=Si((S+4)/31),M=n?de(e.chest,e.hem)-t.chest:S,C=y*(1-Me((M-(n?35:28))/22)),T=([.82,1.07,.86,.98,1.12,.99,.74][i.mat]??1)*de(1.24,$t(.72,1-(i.weight-345)/680)),w=$t(13.9,e.chest*.133,t.section(-19)[1]+1.68),E=$t(t.shoulder+2.6,de(e.shoulder*.5,t.shoulder+10)),x=$t(0,e.shoulder*.5-E),b=3.9+$t(-1.5,(e.shoulder*.5-t.shoulder-4)*.38)+.22*x,L=$t(b+8,24.4,de(e.length*.43,24+(e.chest-120)*.106,n?b+e.sleeve*.82:1/0)),D=$t(t.arm(.17,1)[3]+.7,de(w*.72,14.2)),I=t.arm(Si((L-5)/57),1),G=I[0]-I[3]-.88,O=z=>{const rt=t.arm(Si((-z-5)/57),1);return rt[0]-rt[3]-.95-1.6*Me((-z-25)/12)},F=n?e.band:2.45,B=r?$t(7.2,.5*e.neck)+F*.72:$t(8.75,t.section(0)[0]+1.25),W=r?$t(8,.43*e.neck)+F*.57:$t(8.4,t.section(0)[1]+1.1);function J(z){const[rt,tt,et]=t.section(z[1]-.38),U=Ja(z[0]/(rt+.61),(z[2]-et)/(tt+.61));return U<1&&(z[0]/=U,z[2]=et+(z[2]-et)/U),z}const at=4,gt=10,Mt=26,X=29;function it(z,rt){const tt=Un(z),et=le(z),U=_e(G,E,(tt+1)*.5)-et*et*2.35;return[rt*U,_e(-L,-b,(tt+1)*.5),-D*et+.15]}const ut=Mi(X+1,z=>Mi(br,rt=>{const tt=Vi*rt/br,et=le(tt),U=Un(tt),yt=rt<=24?rt-12:36-rt,vt=He(yt),xt=rt<=24?1:-1;if(z>at&&z<gt&&vt<5)return-1;const j=r?.37-5.95*$t(0,U)**1.5-1.7*de(0,U)**2:1.15-$t(0,U)*6.1+de(U,0)*.22,ft=[et*B,j,U*W-.15];r&&J(ft);let Q,A=.01,v=1,N=0;function Y(H){const K=(H-at)/(gt-at);if(vt<=5){const Et=vt===5?Math.sign(yt)*(5+H-at):H===at?yt:yt>=0?16-yt:-16-yt;return it(Et*Vi/Hi,xt)}const[mt,dt,ht]=it(Math.sign(yt)*(5+H-at)*Vi/Hi,xt),bt=(12-vt)/7,pt=w*(.84+.16*Me(K))+.4;return[mt*le(bt*1.11)/le(1.11),_e(_e(-10.4,-L,K),dt,bt*bt),_e(U>0?pt:-pt+.9,ht,bt*bt)]}if(z<=at){const H=z/at,K=Y(at);if(Q=ft.map((mt,dt)=>_e(mt,K[dt],H)),Q[1]+=le(H*vn)*(r?.79+.23*He(et):1.25+He(et)*.6),Q[2]+=le(H*vn)*U*2,z>0){const mt=He(Q[0])/t.shoulder,dt=.89-1.8*$t(0,mt-.48)-.087*Q[2]**2-12*$t(0,mt-1.09);Q[1]=$t(Q[1],dt)}A=z===0?1:z===1?.58:z===2?.24:z===3?.14:.07,v=.76+.24*H}else if(z<=gt)Q=Y(z),A=.035,v=1-.21*Gi(He(et),5);else{const H=de(1,(z-gt)/(Mt-gt)),K=$t(0,(z-Mt)/(X-Mt)),mt=_e(e.chest,e.hem,Me((H-.1)/.86)),dt=1-.026*le(H*vn)+.007*le(H*vn*3),ht=Me((H-.77+K*.13)/.31),bt=n?dt:dt*(1-.128*ht),pt=mt*.182*bt,Et=mt*.133*bt,Dt=(.17+.95*y)*T*(.44*le(5*tt+1.2*H)+.31*Un(7*tt-.5+2.5*H)+.14*le(9*tt+3.3*H)),At=.38*le(tt*3+H*10+.76*le(tt*3))+.29*le(tt*2-H*14),zt=n?.18:.76,It=(H+.61*He(et)-.72+.024*et)*7.4,Wt=C*T*et*et*(1-It*It)*Math.exp(-.61*It*It),k=(Dt*(1.05-H*.25)+At*(.24+.72*H*H)*T+.74*Wt)*(1-zt*Me((H-.82+K*.08)/.23)),St=_e(-L,-e.length+s,H)-K*s,ct=(.15*Un(2*tt)+.42*le(3*tt+.8)+.23*le(6*tt+H*4))*(1-.63*K),[_t,wt]=t.section(St),Rt=de($t(_t+.37,pt+k),O(St)+.13*k),Vt=$t(0,pt+k-Rt),Jt=[Rt*et,St+ct,.32+($t(wt+.37,Et+k)+Vt*(.18+.2*le(tt*2)**2))*U],ce=Y(gt);Q=Jt.map((Yt,he)=>_e(ce[he],Yt,he===1?de(1,H*5):Me(H*4.5))),A=.009+K*.026,v=1-.17*Gi(He(et),4)*(1-H)+.02*Un(4*tt),z>=Mt&&(v=z===Mt?n?.87:.7:n?.97:.87,N=n?0:1)}return _(...Q,A,0,v,N)}));u(ut,0,(z,rt)=>z<4?"shoulder":z<13?"chest":z>=Mt&&!n?"band":z>=Mt-3?"hem":"length"),g.push({ids:ut[Mt],type:n?"seam":"rib",closed:!0},{ids:ut[X],type:"edge",closed:!0});const V=[];for(const z of[-1,1]){const rt=Mi(Hi,Q=>{const A=Q-5;let v,N;return A<=5?(v=at,N=A):A<=11?(v=at+(A-5),N=5):A<=21?(v=gt,N=16-A):(v=gt-(A-21),N=-5),ut[v][z===1?12+N:36-N]}),tt=n?9:18,et=n?11:21,U=[rt],yt=$t(0,de(8,b+e.sleeve-64.7)),vt=b+e.sleeve-(n?1.11:3.2)-.62*yt,xt=$t(n?4.45:.82,L+s+(n?6:12)-vt),j=$t(1,de(2.55,(vt-s-b-12)/$t(1,L-b-xt))),ft=$t(6.4,de(10.8,e.chest*.036+3.7));for(let Q=1;Q<=et;Q++){const A=de(1,Q/tt),v=$t(0,(Q-tt)/(et-tt));U.push(Mi(Hi,N=>{const Y=(N-5)*Vi/Hi,H=Un(Y),K=le(Y),mt=d(rt[N]),dt=n?_e(mt[1],-vt+s-(1-H)*.5*xt,A)-s*v:_e(-b,-vt+s,A)-s*v-(1-H)*_e((L-b)/2,xt*.5,1-Gi(1-A,j)),ht=Si((-dt-5)/57),[bt,,pt,Et]=t.arm(ht,z),Pt=_e(ft,n?e.cuff/vn+.37:e.cuff*.54+.8,Me(A*.96)),Dt=Me((A-.76)/.24),At=Me((Q-tt+2.7)/4.1),zt=Me((-dt-62)/6),It=n?$t(Et+.71,Pt):_e($t(Et+.85,Pt),$t(Et+.55+zt*1.1,e.cuff/vn+.43)+.06*(e.cuff-10),Si(At)),Wt=(.28+.18*A)*le((n?5:12)*A+2*Y+.45*le(2*Y))+.13*le((n?7:16)*A+3*Y),k=(A-.56+.059*H+.038*K)*8,St=n?0:.46*$t(0,-K)*(1-k*k)*Math.exp(-.6*k*k),ct=T*(n?.32:1)*(1+.08*yt*le(A*vn)**2)*(.32*le(3*Y+A*4)+.23*Un(5*Y-3*A)+Wt+St),_t=It+(ct*(1-Dt*(n?.55:.85))+.24*le(vn*A))*(1-Me(v)),wt=Me((A-.41)/.4),Rt=Me((.28-H)/1.22)*(1-wt),Vt=_e(_t,de(_t,Et+.55),Rt),Jt=He(bt)+.55+.36*(1-wt)-zt*1.22,ce=[z*(Jt+Vt*H),dt+(n?.11:.34)*le(3*Y+A*9)*(1-v),pt-(_t+.5*Rt)*K+.16+zt*.95],Yt=1-Gi(1-de(1,A*2.95),1.8),he=ce.map((Fe,un)=>un===1?_e(mt[un],Fe,de(1,.58+Yt)):_e(mt[un],Fe,n?Me(A*1.23):Yt)),Ce=O(he[1])+1.28*de(1,Q/2)+.75*(1+H),ni=Me((.22-H)/.61)*de(1,Q/1.4);he[0]=z*_e(He(he[0]),$t(Ce,He(he[0])),ni);const ii=1-.17*Gi($t(0,-H),2)*(1-A*.5);return _(...he,.012+.045*Dt,z,ii*(Q===tt?n?.9:.69:Q>tt?n?.96:.86:1),Q>=tt&&!n?1:0)}))}for(let Q=1;Q<=9;Q++){const A=z===1?12+Q-5:36-(Q-5),v=[...ut.slice(2,4).map(K=>K[A]),...U.slice(0,5).map(K=>K[Q])],N=Me((5-He(Q-5))/4),Y=v.map(d);for(let K=0;K<3;K++){const mt=Y.map(ht=>ht.slice()),dt=(ht,bt)=>Ja(mt[ht][0]-mt[bt][0],mt[ht][1]-mt[bt][1],mt[ht][2]-mt[bt][2]);for(let ht=1;ht<v.length-1;ht++){const bt=dt(ht,ht-1),pt=dt(ht,ht+1),Et=bt/$t(.001,bt+pt),Pt=N*(ht===2?.77:ht<=3?.59:.31);for(let Dt=0;Dt<3;Dt++)Y[ht][Dt]=_e(mt[ht][Dt],_e(mt[ht-1][Dt],mt[ht+1][Dt],Et),Pt)}}const H=Me((t.shoulder+8.6-He(Y[2][0]))/3.5);Y[1][0]+=z*N*(.19+H*1.26),Y[1][1]+=.38*N,Y[2][0]+=z*N*H*.75,Y[2][1]-=N*H*.5;for(let K=3;K<=5;K++)Y[K][0]+=z*N*(K===3?1.38:K===4?1.16:.63);for(let K=1;K<v.length-1;K++)for(let mt=0;mt<3;mt++)o[3*v[K]+mt]=Y[K][mt]}u(U,z,Q=>Q>=tt?"cuff":"sleeve"),V.push(U);for(const[Q,A]of[[0,"seam"],[tt,n?"seam":"rib"],[et,"edge"]])g.push({ids:U[Q],closed:!0,type:A})}const q=[];if(r){const z=Mi(3,rt=>Mi(br,tt=>{const et=1-rt/3,[U,yt,vt]=d(ut[0][tt]),xt=Un(tt*Vi/br),j=F*(.75-.5*$t(0,xt)),ft=U*(1-et*F*.72/B),Q=vt*(1-et*j/W),A=yt+et*F*(.14+.69*$t(0,xt)**1.25-.15*de(0,xt));return _(...J([ft,A,Q]),.81,0,rt===0?.93:rt===1?1:.91,1)}));q.push(...z,ut[0]),u(q,2,rt=>n&&rt>0?"band":"neck"),g.push({ids:q[0],type:"edge",closed:!0},{ids:ut[0],type:"rib",closed:!0})}const nt=r?[]:gd({m:e,profile:t,xyzAt:d,paths:g,torso:ut,point:_,grid:u,neckX:B,neckZ:W,chestZ:w});return{rest:new Float32Array(o),pins:new Float32Array(a),regions:new Int8Array(c),links:h,tri:new Uint16Array(p),fields:f,tone:l,rib:m,torso:ut,sleeves:V,hood:nt,paths:g,collar:q,kind:i.kind||"hoodie"}}const{sin:ke,cos:qn,min:Zi,max:pe,abs:Fo,PI:Rr}=Math,Se=(i,t,e)=>i+(t-i)*e,zs=i=>pe(0,Zi(1,i)),Re=i=>(i=zs(i),i*i*(3-2*i)),ki=(i,t)=>pe(i,t)+.35*pe(0,1-Fo(i-t)/1.4)**2,Wi=(i,t)=>Array.from({length:i},(e,n)=>t(n));function xd(i,t){const e=t!=null&&t.leg?t:dd(i.body,i.bodyWaist,i.bodyHip,"pants"),n=i.dims,r=[],s=[],o=[],a=[],c=[],h=[],p=[],f=[],l=[];function m(j,ft,Q,A,v,N=1,Y=0){const H=s.length;return r.push(j,-ft,Q),s.push(A),o.push(v),f.push(N),l.push(Y),H}function g(j,ft,Q){var v,N;const A=j[0].length;for(let Y=0;Y<j.length;Y++)for(let H=0;H<A;H++){const K=(H+1)%A,mt=j[Y][H],dt=j[Y][K],ht=(v=j[Y+1])==null?void 0:v[H],bt=(N=j[Y+1])==null?void 0:N[K];if((!ft||Y>0)&&a.push([mt,dt,"stretch"],[mt,j[Y][(H+2)%A],"bend"]),ht!=null){a.push([mt,ht,"stretch"],[mt,bt,"shear"],[dt,ht,"shear"]),ft<0?c.push(mt,dt,ht,dt,bt,ht):c.push(mt,ht,dt,dt,ht,bt);const pt=Q(Y,H);h.push(pt,pt)}j[Y+2]&&a.push([mt,j[Y+2][H],"bend"])}}const _=48,d=36,u=3,S=10,y=16,M=29,C=7.6,R=1.78*Math.tanh(pe(0,e.waist-n.waist)/30),T=1.53*Math.tanh(pe(0,e.hip+5-n.hip)/30),w=pe(40,68.8+C-n.rise-.48*pe(0,28-n.rise))-R,E=68.8+.82*pe(0,n.rise-36.4)-T,x=Zi(E-5.8,pe(ji+1.5,w+n.band+5.6)),b=E+n.inseam,L=pe(0,b-144),D=b-.82*L,I=1.65*Math.tanh(L/4)*(1-.75*Re((n.opening-40)/20)),G=Re((n.waist-e.waist+4)/12),O=pe(.64,Zi(1.4,1-(i.weight-300)/600)),[F,B]=Br(n.waist,.727),[W,J]=Br(n.hip,.763),[at,gt]=e.section(-w),[Mt,X]=e.section(-x),it=pe(F,at+.43),ut=pe(B,gt+.42),V=pe(W,Mt+.74),q=pe(J,X+.73),nt=Wi(y+1,j=>Wi(_,ft=>{const Q=ft<=_/2?1:-1,v=((ft<=_/2?ft:_-ft)-12)/12,N=j<=u?0:Re((j-u)/(S-u)),Y=zs((j-S)/(y-S)),H=Re(Y),K=v*Rr*(.5+.22*H),mt=qn(K),dt=-ke(K),ht=j<=u?w+n.band*j/u:j<=S?Se(w+n.band,x,(j-u)/(S-u)):Se(x,E,Y)-3.65*H*v*v,bt=Re((ht-w-.32*n.band)/(x-w-.32*n.band)),pt=Se(it,V,bt),Et=Se(ut,q,bt),[Pt,Dt,At]=e.section(-ht),[zt,It,Wt,k]=e.leg(ht),St=pe(zt+Wt+.78,n.thigh*.304),ct=Rr*(.5+.22*H),_t=Se(ki(pt,Pt+.64),St,H)*(mt-qn(ct))/(1-qn(ct)),wt=Se(ki(Et,Dt+.63),pe(n.thigh*.173,k+1),H),Rt=ke(9*K+.23*Q)+.6*qn(15*K-.35*Y),Jt=((.055+.39*G)*(1-N)*Re((j-1)/3)+.075*N+.055*H)*O*Rt,ce=1-(j===u?.21:0)-.06*(1-N)-.12*H*v**4;return m(Q*pe(0,_t+Jt*mt*(1-v*v)),ht+.06*N*ke(K*4),Se(At,It,H)+(wt+Jt)*dt,j===0?1:j<=u?.54:j<6?.11:.028,3,ce,j<=u?1:0)}));g(nt,0,(j,ft)=>j<u?"band":j<u+3?"waist":j>y-4||ft===0||ft===_-1?"rise":"hip");const z=(j,ft="seam",Q=!1)=>p.push({ids:j,type:ft,closed:Q});z(nt[0],"edge",!0),z(nt[u],"rib",!0);for(const j of[0,24])z(nt.slice(u).map(ft=>ft[j]));const rt=nt[y][24],tt=nt[y][0],et=[rt,...Wi(d-25,j=>{const ft=(j+1)/(d-24),Q=Se(r[rt*3+2],r[tt*3+2],ft);return m(0,E-3.65*(1-2*ft)**2,Q,.085,3,.74)}),tt];for(let j=1;j<et.length;j++)a.push([et[j-1],et[j],"seam"]),j>1&&a.push([et[j-2],et[j],"bend"]);const[U]=e.leg(101),[yt]=e.leg(136),vt=[];for(const j of[-1,1]){const ft=[...Wi(25,A=>nt[y][(_+j*A)%_]),...et.slice(1,-1)],Q=[ft];for(let A=1;A<=M;A++){const v=A/M,N=Re((v-.05)/.37);Q.push(Wi(d,Y=>{const H=(Y-12)*Rr*2/d,K=qn(H),mt=-ke(H),dt=j*.34,ht=Zi(104,Se(E,D,.55)),bt=A<=13?Se(E,ht,A/13):A<M?Se(ht,D-1.95,(A-13)/(M-14)):D,pt=ft[Y]*3,Et=Re(A/5),Pt=bt+(-r[pt+1]-E)*(1-Et)+(.11*ke(3*H+j)+.04*qn(7*H))*v-I*Re((v-.8)/.2)*pe(0,mt)**2,[Dt,At,zt,It]=e.leg(Pt),Wt=A<=13?Se(n.thigh,n.knee,Re(A/13)):Se(n.knee,n.opening,(A-13)/(M-13)),k=zs((Wt-2*Rr*(zt+It)*.5+2)/18),St=ki(zt+.82,Wt*.151),ct=ki(It+.85,Wt*.166),_t=N*k*.72,wt=Se(Dt,Se(U,yt,Re((Pt-92)/52)),_t),Rt=Se(At,.62-.86*Re((Pt-93)/42),_t*(1-Re((Pt-136)/10))),Vt=ki(wt,St+.86+.32*N),Jt=(.06+.12*k+.32*Math.tanh(L/10))*Re((v-.68)/.26)*(1-Re((v-.92)/.08)),ce=ke(37*v+2.5*ke(H)-dt)+.27*ke(51*v-3.7*ke(H)+dt),Yt=.1*qn(6*H+dt+.42*ke(8*v))+.14*ke(4*H+.4*j+v),he=Re((v-.05)/.26)*Fo(mt)**26,Ce=(.22*he+Jt*ce+Yt*(.52+.64*k)+.11*Math.exp(-((v-.49)**2)*160)*ke(v*44-H*2))*O,ni=pe(.68,Vt+(St+Ce)*K),ii=Rt+(ct+Ce)*mt,Fe=1-(1-Zi(1,A/6))**2,un=(1-.2*pe(0,-K)**3)*(1-(A===M-1?.14:0))*(1+.047*he);return m(Se(r[pt],j*ni,Fe),Pt,Se(r[pt+2],ii,Fe),.009+.046*(1-Et),4*j,un)}))}g(Q,j,A=>A<6?"thigh":A===6||A===7?"inseam":A<17?"knee":A<M-4?"inseam":"opening"),z(Q[M-1],"seam",!0),z(Q[M],"edge",!0),z([...nt.slice(u).map(A=>A[j>0?12:36]),...Q.slice(1).map(A=>A[12])]),z(Q.map(A=>A[30])),vt.push(Q)}const xt={band:nt[2][0],waist:nt[0][3],hip:nt[10][5],rise:nt[14][0],thigh:vt[1][4][3],knee:vt[1][13][3],inseam:vt[1][20][34],opening:vt[1][M][3]};return{kind:"pants",rest:new Float32Array(r),pins:new Float32Array(s),regions:new Int8Array(o),links:a,tri:new Uint16Array(c),fields:h,tone:f,rib:l,seat:nt,legs:vt,paths:p,anchors:xt,sleeves:[],torso:nt,hood:[]}}function np(i,t){return i.kind==="pants"?xd(i,t):vd(i,t)}function Md(i,t){const e=Uint32Array.from({length:t},(g,_)=>_),n=Math.max(0,2*t-1),r=new Float64Array(6*n),s=new Int32Array(n),o=new Int32Array(n),a=new Int32Array(n);let c=0;const h=(g,_)=>i[g*6+_]+i[g*6+_+3];function p(g,_,d,u){let S=g,y=_-1;for(;S<y;){const M=h(e[S+y>>>1],u);let C=S,R=y;for(;C<=R;){for(;h(e[C],u)<M;)C++;for(;h(e[R],u)>M;)R--;if(C<=R){const T=e[C];e[C++]=e[R],e[R--]=T}}if(d<=R)y=R;else if(d>=C)S=C;else break}}function f(g,_){const d=c++;if(_-g===1)a[d]=o[d]=e[g];else{o[d]=-1;let u=0,S=-1;for(let M=0;M<3;M++){let C=1/0,R=-1/0;for(let T=g;T<_;T++){const w=h(e[T],M);C=Math.min(C,w),R=Math.max(R,w)}R-C>S&&(u=M,S=R-C)}const y=g+_>>>1;p(g,_,y,u),f(g,y),f(y,_),a[d]=Math.min(a[d+1],a[s[d+1]])}s[d]=c}function l(){!c&&t&&f(0,t);for(let g=c-1;g>=0;g--){const _=g*6,d=o[g];if(d>=0)for(let u=0;u<6;u++)r[_+u]=i[d*6+u];else{const u=_+6,S=s[g+1]*6;for(let y=0;y<3;y++)r[_+y]=Math.min(r[u+y],r[S+y]),r[_+3+y]=Math.max(r[u+3+y],r[S+3+y])}}}function m(g,_,d,u,S=t,y=0){const M=g[_],C=g[_+1],R=g[_+2],T=g[_+3]+y,w=g[_+4]+y,E=g[_+5]+y;for(let x=0;x<c;){const b=6*x;if(a[x]>=S||r[b]>T||r[b+1]>w||r[b+2]>E||r[b+3]+y<M||r[b+4]+y<C||r[b+5]+y<R){x=s[x];continue}const L=o[x++];if(L>=0&&u(d,L)===!1)return!1}return!0}return{refit:l,visit:m}}const{abs:Gt,min:Ti,max:gn,sqrt:Sd}=Math;function Fn(i,t,e,n,r,s=!1){const o=3*e,a=3*n,c=3*r,h=t[o]-t[a],p=t[o+1]-t[a+1],f=t[o+2]-t[a+2],l=t[c]-t[a],m=t[c+1]-t[a+1],g=t[c+2]-t[a+2],_=i[o]-i[a]-h,d=i[o+1]-i[a+1]-p,u=i[o+2]-i[a+2]-f,S=i[c]-i[a]-l,y=i[c+1]-i[a+1]-m,M=i[c+2]-i[a+2]-g,C=p*g-f*m,R=f*l-h*g,T=h*m-p*l,w=d*g-u*m+p*M-f*y,E=u*l-_*g+f*S-h*M,x=_*m-d*l+h*y-p*S,b=d*M-u*y,L=u*S-_*M,D=_*y-d*S,I=gn(Gt(C),Gt(w),Gt(b)),G=gn(Gt(R),Gt(E),Gt(L)),O=gn(Gt(T),Gt(x),Gt(D)),F=gn(I,G,O);function B(q){if(!(q>0&&q<=1.000000001))return 2;const nt=h+_*q,z=p+d*q,rt=f+u*q,tt=l+S*q,et=m+y*q,U=g+M*q,yt=tt*tt+et*et+U*U,vt=128*Number.EPSILON*gn(1,Gt(t[o]),Gt(t[o+1]),Gt(t[o+2]),Gt(h),Gt(p),Gt(f),Gt(l),Gt(m),Gt(g),q*Gt(_),q*Gt(d),q*Gt(u),q*Gt(S),q*Gt(y),q*Gt(M));if(yt<=vt*vt)return s||nt*nt+z*z+rt*rt<=vt*vt?Ti(1,q):2;const xt=(nt*tt+z*et+rt*U)/yt;return!s&&(xt<-1e-8||xt>1.00000001)?2:(nt-xt*tt)**2+(z-xt*et)**2+(rt-xt*U)**2<=(vt*(1+Gt(xt)))**2?Ti(1,q):2}const W=gn(Gt(h),Gt(p),Gt(f),Gt(l),Gt(m),Gt(g),Gt(_),Gt(d),Gt(u),Gt(S),Gt(y),Gt(M)),J=64*Number.EPSILON*W*gn(W,Gt(t[o]),Gt(t[o+1]),Gt(t[o+2]),Gt(i[o]),Gt(i[o+1]),Gt(i[o+2]));if(F===0||!s&&F<=J){let q=function(z,rt,tt,et,U,yt){const vt=et*et+U*U+yt*yt;return vt?B(-(z*et+rt*U+tt*yt)/vt):2};if(s)return 2;const nt=Ti(q(h,p,f,_,d,u),q(h-l,p-m,f-g,_-S,d-y,u-M));if(F===0||nt<=1)return nt}const at=F===I?b:F===G?L:D,gt=F===I?w:F===G?E:x,Mt=F===I?C:F===G?R:T;if(Gt(Mt)>Gt(at)+Gt(gt)+F*1e-10)return 2;if(Gt(at)<1e-13*F)return Gt(gt)<1e-13*F?2:B(-Mt/gt);const X=gt*gt-4*at*Mt,it=Gt(X)<=gn(1e-13*F,8*J)*F;if(X<0&&!it)return 2;const ut=-.5*(gt+(gt<0?-1:1)*Sd(gn(0,X))),V=Ti(B(ut/at),B(Mt/ut));return it&&V>1?B(-gt/(2*at)):V}function Qa(i,t,e,n,r,s,o){return o?Ti(Fn(i,t,e,r,s),Fn(i,t,n,r,s),Fn(i,t,r,e,n),Fn(i,t,s,e,n)):Ti(Fn(i,t,e,n,r),Fn(i,t,e,r,s),Fn(i,t,e,s,n))}const{abs:Ut,min:Xi,max:je,sqrt:qi}=Math;function In(i,t,e,n,r,s,o,a,c){return i*(r*c-s*a)-t*(n*c-s*o)+e*(n*a-r*o)}function to(i,t,e,n,r,s,o,a,c,h,p,f,l,m){let g,_;if(Ut(h)>=Ut(p)&&Ut(h)>=Ut(f)){if(h===0)return!1;g=(t*c-e*a)/h,_=(r*e-s*t)/h}else Ut(p)>=Ut(f)?(g=(e*o-i*c)/p,_=(s*i-n*e)/p):(g=(i*a-t*o)/f,_=(n*t-r*i)/f);if(!(_>=-1e-7&&_<=1.0000001))return!1;if(l){if(!(g<=1e-7&&g>=-1.0000001))return!1;m[0]=1+g,m[1]=-g,m[2]=_-1,m[3]=-_}else{if(!(g>=-1e-7&&g+_<=1.0000001))return!1;m[0]=1,m[1]=g+_-1,m[2]=-g,m[3]=-_}return!0}function Ed(i){const t=new Int32Array(4),e=new Float64Array(4),n=new Float64Array(4);function r(o,a,c,h,p,f,l,m,g,_,d){t[0]=c,t[1]=h,t[2]=p,t[3]=f;const u=d/qi(m*m+g*g+_*_);m*=u,g*=u,_*=u;let S=0,y=0;for(let C=0;C<4;C++){const R=t[C],T=3*R,w=e[C];S+=w*w*a[R],y+=w*(o[T]*m+o[T+1]*g+o[T+2]*_)}if(S<1e-10||y>=l)return!1;let M=0;for(let C=0;C<4;C++)M=je(M,Ut(e[C])*a[t[C]]);M>4*S&&(S=M/4);for(let C=0;C<4;C++){const R=t[C],T=3*R,w=a[R]*e[C]*(l-y)/S;o[T]+=m*w,o[T+1]+=g*w,o[T+2]+=_*w}return!0}function s(o,a,c,h,p,f,l,m,g,_=!1){s.initial=!1;const d=3*h,u=3*p,S=3*f,y=3*l,M=m?S:u,C=m?u:S,R=m?d:u,T=a[d]-a[M],w=a[d+1]-a[M+1],E=a[d+2]-a[M+2],x=a[C]-a[R],b=a[C+1]-a[R+1],L=a[C+2]-a[R+2],D=a[y]-a[M],I=a[y+1]-a[M+1],G=a[y+2]-a[M+2],O=o[d]-o[M]-T,F=o[d+1]-o[M+1]-w,B=o[d+2]-o[M+2]-E,W=o[C]-o[R]-x,J=o[C+1]-o[R+1]-b,at=o[C+2]-o[R+2]-L,gt=o[y]-o[M]-D,Mt=o[y+1]-o[M+1]-I,X=o[y+2]-o[M+2]-G,it=In(T,w,E,x,b,L,D,I,G),ut=In(O,F,B,x,b,L,D,I,G)+In(T,w,E,W,J,at,D,I,G)+In(T,w,E,x,b,L,gt,Mt,X),V=In(O,F,B,W,J,at,D,I,G)+In(O,F,B,x,b,L,gt,Mt,X)+In(T,w,E,W,J,at,gt,Mt,X),q=In(O,F,B,W,J,at,gt,Mt,X),nt=je(Ut(T),Ut(w),Ut(E),Ut(x),Ut(b),Ut(L),Ut(D),Ut(I),Ut(G),Ut(O),Ut(F),Ut(B),Ut(W),Ut(J),Ut(at),Ut(gt),Ut(Mt),Ut(X),1e-8),z=je(nt,Ut(a[d]),Ut(a[d+1]),Ut(a[d+2]),Ut(o[d]),Ut(o[d+1]),Ut(o[d+2])),rt=je(1e-17,96*Number.EPSILON*z*nt*nt);if(Ut(it)>Ut(ut)+Ut(V)+Ut(q)+rt)return!1;if((_||i)&&Ut(it)<=rt){const j=b*G-L*I,ft=L*D-x*G,Q=x*I-b*D;if(Ut(it)<=je(Ut(j),Ut(ft),Ut(Q))*32*Number.EPSILON*z&&(s.initial=to(T,w,E,x,b,L,D,I,G,j,ft,Q,m,e)),s.initial&&i){const A=i(a,h,p,f,l,j,ft,Q,m),v=Ut(ut)>rt?ut:Ut(V)>rt?V:q;if(A*v<0){if(_)return 0;if(r(o,c,h,p,f,l,g,j,ft,Q,A))return!0}}}let tt=2;if(je(Ut(it),Ut(ut),Ut(V),Ut(q))<=rt&&(tt=Qa(o,a,h,p,f,l,m),!(it||ut||V||q)&&tt>1))return!1;let et=1;n[0]=0;const U=V*V-3*q*ut;if(q===0){if(V!==0){const j=-ut/(2*V);j>0&&j<1&&(n[et++]=j)}}else if(U>0){const j=-V-(V<0?-1:1)*qi(U),ft=j/(3*q),Q=ut/j;Xi(ft,Q)>0&&Xi(ft,Q)<1&&(n[et++]=Xi(ft,Q)),je(ft,Q)>0&&je(ft,Q)<1&&(n[et++]=je(ft,Q))}n[et++]=1;let yt=it;for(let j=1;j<et;j++){let ft=n[j-1],Q=n[j];const A=yt;if(yt=((q*Q+V)*Q+ut)*Q+it,Ut(yt)<=16*Number.EPSILON*(((Ut(q)*Q+Ut(V))*Q+Ut(ut))*Q+Ut(it))&&(yt=0),A===0)continue;const v=A>0&&yt>0||A<0&&yt<0;if(v&&(j===et-1||Ut(yt)>rt||je(Ut(it),Ut(ut),Ut(V),Ut(q))<=rt))continue;let N=A,Y=v?0:yt;for(let k=0;Y!==0&&k<(_?36:25);k++){const St=(ft+Q)*.5,ct=((q*St+V)*St+ut)*St+it;if(ct===0){ft=Q=St;break}ct>0==A>0?(ft=St,N=ct):(Q=St,Y=ct)}const H=ft+(Q-ft)*(N/(N-Y));if(!(H>0&&H<=1))continue;if(H>=tt)break;const K=T+H*O,mt=w+H*F,dt=E+H*B,ht=x+H*W,bt=b+H*J,pt=L+H*at,Et=D+H*gt,Pt=I+H*Mt,Dt=G+H*X;let At=bt*Dt-pt*Pt,zt=pt*Et-ht*Dt,It=ht*Pt-bt*Et;const Wt=At*At+zt*zt+It*It;if(!Wt){m&&(tt=Xi(tt,Qa(o,a,h,p,f,l,!0)));continue}if(!(v&&Ut(K*At+mt*zt+dt*It)>Xi(1e-8,32*Number.EPSILON*z)*qi(Wt))&&to(K,mt,dt,ht,bt,pt,Et,Pt,Dt,At,zt,It,m,e)&&!(m&&Wt<1e-18*(ht*ht+bt*bt+pt*pt)*(Et*Et+Pt*Pt+Dt*Dt)&&je(Ut(mt*pt-dt*bt),Ut(dt*ht-K*pt),Ut(K*bt-mt*ht))>1.000001*qi(Wt)+128*Number.EPSILON*z*qi(ht*ht+bt*bt+pt*pt))){if(_)return H;if(r(o,c,h,p,f,l,g,At,zt,It,A<0?-1:1))return!0}}if(tt>1)return!1;if(_)return tt;const vt=tt*.975;let xt=!1;for(const j of[h,p,f,l])if(c[j])for(let ft=3*j;ft<3*j+3;ft++)o[ft]!==a[ft]&&(xt=!0),o[ft]=a[ft]+(o[ft]-a[ft])*vt;return xt}return s}const{min:No,max:eo,abs:As}=Math;function yd(i,t){const e=new Int32Array(t).fill(-1),n=new Int32Array(i.length);for(let r=0;r<i.length;r++){const s=i[r];n[r]=e[s],e[s]=r}return function(s,o,a,c,h,p,f,l,m){let g=0,_=0;const d=1e-9*eo(As(p),As(f),As(l));for(let u=0;u<=+m;u++){const S=u?c:o,y=u?h:a,M=3*S;for(let C=e[S];C!==-1;C=n[C]){const R=C%3,T=i[C+(R===2?-2:1)],w=i[C+(R===0?2:-1)];if(!(m&&T!==y&&w!==y))for(let E=0;E<(m?1:2);E++){const x=3*(E||m&&T===y?w:T),b=((s[x]-s[M])*p+(s[x+1]-s[M+1])*f+(s[x+2]-s[M+2])*l)*(u?-1:1);g=No(g,b),_=eo(_,b)}}}return+(_>d)-+(g<-d)}}function Td(i,t,e,n,r){const s=3*e,o=3*n,a=3*r,c=t[o]-t[s],h=t[o+1]-t[s+1],p=t[o+2]-t[s+2],f=t[a]-t[s],l=t[a+1]-t[s+1],m=t[a+2]-t[s+2],g=h*m-p*l,_=p*f-c*m,d=c*l-h*f,u=i[o]-i[s],S=i[o+1]-i[s+1],y=i[o+2]-i[s+2],M=i[a]-i[s],C=i[a+1]-i[s+1],R=i[a+2]-i[s+2],T=g*(h*R-p*C+S*m-y*l)+_*(p*M-c*R+y*f-u*m)+d*(c*C-h*M+u*l-S*f),w=g*(S*R-y*C)+_*(y*M-u*R)+d*(u*C-S*M);return T>0&&w>0?2:Fn(i,t,e,n,r,!0)}function Ad(i){const t=i.length,e=new Int32Array(t),n=new Float64Array(t),r=new Float64Array(4*t);function s(p){for(;e[p]!==p;)e[p]=e[e[p]],p=e[p];return p}function o(){e.fill(-1)}function a(p){return e[p]<0&&(e[p]=p,n[p]=1),s(p)}function c(p,f,l,m,g){const _=a(p),d=a(f),u=a(l),S=a(m);e[d]=e[u]=e[S]=_,n[_]=No(g,n[_],n[d],n[u],n[S])}function h(p,f,l){r.fill(0);for(let m=0;m<t;m++)if(e[m]>=0){const g=s(m)*4,_=3*m;if(i[m]){if(r[g+3]>=0){const d=1/i[m];for(let u=0;u<3;u++)r[g+u]+=(p[_+u]-f[_+u])*d;r[g+3]+=d}}else{for(let d=0;d<3;d++)r[g+d]=p[_+d]-f[_+d];r[g+3]=-1}}for(let m=0;m<t;m++)if(e[m]>=0&&i[m]){const g=s(m),_=4*g,d=3*m,u=l>=5?0:n[g]*.93,S=r[_+3]<0?1:l>=7?0:1/r[_+3];for(let y=0;y<3;y++){const M=p[d+y]-f[d+y];p[d+y]=f[d+y]+u*M+(1-u)*r[_+y]*S}}}return{clear:o,limit:c,apply:h}}const{min:ye,max:ue,sqrt:bs,abs:wr}=Math;function Gs(i,t){if(i[2]!=="seam")return!1;const e=3*i[0],n=3*i[1];return(i[3]??(t?Math.hypot(t[e]-t[n],t[e+1]-t[n+1],t[e+2]-t[n+2]):1/0))<1e-5}function bd(i,t){var e,n,r;if(((e=i.tri)==null?void 0:e.length)!==((n=t.tri)==null?void 0:n.length))return!1;if(!((r=i.tri)!=null&&r.length))return!0;if(i.tri!==t.tri){for(let s=0;s<i.tri.length;s++)if(i.tri[s]!==t.tri[s])return!1}if(i.links.length!==t.links.length)return!1;for(let s=0;s<i.links.length;s++){const o=i.links[s],a=t.links[s];if(!(o[2]!=="seam"&&a[2]!=="seam")&&(Gs(o,i.rest)!==Gs(a,t.rest)||o[0]!==a[0]||o[1]!==a[1]))return!1}return!0}function Rd(i,t){const e=i.tri;if(e.length%3)throw new RangeError("Incomplete triangle");const n=[],r=[],s=[],o=new Set,a=Int32Array.from({length:t},(f,l)=>l);function c(f){for(;a[f]!==f;)a[f]=a[a[f]],f=a[f];return f}for(const f of i.links)Gs(f,i.rest)&&(a[c(f[0])]=c(f[1]));for(let f=0;f<t;f++)a[f]=c(f);const h=new Uint8Array(t),p=[];for(let f=0;f<e.length;){const l=f;if(f+5<e.length){let _=0;for(let d=3;d<6;d++)_+=+(e[f+d]===e[f]||e[f+d]===e[f+1]||e[f+d]===e[f+2]);_===2&&(f+=3)}f+=3;const m=r.length,g=s.length;for(let _=l;_<f;_+=3)for(let d=0;d<3;d++){const u=e[_+d],S=e[_+(d+1)%3];if(!(Number.isInteger(u)&&u>=0&&u<t))throw new RangeError("Invalid triangle index");h[u]||(h[u]=1,r.push(u));const y=ye(u,S)*t+ue(u,S);o.has(y)||(o.add(y),s.push(u,S)),n.push(u)}p.push(l,f,m,r.length,g,s.length)}for(let f=0;f<t;f++)h[f]||(p.push(e.length,e.length,r.length,r.length+1,s.length,s.length),r.push(f));return{faces:Int32Array.from(n),points:Int32Array.from(r),edges:Int32Array.from(s),tiles:Int32Array.from(p),group:a}}function Cr(i){let t=new Int32Array(i),e=0;return{clear(){e=0},add(n,r,s,o){if(e+4>t.length){const a=new Int32Array(t.length*2);a.set(t),t=a}t[e++]=n,t[e++]=r,t[e++]=s,t[e++]=o},get size(){return e},get ids(){return t}}}function wd(i,t){const{tiles:e,points:n,edges:r,faces:s,group:o}=Rd(i,t),a=new Float64Array(6*t),c=new Float64Array(3*r.length),h=new Float64Array(e.length),p=Md(h,e.length/6),f=[Cr(4*t),Cr(16*t)],l=[Cr(2*t),Cr(8*t)],m=new Uint8Array(t),g=new Uint8Array(e.length/6),_=a.slice();let d,u,S=!1,y=!1,M=0;function C(w,E){for(let x=e[w+2];x<e[w+3];x++){const b=n[x],L=6*b,D=o[b],I=a[L]-M,G=a[L+1]-M,O=a[L+2]-M,F=a[L+3]+M,B=a[L+4]+M,W=a[L+5]+M;for(let J=e[E];J<e[E+1];J+=3){const at=s[J],gt=s[J+1],Mt=s[J+2];if(D===o[at]||D===o[gt]||D===o[Mt])continue;const X=6*at,it=6*gt,ut=6*Mt;F<ye(a[X],a[it],a[ut])||I>ue(a[X+3],a[it+3],a[ut+3])||B<ye(a[X+1],a[it+1],a[ut+1])||G>ue(a[X+4],a[it+4],a[ut+4])||W<ye(a[X+2],a[it+2],a[ut+2])||O>ue(a[X+5],a[it+5],a[ut+5])||d.add(b,at,gt,Mt)}}}function R(w,E){if(S&&w<E&&g[E])return;const x=w*6,b=E*6;C(x,b),x!==b&&C(b,x);for(let L=e[x+4];L<e[x+5];L+=2){const D=r[L],I=r[L+1],G=3*L,O=o[D],F=o[I],B=c[G]-M,W=c[G+1]-M,J=c[G+2]-M,at=c[G+3]+M,gt=c[G+4]+M,Mt=c[G+5]+M;for(let X=e[b+4];X<(x===b?L:e[b+5]);X+=2){const it=3*X;if(c[it]>at||c[it+3]<B||c[it+1]>gt||c[it+4]<W||c[it+2]>Mt||c[it+5]<J)continue;const ut=r[X],V=r[X+1];O===o[ut]||O===o[V]||F===o[ut]||F===o[V]||u.add(D,I,ut,V)}}}function T(w,E,x){const b=(M-x)*.5;if(S){let D=0;for(;D<w.length;D++){const I=D+D-D%3,G=ye(w[D],E[D]),O=ue(w[D],E[D]);if(G<a[I]-b||O>a[I+3]+b||!m[D/3|0]&&(G<_[I]-b||O>_[I+3]+b))break}if(D===w.length)return!1}if(S=!1,y){let D=0;for(let I=0;I<t;I++){const G=I*3,O=G*2;let F=0;for(;F<3&&!(ue(w[G+F],E[G+F])>_[O+F+3]+b||ye(w[G+F],E[G+F])<_[O+F]-b);F++);if(m[I]=+(F<3),D+=m[I],D>.21*t)break}if(!D)return!1;S=D<=.21*t}y=!0,S||(M=x+.26);const L=S?l:f;d=L[0],u=L[1],d.clear(),u.clear();for(let D=0;D<w.length;D++){const I=D+D-D%3;a[I]=ye(w[D],E[D]),a[I+3]=ue(w[D],E[D])}S||_.set(a);for(let D=0;D<r.length;D+=2){const I=6*r[D],G=6*r[D+1],O=3*D;for(let F=0;F<3;F++)c[O+F]=ye(a[I+F],a[G+F]),c[O+F+3]=ue(a[I+3+F],a[G+3+F])}for(let D=0;D<e.length;D+=6){const I=e[D],G=e[D+1];if(S){let O=I===G?m[n[e[D+2]]]:0;for(let F=I;F<G;F++)O|=m[s[F]];g[D/6]=O}for(let O=0;O<3;O++){let F=1/0,B=-1/0;for(let W=I;W<G;W++){const J=6*s[W]+O;F=ye(F,a[J]),B=ue(B,a[J+3])}if(I===G){const W=6*n[e[D+2]]+O;F=a[W],B=a[W+3]}h[D+O]=F,h[D+3+O]=B}}p.refit();for(let D=0;D<e.length;D+=6)(!S||g[D/6])&&p.visit(h,D,D/6,R,S?g.length:D/6+1,M);return!0}return{update:T,base:f,extra:l,moved:m,get partial(){return S}}}function Oo(){return{candidatePairs:0,faceContacts:0,edgeContacts:0,swept:0,refits:0,limited:0,rejected:0}}function no(i,t){const e=wd(i,t.length),n=Ed(yd(i.tri,t.length)),r=Oo(),s=[new Uint8Array(t.length),new Uint8Array(t.length)],o=Ad(t);let a=s[0];function c(){r.candidatePairs=r.faceContacts=r.edgeContacts=r.swept=r.refits=r.limited=r.rejected=0}let h=0;function p(l,m,g,_,d,u,S,y,M,C){const R=d*3,T=u*3,w=S*3,E=y*3,x=M?R:w;let b=!0;for(let L=0;L<3;L++){const D=M?ye(l[R+L],l[T+L],m[R+L],m[T+L]):ye(l[R+L],m[R+L]),I=M?ue(l[R+L],l[T+L],m[R+L],m[T+L]):ue(l[R+L],m[R+L]),G=M?ye(l[w+L],l[E+L],m[w+L],m[E+L]):ye(l[T+L],l[w+L],l[E+L],m[T+L],m[w+L],m[E+L]),O=M?ue(l[w+L],l[E+L],m[w+L],m[E+L]):ue(l[T+L],l[w+L],l[E+L],m[T+L],m[w+L],m[E+L]);if(D>O+_||G>I+_)return;(D>O||G>I)&&(b=!1)}if(C){if(!b)return;const L=n(l,m,t,d,u,S,y,M,_,!0);if(L===!1||!(t[d]||t[u]||t[S]||t[y]))return;o.limit(d,u,S,y,L),h=ue(h,_),r.limited++}else if(b&&n(l,m,t,d,u,S,y,M,_))r.swept++,h=ue(h,_);else{const L=l[T]-l[x],D=l[T+1]-l[x+1],I=l[T+2]-l[x+2],G=l[E]-l[w],O=l[E+1]-l[w+1],F=l[E+2]-l[w+2],B=l[R]-l[w],W=l[R+1]-l[w+1],J=l[R+2]-l[w+2],at=L*L+D*D+I*I,gt=G*G+O*O+F*F,Mt=L*G+D*O+I*F,X=B*L+W*D+J*I,it=B*G+W*O+J*F,ut=at*gt-Mt*Mt;let V,q,nt,z;if(M){if(ye(at,gt)<1e-12)return;let N=ut>1e-12?ye(1,ue(0,(Mt*it-gt*X)/ut)):0;const Y=ye(1,ue(0,(it+N*Mt)/gt));N=ye(1,ue(0,(Mt*Y-X)/at)),V=1-N,q=N,nt=Y-1,z=-Y}else if(ut<1e-12||(q=(it*Mt-gt*X)/ut,z=(X*Mt-at*it)/ut,V=1,nt=-1-q-z,ue(q,nt,z)>1e-6))return;let rt=l[R]*V+l[T]*q+l[w]*nt+l[E]*z,tt=l[R+1]*V+l[T+1]*q+l[w+1]*nt+l[E+1]*z,et=l[R+2]*V+l[T+2]*q+l[w+2]*nt+l[E+2]*z;const U=rt*rt+tt*tt+et*et;if(U>=_*_)return;const yt=bs(U);if(yt<1e-8){rt=m[R]*V+m[T]*q+m[w]*nt+m[E]*z,tt=m[R+1]*V+m[T+1]*q+m[w+1]*nt+m[E+1]*z,et=m[R+2]*V+m[T+2]*q+m[w+2]*nt+m[E+2]*z;let N=bs(rt*rt+tt*tt+et*et);if(N<1e-8&&(rt=D*F-I*O,tt=I*G-L*F,et=L*O-D*G,N=bs(rt*rt+tt*tt+et*et),N<1e-8))return;rt/=N,tt/=N,et/=N}else rt/=yt,tt/=yt,et/=yt;const vt=V*V*t[d]+q*q*t[u]+nt*nt*t[S]+z*z*t[y];if(vt<1e-9)return;const xt=ue(vt,.25*ue(wr(V)*t[d],wr(q)*t[u],wr(nt)*t[S],wr(z)*t[y])),j=(_-yt)/xt,ft=j*V*t[d],Q=j*q*t[u],A=j*nt*t[S],v=j*z*t[y];l[R]+=rt*ft,l[R+1]+=tt*ft,l[R+2]+=et*ft,l[T]+=rt*Q,l[T+1]+=tt*Q,l[T+2]+=et*Q,l[w]+=rt*A,l[w+1]+=tt*A,l[w+2]+=et*A,l[E]+=rt*v,l[E+1]+=tt*v,l[E+2]+=et*v,h=ue(h,_-yt)}a[d]=a[u]=a[S]=a[y]=1,g[d]=g[u]=g[S]=g[y]=1,M?r.edgeContacts++:r.faceContacts++}function f(l,m,g,_,d){let u=0;for(let S=0;S<18;S++){e.update(l,m,_)&&r.refits++;const{base:y,extra:M,moved:C,partial:R}=e;r.candidatePairs=(y[0].size+y[1].size+(R?M[0].size+M[1].size:0))/4;const T=S>=2?S:0,w=s[1-S%2];a=s[S%2],a.fill(0),o.clear(),h=0;for(let b=0;b<2;b++)for(let L=0;L<=+R;L++){const D=(L?M:y)[b],I=D.ids;for(let G=0;G<D.size;G+=4){const O=I[G],F=I[G+1],B=I[G+2],W=I[G+3];S&&!(w[O]|w[F]|w[B]|w[W])||R&&L!==(C[O]|C[F]|C[B]|C[W])||p(l,m,g,_,O,F,B,W,!!b,T)}}const E=i.tri;let x=!1;for(let b=0;b<E.length;b+=3){const L=E[b],D=E[b+1],I=E[b+2];if(S&&!(w[L]|w[D]|w[I]|a[L]|a[D]|a[I])||!(t[L]||t[D]||t[I]))continue;const G=Td(l,m,L,D,I);G>1||(o.limit(L,D,I,I,G),a[L]=a[D]=a[I]=1,g[L]=g[D]=g[I]=1,r.limited++,x=!0,h=ue(h,_))}if(!h)return u;(T||x)&&o.apply(l,m,S),d&&d(a),u=ue(u,h)}return r.rejected++,l.set(m),!1}return{solve:f,stats:r,reset:c}}const{min:Kn,max:Qn,sqrt:Xe,exp:Rs,imul:ws,floor:jn}=Math,Cs=(i,t,e)=>Kn(e,Qn(t,i)),Cd=981,Pd={stretch:0,shear:1,bend:2,seam:3},io=[[.036,.49,3.7,545,10,.27,.54],[.112,1.3,12.9,434,8.1,.18,.43],[.057,.69,6.1,471,12,.38,.64],[.083,1.02,8.7,402,9.2,.31,.55],[.165,1.49,15.6,368,8.5,.24,.32],[.195,1.63,12.5,337,10.6,.34,.52],[.041,.73,6.4,490,9.7,.3,.41]];function ro(i,t){if(!Number.isInteger(t)||t<1||i.rest.length!==3*t||i.pins&&i.pins.length!==t||i.regions&&i.regions.length!==t)throw new RangeError("Cloth vertex layout changed. Rebuild the solver.");for(let e=0;e<3*t;e++)if(!Number.isFinite(i.rest[e]))throw new RangeError("Invalid fit coordinate")}function so(i){return{start:new Uint32Array(i),end:new Uint32Array(i),compliance:new Float32Array(i),lambda:new Float32Array(i),current:new Float32Array(i),goal:new Float32Array(i)}}function Ps(i,t,e){const n=i[t]-i[e],r=i[t+1]-i[e+1],s=i[t+2]-i[e+2];return Xe(n*n+r*r+s*s)}function Ds(i,t,e,n,r){const{start:s,end:o,current:a,compliance:c,lambda:h}=e,p=r?-1:1,f=r?-1:s.length;for(let l=r?s.length-1:0;l!==f;l+=p){const m=s[l],g=o[l],_=i[g]-i[m],d=i[g+1]-i[m+1],u=i[g+2]-i[m+2],S=Xe(_*_+d*d+u*u);if(S<1e-7)continue;const y=t[m/3],M=t[g/3],C=c[l]*n,R=(S-a[l]-C*h[l])/(y+M+C);h[l]+=R;const T=y*R/S,w=M*R/S;i[m]+=T*_,i[m+1]+=T*d,i[m+2]+=T*u,i[g]-=w*_,i[g+1]-=w*d,i[g+2]-=w*u}}function Dd(i){const t=1<<Math.ceil(Math.log2(Qn(128,4*i))),e=t-1,n=new Int32Array(t),r=new Int32Array(i),s=(o,a,c)=>(ws(o,73856093)^ws(a,19349663)^ws(c,83492791))&e;return function(a,c,h,p,f){n.fill(-1);const l=.5/f,m=f*f;for(let g=0,_=0;g<i;g++,_+=3){const d=a[_],u=a[_+1],S=a[_+2],y=h[g],M=jn(d*l-.5),C=jn(u*l-.5),R=jn(S*l-.5);for(let w=0;w<8;w++){const E=s(M+(w&1),C+(w>>1&1),R+(w>>2));for(let x=n[E];x!==-1;x=r[x]){if(h[x]===y)continue;const b=3*x,L=c[g]+c[x];if(L<1e-7)continue;let D=a[b]-a[_],I=a[b+1]-a[_+1],G=a[b+2]-a[_+2];const O=D*D+I*I+G*G;if(O>=m)continue;const F=p[b]-p[_],B=p[b+1]-p[_+1],W=p[b+2]-p[_+2],J=F*F+B*B+W*W;if(J<=m*4)continue;let at=Xe(O);at<1e-5&&(D=F,I=B,G=W,at=Xe(J));const gt=.86*(f-Xe(O))/(L*at),Mt=c[g]*gt,X=c[x]*gt;a[_]-=Mt*D,a[_+1]-=Mt*I,a[_+2]-=Mt*G,a[b]+=X*D,a[b+1]+=X*I,a[b+2]+=X*G}}const T=s(jn(a[_]*l),jn(a[_+1]*l),jn(a[_+2]*l));r[g]=n[T],n[T]=g}}}function ip(i,t,e={}){var ut;const n=i.rest.length/3;ro(i,n);const r=new Float32Array(i.rest),s=new Float32Array(3*n),o=new Float32Array(3*n),a=new Float32Array(3*n),c=r.slice(),h=r.slice(),p=new Float32Array(n),f=new Float32Array(n),l=new Int8Array(n),m=new Uint8Array(n),g=Dd(n),_=r.slice(),d=Oo();let u=(ut=i.tri)!=null&&ut.length?no(i,p):null,S=so(i.links.length),y=!1;const M=c.slice();let C=S.current.slice(),R=0,T=0,w=0,E=0,x=!1,b=-1,L=[],D=[0,0,0];function I(V,q){var Q,A;const nt=io[e.mat]||io[0],z=Cs(Number(e.weight)||360,125,600)/360,[rt,tt,et,U,yt,vt,xt]=nt,j=[rt*z,tt*z,et*z,.0018];w=xt+.14*(z-1),R=yt/Xe(z),T=vt,E=U/Xe(z),h.set(V.rest),y=!1;for(let v=0;v<n;v++){const N=Cs(((Q=V.pins)==null?void 0:Q[v])||0,0,1);p[v]=1-N,f[v]=3100*N/Qn(1e-4,1-N),l[v]=((A=V.regions)==null?void 0:A[v])??0,l[v]!==l[0]&&(y=!0)}const ft=S.start.length!==V.links.length;ft&&(S=so(V.links.length),C=S.current.slice());for(let v=0;v<V.links.length;v++){const N=V.links[v],Y=N[0],H=N[1],K=Pd[N[2]];if(!(Y>=0&&Y<n&&H>=0&&H<n&&Number.isInteger(Y)&&Number.isInteger(H)&&Number.isInteger(K)))throw new RangeError("Invalid cloth link");const mt=Y*3,dt=H*3,ht=N[3]??Ps(h,mt,dt);if(!Number.isFinite(ht)||ht<0)throw new RangeError("Invalid rest length");q?S.current[v]=ht:(ft||S.start[v]!==mt||S.end[v]!==dt)&&(S.current[v]=Ps(c,mt,dt)),S.start[v]=mt,S.end[v]=dt,S.goal[v]=ht,S.compliance[v]=j[K]}x=!q}function G(V,q=t,nt=e){var rt;ro(V,n);let z=0;for(const tt of["chest","waist","hip"]){const et=(q==null?void 0:q[tt])-(t==null?void 0:t[tt]);Number.isFinite(et)&&(z=Qn(z,Math.abs(et)))}if(t=q,e=nt,I(V,!1),bd(i,V)||(u=(rt=V.tri)!=null&&rt.length?no(V,p):null),i=V,z>3){const tt=Kn(.65,3/z);for(let et=0;et<r.length;et++)r[et]=h[et]+(r[et]-c[et])*tt,s[et]*=tt;c.set(h),S.current.set(S.goal),x=!1,at(),u&&(u.reset(),u.solve(r,h,m,w*.3,at)===!1&&(s.fill(0),at()))}b>=0&&(L=O(b))}function O(V){const q=[];for(let nt=0;nt<n;nt++){if(!p[nt]||l[nt]!==l[V])continue;const z=Ps(h,3*nt,3*V)/10;z<1&&q.push(3*nt,p[nt]*(1-z*z)**2)}return q}function F(V,q){if(q==null){b=-1,L=[];return}if(!(Number.isInteger(V)&&V>=0&&V<n))throw new RangeError("Invalid grab point");!Number.isFinite(q[0])||!Number.isFinite(q[1])||!Number.isFinite(q[2])||(V!==b&&(L=O(V)),b=V,D[0]=q[0],D[1]=q[1],D[2]=q[2])}function B(V){const q=3*b;let nt=D[0]-c[q],z=D[1]-c[q+1],rt=D[2]-c[q+2];const tt=Kn(1,15/(Xe(nt*nt+z*z+rt*rt)||1));nt=c[q]+tt*nt-r[q],z=c[q+1]+tt*z-r[q+1],rt=c[q+2]+tt*rt-r[q+2];const et=Kn(1-Rs(-47*V),130*V/(Xe(nt*nt+z*z+rt*rt)||1));for(let U=0;U<L.length;U+=2){const yt=L[U],vt=L[U+1]*et;r[yt]+=vt*nt,r[yt+1]+=vt*z,r[yt+2]+=vt*rt}}const W=new Float32Array(3);function J(V,q,nt,z,rt){return W[0]=V,W[1]=q,W[2]=nt,t.project(W,0,z,rt)}function at(V){if(t!=null&&t.project)for(let q=0,nt=0;q<n;q++,nt+=3){if(V&&!V[q])continue;const z=r[nt],rt=r[nt+1],tt=r[nt+2],et=l[q],U=t.shoulder?Cs((rt+11)*.25,0,1):0;if(!U){t.project(r,nt,et,w)&&(m[q]=1);continue}const yt=U*(et===2?.9:.74),vt=w+U*(et===2?.83:.75);r[nt+1]=rt-yt;const xt=t.project(r,nt,et,vt);if(r[nt+1]=rt,!xt||(m[q]=1,rt>3))continue;const j=r[nt]-z,ft=r[nt+2]-tt,Q=rt-yt;let A=0,v=Kn(3.5-Q,Xe(j*j+ft*ft)),N=j*j+ft*ft,Y=r[nt],H=rt,K=r[nt+2];const mt=.61803398875;let dt=v*(1-mt),ht=v*mt;J(z,Q+dt,tt,et,vt);let bt=(W[0]-z)**2+dt*dt+(W[2]-tt)**2;bt<N&&(N=bt,Y=W[0],H=rt+dt,K=W[2]),J(z,Q+ht,tt,et,vt);let pt=(W[0]-z)**2+ht*ht+(W[2]-tt)**2;pt<N&&(N=pt,Y=W[0],H=rt+ht,K=W[2]);for(let Et=0;Et<22&&v-A>14e-5;Et++){const Pt=bt<pt;Pt?(v=ht,ht=dt,pt=bt,dt=v-mt*(v-A)):(A=dt,dt=ht,bt=pt,ht=A+mt*(v-A));const Dt=Pt?dt:ht;J(z,Q+Dt,tt,et,vt);const At=(W[0]-z)**2+Dt*Dt+(W[2]-tt)**2;At<N&&(N=At,Y=W[0],H=rt+Dt,K=W[2]),Pt?bt=At:pt=At}r[nt]=Y,r[nt+1]=H,r[nt+2]=K}}function gt(V){const q=1-Rs(-26*V);let nt=0;for(let z=0,rt=0;z<n;z++,rt+=3){const tt=h[rt]-c[rt],et=h[rt+1]-c[rt+1],U=h[rt+2]-c[rt+2],yt=tt*tt+et*et+U*U;nt=Qn(nt,yt);const vt=1-.31*p[z]/(1+yt/80),xt=yt<1e-7?1:q;r[rt]+=vt*xt*tt,r[rt+1]+=vt*xt*et,r[rt+2]+=vt*xt*U,c[rt]+=xt*tt,c[rt+1]+=xt*et,c[rt+2]+=xt*U}for(let z=0;z<S.current.length;z++){const rt=S.goal[z]-S.current[z];nt=Qn(nt,rt*rt),S.current[z]+=rt*q}nt<1e-6&&(c.set(h),S.current.set(S.goal),x=!1)}function Mt(V,q=!1){u&&_.set(r);const nt=x&&u;nt&&(M.set(c),C.set(S.current)),x&&gt(V),a.set(r);const z=V*V,rt=Rs(-R*V),tt=1/(3600*z);for(let et=0,U=0;et<n;et++,U+=3){if(!p[et]){r[U]=c[U],r[U+1]=c[U+1],r[U+2]=c[U+2];continue}const yt=1/(1+z*(f[et]+E)),vt=1/(1+z*(f[et]+.38*E));r[U]=c[U]+(r[U]-c[U]+s[U]*V*rt)*vt,r[U+1]=c[U+1]+(r[U+1]-c[U+1]+s[U+1]*V*rt-Cd*z)*yt,r[U+2]=c[U+2]+(r[U+2]-c[U+2]+s[U+2]*V*rt)*vt}if(m.fill(0),S.lambda.fill(0),b>=0&&B(V),Ds(r,p,S,tt,!1),Ds(r,p,S,tt,!0),at(),y&&g(r,p,l,c,2*w),Ds(r,p,S,tt,!1),at(),u&&u.solve(r,_,m,w*.3,at)===!1){if(nt&&(c.set(M),S.current.set(C),x=!0),!q)Mt(V*.5,!0),Mt(V*.5,!0);else for(let et=0;et<s.length;et++)m[et/3|0]&&(s[et]*=.25);return}for(let et=0,U=0;et<n;et++,U+=3){const yt=r[U]-a[U],vt=r[U+1]-a[U+1],xt=r[U+2]-a[U+2],j=Xe(yt*yt+vt*vt+xt*xt),ft=p[et]?(m[et]?1-T:1)*Kn(1/V,175/(j||1)):0;s[U]=yt*ft,s[U+1]=vt*ft,s[U+2]=xt*ft}}let X=.5;function it(V=1/60){if(!Number.isFinite(V)||V<=0)return 0;u==null||u.reset(),X+=Kn(2,V*60);const q=jn(X);if(X-=q,!q)return 0;o.set(r);for(let z=0;z<q;z++)Mt(1/60);let nt=0;for(let z=0;z<r.length;z+=3){const rt=r[z]-o[z],tt=r[z+1]-o[z+1],et=r[z+2]-o[z+2];nt=Qn(nt,rt*rt+tt*tt+et*et)}return Xe(nt)}return I(i,!0),at(),{positions:r,step:it,retarget:G,grab:F,get contactStats(){return(u==null?void 0:u.stats)??d}}}const{min:En,max:ti,sin:Ld,cos:ao,PI:oo,floor:Ud,sqrt:Ls,abs:Id}=Math;function Fd(){const n=new Float32Array(1395),r=new Uint8Array(1395),s=new Int32Array(3*1395).fill(-1),o=[],a=[];let c=1395;function h(C,R,T){s[T]=c++,o.push(C),a.push(R)}for(let C=0;C<31;C++)for(let R=0;R<45;R++){const T=C*45+R;R+1<45&&h(T,T+1,T*3),C+1<31&&h(T,T+45,T*3+1),R+1<45&&C+1<31&&h(T+1,T+45,T*3+2)}const p=new Float32Array(c-1395),f=new Float32Array(1395*2),l=new Float32Array(1395),m=new Float32Array(c*3),g=[],_=[];for(let C=0;C<1395;C++)f[2*C]=C%45/2-11,f[2*C+1]=10+Ud(C/45)/2;function d(C,R,T,w,E,x){const b=r[C],L=r[R],D=r[T];if(b+L+D===3){_.push(C,R,T);return}!b&&!L&&!D||(g.length=0,b&&g.push(C),b!==L&&g.push(s[w]),L&&g.push(R),L!==D&&g.push(s[E]),D&&g.push(T),D!==b&&g.push(s[x]),_.push(g[0],g[1],g[2]),g.length===4&&_.push(g[0],g[2],g[3]))}let u,S;function y(C,R){if(C===u&&R===S)return!1;u=C,S=R,_.length=0;for(let T=0;T<1395;T++){const w=f[2*T+1],E=f[2*T],x=ti(0,En(1,1-(24.94-w)/R)),b=En(1,x/.69),L=C*(.58+.42*b*(.42+.58*b)),D=En(w-(24.94-R),24.94-w,L-Id(E));n[T]=D,r[T]=+(D>0);const I=E/L;l[T]=.33+Ld(oo*x)*(.53+.096*ao(I*oo)+.1*ao(I*7));const G=.79+.21*En(1,ti(0,D/.38));m.fill(G,3*T,3*T+3)}for(let T=0;T<o.length;T++){const w=o[T],E=a[T],x=n[w],b=n[E];p[T]=r[w]===r[E]?.5:ti(.003,En(.997,x/(x-b))),m.fill(.79,(1395+T)*3,(1395+T+1)*3)}for(let T=0;T+1<31;T++)for(let w=0;w+1<45;w++){const E=T*45+w,x=E+1,b=E+45;d(E,b,x,3*E+1,3*E+2,3*E),d(x,b,b+1,3*E+2,3*b,3*x+1)}return!0}function M(C,R){for(let T=0;T<1395;T++)R(C,3*T,f[T*2+1],f[T*2],l[T]);for(let T=0;T<p.length;T++){const w=3*o[T],E=3*a[T],x=3*(1395+T),b=p[T];C[x]=C[w]+b*(C[E]-C[w]),C[x+1]=C[w+1]+b*(C[E+1]-C[w+1]),C[x+2]=C[w+2]+b*(C[E+2]-C[w+2])}}return{ids:_,count:c,colors:m,render:M,resize:y}}function Nd(){const i=[],t=[],e=new Map;function n(s,o){const a=[];for(let c=0;c<s.length;c++){const[h,p]=s[c],[f,l]=s[(c+1)%s.length],m=o(h,p),g=o(f,l);m>=0&&a.push([h,p]),m*g<0&&a.push([h+(f-h)*m/(m-g),p+(l-p)*m/(m-g)])}return a}for(let s=0;s<3;s++){const o=7.9+.4*s;for(let a=7;a<=8;a++)for(let c=2;c<=3;c++)for(const h of[1,-1]){let p=[[2.68,o],[2.68,o+.24],[3.75-s*.33,o+.24],[4-s*.33,o]];for(const l of[m=>m-c,m=>c+1-m,(m,g)=>g-a,(m,g)=>a+1-g,(m,g)=>h*(a+c+1-g-m)])p=n(p,l);if(p.length<3)continue;const f=p.map(([l,m])=>{const g=Math.round(l*1e6)+"/"+Math.round(m*1e6);return e.has(g)||(e.set(g,i.length/2),i.push(l,m)),e.get(g)});for(let l=2;l<p.length;l++){const m=f[0],g=f[l-1],_=f[l];m!==g&&m!==_&&g!==_&&t.push(m,g,_)}}}function r(s,o){for(let a=0;a<i.length;a+=2)o(s,3*a/2,i[a+1],i[a],.11)}return{ids:t,count:i.length/2,render:r}}function Od({torso:i,tri:t}){var l,m,g;const e=new Uint8Array(i.length*48);for(let _=7;_<=25;_++)for(let d=-11;d<=11;d++){const u=i[_][(d+48)%48];u>=0&&(e[u]=1)}const n=[],r=Array.from(e,()=>[]);for(let _=0;_<t.length;_+=3){const d=t[_],u=t[_+1],S=t[_+2];if(!e[d]&&!e[u]&&!e[S])continue;const y=n.length;n.push(3*d,3*u,3*S),(l=r[d])==null||l.push(y),(m=r[u])==null||m.push(y),(g=r[S])==null||g.push(y)}const s=r.map((_,d)=>e[d]?{id:d*3,ring:_}:null).filter(Boolean),o=new Float32Array(n.length),a=new Float32Array(n.length),c=new Float32Array(e.length*3),h=new Float32Array(e.length*3),p=h.slice();function f(_,d){for(const{id:u,ring:S}of s){let y=_[u];for(const M of S)for(let C=M;C<M+3;C++)e[n[C]/3]&&(y=En(y,_[n[C]]*1.6+.02));d[u]=y}}return function(d,u){for(let S=0;S<n.length;S+=3){const y=n[S],M=n[S+1],C=n[S+2],R=d[M]-d[y],T=d[M+1]-d[y+1],w=d[M+2]-d[y+2],E=d[C]-d[y],x=d[C+1]-d[y+1],b=d[C+2]-d[y+2],L=T*b-w*x,D=w*E-R*b,I=R*x-T*E,G=Ls(L*L+D*D+I*I),O=1/ti(1e-12,G);o[S]=L*O,o[S+1]=D*O,o[S+2]=I*O,a[S]=G/Ls(ti(1e-12,R*R+T*T+w*w,E*E+x*x+b*b,(R-E)**2+(T-x)**2+(w-b)**2))}for(const{id:S,ring:y}of s){let E=function(x,b,L){const D=1/ti(1e-12,Ls(x*x+b*b+L*L));x*=D,b*=D,L*=D;let I=1;for(let G=0;G<y.length;G++){const O=y[G];if(I=En(I,o[O]*x+o[O+1]*b+o[O+2]*L),I<=T)return}M=x,C=b,R=L,T=I},M=0,C=0,R=0,T=-1/0,w=1/0;for(const x of y)w=En(w,a[x]);if(E(u[S],u[S+1],u[S+2]),T<.42)for(let x=0;x<y.length;x++){const b=y[x],L=o[b],D=o[b+1],I=o[b+2];for(let G=0;G<x;G++){const O=y[G],F=o[O],B=o[O+1],W=o[O+2];E(L+F,D+B,I+W);for(let J=0;J<G;J++){const at=y[J],gt=o[at]-L,Mt=o[at+1]-D,X=o[at+2]-I,it=(B-D)*X-(W-I)*Mt,ut=(W-I)*gt-(F-L)*X,V=(F-L)*Mt-(B-D)*gt,q=it*L+ut*D+V*I<0?-1:1;E(it*q,ut*q,V*q)}}}c[S]=M,c[S+1]=C,c[S+2]=R,h[S]=T<.015?0:En(1,.65*w*T*ti(.12,T))}f(h,p),f(p,h);for(const{id:S}of s){const y=h[S];c[S]*=y,c[S+1]*=y,c[S+2]*=y}return c}}const{floor:Us,sin:Bo,cos:zo,PI:Bd,min:Ir,max:Ki,hypot:zd}=Math,Vs=Bd*2,Gd=["#303038","#e9e2d6","#26344d"],Vd=(i,t)=>Array.from({length:i},(e,n)=>t(n)),Pr=(i,t,e)=>{const n=new en(i,t);return n.name=e,n.frustumCulled=!1,n.castShadow=n.receiveShadow=!0,n};function Fr(i,t,e){const n=new Tn,r=new ze(new Float32Array(i*3),3);return r.setUsage(35048),n.setAttribute("position",r),e&&n.setAttribute("color",new cn(e,3)),n.setIndex(new Gr(t,1)),n}function Nr(i){i.attributes.position.needsUpdate=!0,i.computeVertexNormals(),i.computeBoundingSphere()}function Hd(i,t){i.customProgramCacheKey=()=>t;const r=t==="sweater"?`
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
    ${r}`)},i}function kd(i){const t=[],e=[];let r=0;const s=i.paths.map(h=>{const p=r,f=h.ids.length;r+=f*5;for(let l=0;l<f;l++)for(let m=0;m<5;m++){const g=m===0?1.18:m===1||m===4?.91:.72;if(e.push(g,g,g),!h.closed&&l===f-1)continue;const _=p+l*5,d=p+(l+1)%f*5,u=(m+1)%5;t.push(_+m,d+m,_+u,_+u,d+m,d+u)}return{...h,start:p,n:f,r:h.type==="seam"?.115:h.type==="rib"?.16:.19}}),o=Fr(r,t,e),a=o.attributes.position.array;function c(h,p){for(const{start:f,ids:l,n:m,r:g,closed:_}of s)for(let d=0;d<m;d++){const u=l[_?(d+m-1)%m:Ki(0,d-1)]*3,S=l[_?(d+1)%m:Ir(m-1,d+1)]*3,y=l[d]*3,M=p[y],C=p[y+1],R=p[y+2],T=h[S]-h[u],w=h[S+1]-h[u+1],E=h[S+2]-h[u+2],x=C*E-R*w,b=R*T-M*E,L=M*w-C*T,D=1/Ki(.001,zd(x,b,L));for(let I=0;I<5;I++){const G=(f+d*5+I)*3,O=I*Vs/5,F=g*(zo(O)+.18),B=g*Bo(O)*D;a[G]=h[y]+F*M+B*x,a[G+1]=h[y+1]+F*C+B*b,a[G+2]=h[y+2]+F*R+B*L}}Nr(o)}return{g:o,update:c}}function rp(i,t){const e=new yi,n=t.kind||"hoodie",r=n==="pants",s=i.tone.flatMap(F=>[F,F,F]),o=Hd(new Lr({side:2,vertexColors:!0,roughness:.94}),n),a=new Lr({side:2,vertexColors:!0,roughness:.94}),c=new Lr({side:2,roughness:.65}),h=Fr(i.pins.length,i.tri,s);h.setAttribute("flatPos",new ze(i.rest.slice(),3));const p=new Float32Array(i.pins.length*4),f=(F,B)=>{for(let W=0;W<F.length;W++){const J=F[W],at=Vs*W/F.length;p[J*4]=i.rib[J],p[J*4+1]=zo(at),p[J*4+2]=Bo(at),p[J*4+3]=B}};if(r)for(const F of i.seat.slice(0,5))f(F,168);else{for(const F of i.torso.slice(24))f(F,190);for(const F of i.sleeves)for(const B of F.slice(16))f(B,44);for(const F of i.collar||[])f(F,84)}h.setAttribute("ribs",new ze(p,4));const l=Pr(h,o,{tee:"T-shirt",hoodie:"Hoodie",sweater:"Sweater",pants:"Pants"}[n]),m=kd(i),g=Pr(m.g,a,"Stitching"),_=n==="hoodie"?Fd():null,d=Nd(),u=n==="hoodie"?Od(i):null;let S;const y=Pr(Fr((_==null?void 0:_.count)||0,[],_==null?void 0:_.colors),a,"Kangaroo pocket"),M=Pr(Fr(d.count,d.ids),c,"Embroidery");e.add(l,g,y,M);let C=t.dims;const R=i.fields,T=h.attributes.position.array,w=Vd(i.pins.length,()=>[]);for(let[F,B,W]of i.links)W==="stretch"&&(w[F].push(B*3),w[B].push(F*3));function E(F,B){const W=Gd[F.color];o.color.set(W),a.color.set(W).multiplyScalar(.88),c.color.set(W).multiplyScalar(F.color===1?.75:1.85),y.visible=n==="hoodie"&&!!F.pocket,M.visible=!r&&!!F.embroidery,B&&(C=F.dims,h.attributes.flatPos.array.set(B.rest),h.attributes.flatPos.needsUpdate=!0)}E(t);function x(F,B,W,J,at){const gt=i.torso,Mt=Ir(25,Ki(4,W)),X=Us(Mt),it=Mt-X,ut=J+48,V=Us(ut)%48,q=(V+1)%48,nt=ut-Us(ut),z=gt[X][V]*3,rt=gt[X][q]*3,tt=gt[X+1][V]*3,et=gt[X+1][q]*3,U=nt+it>1,yt=U?et:z,vt=U?nt+it-1:1-nt-it,xt=U?1-it:nt,j=U?1-nt:it,ft=S||h.attributes.normal.array;for(let Q=0;Q<3;Q++){const A=ft[yt+Q]*vt+ft[rt+Q]*xt+ft[tt+Q]*j;F[B+Q]=T[yt+Q]*vt+T[rt+Q]*xt+T[tt+Q]*j+A*at}}let b=t.dims.pocket,L=t.dims.length,D=t.dims.hem;const I=new Float32Array(T.length);function G(){const F=h.attributes.normal.array;I.set(F);for(let B=0;B<w.length;B++){const W=B*3,J=w[B],at=I[W],gt=I[W+1],Mt=I[W+2];let X=at,it=gt,ut=Mt;for(let q=0;q<J.length;q++){const nt=J[q],z=I[nt],rt=I[nt+1],tt=I[nt+2],et=.225*Ki(0,at*z+gt*rt+Mt*tt)**2;X+=et*z,it+=et*rt,ut+=et*tt}const V=1/Math.sqrt(X*X+it*it+ut*ut+1e-20);F[W]=X*V,F[W+1]=it*V,F[W+2]=ut*V}h.attributes.normal.needsUpdate=!0}function O(F,B,W=!1){T.set(F),Nr(h),G(),m.update(T,h.attributes.normal.array);const J=C;if(u&&(y.visible||M.visible)&&(S=u(T,h.attributes.normal.array)),y.visible){const at=W?1:.31;b+=(J.pocket-b)*at,L+=(J.length-L)*at,D+=(J.hem-D)*at;const gt=Ir(1.35,b/(D*.326))*48/Vs,Mt=Ir(14.8,16*.57*b/Ki(13,L-J.band-24)),X=y.geometry;_.resize(gt,Mt)&&(X.index.count===_.ids.length?(X.index.array.set(_.ids),X.index.needsUpdate=!0):(X.dispose(),X.setIndex(new Gr(_.ids,1))),X.attributes.color.array.set(_.colors),X.attributes.color.needsUpdate=!0),_.render(X.attributes.position.array,x),Nr(X)}M.visible&&(d.render(M.geometry.attributes.position.array,x),Nr(M.geometry))}return{group:e,main:l,pocket:y,fields:R,style:E,update:O}}const{abs:Go,ceil:co,floor:lo,max:Ue,min:sn,round:Ri,sqrt:Hs}=Math,ks=new Float32Array(8193);for(let i=0;i<ks.length;i++){const t=i/8192;ks[i]=255*(t<=.0031308?12.92*t:1.055*t**(1/2.4)-.055)}const Is=i=>ks[sn(8192,Ue(0,Ri(i*8192)))],on=304,Wd=new ne().set(.59,0,.807,0,.532,.752,-.389,0,.607,-.66,-.443,0,0,0,0,1);function Xd(i,t,e){const n=t.array,r=e.elements,s=on/190,o=on*.5-.5;for(let a=0,c=0;a<n.length;a+=3,c+=6){const h=n[a],p=n[a+1],f=n[a+2];i[c]=o+s*(r[0]*h+r[4]*p+r[8]*f+r[12]),i[c+1]=o+s*(r[1]*h+r[5]*p+r[9]*f+r[13]),i[c+2]=r[2]*h+r[6]*p+r[10]*f+r[14]}}function qd(i,t,e,n){if(n<.07)return 0;const r=Ri(i[t]),s=Ri(i[t+1]);if(r<6||s<6||r>=on-6||s>=on-6)return 0;const o=r+s*on,a=i[t+2]-.2,c=a-.52/n,h=a-1.45/n,p=a-3.5/n,f=on,l=(e[o]<c)*2+(e[o-1]<h)+(e[o+1]<h)+(e[o-f]<h)+(e[o+f]<h),m=(e[o-3-f]<h)+(e[o+3+f]<h)+(e[o+1-3*f]<h)+(e[o-1+3*f]<h),g=(e[o-4+4*f]<p)+(e[o+4-4*f]<p)+(e[o+4+4*f]<p)+(e[o-4-4*f]<p);return(l*.075+m*.075+g*.0625)*sn(1,(n-.07)*4)}function Yd(i,t,e,n,r,s,o,a,c){const{position:h,normal:p,color:f}=t.attributes,l=h.array,m=p==null?void 0:p.array,g=e.vertexColors&&(f==null?void 0:f.array),_=n.elements,d=r.elements,u=e.color,S=u.r,y=u.g,M=u.b,R=.008+.034*(1-(e.roughness??.85)),T=!e.isMeshBasicMaterial,w=e.polygonOffset?e.polygonOffsetUnits*1e-6:0,E=(s-1)*.5,x=(o-1)*.5;for(let b=0,L=0,D=0;b<l.length;b+=3,L+=9,D+=(f==null?void 0:f.itemSize)||3){const I=l[b],G=l[b+1],O=l[b+2];i[L]=E+(_[0]*I+_[4]*G+_[8]*O+_[12])*s*.5,i[L+1]=x-(_[1]*I+_[5]*G+_[9]*O+_[13])*o*.5,i[L+2]=_[2]*I+_[6]*G+_[10]*O+_[14]+w;let F=0,B=0,W=1;if(T&&m){const J=m[b],at=m[b+1],gt=m[b+2];F=d[0]*J+d[3]*at+d[6]*gt,B=d[1]*J+d[4]*at+d[7]*gt,W=d[2]*J+d[5]*at+d[8]*gt;const Mt=1/(Hs(F*F+B*B+W*W)||1);F*=Mt,B*=Mt,W*=Mt}for(let J=L+3;J<=L+6;J+=3){let at=1,gt=0;if(T){const Mt=Ue(0,-.607*F+.66*B+.443*W),X=Ue(0,.83*F+.12*B+.544*W),it=Ue(0,Go(F)*.77+B*.42-W*.46),ut=a?qd(a,b*2,c,Mt):0;at=(.27+.095*B+.24*X+.39*it*it)*(1-.19*ut)+.84*Mt*(1-.83*ut);const V=Ue(0,-.357*F+.389*B+.849*W),q=V*V,nt=q*q;gt=(R*nt*nt*q+.017*it*it*it)*(1-.65*ut)}i[J]=Is((S*at+gt)*(g?g[D]:1)),i[J+1]=Is((y*at+gt)*(g?g[D+1]:1)),i[J+2]=Is((M*at+gt)*(g?g[D+2]:1)),F=-F,B=-B,W=-W}}}function uo(i,t,e,n,r,s,o,a,c){const h=s?9:6;for(let p=e;p+2<n;p+=3){let f=(t?t[p]:p)*h,l=(t?t[p+1]:p+1)*h,m=(t?t[p+2]:p+2)*h,g=!1;if(i[f+1]>i[l+1]){const tt=f;f=l,l=tt,g=!g}if(i[l+1]>i[m+1]){const tt=l;l=m,m=tt,g=!g}if(i[f+1]>i[l+1]){const tt=f;f=l,l=tt,g=!g}const _=i[f],d=i[f+1],u=i[l+1],S=i[m+1],y=Ue(0,co(d)),M=sn(a-1,lo(S));if(y>M)continue;const C=i[l]-_,R=u-d,T=i[m]-_,w=S-d,E=C*w-T*R;if(!(Go(E)>1e-7))continue;const x=i[f+2],b=i[l+2]-x,L=i[m+2]-x,D=s&&E>0!==g?6:3,I=i[f+D],G=i[f+D+1],O=i[f+D+2],F=i[l+D]-I,B=i[l+D+1]-G,W=i[l+D+2]-O,J=i[m+D]-I,at=i[m+D+1]-G,gt=i[m+D+2]-O,Mt=T/w,X=R?C/R:0,it=w===R?0:(T-C)/(w-R),ut=w/E,V=-R/E,q=-T/E,nt=C/E,z=b*ut+L*V,rt=b*q+L*nt;for(let tt=y;tt<=M;tt++){const et=tt-d,U=_+et*Mt,yt=tt<u||u===S?_+et*X:i[l]+(tt-u)*it,vt=Ue(0,co(sn(U,yt)-1e-6)),xt=sn(o-1,lo(Ue(U,yt)+1e-6));if(vt>xt)continue;const j=vt-_;let ft=x+j*z+et*rt;if(!s){for(let v=tt*o+vt,N=tt*o+xt;v<=N;v++,ft+=z)ft<r[v]&&(r[v]=ft);continue}let Q=j*ut+et*q,A=j*V+et*nt;for(let v=tt*o+vt,N=tt*o+xt;v<=N;v++,ft+=z,Q+=ut,A+=V){if(ft>r[v]||ft<-1||ft>1)continue;r[v]=ft;const Y=v*4;s[Y]=I+Q*F+A*J,s[Y+1]=G+Q*B+A*at,s[Y+2]=O+Q*W+A*gt,s[Y+3]=c}}}}function $d(i,t,e,n){const r=e*8;for(let s=0,o=0;s<n;s++)for(let a=0,c=s*2*r;a<e;a++,c+=8,o+=4){const h=i[c+3],p=i[c+7],f=i[c+r+3],l=i[c+r+7],m=h+p+f+l;if(m!==0){for(let g=0;g<3;g++){const _=c+g;t[o+g]=(h*i[_]+p*i[_+4]+f*i[_+r]+l*i[_+r+4])/m}t[o+3]=m/4}}}function sp(i,{antialias:t=!1}={}){const e=i.getContext("2d",{alpha:!0});if(!e)throw new Error("Canvas 2D unavailable");let n,r,s,o,a,c=new Float32Array(0);const h=new ne,p=new ne,f=new kt,l=new ne,m=new ne,g=new ne().makeTranslation(0,25,0),_=new WeakMap,d=new Float32Array(on*on);function u(C,R,T=!1){C=Ue(1,C),R=Ue(1,R);const w=T?sn(1,Hs(27e4/(C*R))):sn(Ue(1.2,globalThis.devicePixelRatio||1),1.7,Hs(59e4/(C*R))),E=Ue(1,Ri(C*w)),x=Ue(1,Ri(R*w));n&&i.width===E&&i.height===x||(i.width=E,i.height=x,n=e.createImageData(E,x),o=t?2*E:E,a=t?2*x:x,r=t?new Uint8ClampedArray(o*a*4):n.data,s=new Float32Array(o*a))}function S(C,R,T,w,E){var L;if(!(R!=null&&R.visible)||!R.color||R.isShadowMaterial||R.opacity<=0||w<=T)return;const x=C.attributes.position.count*9;x>c.length&&(c=new Float32Array(x)),Yd(c,C,R,p,f,o,a,E,d);const b=R.transparent?Ri(255*R.opacity):255;uo(c,(L=C.index)==null?void 0:L.array,T,w,s,r,o,a,b)}function y(C,R){n&&(r.fill(0),s.fill(1/0),C.updateMatrixWorld(),R.updateMatrixWorld(),d.fill(1/0),l.copy(R.matrixWorldInverse).setPosition(0,0,0).multiply(g).premultiply(Wd),C.traverseVisible(T=>{var b,L,D,I;if(!T.isMesh||T.userData.skipSoftware||!T.layers.test(R.layers)||!(T.castShadow||T.receiveShadow))return;const w=T.geometry,E=w.attributes.position;if(!E||((b=T.material)==null?void 0:b.visible)===!1||(L=T.material)!=null&&L.isShadowMaterial)return;let x=_.get(T);if((!x||x.length<E.count*6)&&(x=new Float32Array(E.count*6),_.set(T,x)),Xd(x,E,m.multiplyMatrices(l,T.matrixWorld)),T.castShadow){const G=w.drawRange.start,O=sn(G+w.drawRange.count,((D=w.index)==null?void 0:D.count)??E.count);uo(x,(I=w.index)==null?void 0:I.array,G,O,d,null,on,on,255)}}),C.traverseVisible(T=>{var D;if(!T.isMesh||T.userData.skipSoftware||!T.layers.test(R.layers))return;const w=T.geometry,E=T.material;if(!w.attributes.position)return;h.multiplyMatrices(R.matrixWorldInverse,T.matrixWorld),p.multiplyMatrices(R.projectionMatrix,h),f.getNormalMatrix(h);const x=w.drawRange.start,b=sn(x+w.drawRange.count,((D=w.index)==null?void 0:D.count)??w.attributes.position.count),L=T.receiveShadow?_.get(T):null;if(Array.isArray(E))for(const I of w.groups)S(w,E[I.materialIndex],Ue(x,I.start),sn(b,I.start+I.count),L);else S(w,E,x,b,L)}),t&&(n.data.fill(0),$d(r,n.data,i.width,i.height)),e.putImageData(n,0,0))}function M(){r=n=s=null,c=new Float32Array(0),i.width=i.height=1}return{setSize:u,render:y,dispose:M}}export{tr as B,Qd as D,Jd as H,yo as O,Zd as P,tp as R,jd as S,lt as V,Kd as W,ep as a,rp as b,ip as c,np as g,sp as s};
