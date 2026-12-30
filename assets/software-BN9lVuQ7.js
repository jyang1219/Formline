/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ep=2;const Qe="srgb",$i="srgb-linear",as="linear",ae="srgb";const va="300 es";class Ki{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const r=this._listeners[t];if(r!==void 0){const s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}}const Ue=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],fs=Math.PI/180,ra=180/Math.PI;function Mr(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ue[i&255]+Ue[i>>8&255]+Ue[i>>16&255]+Ue[i>>24&255]+"-"+Ue[t&255]+Ue[t>>8&255]+"-"+Ue[t>>16&15|64]+Ue[t>>24&255]+"-"+Ue[e&63|128]+Ue[e>>8&255]+"-"+Ue[e>>16&255]+Ue[e>>24&255]+Ue[n&255]+Ue[n>>8&255]+Ue[n>>16&255]+Ue[n>>24&255]).toLowerCase()}function We(i,t,e){return Math.max(t,Math.min(e,i))}function oc(i,t){return(i%t+t)%t}function hs(i,t,e){return(1-e)*i+e*t}function Qi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ke(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class te{constructor(t=0,e=0){te.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(We(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*r+t.x,this.y=s*r+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Xt{constructor(t,e,n,r,s,o,a,c,u){Xt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,c,u)}set(t,e,n,r,s,o,a,c,u){const p=this.elements;return p[0]=t,p[1]=r,p[2]=a,p[3]=e,p[4]=s,p[5]=c,p[6]=n,p[7]=o,p[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[3],c=n[6],u=n[1],p=n[4],h=n[7],f=n[2],m=n[5],_=n[8],g=r[0],d=r[3],l=r[6],y=r[1],M=r[4],S=r[7],w=r[2],A=r[5],T=r[8];return s[0]=o*g+a*y+c*w,s[3]=o*d+a*M+c*A,s[6]=o*l+a*S+c*T,s[1]=u*g+p*y+h*w,s[4]=u*d+p*M+h*A,s[7]=u*l+p*S+h*T,s[2]=f*g+m*y+_*w,s[5]=f*d+m*M+_*A,s[8]=f*l+m*S+_*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],u=t[7],p=t[8];return e*o*p-e*a*u-n*s*p+n*a*c+r*s*u-r*o*c}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],u=t[7],p=t[8],h=p*o-a*u,f=a*c-p*s,m=u*s-o*c,_=e*h+n*f+r*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/_;return t[0]=h*g,t[1]=(r*u-p*n)*g,t[2]=(a*n-r*o)*g,t[3]=f*g,t[4]=(p*e-r*c)*g,t[5]=(r*s-a*e)*g,t[6]=m*g,t[7]=(n*c-u*e)*g,t[8]=(o*e-n*s)*g,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,o,a){const c=Math.cos(s),u=Math.sin(s);return this.set(n*c,n*u,-n*(c*o+u*a)+o+t,-r*u,r*c,-r*(-u*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ds.makeScale(t,e)),this}rotate(t){return this.premultiply(ds.makeRotation(-t)),this}translate(t,e){return this.premultiply(ds.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ds=new Xt;function Uo(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ns(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function cc(){const i=ns("canvas");return i.style.display="block",i}const xa={};function pr(i){i in xa||(xa[i]=!0,console.warn(i))}function lc(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function uc(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function fc(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const jt={enabled:!0,workingColorSpace:$i,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ae&&(i.r=On(i.r),i.g=On(i.g),i.b=On(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ae&&(i.r=ki(i.r),i.g=ki(i.g),i.b=ki(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===""?as:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function On(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ki(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Ma=[.64,.33,.3,.6,.15,.06],Sa=[.2126,.7152,.0722],ya=[.3127,.329],Ea=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ta=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);jt.define({[$i]:{primaries:Ma,whitePoint:ya,transfer:as,toXYZ:Ea,fromXYZ:Ta,luminanceCoefficients:Sa,workingColorSpaceConfig:{unpackColorSpace:Qe},outputColorSpaceConfig:{drawingBufferColorSpace:Qe}},[Qe]:{primaries:Ma,whitePoint:ya,transfer:ae,toXYZ:Ea,fromXYZ:Ta,luminanceCoefficients:Sa,outputColorSpaceConfig:{drawingBufferColorSpace:Qe}}});let Si;class hc{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Si===void 0&&(Si=ns("canvas")),Si.width=t.width,Si.height=t.height;const n=Si.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Si}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ns("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=On(s[o]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(On(e[n]/255)*255):e[n]=On(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let dc=0;class Io{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:dc++}),this.uuid=Mr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(ps(r[o].image)):s.push(ps(r[o]))}else s=ps(r);n.url=s}return e||(t.images[this.uuid]=n),n}}function ps(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?hc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let pc=0;class ze extends Ki{constructor(t=ze.DEFAULT_IMAGE,e=ze.DEFAULT_MAPPING,n=1001,r=1001,s=1006,o=1008,a=1023,c=1009,u=ze.DEFAULT_ANISOTROPY,p=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pc++}),this.uuid=Mr(),this.name="",this.source=new Io(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=c,this.offset=new te(0,0),this.repeat=new te(1,1),this.center=new te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1e3:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1e3:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ze.DEFAULT_IMAGE=null;ze.DEFAULT_MAPPING=300;ze.DEFAULT_ANISOTROPY=1;class ge{constructor(t=0,e=0,n=0,r=1){ge.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s;const c=t.elements,u=c[0],p=c[4],h=c[8],f=c[1],m=c[5],_=c[9],g=c[2],d=c[6],l=c[10];if(Math.abs(p-f)<.01&&Math.abs(h-g)<.01&&Math.abs(_-d)<.01){if(Math.abs(p+f)<.1&&Math.abs(h+g)<.1&&Math.abs(_+d)<.1&&Math.abs(u+m+l-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(u+1)/2,S=(m+1)/2,w=(l+1)/2,A=(p+f)/4,T=(h+g)/4,R=(_+d)/4;return M>S&&M>w?M<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(M),r=A/n,s=T/n):S>w?S<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),n=A/r,s=R/r):w<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),n=T/s,r=R/s),this.set(n,r,s,e),this}let y=Math.sqrt((d-_)*(d-_)+(h-g)*(h-g)+(f-p)*(f-p));return Math.abs(y)<.001&&(y=1),this.x=(d-_)/y,this.y=(h-g)/y,this.z=(f-p)/y,this.w=Math.acos((u+m+l-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class mc extends Ki{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ge(0,0,t,e),this.scissorTest=!1,this.viewport=new ge(0,0,t,e);const r={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new ze(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,r=t.textures.length;n<r;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Io(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class xi extends mc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Fo extends ze{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class gc extends ze{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Sr{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,o,a){let c=n[r+0],u=n[r+1],p=n[r+2],h=n[r+3];const f=s[o+0],m=s[o+1],_=s[o+2],g=s[o+3];if(a===0){t[e+0]=c,t[e+1]=u,t[e+2]=p,t[e+3]=h;return}if(a===1){t[e+0]=f,t[e+1]=m,t[e+2]=_,t[e+3]=g;return}if(h!==g||c!==f||u!==m||p!==_){let d=1-a;const l=c*f+u*m+p*_+h*g,y=l>=0?1:-1,M=1-l*l;if(M>Number.EPSILON){const w=Math.sqrt(M),A=Math.atan2(w,l*y);d=Math.sin(d*A)/w,a=Math.sin(a*A)/w}const S=a*y;if(c=c*d+f*S,u=u*d+m*S,p=p*d+_*S,h=h*d+g*S,d===1-a){const w=1/Math.sqrt(c*c+u*u+p*p+h*h);c*=w,u*=w,p*=w,h*=w}}t[e]=c,t[e+1]=u,t[e+2]=p,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,r,s,o){const a=n[r],c=n[r+1],u=n[r+2],p=n[r+3],h=s[o],f=s[o+1],m=s[o+2],_=s[o+3];return t[e]=a*_+p*h+c*m-u*f,t[e+1]=c*_+p*f+u*h-a*m,t[e+2]=u*_+p*m+a*f-c*h,t[e+3]=p*_-a*h-c*f-u*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,c=Math.sin,u=a(n/2),p=a(r/2),h=a(s/2),f=c(n/2),m=c(r/2),_=c(s/2);switch(o){case"XYZ":this._x=f*p*h+u*m*_,this._y=u*m*h-f*p*_,this._z=u*p*_+f*m*h,this._w=u*p*h-f*m*_;break;case"YXZ":this._x=f*p*h+u*m*_,this._y=u*m*h-f*p*_,this._z=u*p*_-f*m*h,this._w=u*p*h+f*m*_;break;case"ZXY":this._x=f*p*h-u*m*_,this._y=u*m*h+f*p*_,this._z=u*p*_+f*m*h,this._w=u*p*h-f*m*_;break;case"ZYX":this._x=f*p*h-u*m*_,this._y=u*m*h+f*p*_,this._z=u*p*_-f*m*h,this._w=u*p*h+f*m*_;break;case"YZX":this._x=f*p*h+u*m*_,this._y=u*m*h+f*p*_,this._z=u*p*_-f*m*h,this._w=u*p*h-f*m*_;break;case"XZY":this._x=f*p*h-u*m*_,this._y=u*m*h-f*p*_,this._z=u*p*_+f*m*h,this._w=u*p*h+f*m*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],r=e[4],s=e[8],o=e[1],a=e[5],c=e[9],u=e[2],p=e[6],h=e[10],f=n+a+h;if(f>0){const m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(p-c)*m,this._y=(s-u)*m,this._z=(o-r)*m}else if(n>a&&n>h){const m=2*Math.sqrt(1+n-a-h);this._w=(p-c)/m,this._x=.25*m,this._y=(r+o)/m,this._z=(s+u)/m}else if(a>h){const m=2*Math.sqrt(1+a-n-h);this._w=(s-u)/m,this._x=(r+o)/m,this._y=.25*m,this._z=(c+p)/m}else{const m=2*Math.sqrt(1+h-n-a);this._w=(o-r)/m,this._x=(s+u)/m,this._y=(c+p)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(We(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,r=t._y,s=t._z,o=t._w,a=e._x,c=e._y,u=e._z,p=e._w;return this._x=n*p+o*a+r*u-s*c,this._y=r*p+o*c+s*a-n*u,this._z=s*p+o*u+n*c-r*a,this._w=o*p-n*a-r*c-s*u,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,r=this._y,s=this._z,o=this._w;let a=o*t._w+n*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;const c=1-a*a;if(c<=Number.EPSILON){const m=1-e;return this._w=m*o+e*this._w,this._x=m*n+e*this._x,this._y=m*r+e*this._y,this._z=m*s+e*this._z,this.normalize(),this}const u=Math.sqrt(c),p=Math.atan2(u,a),h=Math.sin((1-e)*p)/u,f=Math.sin(e*p)/u;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=r*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class lt{constructor(t=0,e=0,n=0){lt.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ba.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ba.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,r=this.z,s=t.x,o=t.y,a=t.z,c=t.w,u=2*(o*r-a*n),p=2*(a*e-s*r),h=2*(s*n-o*e);return this.x=e+c*u+o*h-a*p,this.y=n+c*p+a*u-s*h,this.z=r+c*h+s*p-o*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,r=t.y,s=t.z,o=e.x,a=e.y,c=e.z;return this.x=r*c-s*a,this.y=s*o-n*c,this.z=n*a-r*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ms.copy(this).projectOnVector(t),this.sub(ms)}reflect(t){return this.sub(ms.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(We(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ms=new lt,ba=new Sr;class yr{constructor(t=new lt(1/0,1/0,1/0),e=new lt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(an.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(an.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=an.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,an):an.fromBufferAttribute(s,o),an.applyMatrix4(t.matrixWorld),this.expandByPoint(an);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ar.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ar.copy(n.boundingBox)),Ar.applyMatrix4(t.matrixWorld),this.union(Ar)}const r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,an),an.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(tr),wr.subVectors(this.max,tr),yi.subVectors(t.a,tr),Ei.subVectors(t.b,tr),Ti.subVectors(t.c,tr),Gn.subVectors(Ei,yi),Vn.subVectors(Ti,Ei),ni.subVectors(yi,Ti);let e=[0,-Gn.z,Gn.y,0,-Vn.z,Vn.y,0,-ni.z,ni.y,Gn.z,0,-Gn.x,Vn.z,0,-Vn.x,ni.z,0,-ni.x,-Gn.y,Gn.x,0,-Vn.y,Vn.x,0,-ni.y,ni.x,0];return!gs(e,yi,Ei,Ti,wr)||(e=[1,0,0,0,1,0,0,0,1],!gs(e,yi,Ei,Ti,wr))?!1:(Rr.crossVectors(Gn,Vn),e=[Rr.x,Rr.y,Rr.z],gs(e,yi,Ei,Ti,wr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,an).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(an).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(wn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const wn=[new lt,new lt,new lt,new lt,new lt,new lt,new lt,new lt],an=new lt,Ar=new yr,yi=new lt,Ei=new lt,Ti=new lt,Gn=new lt,Vn=new lt,ni=new lt,tr=new lt,wr=new lt,Rr=new lt,ii=new lt;function gs(i,t,e,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){ii.fromArray(i,s);const a=r.x*Math.abs(ii.x)+r.y*Math.abs(ii.y)+r.z*Math.abs(ii.z),c=t.dot(ii),u=e.dot(ii),p=n.dot(ii);if(Math.max(-Math.max(c,u,p),Math.min(c,u,p))>a)return!1}return!0}const _c=new yr,er=new lt,_s=new lt;class da{constructor(t=new lt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):_c.setFromPoints(t).getCenter(n);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;er.subVectors(t,this.center);const e=er.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(er,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(_s.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(er.copy(t.center).add(_s)),this.expandByPoint(er.copy(t.center).sub(_s))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Rn=new lt,vs=new lt,Cr=new lt,Hn=new lt,xs=new lt,Pr=new lt,Ms=new lt;class No{constructor(t=new lt,e=new lt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Rn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Rn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Rn.copy(this.origin).addScaledVector(this.direction,e),Rn.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){vs.copy(t).add(e).multiplyScalar(.5),Cr.copy(e).sub(t).normalize(),Hn.copy(this.origin).sub(vs);const s=t.distanceTo(e)*.5,o=-this.direction.dot(Cr),a=Hn.dot(this.direction),c=-Hn.dot(Cr),u=Hn.lengthSq(),p=Math.abs(1-o*o);let h,f,m,_;if(p>0)if(h=o*c-a,f=o*a-c,_=s*p,h>=0)if(f>=-_)if(f<=_){const g=1/p;h*=g,f*=g,m=h*(h+o*f+2*a)+f*(o*h+f+2*c)+u}else f=s,h=Math.max(0,-(o*f+a)),m=-h*h+f*(f+2*c)+u;else f=-s,h=Math.max(0,-(o*f+a)),m=-h*h+f*(f+2*c)+u;else f<=-_?(h=Math.max(0,-(-o*s+a)),f=h>0?-s:Math.min(Math.max(-s,-c),s),m=-h*h+f*(f+2*c)+u):f<=_?(h=0,f=Math.min(Math.max(-s,-c),s),m=f*(f+2*c)+u):(h=Math.max(0,-(o*s+a)),f=h>0?s:Math.min(Math.max(-s,-c),s),m=-h*h+f*(f+2*c)+u);else f=o>0?-s:s,h=Math.max(0,-(o*f+a)),m=-h*h+f*(f+2*c)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(vs).addScaledVector(Cr,f),m}intersectSphere(t,e){Rn.subVectors(t.center,this.origin);const n=Rn.dot(this.direction),r=Rn.dot(Rn)-n*n,s=t.radius*t.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,o,a,c;const u=1/this.direction.x,p=1/this.direction.y,h=1/this.direction.z,f=this.origin;return u>=0?(n=(t.min.x-f.x)*u,r=(t.max.x-f.x)*u):(n=(t.max.x-f.x)*u,r=(t.min.x-f.x)*u),p>=0?(s=(t.min.y-f.y)*p,o=(t.max.y-f.y)*p):(s=(t.max.y-f.y)*p,o=(t.min.y-f.y)*p),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(t.min.z-f.z)*h,c=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,c=(t.min.z-f.z)*h),n>c||a>r)||((a>n||n!==n)&&(n=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,Rn)!==null}intersectTriangle(t,e,n,r,s){xs.subVectors(e,t),Pr.subVectors(n,t),Ms.crossVectors(xs,Pr);let o=this.direction.dot(Ms),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Hn.subVectors(this.origin,t);const c=a*this.direction.dot(Pr.crossVectors(Hn,Pr));if(c<0)return null;const u=a*this.direction.dot(xs.cross(Hn));if(u<0||c+u>o)return null;const p=-a*Hn.dot(Ms);return p<0?null:this.at(p/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class re{constructor(t,e,n,r,s,o,a,c,u,p,h,f,m,_,g,d){re.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,c,u,p,h,f,m,_,g,d)}set(t,e,n,r,s,o,a,c,u,p,h,f,m,_,g,d){const l=this.elements;return l[0]=t,l[4]=e,l[8]=n,l[12]=r,l[1]=s,l[5]=o,l[9]=a,l[13]=c,l[2]=u,l[6]=p,l[10]=h,l[14]=f,l[3]=m,l[7]=_,l[11]=g,l[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new re().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,r=1/bi.setFromMatrixColumn(t,0).length(),s=1/bi.setFromMatrixColumn(t,1).length(),o=1/bi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,r=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(r),u=Math.sin(r),p=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){const f=o*p,m=o*h,_=a*p,g=a*h;e[0]=c*p,e[4]=-c*h,e[8]=u,e[1]=m+_*u,e[5]=f-g*u,e[9]=-a*c,e[2]=g-f*u,e[6]=_+m*u,e[10]=o*c}else if(t.order==="YXZ"){const f=c*p,m=c*h,_=u*p,g=u*h;e[0]=f+g*a,e[4]=_*a-m,e[8]=o*u,e[1]=o*h,e[5]=o*p,e[9]=-a,e[2]=m*a-_,e[6]=g+f*a,e[10]=o*c}else if(t.order==="ZXY"){const f=c*p,m=c*h,_=u*p,g=u*h;e[0]=f-g*a,e[4]=-o*h,e[8]=_+m*a,e[1]=m+_*a,e[5]=o*p,e[9]=g-f*a,e[2]=-o*u,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const f=o*p,m=o*h,_=a*p,g=a*h;e[0]=c*p,e[4]=_*u-m,e[8]=f*u+g,e[1]=c*h,e[5]=g*u+f,e[9]=m*u-_,e[2]=-u,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const f=o*c,m=o*u,_=a*c,g=a*u;e[0]=c*p,e[4]=g-f*h,e[8]=_*h+m,e[1]=h,e[5]=o*p,e[9]=-a*p,e[2]=-u*p,e[6]=m*h+_,e[10]=f-g*h}else if(t.order==="XZY"){const f=o*c,m=o*u,_=a*c,g=a*u;e[0]=c*p,e[4]=-h,e[8]=u*p,e[1]=f*h+g,e[5]=o*p,e[9]=m*h-_,e[2]=_*h-m,e[6]=a*p,e[10]=g*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(vc,t,xc)}lookAt(t,e,n){const r=this.elements;return $e.subVectors(t,e),$e.lengthSq()===0&&($e.z=1),$e.normalize(),kn.crossVectors(n,$e),kn.lengthSq()===0&&(Math.abs(n.z)===1?$e.x+=1e-4:$e.z+=1e-4,$e.normalize(),kn.crossVectors(n,$e)),kn.normalize(),Dr.crossVectors($e,kn),r[0]=kn.x,r[4]=Dr.x,r[8]=$e.x,r[1]=kn.y,r[5]=Dr.y,r[9]=$e.y,r[2]=kn.z,r[6]=Dr.z,r[10]=$e.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[4],c=n[8],u=n[12],p=n[1],h=n[5],f=n[9],m=n[13],_=n[2],g=n[6],d=n[10],l=n[14],y=n[3],M=n[7],S=n[11],w=n[15],A=r[0],T=r[4],R=r[8],x=r[12],v=r[1],b=r[5],D=r[9],C=r[13],U=r[2],B=r[6],F=r[10],O=r[14],G=r[3],V=r[7],Z=r[11],it=r[15];return s[0]=o*A+a*v+c*U+u*G,s[4]=o*T+a*b+c*B+u*V,s[8]=o*R+a*D+c*F+u*Z,s[12]=o*x+a*C+c*O+u*it,s[1]=p*A+h*v+f*U+m*G,s[5]=p*T+h*b+f*B+m*V,s[9]=p*R+h*D+f*F+m*Z,s[13]=p*x+h*C+f*O+m*it,s[2]=_*A+g*v+d*U+l*G,s[6]=_*T+g*b+d*B+l*V,s[10]=_*R+g*D+d*F+l*Z,s[14]=_*x+g*C+d*O+l*it,s[3]=y*A+M*v+S*U+w*G,s[7]=y*T+M*b+S*B+w*V,s[11]=y*R+M*D+S*F+w*Z,s[15]=y*x+M*C+S*O+w*it,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],o=t[1],a=t[5],c=t[9],u=t[13],p=t[2],h=t[6],f=t[10],m=t[14],_=t[3],g=t[7],d=t[11],l=t[15];return _*(+s*c*h-r*u*h-s*a*f+n*u*f+r*a*m-n*c*m)+g*(+e*c*m-e*u*f+s*o*f-r*o*m+r*u*p-s*c*p)+d*(+e*u*h-e*a*m-s*o*h+n*o*m+s*a*p-n*u*p)+l*(-r*a*p-e*c*h+e*a*f+r*o*h-n*o*f+n*c*p)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],u=t[7],p=t[8],h=t[9],f=t[10],m=t[11],_=t[12],g=t[13],d=t[14],l=t[15],y=h*d*u-g*f*u+g*c*m-a*d*m-h*c*l+a*f*l,M=_*f*u-p*d*u-_*c*m+o*d*m+p*c*l-o*f*l,S=p*g*u-_*h*u+_*a*m-o*g*m-p*a*l+o*h*l,w=_*h*c-p*g*c-_*a*f+o*g*f+p*a*d-o*h*d,A=e*y+n*M+r*S+s*w;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/A;return t[0]=y*T,t[1]=(g*f*s-h*d*s-g*r*m+n*d*m+h*r*l-n*f*l)*T,t[2]=(a*d*s-g*c*s+g*r*u-n*d*u-a*r*l+n*c*l)*T,t[3]=(h*c*s-a*f*s-h*r*u+n*f*u+a*r*m-n*c*m)*T,t[4]=M*T,t[5]=(p*d*s-_*f*s+_*r*m-e*d*m-p*r*l+e*f*l)*T,t[6]=(_*c*s-o*d*s-_*r*u+e*d*u+o*r*l-e*c*l)*T,t[7]=(o*f*s-p*c*s+p*r*u-e*f*u-o*r*m+e*c*m)*T,t[8]=S*T,t[9]=(_*h*s-p*g*s-_*n*m+e*g*m+p*n*l-e*h*l)*T,t[10]=(o*g*s-_*a*s+_*n*u-e*g*u-o*n*l+e*a*l)*T,t[11]=(p*a*s-o*h*s-p*n*u+e*h*u+o*n*m-e*a*m)*T,t[12]=w*T,t[13]=(p*g*r-_*h*r+_*n*f-e*g*f-p*n*d+e*h*d)*T,t[14]=(_*a*r-o*g*r-_*n*c+e*g*c+o*n*d-e*a*d)*T,t[15]=(o*h*r-p*a*r+p*n*c-e*h*c-o*n*f+e*a*f)*T,this}scale(t){const e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),r=Math.sin(e),s=1-n,o=t.x,a=t.y,c=t.z,u=s*o,p=s*a;return this.set(u*o+n,u*a-r*c,u*c+r*a,0,u*a+r*c,p*a+n,p*c-r*o,0,u*c-r*a,p*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,o){return this.set(1,n,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){const r=this.elements,s=e._x,o=e._y,a=e._z,c=e._w,u=s+s,p=o+o,h=a+a,f=s*u,m=s*p,_=s*h,g=o*p,d=o*h,l=a*h,y=c*u,M=c*p,S=c*h,w=n.x,A=n.y,T=n.z;return r[0]=(1-(g+l))*w,r[1]=(m+S)*w,r[2]=(_-M)*w,r[3]=0,r[4]=(m-S)*A,r[5]=(1-(f+l))*A,r[6]=(d+y)*A,r[7]=0,r[8]=(_+M)*T,r[9]=(d-y)*T,r[10]=(1-(f+g))*T,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){const r=this.elements;let s=bi.set(r[0],r[1],r[2]).length();const o=bi.set(r[4],r[5],r[6]).length(),a=bi.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],on.copy(this);const u=1/s,p=1/o,h=1/a;return on.elements[0]*=u,on.elements[1]*=u,on.elements[2]*=u,on.elements[4]*=p,on.elements[5]*=p,on.elements[6]*=p,on.elements[8]*=h,on.elements[9]*=h,on.elements[10]*=h,e.setFromRotationMatrix(on),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,r,s,o,a=2e3){const c=this.elements,u=2*s/(e-t),p=2*s/(n-r),h=(e+t)/(e-t),f=(n+r)/(n-r);let m,_;if(a===2e3)m=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===2001)m=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=p,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,r,s,o,a=2e3){const c=this.elements,u=1/(e-t),p=1/(n-r),h=1/(o-s),f=(e+t)*u,m=(n+r)*p;let _,g;if(a===2e3)_=(o+s)*h,g=-2*h;else if(a===2001)_=s*h,g=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*u,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*p,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=g,c[14]=-_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const bi=new lt,on=new re,vc=new lt(0,0,0),xc=new lt(1,1,1),kn=new lt,Dr=new lt,$e=new lt,Aa=new re,wa=new Sr;class Tn{constructor(t=0,e=0,n=0,r=Tn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const r=t.elements,s=r[0],o=r[4],a=r[8],c=r[1],u=r[5],p=r[9],h=r[2],f=r[6],m=r[10];switch(e){case"XYZ":this._y=Math.asin(We(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-p,m),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,u),this._z=0);break;case"YXZ":this._x=Math.asin(-We(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,u)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(We(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-We(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(We(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-p,u),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-We(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,u),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-p,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Aa.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Aa,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return wa.setFromEuler(this),this.setFromQuaternion(wa,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Tn.DEFAULT_ORDER="XYZ";class pa{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Mc=0;const Ra=new lt,Ai=new Sr,Cn=new re,Lr=new lt,nr=new lt,Sc=new lt,yc=new Sr,Ca=new lt(1,0,0),Pa=new lt(0,1,0),Da=new lt(0,0,1),La={type:"added"},Ec={type:"removed"},wi={type:"childadded",child:null},Ss={type:"childremoved",child:null};class Pe extends Ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mc++}),this.uuid=Mr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Pe.DEFAULT_UP.clone();const t=new lt,e=new Tn,n=new Sr,r=new lt(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new re},normalMatrix:{value:new Xt}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=Pe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new pa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ai.setFromAxisAngle(t,e),this.quaternion.multiply(Ai),this}rotateOnWorldAxis(t,e){return Ai.setFromAxisAngle(t,e),this.quaternion.premultiply(Ai),this}rotateX(t){return this.rotateOnAxis(Ca,t)}rotateY(t){return this.rotateOnAxis(Pa,t)}rotateZ(t){return this.rotateOnAxis(Da,t)}translateOnAxis(t,e){return Ra.copy(t).applyQuaternion(this.quaternion),this.position.add(Ra.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ca,t)}translateY(t){return this.translateOnAxis(Pa,t)}translateZ(t){return this.translateOnAxis(Da,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Cn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Lr.copy(t):Lr.set(t,e,n);const r=this.parent;this.updateWorldMatrix(!0,!1),nr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Cn.lookAt(nr,Lr,this.up):Cn.lookAt(Lr,nr,this.up),this.quaternion.setFromRotationMatrix(Cn),r&&(Cn.extractRotation(r.matrixWorld),Ai.setFromRotationMatrix(Cn),this.quaternion.premultiply(Ai.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(La),wi.child=t,this.dispatchEvent(wi),wi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ec),Ss.child=t,this.dispatchEvent(Ss),Ss.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Cn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Cn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Cn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(La),wi.child=t,this.dispatchEvent(wi),wi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nr,t,Sc),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nr,yc,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let u=0,p=c.length;u<p;u++){const h=c[u];s(t.shapes,h)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,u=this.material.length;c<u;c++)a.push(s(t.materials,this.material[c]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];r.animations.push(s(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),u=o(t.textures),p=o(t.images),h=o(t.shapes),f=o(t.skeletons),m=o(t.animations),_=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),u.length>0&&(n.textures=u),p.length>0&&(n.images=p),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),_.length>0&&(n.nodes=_)}return n.object=r,n;function o(a){const c=[];for(const u in a){const p=a[u];delete p.metadata,c.push(p)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const r=t.children[n];this.add(r.clone())}return this}}Pe.DEFAULT_UP=new lt(0,1,0);Pe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const cn=new lt,Pn=new lt,ys=new lt,Dn=new lt,Ri=new lt,Ci=new lt,Ua=new lt,Es=new lt,Ts=new lt,bs=new lt,As=new ge,ws=new ge,Rs=new ge;class fn{constructor(t=new lt,e=new lt,n=new lt){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),cn.subVectors(t,e),r.cross(cn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){cn.subVectors(r,e),Pn.subVectors(n,e),ys.subVectors(t,e);const o=cn.dot(cn),a=cn.dot(Pn),c=cn.dot(ys),u=Pn.dot(Pn),p=Pn.dot(ys),h=o*u-a*a;if(h===0)return s.set(0,0,0),null;const f=1/h,m=(u*c-a*p)*f,_=(o*p-a*c)*f;return s.set(1-m-_,_,m)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,Dn)===null?!1:Dn.x>=0&&Dn.y>=0&&Dn.x+Dn.y<=1}static getInterpolation(t,e,n,r,s,o,a,c){return this.getBarycoord(t,e,n,r,Dn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Dn.x),c.addScaledVector(o,Dn.y),c.addScaledVector(a,Dn.z),c)}static getInterpolatedAttribute(t,e,n,r,s,o){return As.setScalar(0),ws.setScalar(0),Rs.setScalar(0),As.fromBufferAttribute(t,e),ws.fromBufferAttribute(t,n),Rs.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(As,s.x),o.addScaledVector(ws,s.y),o.addScaledVector(Rs,s.z),o}static isFrontFacing(t,e,n,r){return cn.subVectors(n,e),Pn.subVectors(t,e),cn.cross(Pn).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return cn.subVectors(this.c,this.b),Pn.subVectors(this.a,this.b),cn.cross(Pn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return fn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return fn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return fn.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return fn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return fn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,r=this.b,s=this.c;let o,a;Ri.subVectors(r,n),Ci.subVectors(s,n),Es.subVectors(t,n);const c=Ri.dot(Es),u=Ci.dot(Es);if(c<=0&&u<=0)return e.copy(n);Ts.subVectors(t,r);const p=Ri.dot(Ts),h=Ci.dot(Ts);if(p>=0&&h<=p)return e.copy(r);const f=c*h-p*u;if(f<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(Ri,o);bs.subVectors(t,s);const m=Ri.dot(bs),_=Ci.dot(bs);if(_>=0&&m<=_)return e.copy(s);const g=m*u-c*_;if(g<=0&&u>=0&&_<=0)return a=u/(u-_),e.copy(n).addScaledVector(Ci,a);const d=p*_-m*h;if(d<=0&&h-p>=0&&m-_>=0)return Ua.subVectors(s,r),a=(h-p)/(h-p+(m-_)),e.copy(r).addScaledVector(Ua,a);const l=1/(d+g+f);return o=g*l,a=f*l,e.copy(n).addScaledVector(Ri,o).addScaledVector(Ci,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Oo={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wn={h:0,s:0,l:0},Ur={h:0,s:0,l:0};function Cs(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Qt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,jt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,r=jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,jt.toWorkingColorSpace(this,r),this}setHSL(t,e,n,r=jt.workingColorSpace){if(t=oc(t,1),e=We(e,0,1),n=We(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=Cs(o,s,t+1/3),this.g=Cs(o,s,t),this.b=Cs(o,s,t-1/3)}return jt.toWorkingColorSpace(this,r),this}setStyle(t,e=Qe){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Qe){const n=Oo[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=On(t.r),this.g=On(t.g),this.b=On(t.b),this}copyLinearToSRGB(t){return this.r=ki(t.r),this.g=ki(t.g),this.b=ki(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Qe){return jt.fromWorkingColorSpace(Ie.copy(this),t),Math.round(We(Ie.r*255,0,255))*65536+Math.round(We(Ie.g*255,0,255))*256+Math.round(We(Ie.b*255,0,255))}getHexString(t=Qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=jt.workingColorSpace){jt.fromWorkingColorSpace(Ie.copy(this),e);const n=Ie.r,r=Ie.g,s=Ie.b,o=Math.max(n,r,s),a=Math.min(n,r,s);let c,u;const p=(a+o)/2;if(a===o)c=0,u=0;else{const h=o-a;switch(u=p<=.5?h/(o+a):h/(2-o-a),o){case n:c=(r-s)/h+(r<s?6:0);break;case r:c=(s-n)/h+2;break;case s:c=(n-r)/h+4;break}c/=6}return t.h=c,t.s=u,t.l=p,t}getRGB(t,e=jt.workingColorSpace){return jt.fromWorkingColorSpace(Ie.copy(this),e),t.r=Ie.r,t.g=Ie.g,t.b=Ie.b,t}getStyle(t=Qe){jt.fromWorkingColorSpace(Ie.copy(this),t);const e=Ie.r,n=Ie.g,r=Ie.b;return t!==Qe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(Wn),this.setHSL(Wn.h+t,Wn.s+e,Wn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Wn),t.getHSL(Ur);const n=hs(Wn.h,Ur.h,e),r=hs(Wn.s,Ur.s,e),s=hs(Wn.l,Ur.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ie=new Qt;Qt.NAMES=Oo;let Tc=0;class Er extends Ki{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tc++}),this.uuid=Mr(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qt(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const o=[];for(const a in s){const c=s[a];delete c.metadata,o.push(c)}return o}if(e){const s=r(t.textures),o=r(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Bo extends Er{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const xe=new lt,Ir=new te;class Ge{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ir.fromBufferAttribute(this,e),Ir.applyMatrix3(t),this.setXY(e,Ir.x,Ir.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.applyMatrix3(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.applyMatrix4(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.applyNormalMatrix(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.transformDirection(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Qi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ke(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Qi(e,this.array)),e}setX(t,e){return this.normalized&&(e=ke(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Qi(e,this.array)),e}setY(t,e){return this.normalized&&(e=ke(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Qi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ke(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Qi(e,this.array)),e}setW(t,e){return this.normalized&&(e=ke(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ke(e,this.array),n=ke(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=ke(e,this.array),n=ke(n,this.array),r=ke(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=ke(e,this.array),n=ke(n,this.array),r=ke(r,this.array),s=ke(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==35044&&(t.usage=this.usage),t}}class os extends Ge{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class zo extends Ge{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class En extends Ge{constructor(t,e,n){super(new Float32Array(t),e,n)}}let bc=0;const Je=new re,Ps=new Pe,Pi=new lt,Ke=new yr,ir=new yr,be=new lt;class bn extends Ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bc++}),this.uuid=Mr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Uo(t)?zo:os)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Xt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Je.makeRotationFromQuaternion(t),this.applyMatrix4(Je),this}rotateX(t){return Je.makeRotationX(t),this.applyMatrix4(Je),this}rotateY(t){return Je.makeRotationY(t),this.applyMatrix4(Je),this}rotateZ(t){return Je.makeRotationZ(t),this.applyMatrix4(Je),this}translate(t,e,n){return Je.makeTranslation(t,e,n),this.applyMatrix4(Je),this}scale(t,e,n){return Je.makeScale(t,e,n),this.applyMatrix4(Je),this}lookAt(t){return Ps.lookAt(t),Ps.updateMatrix(),this.applyMatrix4(Ps.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Pi).negate(),this.translate(Pi.x,Pi.y,Pi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let r=0,s=t.length;r<s;r++){const o=t[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new En(n,3))}else{for(let n=0,r=e.count;n<r;n++){const s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new lt(-1/0,-1/0,-1/0),new lt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){const s=e[n];Ke.setFromBufferAttribute(s),this.morphTargetsRelative?(be.addVectors(this.boundingBox.min,Ke.min),this.boundingBox.expandByPoint(be),be.addVectors(this.boundingBox.max,Ke.max),this.boundingBox.expandByPoint(be)):(this.boundingBox.expandByPoint(Ke.min),this.boundingBox.expandByPoint(Ke.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new da);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new lt,1/0);return}if(t){const n=this.boundingSphere.center;if(Ke.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];ir.setFromBufferAttribute(a),this.morphTargetsRelative?(be.addVectors(Ke.min,ir.min),Ke.expandByPoint(be),be.addVectors(Ke.max,ir.max),Ke.expandByPoint(be)):(Ke.expandByPoint(ir.min),Ke.expandByPoint(ir.max))}Ke.getCenter(n);let r=0;for(let s=0,o=t.count;s<o;s++)be.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(be));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],c=this.morphTargetsRelative;for(let u=0,p=a.count;u<p;u++)be.fromBufferAttribute(a,u),c&&(Pi.fromBufferAttribute(t,u),be.add(Pi)),r=Math.max(r,n.distanceToSquared(be))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ge(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<n.count;R++)a[R]=new lt,c[R]=new lt;const u=new lt,p=new lt,h=new lt,f=new te,m=new te,_=new te,g=new lt,d=new lt;function l(R,x,v){u.fromBufferAttribute(n,R),p.fromBufferAttribute(n,x),h.fromBufferAttribute(n,v),f.fromBufferAttribute(s,R),m.fromBufferAttribute(s,x),_.fromBufferAttribute(s,v),p.sub(u),h.sub(u),m.sub(f),_.sub(f);const b=1/(m.x*_.y-_.x*m.y);isFinite(b)&&(g.copy(p).multiplyScalar(_.y).addScaledVector(h,-m.y).multiplyScalar(b),d.copy(h).multiplyScalar(m.x).addScaledVector(p,-_.x).multiplyScalar(b),a[R].add(g),a[x].add(g),a[v].add(g),c[R].add(d),c[x].add(d),c[v].add(d))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let R=0,x=y.length;R<x;++R){const v=y[R],b=v.start,D=v.count;for(let C=b,U=b+D;C<U;C+=3)l(t.getX(C+0),t.getX(C+1),t.getX(C+2))}const M=new lt,S=new lt,w=new lt,A=new lt;function T(R){w.fromBufferAttribute(r,R),A.copy(w);const x=a[R];M.copy(x),M.sub(w.multiplyScalar(w.dot(x))).normalize(),S.crossVectors(A,x);const b=S.dot(c[R])<0?-1:1;o.setXYZW(R,M.x,M.y,M.z,b)}for(let R=0,x=y.length;R<x;++R){const v=y[R],b=v.start,D=v.count;for(let C=b,U=b+D;C<U;C+=3)T(t.getX(C+0)),T(t.getX(C+1)),T(t.getX(C+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ge(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);const r=new lt,s=new lt,o=new lt,a=new lt,c=new lt,u=new lt,p=new lt,h=new lt;if(t)for(let f=0,m=t.count;f<m;f+=3){const _=t.getX(f+0),g=t.getX(f+1),d=t.getX(f+2);r.fromBufferAttribute(e,_),s.fromBufferAttribute(e,g),o.fromBufferAttribute(e,d),p.subVectors(o,s),h.subVectors(r,s),p.cross(h),a.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),u.fromBufferAttribute(n,d),a.add(p),c.add(p),u.add(p),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(d,u.x,u.y,u.z)}else for(let f=0,m=e.count;f<m;f+=3)r.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),p.subVectors(o,s),h.subVectors(r,s),p.cross(h),n.setXYZ(f+0,p.x,p.y,p.z),n.setXYZ(f+1,p.x,p.y,p.z),n.setXYZ(f+2,p.x,p.y,p.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)be.fromBufferAttribute(t,e),be.normalize(),t.setXYZ(e,be.x,be.y,be.z)}toNonIndexed(){function t(a,c){const u=a.array,p=a.itemSize,h=a.normalized,f=new u.constructor(c.length*p);let m=0,_=0;for(let g=0,d=c.length;g<d;g++){a.isInterleavedBufferAttribute?m=c[g]*a.data.stride+a.offset:m=c[g]*p;for(let l=0;l<p;l++)f[_++]=u[m++]}return new Ge(f,p,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new bn,n=this.index.array,r=this.attributes;for(const a in r){const c=r[a],u=t(c,n);e.setAttribute(a,u)}const s=this.morphAttributes;for(const a in s){const c=[],u=s[a];for(let p=0,h=u.length;p<h;p++){const f=u[p],m=t(f,n);c.push(m)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const u=o[a];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const u in c)c[u]!==void 0&&(t[u]=c[u]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const u=n[c];t.data.attributes[c]=u.toJSON(t.data)}const r={};let s=!1;for(const c in this.morphAttributes){const u=this.morphAttributes[c],p=[];for(let h=0,f=u.length;h<f;h++){const m=u[h];p.push(m.toJSON(t.data))}p.length>0&&(r[c]=p,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const r=t.attributes;for(const u in r){const p=r[u];this.setAttribute(u,p.clone(e))}const s=t.morphAttributes;for(const u in s){const p=[],h=s[u];for(let f=0,m=h.length;f<m;f++)p.push(h[f].clone(e));this.morphAttributes[u]=p}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let u=0,p=o.length;u<p;u++){const h=o[u];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ia=new re,ri=new No,Fr=new da,Fa=new lt,Nr=new lt,Or=new lt,Br=new lt,Ds=new lt,zr=new lt,Na=new lt,Gr=new lt;class dn extends Pe{constructor(t=new bn,e=new Bo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(r,t);const a=this.morphTargetInfluences;if(s&&a){zr.set(0,0,0);for(let c=0,u=s.length;c<u;c++){const p=a[c],h=s[c];p!==0&&(Ds.fromBufferAttribute(h,t),o?zr.addScaledVector(Ds,p):zr.addScaledVector(Ds.sub(e),p))}e.add(zr)}return e}raycast(t,e){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Fr.copy(n.boundingSphere),Fr.applyMatrix4(s),ri.copy(t.ray).recast(t.near),!(Fr.containsPoint(ri.origin)===!1&&(ri.intersectSphere(Fr,Fa)===null||ri.origin.distanceToSquared(Fa)>(t.far-t.near)**2))&&(Ia.copy(s).invert(),ri.copy(t.ray).applyMatrix4(Ia),!(n.boundingBox!==null&&ri.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ri)))}_computeIntersections(t,e,n){let r;const s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,u=s.attributes.uv,p=s.attributes.uv1,h=s.attributes.normal,f=s.groups,m=s.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,g=f.length;_<g;_++){const d=f[_],l=o[d.materialIndex],y=Math.max(d.start,m.start),M=Math.min(a.count,Math.min(d.start+d.count,m.start+m.count));for(let S=y,w=M;S<w;S+=3){const A=a.getX(S),T=a.getX(S+1),R=a.getX(S+2);r=Vr(this,l,t,n,u,p,h,A,T,R),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=d.materialIndex,e.push(r))}}else{const _=Math.max(0,m.start),g=Math.min(a.count,m.start+m.count);for(let d=_,l=g;d<l;d+=3){const y=a.getX(d),M=a.getX(d+1),S=a.getX(d+2);r=Vr(this,o,t,n,u,p,h,y,M,S),r&&(r.faceIndex=Math.floor(d/3),e.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let _=0,g=f.length;_<g;_++){const d=f[_],l=o[d.materialIndex],y=Math.max(d.start,m.start),M=Math.min(c.count,Math.min(d.start+d.count,m.start+m.count));for(let S=y,w=M;S<w;S+=3){const A=S,T=S+1,R=S+2;r=Vr(this,l,t,n,u,p,h,A,T,R),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=d.materialIndex,e.push(r))}}else{const _=Math.max(0,m.start),g=Math.min(c.count,m.start+m.count);for(let d=_,l=g;d<l;d+=3){const y=d,M=d+1,S=d+2;r=Vr(this,o,t,n,u,p,h,y,M,S),r&&(r.faceIndex=Math.floor(d/3),e.push(r))}}}}function Ac(i,t,e,n,r,s,o,a){let c;if(t.side===1?c=n.intersectTriangle(o,s,r,!0,a):c=n.intersectTriangle(r,s,o,t.side===0,a),c===null)return null;Gr.copy(a),Gr.applyMatrix4(i.matrixWorld);const u=e.ray.origin.distanceTo(Gr);return u<e.near||u>e.far?null:{distance:u,point:Gr.clone(),object:i}}function Vr(i,t,e,n,r,s,o,a,c,u){i.getVertexPosition(a,Nr),i.getVertexPosition(c,Or),i.getVertexPosition(u,Br);const p=Ac(i,t,e,n,Nr,Or,Br,Na);if(p){const h=new lt;fn.getBarycoord(Na,Nr,Or,Br,h),r&&(p.uv=fn.getInterpolatedAttribute(r,a,c,u,h,new te)),s&&(p.uv1=fn.getInterpolatedAttribute(s,a,c,u,h,new te)),o&&(p.normal=fn.getInterpolatedAttribute(o,a,c,u,h,new lt),p.normal.dot(n.direction)>0&&p.normal.multiplyScalar(-1));const f={a,b:c,c:u,normal:new lt,materialIndex:0};fn.getNormal(Nr,Or,Br,f.normal),p.face=f,p.barycoord=h}return p}class Tr extends bn{constructor(t=1,e=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const c=[],u=[],p=[],h=[];let f=0,m=0;_("z","y","x",-1,-1,n,e,t,o,s,0),_("z","y","x",1,-1,n,e,-t,o,s,1),_("x","z","y",1,1,t,n,e,r,o,2),_("x","z","y",1,-1,t,n,-e,r,o,3),_("x","y","z",1,-1,t,e,n,r,s,4),_("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new En(u,3)),this.setAttribute("normal",new En(p,3)),this.setAttribute("uv",new En(h,2));function _(g,d,l,y,M,S,w,A,T,R,x){const v=S/T,b=w/R,D=S/2,C=w/2,U=A/2,B=T+1,F=R+1;let O=0,G=0;const V=new lt;for(let Z=0;Z<F;Z++){const it=Z*b-C;for(let _t=0;_t<B;_t++){const yt=_t*v-D;V[g]=yt*y,V[d]=it*M,V[l]=U,u.push(V.x,V.y,V.z),V[g]=0,V[d]=0,V[l]=A>0?1:-1,p.push(V.x,V.y,V.z),h.push(_t/T),h.push(1-Z/R),O+=1}}for(let Z=0;Z<R;Z++)for(let it=0;it<T;it++){const _t=f+it+B*Z,yt=f+it+B*(Z+1),k=f+(it+1)+B*(Z+1),J=f+(it+1)+B*Z;c.push(_t,yt,J),c.push(yt,k,J),G+=6}a.addGroup(m,G,x),m+=G,f+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Tr(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function qi(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const r=i[e][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone():Array.isArray(r)?t[e][n]=r.slice():t[e][n]=r}}return t}function Oe(i){const t={};for(let e=0;e<i.length;e++){const n=qi(i[e]);for(const r in n)t[r]=n[r]}return t}function wc(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Go(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:jt.workingColorSpace}const Rc={clone:qi,merge:Oe};var Cc=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pc=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ei extends Er{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cc,this.fragmentShader=Pc,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=qi(t.uniforms),this.uniformsGroups=wc(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Vo extends Pe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=2e3}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Xn=new lt,Oa=new te,Ba=new te;class un extends Vo{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ra*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(fs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ra*2*Math.atan(Math.tan(fs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Xn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Xn.x,Xn.y).multiplyScalar(-t/Xn.z),Xn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xn.x,Xn.y).multiplyScalar(-t/Xn.z)}getViewSize(t,e){return this.getViewBounds(t,Oa,Ba),e.subVectors(Ba,Oa)}setViewOffset(t,e,n,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(fs*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,u=o.fullHeight;s+=o.offsetX*r/c,e-=o.offsetY*n/u,r*=o.width/c,n*=o.height/u}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Di=-90,Li=1;class Dc extends Pe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new un(Di,Li,t,e);r.layers=this.layers,this.add(r);const s=new un(Di,Li,t,e);s.layers=this.layers,this.add(s);const o=new un(Di,Li,t,e);o.layers=this.layers,this.add(o);const a=new un(Di,Li,t,e);a.layers=this.layers,this.add(a);const c=new un(Di,Li,t,e);c.layers=this.layers,this.add(c);const u=new un(Di,Li,t,e);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,r,s,o,a,c]=e;for(const u of e)this.remove(u);if(t===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const u of e)this.add(u),u.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,c,u,p]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,r),t.render(e,s),t.setRenderTarget(n,1,r),t.render(e,o),t.setRenderTarget(n,2,r),t.render(e,a),t.setRenderTarget(n,3,r),t.render(e,c),t.setRenderTarget(n,4,r),t.render(e,u),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,r),t.render(e,p),t.setRenderTarget(h,f,m),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class Ho extends ze{constructor(t,e,n,r,s,o,a,c,u,p){t=t!==void 0?t:[],e=e!==void 0?e:301,super(t,e,n,r,s,o,a,c,u,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Lc extends xi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new Ho(r,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:1006}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Tr(5,5,5),s=new ei({name:"CubemapFromEquirect",uniforms:qi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=e;const o=new dn(r,s),a=e.minFilter;return e.minFilter===1008&&(e.minFilter=1006),new Dc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,r){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,r);t.setRenderTarget(s)}}const Ls=new lt,Uc=new lt,Ic=new Xt;class hi{constructor(t=new lt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const r=Ls.subVectors(n,e).cross(Uc.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Ls),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Ic.getNormalMatrix(t),r=this.coplanarPoint(Ls).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const si=new da,Hr=new lt;class ma{constructor(t=new hi,e=new hi,n=new hi,r=new hi,s=new hi,o=new hi){this.planes=[t,e,n,r,s,o]}set(t,e,n,r,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=2e3){const n=this.planes,r=t.elements,s=r[0],o=r[1],a=r[2],c=r[3],u=r[4],p=r[5],h=r[6],f=r[7],m=r[8],_=r[9],g=r[10],d=r[11],l=r[12],y=r[13],M=r[14],S=r[15];if(n[0].setComponents(c-s,f-u,d-m,S-l).normalize(),n[1].setComponents(c+s,f+u,d+m,S+l).normalize(),n[2].setComponents(c+o,f+p,d+_,S+y).normalize(),n[3].setComponents(c-o,f-p,d-_,S-y).normalize(),n[4].setComponents(c-a,f-h,d-g,S-M).normalize(),e===2e3)n[5].setComponents(c+a,f+h,d+g,S+M).normalize();else if(e===2001)n[5].setComponents(a,h,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),si.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),si.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(si)}intersectsSprite(t){return si.center.set(0,0,0),si.radius=.7071067811865476,si.applyMatrix4(t.matrixWorld),this.intersectsSphere(si)}intersectsSphere(t){const e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const r=e[n];if(Hr.x=r.normal.x>0?t.max.x:t.min.x,Hr.y=r.normal.y>0?t.max.y:t.min.y,Hr.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Hr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function ko(){let i=null,t=!1,e=null,n=null;function r(s,o){e(s,o),n=i.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function Fc(i){const t=new WeakMap;function e(a,c){const u=a.array,p=a.usage,h=u.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,u,p),a.onUploadCallback();let m;if(u instanceof Float32Array)m=i.FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=i.SHORT;else if(u instanceof Uint32Array)m=i.UNSIGNED_INT;else if(u instanceof Int32Array)m=i.INT;else if(u instanceof Int8Array)m=i.BYTE;else if(u instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,u){const p=c.array,h=c.updateRanges;if(i.bindBuffer(u,a),h.length===0)i.bufferSubData(u,0,p);else{h.sort((m,_)=>m.start-_.start);let f=0;for(let m=1;m<h.length;m++){const _=h[f],g=h[m];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++f,h[f]=g)}h.length=f+1;for(let m=0,_=h.length;m<_;m++){const g=h[m];i.bufferSubData(u,g.start*p.BYTES_PER_ELEMENT,p,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const p=t.get(a);(!p||p.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=t.get(a);if(u===void 0)t.set(a,e(a,c));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,a,c),u.version=a.version}}return{get:r,remove:s,update:o}}class cs extends bn{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};const s=t/2,o=e/2,a=Math.floor(n),c=Math.floor(r),u=a+1,p=c+1,h=t/a,f=e/c,m=[],_=[],g=[],d=[];for(let l=0;l<p;l++){const y=l*f-o;for(let M=0;M<u;M++){const S=M*h-s;_.push(S,-y,0),g.push(0,0,1),d.push(M/a),d.push(1-l/c)}}for(let l=0;l<c;l++)for(let y=0;y<a;y++){const M=y+u*l,S=y+u*(l+1),w=y+1+u*(l+1),A=y+1+u*l;m.push(M,S,A),m.push(S,w,A)}this.setIndex(m),this.setAttribute("position",new En(_,3)),this.setAttribute("normal",new En(g,3)),this.setAttribute("uv",new En(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cs(t.width,t.height,t.widthSegments,t.heightSegments)}}var Nc=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Oc=`#ifdef USE_ALPHAHASH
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
#endif`,Bc=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zc=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gc=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vc=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hc=`#ifdef USE_AOMAP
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
#endif`,kc=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wc=`#ifdef USE_BATCHING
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
#endif`,Xc=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qc=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yc=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$c=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Kc=`#ifdef USE_IRIDESCENCE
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
#endif`,Zc=`#ifdef USE_BUMPMAP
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
#endif`,jc=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tl=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,el=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,nl=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,il=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,rl=`#if defined( USE_COLOR_ALPHA )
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
#endif`,sl=`#define PI 3.141592653589793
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
} // validated`,al=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ol=`vec3 transformedNormal = objectNormal;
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
#endif`,cl=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ll=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ul=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fl=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hl="gl_FragColor = linearToOutputTexel( gl_FragColor );",dl=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pl=`#ifdef USE_ENVMAP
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
#endif`,ml=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,gl=`#ifdef USE_ENVMAP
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
#endif`,_l=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vl=`#ifdef USE_ENVMAP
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
#endif`,xl=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ml=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sl=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yl=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,El=`#ifdef USE_GRADIENTMAP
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
}`,Tl=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bl=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Al=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wl=`uniform bool receiveShadow;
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
#endif`,Rl=`#ifdef USE_ENVMAP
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
#endif`,Cl=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Pl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Dl=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ll=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ul=`PhysicalMaterial material;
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
#endif`,Il=`struct PhysicalMaterial {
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
}`,Fl=`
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
#endif`,Nl=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ol=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bl=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zl=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gl=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vl=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hl=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kl=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wl=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xl=`#if defined( USE_POINTS_UV )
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
#endif`,ql=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Yl=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$l=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Kl=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Zl=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jl=`#ifdef USE_MORPHTARGETS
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
#endif`,Jl=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ql=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,tu=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,eu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,iu=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ru=`#ifdef USE_NORMALMAP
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
#endif`,su=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,au=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ou=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cu=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lu=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,uu=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fu=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hu=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,du=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,mu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_u=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xu=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Mu=`float getShadowMask() {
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
}`,Su=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yu=`#ifdef USE_SKINNING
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
#endif`,Eu=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tu=`#ifdef USE_SKINNING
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
#endif`,bu=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Au=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wu=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ru=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cu=`#ifdef USE_TRANSMISSION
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
#endif`,Pu=`#ifdef USE_TRANSMISSION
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
#endif`,Du=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Uu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Iu=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Fu=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Nu=`uniform sampler2D t2D;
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
}`,Ou=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bu=`#ifdef ENVMAP_TYPE_CUBE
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
}`,zu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gu=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vu=`#include <common>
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
}`,Hu=`#if DEPTH_PACKING == 3200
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
}`,ku=`#define DISTANCE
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
}`,Wu=`#define DISTANCE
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
}`,Xu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qu=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yu=`uniform float scale;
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
}`,$u=`uniform vec3 diffuse;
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
}`,Ku=`#include <common>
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
}`,Zu=`uniform vec3 diffuse;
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
}`,ju=`#define LAMBERT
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
}`,Ju=`#define LAMBERT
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
}`,Qu=`#define MATCAP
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
}`,tf=`#define MATCAP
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
}`,ef=`#define NORMAL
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
}`,nf=`#define NORMAL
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
}`,rf=`#define PHONG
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
}`,sf=`#define PHONG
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
}`,af=`#define STANDARD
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
}`,of=`#define STANDARD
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
}`,cf=`#define TOON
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
}`,lf=`#define TOON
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
}`,uf=`uniform float size;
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
}`,ff=`uniform vec3 diffuse;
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
}`,hf=`#include <common>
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
}`,df=`uniform vec3 color;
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
}`,pf=`uniform float rotation;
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
}`,mf=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:Nc,alphahash_pars_fragment:Oc,alphamap_fragment:Bc,alphamap_pars_fragment:zc,alphatest_fragment:Gc,alphatest_pars_fragment:Vc,aomap_fragment:Hc,aomap_pars_fragment:kc,batching_pars_vertex:Wc,batching_vertex:Xc,begin_vertex:qc,beginnormal_vertex:Yc,bsdfs:$c,iridescence_fragment:Kc,bumpmap_pars_fragment:Zc,clipping_planes_fragment:jc,clipping_planes_pars_fragment:Jc,clipping_planes_pars_vertex:Qc,clipping_planes_vertex:tl,color_fragment:el,color_pars_fragment:nl,color_pars_vertex:il,color_vertex:rl,common:sl,cube_uv_reflection_fragment:al,defaultnormal_vertex:ol,displacementmap_pars_vertex:cl,displacementmap_vertex:ll,emissivemap_fragment:ul,emissivemap_pars_fragment:fl,colorspace_fragment:hl,colorspace_pars_fragment:dl,envmap_fragment:pl,envmap_common_pars_fragment:ml,envmap_pars_fragment:gl,envmap_pars_vertex:_l,envmap_physical_pars_fragment:Rl,envmap_vertex:vl,fog_vertex:xl,fog_pars_vertex:Ml,fog_fragment:Sl,fog_pars_fragment:yl,gradientmap_pars_fragment:El,lightmap_pars_fragment:Tl,lights_lambert_fragment:bl,lights_lambert_pars_fragment:Al,lights_pars_begin:wl,lights_toon_fragment:Cl,lights_toon_pars_fragment:Pl,lights_phong_fragment:Dl,lights_phong_pars_fragment:Ll,lights_physical_fragment:Ul,lights_physical_pars_fragment:Il,lights_fragment_begin:Fl,lights_fragment_maps:Nl,lights_fragment_end:Ol,logdepthbuf_fragment:Bl,logdepthbuf_pars_fragment:zl,logdepthbuf_pars_vertex:Gl,logdepthbuf_vertex:Vl,map_fragment:Hl,map_pars_fragment:kl,map_particle_fragment:Wl,map_particle_pars_fragment:Xl,metalnessmap_fragment:ql,metalnessmap_pars_fragment:Yl,morphinstance_vertex:$l,morphcolor_vertex:Kl,morphnormal_vertex:Zl,morphtarget_pars_vertex:jl,morphtarget_vertex:Jl,normal_fragment_begin:Ql,normal_fragment_maps:tu,normal_pars_fragment:eu,normal_pars_vertex:nu,normal_vertex:iu,normalmap_pars_fragment:ru,clearcoat_normal_fragment_begin:su,clearcoat_normal_fragment_maps:au,clearcoat_pars_fragment:ou,iridescence_pars_fragment:cu,opaque_fragment:lu,packing:uu,premultiplied_alpha_fragment:fu,project_vertex:hu,dithering_fragment:du,dithering_pars_fragment:pu,roughnessmap_fragment:mu,roughnessmap_pars_fragment:gu,shadowmap_pars_fragment:_u,shadowmap_pars_vertex:vu,shadowmap_vertex:xu,shadowmask_pars_fragment:Mu,skinbase_vertex:Su,skinning_pars_vertex:yu,skinning_vertex:Eu,skinnormal_vertex:Tu,specularmap_fragment:bu,specularmap_pars_fragment:Au,tonemapping_fragment:wu,tonemapping_pars_fragment:Ru,transmission_fragment:Cu,transmission_pars_fragment:Pu,uv_pars_fragment:Du,uv_pars_vertex:Lu,uv_vertex:Uu,worldpos_vertex:Iu,background_vert:Fu,background_frag:Nu,backgroundCube_vert:Ou,backgroundCube_frag:Bu,cube_vert:zu,cube_frag:Gu,depth_vert:Vu,depth_frag:Hu,distanceRGBA_vert:ku,distanceRGBA_frag:Wu,equirect_vert:Xu,equirect_frag:qu,linedashed_vert:Yu,linedashed_frag:$u,meshbasic_vert:Ku,meshbasic_frag:Zu,meshlambert_vert:ju,meshlambert_frag:Ju,meshmatcap_vert:Qu,meshmatcap_frag:tf,meshnormal_vert:ef,meshnormal_frag:nf,meshphong_vert:rf,meshphong_frag:sf,meshphysical_vert:af,meshphysical_frag:of,meshtoon_vert:cf,meshtoon_frag:lf,points_vert:uf,points_frag:ff,shadow_vert:hf,shadow_frag:df,sprite_vert:pf,sprite_frag:mf},Ut={common:{diffuse:{value:new Qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new Qt(16777215)},opacity:{value:1},center:{value:new te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},xn={basic:{uniforms:Oe([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:Oe([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Qt(0)}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:Oe([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Qt(0)},specular:{value:new Qt(1118481)},shininess:{value:30}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:Oe([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new Qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:Oe([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new Qt(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:Oe([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:Oe([Ut.points,Ut.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:Oe([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:Oe([Ut.common,Ut.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:Oe([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:Oe([Ut.sprite,Ut.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distanceRGBA:{uniforms:Oe([Ut.common,Ut.displacementmap,{referencePosition:{value:new lt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distanceRGBA_vert,fragmentShader:qt.distanceRGBA_frag},shadow:{uniforms:Oe([Ut.lights,Ut.fog,{color:{value:new Qt(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};xn.physical={uniforms:Oe([xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new Qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new Qt(0)},specularColor:{value:new Qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};const kr={r:0,b:0,g:0},ai=new Tn,gf=new re;function _f(i,t,e,n,r,s,o){const a=new Qt(0);let c=s===!0?0:1,u,p,h=null,f=0,m=null;function _(y){let M=y.isScene===!0?y.background:null;return M&&M.isTexture&&(M=(y.backgroundBlurriness>0?e:t).get(M)),M}function g(y){let M=!1;const S=_(y);S===null?l(a,c):S&&S.isColor&&(l(S,1),M=!0);const w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function d(y,M){const S=_(M);S&&(S.isCubeTexture||S.mapping===306)?(p===void 0&&(p=new dn(new Tr(1,1,1),new ei({name:"BackgroundCubeMaterial",uniforms:qi(xn.backgroundCube.uniforms),vertexShader:xn.backgroundCube.vertexShader,fragmentShader:xn.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(w,A,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(p)),ai.copy(M.backgroundRotation),ai.x*=-1,ai.y*=-1,ai.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(ai.y*=-1,ai.z*=-1),p.material.uniforms.envMap.value=S,p.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,p.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(gf.makeRotationFromEuler(ai)),p.material.toneMapped=jt.getTransfer(S.colorSpace)!==ae,(h!==S||f!==S.version||m!==i.toneMapping)&&(p.material.needsUpdate=!0,h=S,f=S.version,m=i.toneMapping),p.layers.enableAll(),y.unshift(p,p.geometry,p.material,0,0,null)):S&&S.isTexture&&(u===void 0&&(u=new dn(new cs(2,2),new ei({name:"BackgroundMaterial",uniforms:qi(xn.background.uniforms),vertexShader:xn.background.vertexShader,fragmentShader:xn.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(u)),u.material.uniforms.t2D.value=S,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.toneMapped=jt.getTransfer(S.colorSpace)!==ae,S.matrixAutoUpdate===!0&&S.updateMatrix(),u.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||f!==S.version||m!==i.toneMapping)&&(u.material.needsUpdate=!0,h=S,f=S.version,m=i.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null))}function l(y,M){y.getRGB(kr,Go(i)),n.buffers.color.setClear(kr.r,kr.g,kr.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(y,M=1){a.set(y),c=M,l(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,l(a,c)},render:g,addToRenderList:d}}function vf(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null);let s=r,o=!1;function a(v,b,D,C,U){let B=!1;const F=h(C,D,b);s!==F&&(s=F,u(s.object)),B=m(v,C,D,U),B&&_(v,C,D,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,S(v,b,D,C),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function c(){return i.createVertexArray()}function u(v){return i.bindVertexArray(v)}function p(v){return i.deleteVertexArray(v)}function h(v,b,D){const C=D.wireframe===!0;let U=n[v.id];U===void 0&&(U={},n[v.id]=U);let B=U[b.id];B===void 0&&(B={},U[b.id]=B);let F=B[C];return F===void 0&&(F=f(c()),B[C]=F),F}function f(v){const b=[],D=[],C=[];for(let U=0;U<e;U++)b[U]=0,D[U]=0,C[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:D,attributeDivisors:C,object:v,attributes:{},index:null}}function m(v,b,D,C){const U=s.attributes,B=b.attributes;let F=0;const O=D.getAttributes();for(const G in O)if(O[G].location>=0){const Z=U[G];let it=B[G];if(it===void 0&&(G==="instanceMatrix"&&v.instanceMatrix&&(it=v.instanceMatrix),G==="instanceColor"&&v.instanceColor&&(it=v.instanceColor)),Z===void 0||Z.attribute!==it||it&&Z.data!==it.data)return!0;F++}return s.attributesNum!==F||s.index!==C}function _(v,b,D,C){const U={},B=b.attributes;let F=0;const O=D.getAttributes();for(const G in O)if(O[G].location>=0){let Z=B[G];Z===void 0&&(G==="instanceMatrix"&&v.instanceMatrix&&(Z=v.instanceMatrix),G==="instanceColor"&&v.instanceColor&&(Z=v.instanceColor));const it={};it.attribute=Z,Z&&Z.data&&(it.data=Z.data),U[G]=it,F++}s.attributes=U,s.attributesNum=F,s.index=C}function g(){const v=s.newAttributes;for(let b=0,D=v.length;b<D;b++)v[b]=0}function d(v){l(v,0)}function l(v,b){const D=s.newAttributes,C=s.enabledAttributes,U=s.attributeDivisors;D[v]=1,C[v]===0&&(i.enableVertexAttribArray(v),C[v]=1),U[v]!==b&&(i.vertexAttribDivisor(v,b),U[v]=b)}function y(){const v=s.newAttributes,b=s.enabledAttributes;for(let D=0,C=b.length;D<C;D++)b[D]!==v[D]&&(i.disableVertexAttribArray(D),b[D]=0)}function M(v,b,D,C,U,B,F){F===!0?i.vertexAttribIPointer(v,b,D,U,B):i.vertexAttribPointer(v,b,D,C,U,B)}function S(v,b,D,C){g();const U=C.attributes,B=D.getAttributes(),F=b.defaultAttributeValues;for(const O in B){const G=B[O];if(G.location>=0){let V=U[O];if(V===void 0&&(O==="instanceMatrix"&&v.instanceMatrix&&(V=v.instanceMatrix),O==="instanceColor"&&v.instanceColor&&(V=v.instanceColor)),V!==void 0){const Z=V.normalized,it=V.itemSize,_t=t.get(V);if(_t===void 0)continue;const yt=_t.buffer,k=_t.type,J=_t.bytesPerElement,tt=k===i.INT||k===i.UNSIGNED_INT||V.gpuType===1013;if(V.isInterleavedBufferAttribute){const H=V.data,W=H.stride,nt=V.offset;if(H.isInstancedInterleavedBuffer){for(let Q=0;Q<G.locationSize;Q++)l(G.location+Q,H.meshPerAttribute);v.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let Q=0;Q<G.locationSize;Q++)d(G.location+Q);i.bindBuffer(i.ARRAY_BUFFER,yt);for(let Q=0;Q<G.locationSize;Q++)M(G.location+Q,it/G.locationSize,k,Z,W*J,(nt+it/G.locationSize*Q)*J,tt)}else{if(V.isInstancedBufferAttribute){for(let H=0;H<G.locationSize;H++)l(G.location+H,V.meshPerAttribute);v.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let H=0;H<G.locationSize;H++)d(G.location+H);i.bindBuffer(i.ARRAY_BUFFER,yt);for(let H=0;H<G.locationSize;H++)M(G.location+H,it/G.locationSize,k,Z,it*J,it/G.locationSize*H*J,tt)}}else if(F!==void 0){const Z=F[O];if(Z!==void 0)switch(Z.length){case 2:i.vertexAttrib2fv(G.location,Z);break;case 3:i.vertexAttrib3fv(G.location,Z);break;case 4:i.vertexAttrib4fv(G.location,Z);break;default:i.vertexAttrib1fv(G.location,Z)}}}}y()}function w(){R();for(const v in n){const b=n[v];for(const D in b){const C=b[D];for(const U in C)p(C[U].object),delete C[U];delete b[D]}delete n[v]}}function A(v){if(n[v.id]===void 0)return;const b=n[v.id];for(const D in b){const C=b[D];for(const U in C)p(C[U].object),delete C[U];delete b[D]}delete n[v.id]}function T(v){for(const b in n){const D=n[b];if(D[v.id]===void 0)continue;const C=D[v.id];for(const U in C)p(C[U].object),delete C[U];delete D[v.id]}}function R(){x(),o=!0,s!==r&&(s=r,u(s.object))}function x(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:R,resetDefaultState:x,dispose:w,releaseStatesOfGeometry:A,releaseStatesOfProgram:T,initAttributes:g,enableAttribute:d,disableUnusedAttributes:y}}function xf(i,t,e){let n;function r(u){n=u}function s(u,p){i.drawArrays(n,u,p),e.update(p,n,1)}function o(u,p,h){h!==0&&(i.drawArraysInstanced(n,u,p,h),e.update(p,n,h))}function a(u,p,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,p,0,h);let m=0;for(let _=0;_<h;_++)m+=p[_];e.update(m,n,1)}function c(u,p,h,f){if(h===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let _=0;_<u.length;_++)o(u[_],p[_],f[_]);else{m.multiDrawArraysInstancedWEBGL(n,u,0,p,0,f,0,h);let _=0;for(let g=0;g<h;g++)_+=p[g]*f[g];e.update(_,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Mf(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(T){return!(T!==1023&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const R=T===1016&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==1009&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==1015&&!R)}function c(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=e.precision!==void 0?e.precision:"highp";const p=c(u);p!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",p,"instead."),u=p);const h=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),l=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=_>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:m,maxVertexTextures:_,maxTextureSize:g,maxCubemapSize:d,maxAttributes:l,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:S,vertexTextures:w,maxSamples:A}}function Sf(i){const t=this;let e=null,n=0,r=!1,s=!1;const o=new hi,a=new Xt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const m=h.length!==0||f||n!==0||r;return r=f,n=h.length,m},this.beginShadows=function(){s=!0,p(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){e=p(h,f,0)},this.setState=function(h,f,m){const _=h.clippingPlanes,g=h.clipIntersection,d=h.clipShadows,l=i.get(h);if(!r||_===null||_.length===0||s&&!d)s?p(null):u();else{const y=s?0:n,M=y*4;let S=l.clippingState||null;c.value=S,S=p(_,f,M,m);for(let w=0;w!==M;++w)S[w]=e[w];l.clippingState=S,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function u(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function p(h,f,m,_){const g=h!==null?h.length:0;let d=null;if(g!==0){if(d=c.value,_!==!0||d===null){const l=m+g*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(d===null||d.length<l)&&(d=new Float32Array(l));for(let M=0,S=m;M!==g;++M,S+=4)o.copy(h[M]).applyMatrix4(y,a),o.normal.toArray(d,S),d[S+3]=o.constant}c.value=d,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,d}}function yf(i){let t=new WeakMap;function e(o,a){return a===303?o.mapping=301:a===304&&(o.mapping=302),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===303||a===304)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const u=new Lc(c.height);return u.fromEquirectangularTexture(i,o),t.set(o,u),o.addEventListener("dispose",r),e(u.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}class Wo extends Vo{constructor(t=-1,e=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-t,o=n+t,a=r+e,c=r-e;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,o=s+u*this.view.width,a-=p*this.view.offsetY,c=a-p*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const zi=4,za=[.125,.215,.35,.446,.526,.582],gi=20,Us=new Wo,Ga=new Qt;let Is=null,Fs=0,Ns=0,Os=!1;const di=(1+Math.sqrt(5))/2,Ui=1/di,Va=[new lt(-di,Ui,0),new lt(di,Ui,0),new lt(-Ui,0,di),new lt(Ui,0,di),new lt(0,di,-Ui),new lt(0,di,Ui),new lt(-1,1,-1),new lt(1,1,-1),new lt(-1,1,1),new lt(1,1,1)];class Ha{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,r=100){Is=this._renderer.getRenderTarget(),Fs=this._renderer.getActiveCubeFace(),Ns=this._renderer.getActiveMipmapLevel(),Os=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,r,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xa(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wa(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Is,Fs,Ns),this._renderer.xr.enabled=Os,t.scissorTest=!1,Wr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===301||t.mapping===302?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Is=this._renderer.getRenderTarget(),Fs=this._renderer.getActiveCubeFace(),Ns=this._renderer.getActiveMipmapLevel(),Os=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:1006,minFilter:1006,generateMipmaps:!1,type:1016,format:1023,colorSpace:$i,depthBuffer:!1},r=ka(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ka(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ef(s)),this._blurMaterial=Tf(s,t,e)}return r}_compileMaterial(t){const e=new dn(this._lodPlanes[0],t);this._renderer.compile(e,Us)}_sceneToCubeUV(t,e,n,r){const a=new un(90,1,e,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],p=this._renderer,h=p.autoClear,f=p.toneMapping;p.getClearColor(Ga),p.toneMapping=0,p.autoClear=!1;const m=new Bo({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),_=new dn(new Tr,m);let g=!1;const d=t.background;d?d.isColor&&(m.color.copy(d),t.background=null,g=!0):(m.color.copy(Ga),g=!0);for(let l=0;l<6;l++){const y=l%3;y===0?(a.up.set(0,c[l],0),a.lookAt(u[l],0,0)):y===1?(a.up.set(0,0,c[l]),a.lookAt(0,u[l],0)):(a.up.set(0,c[l],0),a.lookAt(0,0,u[l]));const M=this._cubeSize;Wr(r,y*M,l>2?M:0,M,M),p.setRenderTarget(r),g&&p.render(_,a),p.render(t,a)}_.geometry.dispose(),_.material.dispose(),p.toneMapping=f,p.autoClear=h,t.background=d}_textureToCubeUV(t,e){const n=this._renderer,r=t.mapping===301||t.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xa()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Wa());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new dn(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const c=this._cubeSize;Wr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Us)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Va[(r-s-1)%Va.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,r,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,r,"latitudinal",s),this._halfBlur(o,t,n,n,r,"longitudinal",s)}_halfBlur(t,e,n,r,s,o,a){const c=this._renderer,u=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const p=3,h=new dn(this._lodPlanes[r],u),f=u.uniforms,m=this._sizeLods[n]-1,_=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*gi-1),g=s/_,d=isFinite(s)?1+Math.floor(p*g):gi;d>gi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${gi}`);const l=[];let y=0;for(let T=0;T<gi;++T){const R=T/g,x=Math.exp(-R*R/2);l.push(x),T===0?y+=x:T<d&&(y+=2*x)}for(let T=0;T<l.length;T++)l[T]=l[T]/y;f.envMap.value=t.texture,f.samples.value=d,f.weights.value=l,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:M}=this;f.dTheta.value=_,f.mipInt.value=M-n;const S=this._sizeLods[r],w=3*S*(r>M-zi?r-M+zi:0),A=4*(this._cubeSize-S);Wr(e,w,A,3*S,2*S),c.setRenderTarget(e),c.render(h,Us)}}function Ef(i){const t=[],e=[],n=[];let r=i;const s=i-zi+1+za.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);e.push(a);let c=1/a;o>i-zi?c=za[o-i+zi-1]:o===0&&(c=0),n.push(c);const u=1/(a-2),p=-u,h=1+u,f=[p,p,h,p,h,h,p,p,h,h,p,h],m=6,_=6,g=3,d=2,l=1,y=new Float32Array(g*_*m),M=new Float32Array(d*_*m),S=new Float32Array(l*_*m);for(let A=0;A<m;A++){const T=A%3*2/3-1,R=A>2?0:-1,x=[T,R,0,T+2/3,R,0,T+2/3,R+1,0,T,R,0,T+2/3,R+1,0,T,R+1,0];y.set(x,g*_*A),M.set(f,d*_*A);const v=[A,A,A,A,A,A];S.set(v,l*_*A)}const w=new bn;w.setAttribute("position",new Ge(y,g)),w.setAttribute("uv",new Ge(M,d)),w.setAttribute("faceIndex",new Ge(S,l)),t.push(w),r>zi&&r--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ka(i,t,e){const n=new xi(i,t,e);return n.texture.mapping=306,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Wr(i,t,e,n,r){i.viewport.set(t,e,n,r),i.scissor.set(t,e,n,r)}function Tf(i,t,e){const n=new Float32Array(gi),r=new lt(0,1,0);return new ei({name:"SphericalGaussianBlur",defines:{n:gi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:ga(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Wa(){return new ei({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ga(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Xa(){return new ei({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ga(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function ga(){return`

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
	`}function bf(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,u=c===303||c===304,p=c===301||c===302;if(u||p){let h=t.get(a);const f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Ha(i)),h=u?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const m=a.image;return u&&m&&m.height>0||p&&m&&r(m)?(e===null&&(e=new Ha(i)),h=u?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function r(a){let c=0;const u=6;for(let p=0;p<u;p++)a[p]!==void 0&&c++;return c===u}function s(a){const c=a.target;c.removeEventListener("dispose",s);const u=t.get(c);u!==void 0&&(t.delete(c),u.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Af(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const r=e(n);return r===null&&pr("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function wf(i,t,e,n){const r={},s=new WeakMap;function o(h){const f=h.target;f.index!==null&&t.remove(f.index);for(const _ in f.attributes)t.remove(f.attributes[_]);for(const _ in f.morphAttributes){const g=f.morphAttributes[_];for(let d=0,l=g.length;d<l;d++)t.remove(g[d])}f.removeEventListener("dispose",o),delete r[f.id];const m=s.get(f);m&&(t.remove(m),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(h,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,e.memory.geometries++),f}function c(h){const f=h.attributes;for(const _ in f)t.update(f[_],i.ARRAY_BUFFER);const m=h.morphAttributes;for(const _ in m){const g=m[_];for(let d=0,l=g.length;d<l;d++)t.update(g[d],i.ARRAY_BUFFER)}}function u(h){const f=[],m=h.index,_=h.attributes.position;let g=0;if(m!==null){const y=m.array;g=m.version;for(let M=0,S=y.length;M<S;M+=3){const w=y[M+0],A=y[M+1],T=y[M+2];f.push(w,A,A,T,T,w)}}else if(_!==void 0){const y=_.array;g=_.version;for(let M=0,S=y.length/3-1;M<S;M+=3){const w=M+0,A=M+1,T=M+2;f.push(w,A,A,T,T,w)}}else return;const d=new(Uo(f)?zo:os)(f,1);d.version=g;const l=s.get(h);l&&t.remove(l),s.set(h,d)}function p(h){const f=s.get(h);if(f){const m=h.index;m!==null&&f.version<m.version&&u(h)}else u(h);return s.get(h)}return{get:a,update:c,getWireframeAttribute:p}}function Rf(i,t,e){let n;function r(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function c(f,m){i.drawElements(n,m,s,f*o),e.update(m,n,1)}function u(f,m,_){_!==0&&(i.drawElementsInstanced(n,m,s,f*o,_),e.update(m,n,_))}function p(f,m,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,s,f,0,_);let d=0;for(let l=0;l<_;l++)d+=m[l];e.update(d,n,1)}function h(f,m,_,g){if(_===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let l=0;l<f.length;l++)u(f[l]/o,m[l],g[l]);else{d.multiDrawElementsInstancedWEBGL(n,m,0,s,f,0,g,0,_);let l=0;for(let y=0;y<_;y++)l+=m[y]*g[y];e.update(l,n,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=u,this.renderMultiDraw=p,this.renderMultiDrawInstances=h}function Cf(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(s/3);break;case i.LINES:e.lines+=a*(s/2);break;case i.LINE_STRIP:e.lines+=a*(s-1);break;case i.LINE_LOOP:e.lines+=a*s;break;case i.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function Pf(i,t,e){const n=new WeakMap,r=new ge;function s(o,a,c){const u=o.morphTargetInfluences,p=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=p!==void 0?p.length:0;let f=n.get(a);if(f===void 0||f.count!==h){let x=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",x)};f!==void 0&&f.texture.dispose();const m=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],l=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let M=0;m===!0&&(M=1),_===!0&&(M=2),g===!0&&(M=3);let S=a.attributes.position.count*M,w=1;S>t.maxTextureSize&&(w=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);const A=new Float32Array(S*w*4*h),T=new Fo(A,S,w,h);T.type=1015,T.needsUpdate=!0;const R=M*4;for(let v=0;v<h;v++){const b=d[v],D=l[v],C=y[v],U=S*w*4*v;for(let B=0;B<b.count;B++){const F=B*R;m===!0&&(r.fromBufferAttribute(b,B),A[U+F+0]=r.x,A[U+F+1]=r.y,A[U+F+2]=r.z,A[U+F+3]=0),_===!0&&(r.fromBufferAttribute(D,B),A[U+F+4]=r.x,A[U+F+5]=r.y,A[U+F+6]=r.z,A[U+F+7]=0),g===!0&&(r.fromBufferAttribute(C,B),A[U+F+8]=r.x,A[U+F+9]=r.y,A[U+F+10]=r.z,A[U+F+11]=C.itemSize===4?r.w:1)}}f={count:h,texture:T,size:new te(S,w)},n.set(a,f),a.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let m=0;for(let g=0;g<u.length;g++)m+=u[g];const _=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",u)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function Df(i,t,e,n){let r=new WeakMap;function s(c){const u=n.render.frame,p=c.geometry,h=t.get(c,p);if(r.get(h)!==u&&(t.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function o(){r=new WeakMap}function a(c){const u=c.target;u.removeEventListener("dispose",a),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:s,dispose:o}}class Xo extends ze{constructor(t,e,n,r,s,o,a,c,u,p=1026){if(p!==1026&&p!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&p===1026&&(n=1014),n===void 0&&p===1027&&(n=1020),super(null,r,s,o,a,c,p,n,u),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:1003,this.minFilter=c!==void 0?c:1003,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const qo=new ze,qa=new Xo(1,1),Yo=new Fo,$o=new gc,Ko=new Ho,Ya=[],$a=[],Ka=new Float32Array(16),Za=new Float32Array(9),ja=new Float32Array(4);function Zi(i,t,e){const n=i[0];if(n<=0||n>0)return i;const r=t*e;let s=Ya[r];if(s===void 0&&(s=new Float32Array(r),Ya[r]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(s,a)}return s}function Se(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ye(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ls(i,t){let e=$a[t];e===void 0&&(e=new Int32Array(t),$a[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Lf(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Uf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;i.uniform2fv(this.addr,t),ye(e,t)}}function If(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Se(e,t))return;i.uniform3fv(this.addr,t),ye(e,t)}}function Ff(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;i.uniform4fv(this.addr,t),ye(e,t)}}function Nf(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Se(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ye(e,t)}else{if(Se(e,n))return;ja.set(n),i.uniformMatrix2fv(this.addr,!1,ja),ye(e,n)}}function Of(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Se(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ye(e,t)}else{if(Se(e,n))return;Za.set(n),i.uniformMatrix3fv(this.addr,!1,Za),ye(e,n)}}function Bf(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Se(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ye(e,t)}else{if(Se(e,n))return;Ka.set(n),i.uniformMatrix4fv(this.addr,!1,Ka),ye(e,n)}}function zf(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Gf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;i.uniform2iv(this.addr,t),ye(e,t)}}function Vf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Se(e,t))return;i.uniform3iv(this.addr,t),ye(e,t)}}function Hf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;i.uniform4iv(this.addr,t),ye(e,t)}}function kf(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Wf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;i.uniform2uiv(this.addr,t),ye(e,t)}}function Xf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Se(e,t))return;i.uniform3uiv(this.addr,t),ye(e,t)}}function qf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;i.uniform4uiv(this.addr,t),ye(e,t)}}function Yf(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(qa.compareFunction=515,s=qa):s=qo,e.setTexture2D(t||s,r)}function $f(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||$o,r)}function Kf(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTextureCube(t||Ko,r)}function Zf(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||Yo,r)}function jf(i){switch(i){case 5126:return Lf;case 35664:return Uf;case 35665:return If;case 35666:return Ff;case 35674:return Nf;case 35675:return Of;case 35676:return Bf;case 5124:case 35670:return zf;case 35667:case 35671:return Gf;case 35668:case 35672:return Vf;case 35669:case 35673:return Hf;case 5125:return kf;case 36294:return Wf;case 36295:return Xf;case 36296:return qf;case 35678:case 36198:case 36298:case 36306:case 35682:return Yf;case 35679:case 36299:case 36307:return $f;case 35680:case 36300:case 36308:case 36293:return Kf;case 36289:case 36303:case 36311:case 36292:return Zf}}function Jf(i,t){i.uniform1fv(this.addr,t)}function Qf(i,t){const e=Zi(t,this.size,2);i.uniform2fv(this.addr,e)}function th(i,t){const e=Zi(t,this.size,3);i.uniform3fv(this.addr,e)}function eh(i,t){const e=Zi(t,this.size,4);i.uniform4fv(this.addr,e)}function nh(i,t){const e=Zi(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function ih(i,t){const e=Zi(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function rh(i,t){const e=Zi(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function sh(i,t){i.uniform1iv(this.addr,t)}function ah(i,t){i.uniform2iv(this.addr,t)}function oh(i,t){i.uniform3iv(this.addr,t)}function ch(i,t){i.uniform4iv(this.addr,t)}function lh(i,t){i.uniform1uiv(this.addr,t)}function uh(i,t){i.uniform2uiv(this.addr,t)}function fh(i,t){i.uniform3uiv(this.addr,t)}function hh(i,t){i.uniform4uiv(this.addr,t)}function dh(i,t,e){const n=this.cache,r=t.length,s=ls(e,r);Se(n,s)||(i.uniform1iv(this.addr,s),ye(n,s));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||qo,s[o])}function ph(i,t,e){const n=this.cache,r=t.length,s=ls(e,r);Se(n,s)||(i.uniform1iv(this.addr,s),ye(n,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||$o,s[o])}function mh(i,t,e){const n=this.cache,r=t.length,s=ls(e,r);Se(n,s)||(i.uniform1iv(this.addr,s),ye(n,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||Ko,s[o])}function gh(i,t,e){const n=this.cache,r=t.length,s=ls(e,r);Se(n,s)||(i.uniform1iv(this.addr,s),ye(n,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||Yo,s[o])}function _h(i){switch(i){case 5126:return Jf;case 35664:return Qf;case 35665:return th;case 35666:return eh;case 35674:return nh;case 35675:return ih;case 35676:return rh;case 5124:case 35670:return sh;case 35667:case 35671:return ah;case 35668:case 35672:return oh;case 35669:case 35673:return ch;case 5125:return lh;case 36294:return uh;case 36295:return fh;case 36296:return hh;case 35678:case 36198:case 36298:case 36306:case 35682:return dh;case 35679:case 36299:case 36307:return ph;case 35680:case 36300:case 36308:case 36293:return mh;case 36289:case 36303:case 36311:case 36292:return gh}}class vh{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=jf(e.type)}}class xh{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=_h(e.type)}}class Mh{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(t,e[a.id],n)}}}const Bs=/(\w+)(\])?(\[|\.)?/g;function Ja(i,t){i.seq.push(t),i.map[t.id]=t}function Sh(i,t,e){const n=i.name,r=n.length;for(Bs.lastIndex=0;;){const s=Bs.exec(n),o=Bs.lastIndex;let a=s[1];const c=s[2]==="]",u=s[3];if(c&&(a=a|0),u===void 0||u==="["&&o+2===r){Ja(e,u===void 0?new vh(a,i,t):new xh(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new Mh(a),Ja(e,h)),e=h}}}class Zr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=t.getActiveUniform(e,r),o=t.getUniformLocation(e,s.name);Sh(s,o,this)}}setValue(t,e,n,r){const s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){const r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,o=e.length;s!==o;++s){const a=e[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,r)}}static seqWithValue(t,e){const n=[];for(let r=0,s=t.length;r!==s;++r){const o=t[r];o.id in e&&n.push(o)}return n}}function Qa(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const yh=37297;let Eh=0;function Th(i,t){const e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const to=new Xt;function bh(i){jt._getMatrix(to,jt.workingColorSpace,i);const t=`mat3( ${to.elements.map(e=>e.toFixed(4))} )`;switch(jt.getTransfer(i)){case as:return[t,"LinearTransferOETF"];case ae:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function eo(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=i.getShaderInfoLog(t).trim();if(n&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const o=parseInt(s[1]);return e.toUpperCase()+`

`+r+`

`+Th(i.getShaderSource(t),o)}else return r}function Ah(i,t){const e=bh(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function wh(i,t){let e;switch(t){case 1:e="Linear";break;case 2:e="Reinhard";break;case 3:e="Cineon";break;case 4:e="ACESFilmic";break;case 6:e="AgX";break;case 7:e="Neutral";break;case 5:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Xr=new lt;function Rh(){jt.getLuminanceCoefficients(Xr);const i=Xr.x.toFixed(4),t=Xr.y.toFixed(4),e=Xr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ch(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(mr).join(`
`)}function Ph(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Dh(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(t,r),o=s.name;let a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function mr(i){return i!==""}function no(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function io(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Lh=/^[ \t]*#include +<([\w\d./]+)>/gm;function sa(i){return i.replace(Lh,Ih)}const Uh=new Map;function Ih(i,t){let e=qt[t];if(e===void 0){const n=Uh.get(t);if(n!==void 0)e=qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return sa(e)}const Fh=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ro(i){return i.replace(Fh,Nh)}function Nh(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function so(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Oh(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===1?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===2?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===3&&(t="SHADOWMAP_TYPE_VSM"),t}function Bh(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case 301:case 302:t="ENVMAP_TYPE_CUBE";break;case 306:t="ENVMAP_TYPE_CUBE_UV";break}return t}function zh(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case 302:t="ENVMAP_MODE_REFRACTION";break}return t}function Gh(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case 0:t="ENVMAP_BLENDING_MULTIPLY";break;case 1:t="ENVMAP_BLENDING_MIX";break;case 2:t="ENVMAP_BLENDING_ADD";break}return t}function Vh(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Hh(i,t,e,n){const r=i.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=Oh(e),u=Bh(e),p=zh(e),h=Gh(e),f=Vh(e),m=Ch(e),_=Ph(s),g=r.createProgram();let d,l,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(mr).join(`
`),d.length>0&&(d+=`
`),l=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(mr).join(`
`),l.length>0&&(l+=`
`)):(d=[so(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+p:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(mr).join(`
`),l=[so(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.envMap?"#define "+p:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==0?"#define TONE_MAPPING":"",e.toneMapping!==0?qt.tonemapping_pars_fragment:"",e.toneMapping!==0?wh("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,Ah("linearToOutputTexel",e.outputColorSpace),Rh(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(mr).join(`
`)),o=sa(o),o=no(o,e),o=io(o,e),a=sa(a),a=no(a,e),a=io(a,e),o=ro(o),a=ro(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,d=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,l=["#define varying in",e.glslVersion===va?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===va?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+l);const M=y+d+o,S=y+l+a,w=Qa(r,r.VERTEX_SHADER,M),A=Qa(r,r.FRAGMENT_SHADER,S);r.attachShader(g,w),r.attachShader(g,A),e.index0AttributeName!==void 0?r.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function T(b){if(i.debug.checkShaderErrors){const D=r.getProgramInfoLog(g).trim(),C=r.getShaderInfoLog(w).trim(),U=r.getShaderInfoLog(A).trim();let B=!0,F=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,g,w,A);else{const O=eo(r,w,"vertex"),G=eo(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+D+`
`+O+`
`+G)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(C===""||U==="")&&(F=!1);F&&(b.diagnostics={runnable:B,programLog:D,vertexShader:{log:C,prefix:d},fragmentShader:{log:U,prefix:l}})}r.deleteShader(w),r.deleteShader(A),R=new Zr(r,g),x=Dh(r,g)}let R;this.getUniforms=function(){return R===void 0&&T(this),R};let x;this.getAttributes=function(){return x===void 0&&T(this),x};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=r.getProgramParameter(g,yh)),v},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Eh++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=w,this.fragmentShader=A,this}let kh=0;class Wh{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Xh(t),e.set(t,n)),n}}class Xh{constructor(t){this.id=kh++,this.code=t,this.usedTimes=0}}function qh(i,t,e,n,r,s,o){const a=new pa,c=new Wh,u=new Set,p=[],h=r.logarithmicDepthBuffer,f=r.vertexTextures;let m=r.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(x){return u.add(x),x===0?"uv":`uv${x}`}function d(x,v,b,D,C){const U=D.fog,B=C.geometry,F=x.isMeshStandardMaterial?D.environment:null,O=(x.isMeshStandardMaterial?e:t).get(x.envMap||F),G=O&&O.mapping===306?O.image.height:null,V=_[x.type];x.precision!==null&&(m=r.getMaxPrecision(x.precision),m!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",m,"instead."));const Z=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,it=Z!==void 0?Z.length:0;let _t=0;B.morphAttributes.position!==void 0&&(_t=1),B.morphAttributes.normal!==void 0&&(_t=2),B.morphAttributes.color!==void 0&&(_t=3);let yt,k,J,tt;if(V){const $t=xn[V];yt=$t.vertexShader,k=$t.fragmentShader}else yt=x.vertexShader,k=x.fragmentShader,c.update(x),J=c.getVertexShaderID(x),tt=c.getFragmentShaderID(x);const H=i.getRenderTarget(),W=i.state.buffers.depth.getReversed(),nt=C.isInstancedMesh===!0,Q=C.isBatchedMesh===!0,gt=!!x.map,ht=!!x.matcap,pt=!!O,I=!!x.aoMap,Lt=!!x.lightMap,bt=!!x.bumpMap,wt=!!x.normalMap,vt=!!x.displacementMap,Pt=!!x.emissiveMap,$=!!x.metalnessMap,P=!!x.roughnessMap,E=x.anisotropy>0,N=x.clearcoat>0,X=x.dispersion>0,at=x.iridescence>0,rt=x.sheen>0,Et=x.transmission>0,mt=E&&!!x.anisotropyMap,xt=N&&!!x.clearcoatMap,j=N&&!!x.clearcoatNormalMap,Y=N&&!!x.clearcoatRoughnessMap,ft=at&&!!x.iridescenceMap,dt=at&&!!x.iridescenceThicknessMap,Mt=rt&&!!x.sheenColorMap,st=rt&&!!x.sheenRoughnessMap,Tt=!!x.specularMap,At=!!x.specularColorMap,Ft=!!x.specularIntensityMap,z=Et&&!!x.transmissionMap,St=Et&&!!x.thicknessMap,et=!!x.gradientMap,ut=!!x.alphaMap,Rt=x.alphaTest>0,Ct=!!x.alphaHash,Vt=!!x.extensions;let Jt=0;x.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Jt=i.toneMapping);const se={shaderID:V,shaderType:x.type,shaderName:x.name,vertexShader:yt,fragmentShader:k,defines:x.defines,customVertexShaderID:J,customFragmentShaderID:tt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:m,batching:Q,batchingColor:Q&&C._colorsTexture!==null,instancing:nt,instancingColor:nt&&C.instanceColor!==null,instancingMorph:nt&&C.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:H===null?i.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:$i,alphaToCoverage:!!x.alphaToCoverage,map:gt,matcap:ht,envMap:pt,envMapMode:pt&&O.mapping,envMapCubeUVHeight:G,aoMap:I,lightMap:Lt,bumpMap:bt,normalMap:wt,displacementMap:f&&vt,emissiveMap:Pt,normalMapObjectSpace:wt&&x.normalMapType===1,normalMapTangentSpace:wt&&x.normalMapType===0,metalnessMap:$,roughnessMap:P,anisotropy:E,anisotropyMap:mt,clearcoat:N,clearcoatMap:xt,clearcoatNormalMap:j,clearcoatRoughnessMap:Y,dispersion:X,iridescence:at,iridescenceMap:ft,iridescenceThicknessMap:dt,sheen:rt,sheenColorMap:Mt,sheenRoughnessMap:st,specularMap:Tt,specularColorMap:At,specularIntensityMap:Ft,transmission:Et,transmissionMap:z,thicknessMap:St,gradientMap:et,opaque:x.transparent===!1&&x.blending===1&&x.alphaToCoverage===!1,alphaMap:ut,alphaTest:Rt,alphaHash:Ct,combine:x.combine,mapUv:gt&&g(x.map.channel),aoMapUv:I&&g(x.aoMap.channel),lightMapUv:Lt&&g(x.lightMap.channel),bumpMapUv:bt&&g(x.bumpMap.channel),normalMapUv:wt&&g(x.normalMap.channel),displacementMapUv:vt&&g(x.displacementMap.channel),emissiveMapUv:Pt&&g(x.emissiveMap.channel),metalnessMapUv:$&&g(x.metalnessMap.channel),roughnessMapUv:P&&g(x.roughnessMap.channel),anisotropyMapUv:mt&&g(x.anisotropyMap.channel),clearcoatMapUv:xt&&g(x.clearcoatMap.channel),clearcoatNormalMapUv:j&&g(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&g(x.clearcoatRoughnessMap.channel),iridescenceMapUv:ft&&g(x.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&g(x.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&g(x.sheenColorMap.channel),sheenRoughnessMapUv:st&&g(x.sheenRoughnessMap.channel),specularMapUv:Tt&&g(x.specularMap.channel),specularColorMapUv:At&&g(x.specularColorMap.channel),specularIntensityMapUv:Ft&&g(x.specularIntensityMap.channel),transmissionMapUv:z&&g(x.transmissionMap.channel),thicknessMapUv:St&&g(x.thicknessMap.channel),alphaMapUv:ut&&g(x.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(wt||E),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!B.attributes.uv&&(gt||ut),fog:!!U,useFog:x.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:W,skinning:C.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:_t,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&b.length>0,shadowMapType:i.shadowMap.type,toneMapping:Jt,decodeVideoTexture:gt&&x.map.isVideoTexture===!0&&jt.getTransfer(x.map.colorSpace)===ae,decodeVideoTextureEmissive:Pt&&x.emissiveMap.isVideoTexture===!0&&jt.getTransfer(x.emissiveMap.colorSpace)===ae,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===2,flipSided:x.side===1,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Vt&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&x.extensions.multiDraw===!0||Q)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return se.vertexUv1s=u.has(1),se.vertexUv2s=u.has(2),se.vertexUv3s=u.has(3),u.clear(),se}function l(x){const v=[];if(x.shaderID?v.push(x.shaderID):(v.push(x.customVertexShaderID),v.push(x.customFragmentShaderID)),x.defines!==void 0)for(const b in x.defines)v.push(b),v.push(x.defines[b]);return x.isRawShaderMaterial===!1&&(y(v,x),M(v,x),v.push(i.outputColorSpace)),v.push(x.customProgramCacheKey),v.join()}function y(x,v){x.push(v.precision),x.push(v.outputColorSpace),x.push(v.envMapMode),x.push(v.envMapCubeUVHeight),x.push(v.mapUv),x.push(v.alphaMapUv),x.push(v.lightMapUv),x.push(v.aoMapUv),x.push(v.bumpMapUv),x.push(v.normalMapUv),x.push(v.displacementMapUv),x.push(v.emissiveMapUv),x.push(v.metalnessMapUv),x.push(v.roughnessMapUv),x.push(v.anisotropyMapUv),x.push(v.clearcoatMapUv),x.push(v.clearcoatNormalMapUv),x.push(v.clearcoatRoughnessMapUv),x.push(v.iridescenceMapUv),x.push(v.iridescenceThicknessMapUv),x.push(v.sheenColorMapUv),x.push(v.sheenRoughnessMapUv),x.push(v.specularMapUv),x.push(v.specularColorMapUv),x.push(v.specularIntensityMapUv),x.push(v.transmissionMapUv),x.push(v.thicknessMapUv),x.push(v.combine),x.push(v.fogExp2),x.push(v.sizeAttenuation),x.push(v.morphTargetsCount),x.push(v.morphAttributeCount),x.push(v.numDirLights),x.push(v.numPointLights),x.push(v.numSpotLights),x.push(v.numSpotLightMaps),x.push(v.numHemiLights),x.push(v.numRectAreaLights),x.push(v.numDirLightShadows),x.push(v.numPointLightShadows),x.push(v.numSpotLightShadows),x.push(v.numSpotLightShadowsWithMaps),x.push(v.numLightProbes),x.push(v.shadowMapType),x.push(v.toneMapping),x.push(v.numClippingPlanes),x.push(v.numClipIntersection),x.push(v.depthPacking)}function M(x,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),x.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),x.push(a.mask)}function S(x){const v=_[x.type];let b;if(v){const D=xn[v];b=Rc.clone(D.uniforms)}else b=x.uniforms;return b}function w(x,v){let b;for(let D=0,C=p.length;D<C;D++){const U=p[D];if(U.cacheKey===v){b=U,++b.usedTimes;break}}return b===void 0&&(b=new Hh(i,v,x,s),p.push(b)),b}function A(x){if(--x.usedTimes===0){const v=p.indexOf(x);p[v]=p[p.length-1],p.pop(),x.destroy()}}function T(x){c.remove(x)}function R(){c.dispose()}return{getParameters:d,getProgramCacheKey:l,getUniforms:S,acquireProgram:w,releaseProgram:A,releaseShaderCache:T,programs:p,dispose:R}}function Yh(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,c){i.get(o)[a]=c}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function $h(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function ao(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function oo(){const i=[];let t=0;const e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function o(h,f,m,_,g,d){let l=i[t];return l===void 0?(l={id:h.id,object:h,geometry:f,material:m,groupOrder:_,renderOrder:h.renderOrder,z:g,group:d},i[t]=l):(l.id=h.id,l.object=h,l.geometry=f,l.material=m,l.groupOrder=_,l.renderOrder=h.renderOrder,l.z=g,l.group=d),t++,l}function a(h,f,m,_,g,d){const l=o(h,f,m,_,g,d);m.transmission>0?n.push(l):m.transparent===!0?r.push(l):e.push(l)}function c(h,f,m,_,g,d){const l=o(h,f,m,_,g,d);m.transmission>0?n.unshift(l):m.transparent===!0?r.unshift(l):e.unshift(l)}function u(h,f){e.length>1&&e.sort(h||$h),n.length>1&&n.sort(f||ao),r.length>1&&r.sort(f||ao)}function p(){for(let h=t,f=i.length;h<f;h++){const m=i[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:a,unshift:c,finish:p,sort:u}}function Kh(){let i=new WeakMap;function t(n,r){const s=i.get(n);let o;return s===void 0?(o=new oo,i.set(n,[o])):r>=s.length?(o=new oo,s.push(o)):o=s[r],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Zh(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new lt,color:new Qt};break;case"SpotLight":e={position:new lt,direction:new lt,color:new Qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new lt,color:new Qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new lt,skyColor:new Qt,groundColor:new Qt};break;case"RectAreaLight":e={color:new Qt,position:new lt,halfWidth:new lt,halfHeight:new lt};break}return i[t.id]=e,e}}}function jh(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Jh=0;function Qh(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function td(i){const t=new Zh,e=jh(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new lt);const r=new lt,s=new re,o=new re;function a(u){let p=0,h=0,f=0;for(let x=0;x<9;x++)n.probe[x].set(0,0,0);let m=0,_=0,g=0,d=0,l=0,y=0,M=0,S=0,w=0,A=0,T=0;u.sort(Qh);for(let x=0,v=u.length;x<v;x++){const b=u[x],D=b.color,C=b.intensity,U=b.distance,B=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)p+=D.r*C,h+=D.g*C,f+=D.b*C;else if(b.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(b.sh.coefficients[F],C);T++}else if(b.isDirectionalLight){const F=t.get(b);if(F.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){const O=b.shadow,G=e.get(b);G.shadowIntensity=O.intensity,G.shadowBias=O.bias,G.shadowNormalBias=O.normalBias,G.shadowRadius=O.radius,G.shadowMapSize=O.mapSize,n.directionalShadow[m]=G,n.directionalShadowMap[m]=B,n.directionalShadowMatrix[m]=b.shadow.matrix,y++}n.directional[m]=F,m++}else if(b.isSpotLight){const F=t.get(b);F.position.setFromMatrixPosition(b.matrixWorld),F.color.copy(D).multiplyScalar(C),F.distance=U,F.coneCos=Math.cos(b.angle),F.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),F.decay=b.decay,n.spot[g]=F;const O=b.shadow;if(b.map&&(n.spotLightMap[w]=b.map,w++,O.updateMatrices(b),b.castShadow&&A++),n.spotLightMatrix[g]=O.matrix,b.castShadow){const G=e.get(b);G.shadowIntensity=O.intensity,G.shadowBias=O.bias,G.shadowNormalBias=O.normalBias,G.shadowRadius=O.radius,G.shadowMapSize=O.mapSize,n.spotShadow[g]=G,n.spotShadowMap[g]=B,S++}g++}else if(b.isRectAreaLight){const F=t.get(b);F.color.copy(D).multiplyScalar(C),F.halfWidth.set(b.width*.5,0,0),F.halfHeight.set(0,b.height*.5,0),n.rectArea[d]=F,d++}else if(b.isPointLight){const F=t.get(b);if(F.color.copy(b.color).multiplyScalar(b.intensity),F.distance=b.distance,F.decay=b.decay,b.castShadow){const O=b.shadow,G=e.get(b);G.shadowIntensity=O.intensity,G.shadowBias=O.bias,G.shadowNormalBias=O.normalBias,G.shadowRadius=O.radius,G.shadowMapSize=O.mapSize,G.shadowCameraNear=O.camera.near,G.shadowCameraFar=O.camera.far,n.pointShadow[_]=G,n.pointShadowMap[_]=B,n.pointShadowMatrix[_]=b.shadow.matrix,M++}n.point[_]=F,_++}else if(b.isHemisphereLight){const F=t.get(b);F.skyColor.copy(b.color).multiplyScalar(C),F.groundColor.copy(b.groundColor).multiplyScalar(C),n.hemi[l]=F,l++}}d>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ut.LTC_FLOAT_1,n.rectAreaLTC2=Ut.LTC_FLOAT_2):(n.rectAreaLTC1=Ut.LTC_HALF_1,n.rectAreaLTC2=Ut.LTC_HALF_2)),n.ambient[0]=p,n.ambient[1]=h,n.ambient[2]=f;const R=n.hash;(R.directionalLength!==m||R.pointLength!==_||R.spotLength!==g||R.rectAreaLength!==d||R.hemiLength!==l||R.numDirectionalShadows!==y||R.numPointShadows!==M||R.numSpotShadows!==S||R.numSpotMaps!==w||R.numLightProbes!==T)&&(n.directional.length=m,n.spot.length=g,n.rectArea.length=d,n.point.length=_,n.hemi.length=l,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=S+w-A,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=T,R.directionalLength=m,R.pointLength=_,R.spotLength=g,R.rectAreaLength=d,R.hemiLength=l,R.numDirectionalShadows=y,R.numPointShadows=M,R.numSpotShadows=S,R.numSpotMaps=w,R.numLightProbes=T,n.version=Jh++)}function c(u,p){let h=0,f=0,m=0,_=0,g=0;const d=p.matrixWorldInverse;for(let l=0,y=u.length;l<y;l++){const M=u[l];if(M.isDirectionalLight){const S=n.directional[h];S.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(d),h++}else if(M.isSpotLight){const S=n.spot[m];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(d),S.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(d),m++}else if(M.isRectAreaLight){const S=n.rectArea[_];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(d),o.identity(),s.copy(M.matrixWorld),s.premultiply(d),o.extractRotation(s),S.halfWidth.set(M.width*.5,0,0),S.halfHeight.set(0,M.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),_++}else if(M.isPointLight){const S=n.point[f];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(d),f++}else if(M.isHemisphereLight){const S=n.hemi[g];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(d),g++}}}return{setup:a,setupView:c,state:n}}function co(i){const t=new td(i),e=[],n=[];function r(p){u.camera=p,e.length=0,n.length=0}function s(p){e.push(p)}function o(p){n.push(p)}function a(){t.setup(e)}function c(p){t.setupView(e,p)}const u={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:u,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function ed(i){let t=new WeakMap;function e(r,s=0){const o=t.get(r);let a;return o===void 0?(a=new co(i),t.set(r,[a])):s>=o.length?(a=new co(i),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class nd extends Er{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class id extends Er{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const rd=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,sd=`uniform sampler2D shadow_pass;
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
}`;function ad(i,t,e){let n=new ma;const r=new te,s=new te,o=new ge,a=new nd({depthPacking:3201}),c=new id,u={},p=e.maxTextureSize,h={0:1,1:0,2:2},f=new ei({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new te},radius:{value:4}},vertexShader:rd,fragmentShader:sd}),m=f.clone();m.defines.HORIZONTAL_PASS=1;const _=new bn;_.setAttribute("position",new Ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new dn(_,f),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let l=this.type;this.render=function(A,T,R){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||A.length===0)return;const x=i.getRenderTarget(),v=i.getActiveCubeFace(),b=i.getActiveMipmapLevel(),D=i.state;D.setBlending(0),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const C=l!==3&&this.type===3,U=l===3&&this.type!==3;for(let B=0,F=A.length;B<F;B++){const O=A[B],G=O.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",O,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;r.copy(G.mapSize);const V=G.getFrameExtents();if(r.multiply(V),s.copy(G.mapSize),(r.x>p||r.y>p)&&(r.x>p&&(s.x=Math.floor(p/V.x),r.x=s.x*V.x,G.mapSize.x=s.x),r.y>p&&(s.y=Math.floor(p/V.y),r.y=s.y*V.y,G.mapSize.y=s.y)),G.map===null||C===!0||U===!0){const it=this.type!==3?{minFilter:1003,magFilter:1003}:{};G.map!==null&&G.map.dispose(),G.map=new xi(r.x,r.y,it),G.map.texture.name=O.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();const Z=G.getViewportCount();for(let it=0;it<Z;it++){const _t=G.getViewport(it);o.set(s.x*_t.x,s.y*_t.y,s.x*_t.z,s.y*_t.w),D.viewport(o),G.updateMatrices(O,it),n=G.getFrustum(),S(T,R,G.camera,O,this.type)}G.isPointLightShadow!==!0&&this.type===3&&y(G,R),G.needsUpdate=!1}l=this.type,d.needsUpdate=!1,i.setRenderTarget(x,v,b)};function y(A,T){const R=t.update(g);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,m.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new xi(r.x,r.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(T,null,R,f,g,null),m.uniforms.shadow_pass.value=A.mapPass.texture,m.uniforms.resolution.value=A.mapSize,m.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(T,null,R,m,g,null)}function M(A,T,R,x){let v=null;const b=R.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(b!==void 0)v=b;else if(v=R.isPointLight===!0?c:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const D=v.uuid,C=T.uuid;let U=u[D];U===void 0&&(U={},u[D]=U);let B=U[C];B===void 0&&(B=v.clone(),U[C]=B,T.addEventListener("dispose",w)),v=B}if(v.visible=T.visible,v.wireframe=T.wireframe,x===3?v.side=T.shadowSide!==null?T.shadowSide:T.side:v.side=T.shadowSide!==null?T.shadowSide:h[T.side],v.alphaMap=T.alphaMap,v.alphaTest=T.alphaTest,v.map=T.map,v.clipShadows=T.clipShadows,v.clippingPlanes=T.clippingPlanes,v.clipIntersection=T.clipIntersection,v.displacementMap=T.displacementMap,v.displacementScale=T.displacementScale,v.displacementBias=T.displacementBias,v.wireframeLinewidth=T.wireframeLinewidth,v.linewidth=T.linewidth,R.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const D=i.properties.get(v);D.light=R}return v}function S(A,T,R,x,v){if(A.visible===!1)return;if(A.layers.test(T.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&v===3)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,A.matrixWorld);const C=t.update(A),U=A.material;if(Array.isArray(U)){const B=C.groups;for(let F=0,O=B.length;F<O;F++){const G=B[F],V=U[G.materialIndex];if(V&&V.visible){const Z=M(A,V,x,v);A.onBeforeShadow(i,A,T,R,C,Z,G),i.renderBufferDirect(R,null,C,Z,A,G),A.onAfterShadow(i,A,T,R,C,Z,G)}}}else if(U.visible){const B=M(A,U,x,v);A.onBeforeShadow(i,A,T,R,C,B,null),i.renderBufferDirect(R,null,C,B,A,null),A.onAfterShadow(i,A,T,R,C,B,null)}}const D=A.children;for(let C=0,U=D.length;C<U;C++)S(D[C],T,R,x,v)}function w(A){A.target.removeEventListener("dispose",w);for(const R in u){const x=u[R],v=A.target.uuid;v in x&&(x[v].dispose(),delete x[v])}}}const od={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3};function cd(i,t){function e(){let z=!1;const St=new ge;let et=null;const ut=new ge(0,0,0,0);return{setMask:function(Rt){et!==Rt&&!z&&(i.colorMask(Rt,Rt,Rt,Rt),et=Rt)},setLocked:function(Rt){z=Rt},setClear:function(Rt,Ct,Vt,Jt,se){se===!0&&(Rt*=Jt,Ct*=Jt,Vt*=Jt),St.set(Rt,Ct,Vt,Jt),ut.equals(St)===!1&&(i.clearColor(Rt,Ct,Vt,Jt),ut.copy(St))},reset:function(){z=!1,et=null,ut.set(-1,0,0,0)}}}function n(){let z=!1,St=!1,et=null,ut=null,Rt=null;return{setReversed:function(Ct){if(St!==Ct){const Vt=t.get("EXT_clip_control");St?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT);const Jt=Rt;Rt=null,this.setClear(Jt)}St=Ct},getReversed:function(){return St},setTest:function(Ct){Ct?H(i.DEPTH_TEST):W(i.DEPTH_TEST)},setMask:function(Ct){et!==Ct&&!z&&(i.depthMask(Ct),et=Ct)},setFunc:function(Ct){if(St&&(Ct=od[Ct]),ut!==Ct){switch(Ct){case 0:i.depthFunc(i.NEVER);break;case 1:i.depthFunc(i.ALWAYS);break;case 2:i.depthFunc(i.LESS);break;case 3:i.depthFunc(i.LEQUAL);break;case 4:i.depthFunc(i.EQUAL);break;case 5:i.depthFunc(i.GEQUAL);break;case 6:i.depthFunc(i.GREATER);break;case 7:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ut=Ct}},setLocked:function(Ct){z=Ct},setClear:function(Ct){Rt!==Ct&&(St&&(Ct=1-Ct),i.clearDepth(Ct),Rt=Ct)},reset:function(){z=!1,et=null,ut=null,Rt=null,St=!1}}}function r(){let z=!1,St=null,et=null,ut=null,Rt=null,Ct=null,Vt=null,Jt=null,se=null;return{setTest:function($t){z||($t?H(i.STENCIL_TEST):W(i.STENCIL_TEST))},setMask:function($t){St!==$t&&!z&&(i.stencilMask($t),St=$t)},setFunc:function($t,me,Ee){(et!==$t||ut!==me||Rt!==Ee)&&(i.stencilFunc($t,me,Ee),et=$t,ut=me,Rt=Ee)},setOp:function($t,me,Ee){(Ct!==$t||Vt!==me||Jt!==Ee)&&(i.stencilOp($t,me,Ee),Ct=$t,Vt=me,Jt=Ee)},setLocked:function($t){z=$t},setClear:function($t){se!==$t&&(i.clearStencil($t),se=$t)},reset:function(){z=!1,St=null,et=null,ut=null,Rt=null,Ct=null,Vt=null,Jt=null,se=null}}}const s=new e,o=new n,a=new r,c=new WeakMap,u=new WeakMap;let p={},h={},f=new WeakMap,m=[],_=null,g=!1,d=null,l=null,y=null,M=null,S=null,w=null,A=null,T=new Qt(0,0,0),R=0,x=!1,v=null,b=null,D=null,C=null,U=null;const B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,O=0;const G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(G)[1]),F=O>=1):G.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),F=O>=2);let V=null,Z={};const it=i.getParameter(i.SCISSOR_BOX),_t=i.getParameter(i.VIEWPORT),yt=new ge().fromArray(it),k=new ge().fromArray(_t);function J(z,St,et,ut){const Rt=new Uint8Array(4),Ct=i.createTexture();i.bindTexture(z,Ct),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Vt=0;Vt<et;Vt++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(St,0,i.RGBA,1,1,ut,0,i.RGBA,i.UNSIGNED_BYTE,Rt):i.texImage2D(St+Vt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Rt);return Ct}const tt={};tt[i.TEXTURE_2D]=J(i.TEXTURE_2D,i.TEXTURE_2D,1),tt[i.TEXTURE_CUBE_MAP]=J(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),tt[i.TEXTURE_2D_ARRAY]=J(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),tt[i.TEXTURE_3D]=J(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),H(i.DEPTH_TEST),o.setFunc(3),bt(!1),wt(1),H(i.CULL_FACE),I(0);function H(z){p[z]!==!0&&(i.enable(z),p[z]=!0)}function W(z){p[z]!==!1&&(i.disable(z),p[z]=!1)}function nt(z,St){return h[z]!==St?(i.bindFramebuffer(z,St),h[z]=St,z===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=St),z===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=St),!0):!1}function Q(z,St){let et=m,ut=!1;if(z){et=f.get(St),et===void 0&&(et=[],f.set(St,et));const Rt=z.textures;if(et.length!==Rt.length||et[0]!==i.COLOR_ATTACHMENT0){for(let Ct=0,Vt=Rt.length;Ct<Vt;Ct++)et[Ct]=i.COLOR_ATTACHMENT0+Ct;et.length=Rt.length,ut=!0}}else et[0]!==i.BACK&&(et[0]=i.BACK,ut=!0);ut&&i.drawBuffers(et)}function gt(z){return _!==z?(i.useProgram(z),_=z,!0):!1}const ht={100:i.FUNC_ADD,101:i.FUNC_SUBTRACT,102:i.FUNC_REVERSE_SUBTRACT};ht[103]=i.MIN,ht[104]=i.MAX;const pt={200:i.ZERO,201:i.ONE,202:i.SRC_COLOR,204:i.SRC_ALPHA,210:i.SRC_ALPHA_SATURATE,208:i.DST_COLOR,206:i.DST_ALPHA,203:i.ONE_MINUS_SRC_COLOR,205:i.ONE_MINUS_SRC_ALPHA,209:i.ONE_MINUS_DST_COLOR,207:i.ONE_MINUS_DST_ALPHA,211:i.CONSTANT_COLOR,212:i.ONE_MINUS_CONSTANT_COLOR,213:i.CONSTANT_ALPHA,214:i.ONE_MINUS_CONSTANT_ALPHA};function I(z,St,et,ut,Rt,Ct,Vt,Jt,se,$t){if(z===0){g===!0&&(W(i.BLEND),g=!1);return}if(g===!1&&(H(i.BLEND),g=!0),z!==5){if(z!==d||$t!==x){if((l!==100||S!==100)&&(i.blendEquation(i.FUNC_ADD),l=100,S=100),$t)switch(z){case 1:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFunc(i.ONE,i.ONE);break;case 3:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case 4:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case 1:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case 3:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case 4:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}y=null,M=null,w=null,A=null,T.set(0,0,0),R=0,d=z,x=$t}return}Rt=Rt||St,Ct=Ct||et,Vt=Vt||ut,(St!==l||Rt!==S)&&(i.blendEquationSeparate(ht[St],ht[Rt]),l=St,S=Rt),(et!==y||ut!==M||Ct!==w||Vt!==A)&&(i.blendFuncSeparate(pt[et],pt[ut],pt[Ct],pt[Vt]),y=et,M=ut,w=Ct,A=Vt),(Jt.equals(T)===!1||se!==R)&&(i.blendColor(Jt.r,Jt.g,Jt.b,se),T.copy(Jt),R=se),d=z,x=!1}function Lt(z,St){z.side===2?W(i.CULL_FACE):H(i.CULL_FACE);let et=z.side===1;St&&(et=!et),bt(et),z.blending===1&&z.transparent===!1?I(0):I(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),s.setMask(z.colorWrite);const ut=z.stencilWrite;a.setTest(ut),ut&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Pt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?H(i.SAMPLE_ALPHA_TO_COVERAGE):W(i.SAMPLE_ALPHA_TO_COVERAGE)}function bt(z){v!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),v=z)}function wt(z){z!==0?(H(i.CULL_FACE),z!==b&&(z===1?i.cullFace(i.BACK):z===2?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):W(i.CULL_FACE),b=z}function vt(z){z!==D&&(F&&i.lineWidth(z),D=z)}function Pt(z,St,et){z?(H(i.POLYGON_OFFSET_FILL),(C!==St||U!==et)&&(i.polygonOffset(St,et),C=St,U=et)):W(i.POLYGON_OFFSET_FILL)}function $(z){z?H(i.SCISSOR_TEST):W(i.SCISSOR_TEST)}function P(z){z===void 0&&(z=i.TEXTURE0+B-1),V!==z&&(i.activeTexture(z),V=z)}function E(z,St,et){et===void 0&&(V===null?et=i.TEXTURE0+B-1:et=V);let ut=Z[et];ut===void 0&&(ut={type:void 0,texture:void 0},Z[et]=ut),(ut.type!==z||ut.texture!==St)&&(V!==et&&(i.activeTexture(et),V=et),i.bindTexture(z,St||tt[z]),ut.type=z,ut.texture=St)}function N(){const z=Z[V];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function X(){try{i.compressedTexImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function at(){try{i.compressedTexImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function rt(){try{i.texSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Et(){try{i.texSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function mt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function xt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function j(){try{i.texStorage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Y(){try{i.texStorage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ft(){try{i.texImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function dt(){try{i.texImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Mt(z){yt.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),yt.copy(z))}function st(z){k.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),k.copy(z))}function Tt(z,St){let et=u.get(St);et===void 0&&(et=new WeakMap,u.set(St,et));let ut=et.get(z);ut===void 0&&(ut=i.getUniformBlockIndex(St,z.name),et.set(z,ut))}function At(z,St){const ut=u.get(St).get(z);c.get(St)!==ut&&(i.uniformBlockBinding(St,ut,z.__bindingPointIndex),c.set(St,ut))}function Ft(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),p={},V=null,Z={},h={},f=new WeakMap,m=[],_=null,g=!1,d=null,l=null,y=null,M=null,S=null,w=null,A=null,T=new Qt(0,0,0),R=0,x=!1,v=null,b=null,D=null,C=null,U=null,yt.set(0,0,i.canvas.width,i.canvas.height),k.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:H,disable:W,bindFramebuffer:nt,drawBuffers:Q,useProgram:gt,setBlending:I,setMaterial:Lt,setFlipSided:bt,setCullFace:wt,setLineWidth:vt,setPolygonOffset:Pt,setScissorTest:$,activeTexture:P,bindTexture:E,unbindTexture:N,compressedTexImage2D:X,compressedTexImage3D:at,texImage2D:ft,texImage3D:dt,updateUBOMapping:Tt,uniformBlockBinding:At,texStorage2D:j,texStorage3D:Y,texSubImage2D:rt,texSubImage3D:Et,compressedTexSubImage2D:mt,compressedTexSubImage3D:xt,scissor:Mt,viewport:st,reset:Ft}}function lo(i,t,e,n){const r=ld(n);switch(e){case 1021:return i*t;case 1024:return i*t;case 1025:return i*t*2;case 1028:return i*t/r.components*r.byteLength;case 1029:return i*t/r.components*r.byteLength;case 1030:return i*t*2/r.components*r.byteLength;case 1031:return i*t*2/r.components*r.byteLength;case 1022:return i*t*3/r.components*r.byteLength;case 1023:return i*t*4/r.components*r.byteLength;case 1033:return i*t*4/r.components*r.byteLength;case 33776:case 33777:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(i,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(i,8)*Math.max(t,8)/2;case 36196:case 37492:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case 37496:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(i/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(i/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ld(i){switch(i){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function ud(i,t,e,n,r,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new te,p=new WeakMap;let h;const f=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(P,E){return m?new OffscreenCanvas(P,E):ns("canvas")}function g(P,E,N){let X=1;const at=$(P);if((at.width>N||at.height>N)&&(X=N/Math.max(at.width,at.height)),X<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const rt=Math.floor(X*at.width),Et=Math.floor(X*at.height);h===void 0&&(h=_(rt,Et));const mt=E?_(rt,Et):h;return mt.width=rt,mt.height=Et,mt.getContext("2d").drawImage(P,0,0,rt,Et),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+rt+"x"+Et+")."),mt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),P;return P}function d(P){return P.generateMipmaps}function l(P){i.generateMipmap(P)}function y(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(P,E,N,X,at=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let rt=E;if(E===i.RED&&(N===i.FLOAT&&(rt=i.R32F),N===i.HALF_FLOAT&&(rt=i.R16F),N===i.UNSIGNED_BYTE&&(rt=i.R8)),E===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&(rt=i.R8UI),N===i.UNSIGNED_SHORT&&(rt=i.R16UI),N===i.UNSIGNED_INT&&(rt=i.R32UI),N===i.BYTE&&(rt=i.R8I),N===i.SHORT&&(rt=i.R16I),N===i.INT&&(rt=i.R32I)),E===i.RG&&(N===i.FLOAT&&(rt=i.RG32F),N===i.HALF_FLOAT&&(rt=i.RG16F),N===i.UNSIGNED_BYTE&&(rt=i.RG8)),E===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&(rt=i.RG8UI),N===i.UNSIGNED_SHORT&&(rt=i.RG16UI),N===i.UNSIGNED_INT&&(rt=i.RG32UI),N===i.BYTE&&(rt=i.RG8I),N===i.SHORT&&(rt=i.RG16I),N===i.INT&&(rt=i.RG32I)),E===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&(rt=i.RGB8UI),N===i.UNSIGNED_SHORT&&(rt=i.RGB16UI),N===i.UNSIGNED_INT&&(rt=i.RGB32UI),N===i.BYTE&&(rt=i.RGB8I),N===i.SHORT&&(rt=i.RGB16I),N===i.INT&&(rt=i.RGB32I)),E===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&(rt=i.RGBA8UI),N===i.UNSIGNED_SHORT&&(rt=i.RGBA16UI),N===i.UNSIGNED_INT&&(rt=i.RGBA32UI),N===i.BYTE&&(rt=i.RGBA8I),N===i.SHORT&&(rt=i.RGBA16I),N===i.INT&&(rt=i.RGBA32I)),E===i.RGB&&N===i.UNSIGNED_INT_5_9_9_9_REV&&(rt=i.RGB9_E5),E===i.RGBA){const Et=at?as:jt.getTransfer(X);N===i.FLOAT&&(rt=i.RGBA32F),N===i.HALF_FLOAT&&(rt=i.RGBA16F),N===i.UNSIGNED_BYTE&&(rt=Et===ae?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT_4_4_4_4&&(rt=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&(rt=i.RGB5_A1)}return(rt===i.R16F||rt===i.R32F||rt===i.RG16F||rt===i.RG32F||rt===i.RGBA16F||rt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function S(P,E){let N;return P?E===null||E===1014||E===1020?N=i.DEPTH24_STENCIL8:E===1015?N=i.DEPTH32F_STENCIL8:E===1012&&(N=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===1014||E===1020?N=i.DEPTH_COMPONENT24:E===1015?N=i.DEPTH_COMPONENT32F:E===1012&&(N=i.DEPTH_COMPONENT16),N}function w(P,E){return d(P)===!0||P.isFramebufferTexture&&P.minFilter!==1003&&P.minFilter!==1006?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function A(P){const E=P.target;E.removeEventListener("dispose",A),R(E),E.isVideoTexture&&p.delete(E)}function T(P){const E=P.target;E.removeEventListener("dispose",T),v(E)}function R(P){const E=n.get(P);if(E.__webglInit===void 0)return;const N=P.source,X=f.get(N);if(X){const at=X[E.__cacheKey];at.usedTimes--,at.usedTimes===0&&x(P),Object.keys(X).length===0&&f.delete(N)}n.remove(P)}function x(P){const E=n.get(P);i.deleteTexture(E.__webglTexture);const N=P.source,X=f.get(N);delete X[E.__cacheKey],o.memory.textures--}function v(P){const E=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(E.__webglFramebuffer[X]))for(let at=0;at<E.__webglFramebuffer[X].length;at++)i.deleteFramebuffer(E.__webglFramebuffer[X][at]);else i.deleteFramebuffer(E.__webglFramebuffer[X]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[X])}else{if(Array.isArray(E.__webglFramebuffer))for(let X=0;X<E.__webglFramebuffer.length;X++)i.deleteFramebuffer(E.__webglFramebuffer[X]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let X=0;X<E.__webglColorRenderbuffer.length;X++)E.__webglColorRenderbuffer[X]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[X]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const N=P.textures;for(let X=0,at=N.length;X<at;X++){const rt=n.get(N[X]);rt.__webglTexture&&(i.deleteTexture(rt.__webglTexture),o.memory.textures--),n.remove(N[X])}n.remove(P)}let b=0;function D(){b=0}function C(){const P=b;return P>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+r.maxTextures),b+=1,P}function U(P){const E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function B(P,E){const N=n.get(P);if(P.isVideoTexture&&vt(P),P.isRenderTargetTexture===!1&&P.version>0&&N.__version!==P.version){const X=P.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{k(N,P,E);return}}e.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+E)}function F(P,E){const N=n.get(P);if(P.version>0&&N.__version!==P.version){k(N,P,E);return}e.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+E)}function O(P,E){const N=n.get(P);if(P.version>0&&N.__version!==P.version){k(N,P,E);return}e.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+E)}function G(P,E){const N=n.get(P);if(P.version>0&&N.__version!==P.version){J(N,P,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+E)}const V={1e3:i.REPEAT,1001:i.CLAMP_TO_EDGE,1002:i.MIRRORED_REPEAT},Z={1003:i.NEAREST,1004:i.NEAREST_MIPMAP_NEAREST,1005:i.NEAREST_MIPMAP_LINEAR,1006:i.LINEAR,1007:i.LINEAR_MIPMAP_NEAREST,1008:i.LINEAR_MIPMAP_LINEAR},it={512:i.NEVER,519:i.ALWAYS,513:i.LESS,515:i.LEQUAL,514:i.EQUAL,518:i.GEQUAL,516:i.GREATER,517:i.NOTEQUAL};function _t(P,E){if(E.type===1015&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===1006||E.magFilter===1007||E.magFilter===1005||E.magFilter===1008||E.minFilter===1006||E.minFilter===1007||E.minFilter===1005||E.minFilter===1008)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,V[E.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,V[E.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,V[E.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,Z[E.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,Z[E.minFilter]),E.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,it[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===1003||E.minFilter!==1005&&E.minFilter!==1008||E.type===1015&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const N=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function yt(P,E){let N=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",A));const X=E.source;let at=f.get(X);at===void 0&&(at={},f.set(X,at));const rt=U(E);if(rt!==P.__cacheKey){at[rt]===void 0&&(at[rt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,N=!0),at[rt].usedTimes++;const Et=at[P.__cacheKey];Et!==void 0&&(at[P.__cacheKey].usedTimes--,Et.usedTimes===0&&x(E)),P.__cacheKey=rt,P.__webglTexture=at[rt].texture}return N}function k(P,E,N){let X=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(X=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(X=i.TEXTURE_3D);const at=yt(P,E),rt=E.source;e.bindTexture(X,P.__webglTexture,i.TEXTURE0+N);const Et=n.get(rt);if(rt.version!==Et.__version||at===!0){e.activeTexture(i.TEXTURE0+N);const mt=jt.getPrimaries(jt.workingColorSpace),xt=E.colorSpace===""?null:jt.getPrimaries(E.colorSpace),j=E.colorSpace===""||mt===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let Y=g(E.image,!1,r.maxTextureSize);Y=Pt(E,Y);const ft=s.convert(E.format,E.colorSpace),dt=s.convert(E.type);let Mt=M(E.internalFormat,ft,dt,E.colorSpace,E.isVideoTexture);_t(X,E);let st;const Tt=E.mipmaps,At=E.isVideoTexture!==!0,Ft=Et.__version===void 0||at===!0,z=rt.dataReady,St=w(E,Y);if(E.isDepthTexture)Mt=S(E.format===1027,E.type),Ft&&(At?e.texStorage2D(i.TEXTURE_2D,1,Mt,Y.width,Y.height):e.texImage2D(i.TEXTURE_2D,0,Mt,Y.width,Y.height,0,ft,dt,null));else if(E.isDataTexture)if(Tt.length>0){At&&Ft&&e.texStorage2D(i.TEXTURE_2D,St,Mt,Tt[0].width,Tt[0].height);for(let et=0,ut=Tt.length;et<ut;et++)st=Tt[et],At?z&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,st.width,st.height,ft,dt,st.data):e.texImage2D(i.TEXTURE_2D,et,Mt,st.width,st.height,0,ft,dt,st.data);E.generateMipmaps=!1}else At?(Ft&&e.texStorage2D(i.TEXTURE_2D,St,Mt,Y.width,Y.height),z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Y.width,Y.height,ft,dt,Y.data)):e.texImage2D(i.TEXTURE_2D,0,Mt,Y.width,Y.height,0,ft,dt,Y.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){At&&Ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,St,Mt,Tt[0].width,Tt[0].height,Y.depth);for(let et=0,ut=Tt.length;et<ut;et++)if(st=Tt[et],E.format!==1023)if(ft!==null)if(At){if(z)if(E.layerUpdates.size>0){const Rt=lo(st.width,st.height,E.format,E.type);for(const Ct of E.layerUpdates){const Vt=st.data.subarray(Ct*Rt/st.data.BYTES_PER_ELEMENT,(Ct+1)*Rt/st.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,Ct,st.width,st.height,1,ft,Vt)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,st.width,st.height,Y.depth,ft,st.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,et,Mt,st.width,st.height,Y.depth,0,st.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else At?z&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,st.width,st.height,Y.depth,ft,dt,st.data):e.texImage3D(i.TEXTURE_2D_ARRAY,et,Mt,st.width,st.height,Y.depth,0,ft,dt,st.data)}else{At&&Ft&&e.texStorage2D(i.TEXTURE_2D,St,Mt,Tt[0].width,Tt[0].height);for(let et=0,ut=Tt.length;et<ut;et++)st=Tt[et],E.format!==1023?ft!==null?At?z&&e.compressedTexSubImage2D(i.TEXTURE_2D,et,0,0,st.width,st.height,ft,st.data):e.compressedTexImage2D(i.TEXTURE_2D,et,Mt,st.width,st.height,0,st.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):At?z&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,st.width,st.height,ft,dt,st.data):e.texImage2D(i.TEXTURE_2D,et,Mt,st.width,st.height,0,ft,dt,st.data)}else if(E.isDataArrayTexture)if(At){if(Ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,St,Mt,Y.width,Y.height,Y.depth),z)if(E.layerUpdates.size>0){const et=lo(Y.width,Y.height,E.format,E.type);for(const ut of E.layerUpdates){const Rt=Y.data.subarray(ut*et/Y.data.BYTES_PER_ELEMENT,(ut+1)*et/Y.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ut,Y.width,Y.height,1,ft,dt,Rt)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,ft,dt,Y.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Mt,Y.width,Y.height,Y.depth,0,ft,dt,Y.data);else if(E.isData3DTexture)At?(Ft&&e.texStorage3D(i.TEXTURE_3D,St,Mt,Y.width,Y.height,Y.depth),z&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,ft,dt,Y.data)):e.texImage3D(i.TEXTURE_3D,0,Mt,Y.width,Y.height,Y.depth,0,ft,dt,Y.data);else if(E.isFramebufferTexture){if(Ft)if(At)e.texStorage2D(i.TEXTURE_2D,St,Mt,Y.width,Y.height);else{let et=Y.width,ut=Y.height;for(let Rt=0;Rt<St;Rt++)e.texImage2D(i.TEXTURE_2D,Rt,Mt,et,ut,0,ft,dt,null),et>>=1,ut>>=1}}else if(Tt.length>0){if(At&&Ft){const et=$(Tt[0]);e.texStorage2D(i.TEXTURE_2D,St,Mt,et.width,et.height)}for(let et=0,ut=Tt.length;et<ut;et++)st=Tt[et],At?z&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,ft,dt,st):e.texImage2D(i.TEXTURE_2D,et,Mt,ft,dt,st);E.generateMipmaps=!1}else if(At){if(Ft){const et=$(Y);e.texStorage2D(i.TEXTURE_2D,St,Mt,et.width,et.height)}z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ft,dt,Y)}else e.texImage2D(i.TEXTURE_2D,0,Mt,ft,dt,Y);d(E)&&l(X),Et.__version=rt.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function J(P,E,N){if(E.image.length!==6)return;const X=yt(P,E),at=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+N);const rt=n.get(at);if(at.version!==rt.__version||X===!0){e.activeTexture(i.TEXTURE0+N);const Et=jt.getPrimaries(jt.workingColorSpace),mt=E.colorSpace===""?null:jt.getPrimaries(E.colorSpace),xt=E.colorSpace===""||Et===mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);const j=E.isCompressedTexture||E.image[0].isCompressedTexture,Y=E.image[0]&&E.image[0].isDataTexture,ft=[];for(let ut=0;ut<6;ut++)!j&&!Y?ft[ut]=g(E.image[ut],!0,r.maxCubemapSize):ft[ut]=Y?E.image[ut].image:E.image[ut],ft[ut]=Pt(E,ft[ut]);const dt=ft[0],Mt=s.convert(E.format,E.colorSpace),st=s.convert(E.type),Tt=M(E.internalFormat,Mt,st,E.colorSpace),At=E.isVideoTexture!==!0,Ft=rt.__version===void 0||X===!0,z=at.dataReady;let St=w(E,dt);_t(i.TEXTURE_CUBE_MAP,E);let et;if(j){At&&Ft&&e.texStorage2D(i.TEXTURE_CUBE_MAP,St,Tt,dt.width,dt.height);for(let ut=0;ut<6;ut++){et=ft[ut].mipmaps;for(let Rt=0;Rt<et.length;Rt++){const Ct=et[Rt];E.format!==1023?Mt!==null?At?z&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Rt,0,0,Ct.width,Ct.height,Mt,Ct.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Rt,Tt,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):At?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Rt,0,0,Ct.width,Ct.height,Mt,st,Ct.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Rt,Tt,Ct.width,Ct.height,0,Mt,st,Ct.data)}}}else{if(et=E.mipmaps,At&&Ft){et.length>0&&St++;const ut=$(ft[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,St,Tt,ut.width,ut.height)}for(let ut=0;ut<6;ut++)if(Y){At?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,ft[ut].width,ft[ut].height,Mt,st,ft[ut].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,Tt,ft[ut].width,ft[ut].height,0,Mt,st,ft[ut].data);for(let Rt=0;Rt<et.length;Rt++){const Vt=et[Rt].image[ut].image;At?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Rt+1,0,0,Vt.width,Vt.height,Mt,st,Vt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Rt+1,Tt,Vt.width,Vt.height,0,Mt,st,Vt.data)}}else{At?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,Mt,st,ft[ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,Tt,Mt,st,ft[ut]);for(let Rt=0;Rt<et.length;Rt++){const Ct=et[Rt];At?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Rt+1,0,0,Mt,st,Ct.image[ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Rt+1,Tt,Mt,st,Ct.image[ut])}}}d(E)&&l(i.TEXTURE_CUBE_MAP),rt.__version=at.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function tt(P,E,N,X,at,rt){const Et=s.convert(N.format,N.colorSpace),mt=s.convert(N.type),xt=M(N.internalFormat,Et,mt,N.colorSpace),j=n.get(E),Y=n.get(N);if(Y.__renderTarget=E,!j.__hasExternalTextures){const ft=Math.max(1,E.width>>rt),dt=Math.max(1,E.height>>rt);at===i.TEXTURE_3D||at===i.TEXTURE_2D_ARRAY?e.texImage3D(at,rt,xt,ft,dt,E.depth,0,Et,mt,null):e.texImage2D(at,rt,xt,ft,dt,0,Et,mt,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),wt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,X,at,Y.__webglTexture,0,bt(E)):(at===i.TEXTURE_2D||at>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,X,at,Y.__webglTexture,rt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function H(P,E,N){if(i.bindRenderbuffer(i.RENDERBUFFER,P),E.depthBuffer){const X=E.depthTexture,at=X&&X.isDepthTexture?X.type:null,rt=S(E.stencilBuffer,at),Et=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=bt(E);wt(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt,rt,E.width,E.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt,rt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,rt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Et,i.RENDERBUFFER,P)}else{const X=E.textures;for(let at=0;at<X.length;at++){const rt=X[at],Et=s.convert(rt.format,rt.colorSpace),mt=s.convert(rt.type),xt=M(rt.internalFormat,Et,mt,rt.colorSpace),j=bt(E);N&&wt(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,j,xt,E.width,E.height):wt(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,j,xt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,xt,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function W(P,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const X=n.get(E.depthTexture);X.__renderTarget=E,(!X.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),B(E.depthTexture,0);const at=X.__webglTexture,rt=bt(E);if(E.depthTexture.format===1026)wt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,at,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,at,0);else if(E.depthTexture.format===1027)wt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,at,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,at,0);else throw new Error("Unknown depthTexture format")}function nt(P){const E=n.get(P),N=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){const X=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),X){const at=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,X.removeEventListener("dispose",at)};X.addEventListener("dispose",at),E.__depthDisposeCallback=at}E.__boundDepthTexture=X}if(P.depthTexture&&!E.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");W(E.__webglFramebuffer,P)}else if(N){E.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[X]),E.__webglDepthbuffer[X]===void 0)E.__webglDepthbuffer[X]=i.createRenderbuffer(),H(E.__webglDepthbuffer[X],P,!1);else{const at=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=E.__webglDepthbuffer[X];i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,rt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),H(E.__webglDepthbuffer,P,!1);else{const X=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,X,i.RENDERBUFFER,at)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Q(P,E,N){const X=n.get(P);E!==void 0&&tt(X.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&nt(P)}function gt(P){const E=P.texture,N=n.get(P),X=n.get(E);P.addEventListener("dispose",T);const at=P.textures,rt=P.isWebGLCubeRenderTarget===!0,Et=at.length>1;if(Et||(X.__webglTexture===void 0&&(X.__webglTexture=i.createTexture()),X.__version=E.version,o.memory.textures++),rt){N.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(E.mipmaps&&E.mipmaps.length>0){N.__webglFramebuffer[mt]=[];for(let xt=0;xt<E.mipmaps.length;xt++)N.__webglFramebuffer[mt][xt]=i.createFramebuffer()}else N.__webglFramebuffer[mt]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){N.__webglFramebuffer=[];for(let mt=0;mt<E.mipmaps.length;mt++)N.__webglFramebuffer[mt]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(Et)for(let mt=0,xt=at.length;mt<xt;mt++){const j=n.get(at[mt]);j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&wt(P)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let mt=0;mt<at.length;mt++){const xt=at[mt];N.__webglColorRenderbuffer[mt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[mt]);const j=s.convert(xt.format,xt.colorSpace),Y=s.convert(xt.type),ft=M(xt.internalFormat,j,Y,xt.colorSpace,P.isXRRenderTarget===!0),dt=bt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,dt,ft,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,N.__webglColorRenderbuffer[mt])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),H(N.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(rt){e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture),_t(i.TEXTURE_CUBE_MAP,E);for(let mt=0;mt<6;mt++)if(E.mipmaps&&E.mipmaps.length>0)for(let xt=0;xt<E.mipmaps.length;xt++)tt(N.__webglFramebuffer[mt][xt],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,xt);else tt(N.__webglFramebuffer[mt],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);d(E)&&l(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Et){for(let mt=0,xt=at.length;mt<xt;mt++){const j=at[mt],Y=n.get(j);e.bindTexture(i.TEXTURE_2D,Y.__webglTexture),_t(i.TEXTURE_2D,j),tt(N.__webglFramebuffer,P,j,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,0),d(j)&&l(i.TEXTURE_2D)}e.unbindTexture()}else{let mt=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(mt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(mt,X.__webglTexture),_t(mt,E),E.mipmaps&&E.mipmaps.length>0)for(let xt=0;xt<E.mipmaps.length;xt++)tt(N.__webglFramebuffer[xt],P,E,i.COLOR_ATTACHMENT0,mt,xt);else tt(N.__webglFramebuffer,P,E,i.COLOR_ATTACHMENT0,mt,0);d(E)&&l(mt),e.unbindTexture()}P.depthBuffer&&nt(P)}function ht(P){const E=P.textures;for(let N=0,X=E.length;N<X;N++){const at=E[N];if(d(at)){const rt=y(P),Et=n.get(at).__webglTexture;e.bindTexture(rt,Et),l(rt),e.unbindTexture()}}}const pt=[],I=[];function Lt(P){if(P.samples>0){if(wt(P)===!1){const E=P.textures,N=P.width,X=P.height;let at=i.COLOR_BUFFER_BIT;const rt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=n.get(P),mt=E.length>1;if(mt)for(let xt=0;xt<E.length;xt++)e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let xt=0;xt<E.length;xt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(at|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(at|=i.STENCIL_BUFFER_BIT)),mt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Et.__webglColorRenderbuffer[xt]);const j=n.get(E[xt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,j,0)}i.blitFramebuffer(0,0,N,X,0,0,N,X,at,i.NEAREST),c===!0&&(pt.length=0,I.length=0,pt.push(i.COLOR_ATTACHMENT0+xt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(pt.push(rt),I.push(rt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,I)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,pt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),mt)for(let xt=0;xt<E.length;xt++){e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,Et.__webglColorRenderbuffer[xt]);const j=n.get(E[xt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,j,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){const E=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function bt(P){return Math.min(r.maxSamples,P.samples)}function wt(P){const E=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function vt(P){const E=o.render.frame;p.get(P)!==E&&(p.set(P,E),P.update())}function Pt(P,E){const N=P.colorSpace,X=P.format,at=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||N!==$i&&N!==""&&(jt.getTransfer(N)===ae?(X!==1023||at!==1009)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),E}function $(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(u.width=P.naturalWidth||P.width,u.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(u.width=P.displayWidth,u.height=P.displayHeight):(u.width=P.width,u.height=P.height),u}this.allocateTextureUnit=C,this.resetTextureUnits=D,this.setTexture2D=B,this.setTexture2DArray=F,this.setTexture3D=O,this.setTextureCube=G,this.rebindTextures=Q,this.setupRenderTarget=gt,this.updateRenderTargetMipmap=ht,this.updateMultisampleRenderTarget=Lt,this.setupDepthRenderbuffer=nt,this.setupFrameBufferTexture=tt,this.useMultisampledRTT=wt}function fd(i,t){function e(n,r=""){let s;const o=jt.getTransfer(r);if(n===1009)return i.UNSIGNED_BYTE;if(n===1017)return i.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return i.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===1010)return i.BYTE;if(n===1011)return i.SHORT;if(n===1012)return i.UNSIGNED_SHORT;if(n===1013)return i.INT;if(n===1014)return i.UNSIGNED_INT;if(n===1015)return i.FLOAT;if(n===1016)return i.HALF_FLOAT;if(n===1021)return i.ALPHA;if(n===1022)return i.RGB;if(n===1023)return i.RGBA;if(n===1024)return i.LUMINANCE;if(n===1025)return i.LUMINANCE_ALPHA;if(n===1026)return i.DEPTH_COMPONENT;if(n===1027)return i.DEPTH_STENCIL;if(n===1028)return i.RED;if(n===1029)return i.RED_INTEGER;if(n===1030)return i.RG;if(n===1031)return i.RG_INTEGER;if(n===1033)return i.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779)if(o===ae)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===33776)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===33776)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===35840||n===35841||n===35842||n===35843)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===35840)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===36196||n===37492||n===37496)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===36196||n===37492)return o===ae?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===37496)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===37808)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===36492||n===36494||n===36495)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===36492)return o===ae?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===36283||n===36284||n===36285||n===36286)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===36492)return s.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===1020?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class hd extends un{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Gi extends Pe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const dd={type:"move"};class zs{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new lt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new lt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new lt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new lt),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,o=null;const a=this._targetRay,c=this._grip,u=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(u&&t.hand){o=!0;for(const g of t.hand.values()){const d=e.getJointPose(g,n),l=this._getHandJoint(u,g);d!==null&&(l.matrix.fromArray(d.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,l.jointRadius=d.radius),l.visible=d!==null}const p=u.joints["index-finger-tip"],h=u.joints["thumb-tip"],f=p.position.distanceTo(h.position),m=.02,_=.005;u.inputState.pinching&&f>m+_?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!u.inputState.pinching&&f<=m-_&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(dd)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Gi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const pd=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,md=`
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

}`;class gd{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const r=new ze,s=t.properties.get(r);s.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ei({vertexShader:pd,fragmentShader:md,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new dn(new cs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class _d extends Ki{constructor(t,e){super();const n=this;let r=null,s=1,o=null,a="local-floor",c=1,u=null,p=null,h=null,f=null,m=null,_=null;const g=new gd,d=e.getContextAttributes();let l=null,y=null;const M=[],S=[],w=new te;let A=null;const T=new un;T.viewport=new ge;const R=new un;R.viewport=new ge;const x=[T,R],v=new hd;let b=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let J=M[k];return J===void 0&&(J=new zs,M[k]=J),J.getTargetRaySpace()},this.getControllerGrip=function(k){let J=M[k];return J===void 0&&(J=new zs,M[k]=J),J.getGripSpace()},this.getHand=function(k){let J=M[k];return J===void 0&&(J=new zs,M[k]=J),J.getHandSpace()};function C(k){const J=S.indexOf(k.inputSource);if(J===-1)return;const tt=M[J];tt!==void 0&&(tt.update(k.inputSource,k.frame,u||o),tt.dispatchEvent({type:k.type,data:k.inputSource}))}function U(){r.removeEventListener("select",C),r.removeEventListener("selectstart",C),r.removeEventListener("selectend",C),r.removeEventListener("squeeze",C),r.removeEventListener("squeezestart",C),r.removeEventListener("squeezeend",C),r.removeEventListener("end",U),r.removeEventListener("inputsourceschange",B);for(let k=0;k<M.length;k++){const J=S[k];J!==null&&(S[k]=null,M[k].disconnect(J))}b=null,D=null,g.reset(),t.setRenderTarget(l),m=null,f=null,h=null,r=null,y=null,yt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){s=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){a=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(k){u=k},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return h},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(k){if(r=k,r!==null){if(l=t.getRenderTarget(),r.addEventListener("select",C),r.addEventListener("selectstart",C),r.addEventListener("selectend",C),r.addEventListener("squeeze",C),r.addEventListener("squeezestart",C),r.addEventListener("squeezeend",C),r.addEventListener("end",U),r.addEventListener("inputsourceschange",B),d.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(w),r.renderState.layers===void 0){const J={antialias:d.antialias,alpha:!0,depth:d.depth,stencil:d.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,e,J),r.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),y=new xi(m.framebufferWidth,m.framebufferHeight,{format:1023,type:1009,colorSpace:t.outputColorSpace,stencilBuffer:d.stencil})}else{let J=null,tt=null,H=null;d.depth&&(H=d.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,J=d.stencil?1027:1026,tt=d.stencil?1020:1014);const W={colorFormat:e.RGBA8,depthFormat:H,scaleFactor:s};h=new XRWebGLBinding(r,e),f=h.createProjectionLayer(W),r.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new xi(f.textureWidth,f.textureHeight,{format:1023,type:1009,depthTexture:new Xo(f.textureWidth,f.textureHeight,tt,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:d.stencil,colorSpace:t.outputColorSpace,samples:d.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),u=null,o=await r.requestReferenceSpace(a),yt.setContext(r),yt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function B(k){for(let J=0;J<k.removed.length;J++){const tt=k.removed[J],H=S.indexOf(tt);H>=0&&(S[H]=null,M[H].disconnect(tt))}for(let J=0;J<k.added.length;J++){const tt=k.added[J];let H=S.indexOf(tt);if(H===-1){for(let nt=0;nt<M.length;nt++)if(nt>=S.length){S.push(tt),H=nt;break}else if(S[nt]===null){S[nt]=tt,H=nt;break}if(H===-1)break}const W=M[H];W&&W.connect(tt)}}const F=new lt,O=new lt;function G(k,J,tt){F.setFromMatrixPosition(J.matrixWorld),O.setFromMatrixPosition(tt.matrixWorld);const H=F.distanceTo(O),W=J.projectionMatrix.elements,nt=tt.projectionMatrix.elements,Q=W[14]/(W[10]-1),gt=W[14]/(W[10]+1),ht=(W[9]+1)/W[5],pt=(W[9]-1)/W[5],I=(W[8]-1)/W[0],Lt=(nt[8]+1)/nt[0],bt=Q*I,wt=Q*Lt,vt=H/(-I+Lt),Pt=vt*-I;if(J.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(Pt),k.translateZ(vt),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert(),W[10]===-1)k.projectionMatrix.copy(J.projectionMatrix),k.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const $=Q+vt,P=gt+vt,E=bt-Pt,N=wt+(H-Pt),X=ht*gt/P*$,at=pt*gt/P*$;k.projectionMatrix.makePerspective(E,N,X,at,$,P),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}}function V(k,J){J===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(J.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(r===null)return;let J=k.near,tt=k.far;g.texture!==null&&(g.depthNear>0&&(J=g.depthNear),g.depthFar>0&&(tt=g.depthFar)),v.near=R.near=T.near=J,v.far=R.far=T.far=tt,(b!==v.near||D!==v.far)&&(r.updateRenderState({depthNear:v.near,depthFar:v.far}),b=v.near,D=v.far),T.layers.mask=k.layers.mask|2,R.layers.mask=k.layers.mask|4,v.layers.mask=T.layers.mask|R.layers.mask;const H=k.parent,W=v.cameras;V(v,H);for(let nt=0;nt<W.length;nt++)V(W[nt],H);W.length===2?G(v,T,R):v.projectionMatrix.copy(T.projectionMatrix),Z(k,v,H)};function Z(k,J,tt){tt===null?k.matrix.copy(J.matrixWorld):(k.matrix.copy(tt.matrixWorld),k.matrix.invert(),k.matrix.multiply(J.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(J.projectionMatrix),k.projectionMatrixInverse.copy(J.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=ra*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(f===null&&m===null))return c},this.setFoveation=function(k){c=k,f!==null&&(f.fixedFoveation=k),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=k)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(v)};let it=null;function _t(k,J){if(p=J.getViewerPose(u||o),_=J,p!==null){const tt=p.views;m!==null&&(t.setRenderTargetFramebuffer(y,m.framebuffer),t.setRenderTarget(y));let H=!1;tt.length!==v.cameras.length&&(v.cameras.length=0,H=!0);for(let nt=0;nt<tt.length;nt++){const Q=tt[nt];let gt=null;if(m!==null)gt=m.getViewport(Q);else{const pt=h.getViewSubImage(f,Q);gt=pt.viewport,nt===0&&(t.setRenderTargetTextures(y,pt.colorTexture,f.ignoreDepthValues?void 0:pt.depthStencilTexture),t.setRenderTarget(y))}let ht=x[nt];ht===void 0&&(ht=new un,ht.layers.enable(nt),ht.viewport=new ge,x[nt]=ht),ht.matrix.fromArray(Q.transform.matrix),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.projectionMatrix.fromArray(Q.projectionMatrix),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert(),ht.viewport.set(gt.x,gt.y,gt.width,gt.height),nt===0&&(v.matrix.copy(ht.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),H===!0&&v.cameras.push(ht)}const W=r.enabledFeatures;if(W&&W.includes("depth-sensing")){const nt=h.getDepthInformation(tt[0]);nt&&nt.isValid&&nt.texture&&g.init(t,nt,r.renderState)}}for(let tt=0;tt<M.length;tt++){const H=S[tt],W=M[tt];H!==null&&W!==void 0&&W.update(H,J,u||o)}it&&it(k,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),_=null}const yt=new ko;yt.setAnimationLoop(_t),this.setAnimationLoop=function(k){it=k},this.dispose=function(){}}}const oi=new Tn,vd=new re;function xd(i,t){function e(d,l){d.matrixAutoUpdate===!0&&d.updateMatrix(),l.value.copy(d.matrix)}function n(d,l){l.color.getRGB(d.fogColor.value,Go(i)),l.isFog?(d.fogNear.value=l.near,d.fogFar.value=l.far):l.isFogExp2&&(d.fogDensity.value=l.density)}function r(d,l,y,M,S){l.isMeshBasicMaterial||l.isMeshLambertMaterial?s(d,l):l.isMeshToonMaterial?(s(d,l),h(d,l)):l.isMeshPhongMaterial?(s(d,l),p(d,l)):l.isMeshStandardMaterial?(s(d,l),f(d,l),l.isMeshPhysicalMaterial&&m(d,l,S)):l.isMeshMatcapMaterial?(s(d,l),_(d,l)):l.isMeshDepthMaterial?s(d,l):l.isMeshDistanceMaterial?(s(d,l),g(d,l)):l.isMeshNormalMaterial?s(d,l):l.isLineBasicMaterial?(o(d,l),l.isLineDashedMaterial&&a(d,l)):l.isPointsMaterial?c(d,l,y,M):l.isSpriteMaterial?u(d,l):l.isShadowMaterial?(d.color.value.copy(l.color),d.opacity.value=l.opacity):l.isShaderMaterial&&(l.uniformsNeedUpdate=!1)}function s(d,l){d.opacity.value=l.opacity,l.color&&d.diffuse.value.copy(l.color),l.emissive&&d.emissive.value.copy(l.emissive).multiplyScalar(l.emissiveIntensity),l.map&&(d.map.value=l.map,e(l.map,d.mapTransform)),l.alphaMap&&(d.alphaMap.value=l.alphaMap,e(l.alphaMap,d.alphaMapTransform)),l.bumpMap&&(d.bumpMap.value=l.bumpMap,e(l.bumpMap,d.bumpMapTransform),d.bumpScale.value=l.bumpScale,l.side===1&&(d.bumpScale.value*=-1)),l.normalMap&&(d.normalMap.value=l.normalMap,e(l.normalMap,d.normalMapTransform),d.normalScale.value.copy(l.normalScale),l.side===1&&d.normalScale.value.negate()),l.displacementMap&&(d.displacementMap.value=l.displacementMap,e(l.displacementMap,d.displacementMapTransform),d.displacementScale.value=l.displacementScale,d.displacementBias.value=l.displacementBias),l.emissiveMap&&(d.emissiveMap.value=l.emissiveMap,e(l.emissiveMap,d.emissiveMapTransform)),l.specularMap&&(d.specularMap.value=l.specularMap,e(l.specularMap,d.specularMapTransform)),l.alphaTest>0&&(d.alphaTest.value=l.alphaTest);const y=t.get(l),M=y.envMap,S=y.envMapRotation;M&&(d.envMap.value=M,oi.copy(S),oi.x*=-1,oi.y*=-1,oi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(oi.y*=-1,oi.z*=-1),d.envMapRotation.value.setFromMatrix4(vd.makeRotationFromEuler(oi)),d.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=l.reflectivity,d.ior.value=l.ior,d.refractionRatio.value=l.refractionRatio),l.lightMap&&(d.lightMap.value=l.lightMap,d.lightMapIntensity.value=l.lightMapIntensity,e(l.lightMap,d.lightMapTransform)),l.aoMap&&(d.aoMap.value=l.aoMap,d.aoMapIntensity.value=l.aoMapIntensity,e(l.aoMap,d.aoMapTransform))}function o(d,l){d.diffuse.value.copy(l.color),d.opacity.value=l.opacity,l.map&&(d.map.value=l.map,e(l.map,d.mapTransform))}function a(d,l){d.dashSize.value=l.dashSize,d.totalSize.value=l.dashSize+l.gapSize,d.scale.value=l.scale}function c(d,l,y,M){d.diffuse.value.copy(l.color),d.opacity.value=l.opacity,d.size.value=l.size*y,d.scale.value=M*.5,l.map&&(d.map.value=l.map,e(l.map,d.uvTransform)),l.alphaMap&&(d.alphaMap.value=l.alphaMap,e(l.alphaMap,d.alphaMapTransform)),l.alphaTest>0&&(d.alphaTest.value=l.alphaTest)}function u(d,l){d.diffuse.value.copy(l.color),d.opacity.value=l.opacity,d.rotation.value=l.rotation,l.map&&(d.map.value=l.map,e(l.map,d.mapTransform)),l.alphaMap&&(d.alphaMap.value=l.alphaMap,e(l.alphaMap,d.alphaMapTransform)),l.alphaTest>0&&(d.alphaTest.value=l.alphaTest)}function p(d,l){d.specular.value.copy(l.specular),d.shininess.value=Math.max(l.shininess,1e-4)}function h(d,l){l.gradientMap&&(d.gradientMap.value=l.gradientMap)}function f(d,l){d.metalness.value=l.metalness,l.metalnessMap&&(d.metalnessMap.value=l.metalnessMap,e(l.metalnessMap,d.metalnessMapTransform)),d.roughness.value=l.roughness,l.roughnessMap&&(d.roughnessMap.value=l.roughnessMap,e(l.roughnessMap,d.roughnessMapTransform)),l.envMap&&(d.envMapIntensity.value=l.envMapIntensity)}function m(d,l,y){d.ior.value=l.ior,l.sheen>0&&(d.sheenColor.value.copy(l.sheenColor).multiplyScalar(l.sheen),d.sheenRoughness.value=l.sheenRoughness,l.sheenColorMap&&(d.sheenColorMap.value=l.sheenColorMap,e(l.sheenColorMap,d.sheenColorMapTransform)),l.sheenRoughnessMap&&(d.sheenRoughnessMap.value=l.sheenRoughnessMap,e(l.sheenRoughnessMap,d.sheenRoughnessMapTransform))),l.clearcoat>0&&(d.clearcoat.value=l.clearcoat,d.clearcoatRoughness.value=l.clearcoatRoughness,l.clearcoatMap&&(d.clearcoatMap.value=l.clearcoatMap,e(l.clearcoatMap,d.clearcoatMapTransform)),l.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=l.clearcoatRoughnessMap,e(l.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),l.clearcoatNormalMap&&(d.clearcoatNormalMap.value=l.clearcoatNormalMap,e(l.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(l.clearcoatNormalScale),l.side===1&&d.clearcoatNormalScale.value.negate())),l.dispersion>0&&(d.dispersion.value=l.dispersion),l.iridescence>0&&(d.iridescence.value=l.iridescence,d.iridescenceIOR.value=l.iridescenceIOR,d.iridescenceThicknessMinimum.value=l.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=l.iridescenceThicknessRange[1],l.iridescenceMap&&(d.iridescenceMap.value=l.iridescenceMap,e(l.iridescenceMap,d.iridescenceMapTransform)),l.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=l.iridescenceThicknessMap,e(l.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),l.transmission>0&&(d.transmission.value=l.transmission,d.transmissionSamplerMap.value=y.texture,d.transmissionSamplerSize.value.set(y.width,y.height),l.transmissionMap&&(d.transmissionMap.value=l.transmissionMap,e(l.transmissionMap,d.transmissionMapTransform)),d.thickness.value=l.thickness,l.thicknessMap&&(d.thicknessMap.value=l.thicknessMap,e(l.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=l.attenuationDistance,d.attenuationColor.value.copy(l.attenuationColor)),l.anisotropy>0&&(d.anisotropyVector.value.set(l.anisotropy*Math.cos(l.anisotropyRotation),l.anisotropy*Math.sin(l.anisotropyRotation)),l.anisotropyMap&&(d.anisotropyMap.value=l.anisotropyMap,e(l.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=l.specularIntensity,d.specularColor.value.copy(l.specularColor),l.specularColorMap&&(d.specularColorMap.value=l.specularColorMap,e(l.specularColorMap,d.specularColorMapTransform)),l.specularIntensityMap&&(d.specularIntensityMap.value=l.specularIntensityMap,e(l.specularIntensityMap,d.specularIntensityMapTransform))}function _(d,l){l.matcap&&(d.matcap.value=l.matcap)}function g(d,l){const y=t.get(l).light;d.referencePosition.value.setFromMatrixPosition(y.matrixWorld),d.nearDistance.value=y.shadow.camera.near,d.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Md(i,t,e,n){let r={},s={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,M){const S=M.program;n.uniformBlockBinding(y,S)}function u(y,M){let S=r[y.id];S===void 0&&(_(y),S=p(y),r[y.id]=S,y.addEventListener("dispose",d));const w=M.program;n.updateUBOMapping(y,w);const A=t.render.frame;s[y.id]!==A&&(f(y),s[y.id]=A)}function p(y){const M=h();y.__bindingPointIndex=M;const S=i.createBuffer(),w=y.__size,A=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,w,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,S),S}function h(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){const M=r[y.id],S=y.uniforms,w=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let A=0,T=S.length;A<T;A++){const R=Array.isArray(S[A])?S[A]:[S[A]];for(let x=0,v=R.length;x<v;x++){const b=R[x];if(m(b,A,x,w)===!0){const D=b.__offset,C=Array.isArray(b.value)?b.value:[b.value];let U=0;for(let B=0;B<C.length;B++){const F=C[B],O=g(F);typeof F=="number"||typeof F=="boolean"?(b.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,D+U,b.__data)):F.isMatrix3?(b.__data[0]=F.elements[0],b.__data[1]=F.elements[1],b.__data[2]=F.elements[2],b.__data[3]=0,b.__data[4]=F.elements[3],b.__data[5]=F.elements[4],b.__data[6]=F.elements[5],b.__data[7]=0,b.__data[8]=F.elements[6],b.__data[9]=F.elements[7],b.__data[10]=F.elements[8],b.__data[11]=0):(F.toArray(b.__data,U),U+=O.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,b.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(y,M,S,w){const A=y.value,T=M+"_"+S;if(w[T]===void 0)return typeof A=="number"||typeof A=="boolean"?w[T]=A:w[T]=A.clone(),!0;{const R=w[T];if(typeof A=="number"||typeof A=="boolean"){if(R!==A)return w[T]=A,!0}else if(R.equals(A)===!1)return R.copy(A),!0}return!1}function _(y){const M=y.uniforms;let S=0;const w=16;for(let T=0,R=M.length;T<R;T++){const x=Array.isArray(M[T])?M[T]:[M[T]];for(let v=0,b=x.length;v<b;v++){const D=x[v],C=Array.isArray(D.value)?D.value:[D.value];for(let U=0,B=C.length;U<B;U++){const F=C[U],O=g(F),G=S%w,V=G%O.boundary,Z=G+V;S+=V,Z!==0&&w-Z<O.storage&&(S+=w-Z),D.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=S,S+=O.storage}}}const A=S%w;return A>0&&(S+=w-A),y.__size=S,y.__cache={},this}function g(y){const M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=48,M.storage=48):y.isMatrix4?(M.boundary=64,M.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),M}function d(y){const M=y.target;M.removeEventListener("dispose",d);const S=o.indexOf(M.__bindingPointIndex);o.splice(S,1),i.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function l(){for(const y in r)i.deleteBuffer(r[y]);o=[],r={},s={}}return{bind:c,update:u,dispose:l}}class Tp{constructor(t={}){const{canvas:e=cc(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:u=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;const _=new Uint32Array(4),g=new Int32Array(4);let d=null,l=null;const y=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Qe,this.toneMapping=0,this.toneMappingExposure=1;const S=this;let w=!1,A=0,T=0,R=null,x=-1,v=null;const b=new ge,D=new ge;let C=null;const U=new Qt(0);let B=0,F=e.width,O=e.height,G=1,V=null,Z=null;const it=new ge(0,0,F,O),_t=new ge(0,0,F,O);let yt=!1;const k=new ma;let J=!1,tt=!1;const H=new re,W=new re,nt=new lt,Q=new ge,gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ht=!1;function pt(){return R===null?G:1}let I=n;function Lt(L,q){return e.getContext(L,q)}try{const L={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:u,powerPreference:p,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",ut,!1),e.addEventListener("webglcontextrestored",Rt,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),I===null){const q="webgl2";if(I=Lt(q,L),I===null)throw Lt(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let bt,wt,vt,Pt,$,P,E,N,X,at,rt,Et,mt,xt,j,Y,ft,dt,Mt,st,Tt,At,Ft,z;function St(){bt=new Af(I),bt.init(),At=new fd(I,bt),wt=new Mf(I,bt,t,At),vt=new cd(I,bt),wt.reverseDepthBuffer&&f&&vt.buffers.depth.setReversed(!0),Pt=new Cf(I),$=new Yh,P=new ud(I,bt,vt,$,wt,At,Pt),E=new yf(S),N=new bf(S),X=new Fc(I),Ft=new vf(I,X),at=new wf(I,X,Pt,Ft),rt=new Df(I,at,X,Pt),Mt=new Pf(I,wt,P),Y=new Sf($),Et=new qh(S,E,N,bt,wt,Ft,Y),mt=new xd(S,$),xt=new Kh,j=new ed(bt),dt=new _f(S,E,N,vt,rt,m,c),ft=new ad(S,rt,wt),z=new Md(I,Pt,wt,vt),st=new xf(I,bt,Pt),Tt=new Rf(I,bt,Pt),Pt.programs=Et.programs,S.capabilities=wt,S.extensions=bt,S.properties=$,S.renderLists=xt,S.shadowMap=ft,S.state=vt,S.info=Pt}St();const et=new _d(S,I);this.xr=et,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const L=bt.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){const L=bt.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(L){L!==void 0&&(G=L,this.setSize(F,O,!1))},this.getSize=function(L){return L.set(F,O)},this.setSize=function(L,q,ot=!0){if(et.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=L,O=q,e.width=Math.floor(L*G),e.height=Math.floor(q*G),ot===!0&&(e.style.width=L+"px",e.style.height=q+"px"),this.setViewport(0,0,L,q)},this.getDrawingBufferSize=function(L){return L.set(F*G,O*G).floor()},this.setDrawingBufferSize=function(L,q,ot){F=L,O=q,G=ot,e.width=Math.floor(L*ot),e.height=Math.floor(q*ot),this.setViewport(0,0,L,q)},this.getCurrentViewport=function(L){return L.copy(b)},this.getViewport=function(L){return L.copy(it)},this.setViewport=function(L,q,ot,ct){L.isVector4?it.set(L.x,L.y,L.z,L.w):it.set(L,q,ot,ct),vt.viewport(b.copy(it).multiplyScalar(G).round())},this.getScissor=function(L){return L.copy(_t)},this.setScissor=function(L,q,ot,ct){L.isVector4?_t.set(L.x,L.y,L.z,L.w):_t.set(L,q,ot,ct),vt.scissor(D.copy(_t).multiplyScalar(G).round())},this.getScissorTest=function(){return yt},this.setScissorTest=function(L){vt.setScissorTest(yt=L)},this.setOpaqueSort=function(L){V=L},this.setTransparentSort=function(L){Z=L},this.getClearColor=function(L){return L.copy(dt.getClearColor())},this.setClearColor=function(){dt.setClearColor.apply(dt,arguments)},this.getClearAlpha=function(){return dt.getClearAlpha()},this.setClearAlpha=function(){dt.setClearAlpha.apply(dt,arguments)},this.clear=function(L=!0,q=!0,ot=!0){let ct=0;if(L){let K=!1;if(R!==null){const Dt=R.texture.format;K=Dt===1033||Dt===1031||Dt===1029}if(K){const Dt=R.texture.type,It=Dt===1009||Dt===1014||Dt===1012||Dt===1020||Dt===1017||Dt===1018,Bt=dt.getClearColor(),Nt=dt.getClearAlpha(),kt=Bt.r,Wt=Bt.g,Ot=Bt.b;It?(_[0]=kt,_[1]=Wt,_[2]=Ot,_[3]=Nt,I.clearBufferuiv(I.COLOR,0,_)):(g[0]=kt,g[1]=Wt,g[2]=Ot,g[3]=Nt,I.clearBufferiv(I.COLOR,0,g))}else ct|=I.COLOR_BUFFER_BIT}q&&(ct|=I.DEPTH_BUFFER_BIT),ot&&(ct|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(ct)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ut,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),xt.dispose(),j.dispose(),$.dispose(),E.dispose(),N.dispose(),rt.dispose(),Ft.dispose(),z.dispose(),Et.dispose(),et.dispose(),et.removeEventListener("sessionstart",Re),et.removeEventListener("sessionend",pn),De.stop()};function ut(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Rt(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const L=Pt.autoReset,q=ft.enabled,ot=ft.autoUpdate,ct=ft.needsUpdate,K=ft.type;St(),Pt.autoReset=L,ft.enabled=q,ft.autoUpdate=ot,ft.needsUpdate=ct,ft.type=K}function Ct(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function Vt(L){const q=L.target;q.removeEventListener("dispose",Vt),Jt(q)}function Jt(L){se(L),$.remove(L)}function se(L){const q=$.get(L).programs;q!==void 0&&(q.forEach(function(ot){Et.releaseProgram(ot)}),L.isShaderMaterial&&Et.releaseShaderCache(L))}this.renderBufferDirect=function(L,q,ot,ct,K,Dt){q===null&&(q=gt);const It=K.isMesh&&K.matrixWorld.determinant()<0,Bt=_n(L,q,ot,ct,K);vt.setMaterial(ct,It);let Nt=ot.index,kt=1;if(ct.wireframe===!0){if(Nt=at.getWireframeAttribute(ot),Nt===void 0)return;kt=2}const Wt=ot.drawRange,Ot=ot.attributes.position;let Kt=Wt.start*kt,oe=(Wt.start+Wt.count)*kt;Dt!==null&&(Kt=Math.max(Kt,Dt.start*kt),oe=Math.min(oe,(Dt.start+Dt.count)*kt)),Nt!==null?(Kt=Math.max(Kt,0),oe=Math.min(oe,Nt.count)):Ot!=null&&(Kt=Math.max(Kt,0),oe=Math.min(oe,Ot.count));const ue=oe-Kt;if(ue<0||ue===1/0)return;Ft.setup(K,ct,Bt,ot,Nt);let He,ee=st;if(Nt!==null&&(He=X.get(Nt),ee=Tt,ee.setIndex(He)),K.isMesh)ct.wireframe===!0?(vt.setLineWidth(ct.wireframeLinewidth*pt()),ee.setMode(I.LINES)):ee.setMode(I.TRIANGLES);else if(K.isLine){let Gt=ct.linewidth;Gt===void 0&&(Gt=1),vt.setLineWidth(Gt*pt()),K.isLineSegments?ee.setMode(I.LINES):K.isLineLoop?ee.setMode(I.LINE_LOOP):ee.setMode(I.LINE_STRIP)}else K.isPoints?ee.setMode(I.POINTS):K.isSprite&&ee.setMode(I.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)ee.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(bt.get("WEBGL_multi_draw"))ee.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const Gt=K._multiDrawStarts,An=K._multiDrawCounts,ne=K._multiDrawCount,sn=Nt?X.get(Nt).bytesPerElement:1,Mi=$.get(ct).currentProgram.getUniforms();for(let Ye=0;Ye<ne;Ye++)Mi.setValue(I,"_gl_DrawID",Ye),ee.render(Gt[Ye]/sn,An[Ye])}else if(K.isInstancedMesh)ee.renderInstances(Kt,ue,K.count);else if(ot.isInstancedBufferGeometry){const Gt=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,An=Math.min(ot.instanceCount,Gt);ee.renderInstances(Kt,ue,An)}else ee.render(Kt,ue)};function $t(L,q,ot){L.transparent===!0&&L.side===2&&L.forceSinglePass===!1?(L.side=1,L.needsUpdate=!0,Ve(L,q,ot),L.side=0,L.needsUpdate=!0,Ve(L,q,ot),L.side=2):Ve(L,q,ot)}this.compile=function(L,q,ot=null){ot===null&&(ot=L),l=j.get(ot),l.init(q),M.push(l),ot.traverseVisible(function(K){K.isLight&&K.layers.test(q.layers)&&(l.pushLight(K),K.castShadow&&l.pushShadow(K))}),L!==ot&&L.traverseVisible(function(K){K.isLight&&K.layers.test(q.layers)&&(l.pushLight(K),K.castShadow&&l.pushShadow(K))}),l.setupLights();const ct=new Set;return L.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const Dt=K.material;if(Dt)if(Array.isArray(Dt))for(let It=0;It<Dt.length;It++){const Bt=Dt[It];$t(Bt,ot,K),ct.add(Bt)}else $t(Dt,ot,K),ct.add(Dt)}),M.pop(),l=null,ct},this.compileAsync=function(L,q,ot=null){const ct=this.compile(L,q,ot);return new Promise(K=>{function Dt(){if(ct.forEach(function(It){$.get(It).currentProgram.isReady()&&ct.delete(It)}),ct.size===0){K(L);return}setTimeout(Dt,10)}bt.get("KHR_parallel_shader_compile")!==null?Dt():setTimeout(Dt,10)})};let me=null;function Ee(L){me&&me(L)}function Re(){De.stop()}function pn(){De.start()}const De=new ko;De.setAnimationLoop(Ee),typeof self<"u"&&De.setContext(self),this.setAnimationLoop=function(L){me=L,et.setAnimationLoop(L),L===null?De.stop():De.start()},et.addEventListener("sessionstart",Re),et.addEventListener("sessionend",pn),this.render=function(L,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(et.cameraAutoUpdate===!0&&et.updateCamera(q),q=et.getCamera()),L.isScene===!0&&L.onBeforeRender(S,L,q,R),l=j.get(L,M.length),l.init(q),M.push(l),W.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),k.setFromProjectionMatrix(W),tt=this.localClippingEnabled,J=Y.init(this.clippingPlanes,tt),d=xt.get(L,y.length),d.init(),y.push(d),et.enabled===!0&&et.isPresenting===!0){const Dt=S.xr.getDepthSensingMesh();Dt!==null&&Fe(Dt,q,-1/0,S.sortObjects)}Fe(L,q,0,S.sortObjects),d.finish(),S.sortObjects===!0&&d.sort(V,Z),ht=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,ht&&dt.addToRenderList(d,L),this.info.render.frame++,J===!0&&Y.beginShadows();const ot=l.state.shadowsArray;ft.render(ot,L,q),J===!0&&Y.endShadows(),this.info.autoReset===!0&&this.info.reset();const ct=d.opaque,K=d.transmissive;if(l.setupLights(),q.isArrayCamera){const Dt=q.cameras;if(K.length>0)for(let It=0,Bt=Dt.length;It<Bt;It++){const Nt=Dt[It];Te(ct,K,L,Nt)}ht&&dt.render(L);for(let It=0,Bt=Dt.length;It<Bt;It++){const Nt=Dt[It];qe(d,L,Nt,Nt.viewport)}}else K.length>0&&Te(ct,K,L,q),ht&&dt.render(L),qe(d,L,q);R!==null&&(P.updateMultisampleRenderTarget(R),P.updateRenderTargetMipmap(R)),L.isScene===!0&&L.onAfterRender(S,L,q),Ft.resetDefaultState(),x=-1,v=null,M.pop(),M.length>0?(l=M[M.length-1],J===!0&&Y.setGlobalState(S.clippingPlanes,l.state.camera)):l=null,y.pop(),y.length>0?d=y[y.length-1]:d=null};function Fe(L,q,ot,ct){if(L.visible===!1)return;if(L.layers.test(q.layers)){if(L.isGroup)ot=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(q);else if(L.isLight)l.pushLight(L),L.castShadow&&l.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||k.intersectsSprite(L)){ct&&Q.setFromMatrixPosition(L.matrixWorld).applyMatrix4(W);const It=rt.update(L),Bt=L.material;Bt.visible&&d.push(L,It,Bt,ot,Q.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||k.intersectsObject(L))){const It=rt.update(L),Bt=L.material;if(ct&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Q.copy(L.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),Q.copy(It.boundingSphere.center)),Q.applyMatrix4(L.matrixWorld).applyMatrix4(W)),Array.isArray(Bt)){const Nt=It.groups;for(let kt=0,Wt=Nt.length;kt<Wt;kt++){const Ot=Nt[kt],Kt=Bt[Ot.materialIndex];Kt&&Kt.visible&&d.push(L,It,Kt,ot,Q.z,Ot)}}else Bt.visible&&d.push(L,It,Bt,ot,Q.z,null)}}const Dt=L.children;for(let It=0,Bt=Dt.length;It<Bt;It++)Fe(Dt[It],q,ot,ct)}function qe(L,q,ot,ct){const K=L.opaque,Dt=L.transmissive,It=L.transparent;l.setupLightsView(ot),J===!0&&Y.setGlobalState(S.clippingPlanes,ot),ct&&vt.viewport(b.copy(ct)),K.length>0&&Le(K,q,ot),Dt.length>0&&Le(Dt,q,ot),It.length>0&&Le(It,q,ot),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function Te(L,q,ot,ct){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;l.state.transmissionRenderTarget[ct.id]===void 0&&(l.state.transmissionRenderTarget[ct.id]=new xi(1,1,{generateMipmaps:!0,type:bt.has("EXT_color_buffer_half_float")||bt.has("EXT_color_buffer_float")?1016:1009,minFilter:1008,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:jt.workingColorSpace}));const Dt=l.state.transmissionRenderTarget[ct.id],It=ct.viewport||b;Dt.setSize(It.z,It.w);const Bt=S.getRenderTarget();S.setRenderTarget(Dt),S.getClearColor(U),B=S.getClearAlpha(),B<1&&S.setClearColor(16777215,.5),S.clear(),ht&&dt.render(ot);const Nt=S.toneMapping;S.toneMapping=0;const kt=ct.viewport;if(ct.viewport!==void 0&&(ct.viewport=void 0),l.setupLightsView(ct),J===!0&&Y.setGlobalState(S.clippingPlanes,ct),Le(L,ot,ct),P.updateMultisampleRenderTarget(Dt),P.updateRenderTargetMipmap(Dt),bt.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let Ot=0,Kt=q.length;Ot<Kt;Ot++){const oe=q[Ot],ue=oe.object,He=oe.geometry,ee=oe.material,Gt=oe.group;if(ee.side===2&&ue.layers.test(ct.layers)){const An=ee.side;ee.side=1,ee.needsUpdate=!0,nn(ue,ot,ct,He,ee,Gt),ee.side=An,ee.needsUpdate=!0,Wt=!0}}Wt===!0&&(P.updateMultisampleRenderTarget(Dt),P.updateRenderTargetMipmap(Dt))}S.setRenderTarget(Bt),S.setClearColor(U,B),kt!==void 0&&(ct.viewport=kt),S.toneMapping=Nt}function Le(L,q,ot){const ct=q.isScene===!0?q.overrideMaterial:null;for(let K=0,Dt=L.length;K<Dt;K++){const It=L[K],Bt=It.object,Nt=It.geometry,kt=ct===null?It.material:ct,Wt=It.group;Bt.layers.test(ot.layers)&&nn(Bt,q,ot,Nt,kt,Wt)}}function nn(L,q,ot,ct,K,Dt){L.onBeforeRender(S,q,ot,ct,K,Dt),L.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),K.onBeforeRender(S,q,ot,ct,L,Dt),K.transparent===!0&&K.side===2&&K.forceSinglePass===!1?(K.side=1,K.needsUpdate=!0,S.renderBufferDirect(ot,q,ct,K,L,Dt),K.side=0,K.needsUpdate=!0,S.renderBufferDirect(ot,q,ct,K,L,Dt),K.side=2):S.renderBufferDirect(ot,q,ct,K,L,Dt),L.onAfterRender(S,q,ot,ct,K,Dt)}function Ve(L,q,ot){q.isScene!==!0&&(q=gt);const ct=$.get(L),K=l.state.lights,Dt=l.state.shadowsArray,It=K.state.version,Bt=Et.getParameters(L,K.state,Dt,q,ot),Nt=Et.getProgramCacheKey(Bt);let kt=ct.programs;ct.environment=L.isMeshStandardMaterial?q.environment:null,ct.fog=q.fog,ct.envMap=(L.isMeshStandardMaterial?N:E).get(L.envMap||ct.environment),ct.envMapRotation=ct.environment!==null&&L.envMap===null?q.environmentRotation:L.envMapRotation,kt===void 0&&(L.addEventListener("dispose",Vt),kt=new Map,ct.programs=kt);let Wt=kt.get(Nt);if(Wt!==void 0){if(ct.currentProgram===Wt&&ct.lightsStateVersion===It)return gn(L,Bt),Wt}else Bt.uniforms=Et.getUniforms(L),L.onBeforeCompile(Bt,S),Wt=Et.acquireProgram(Bt,Nt),kt.set(Nt,Wt),ct.uniforms=Bt.uniforms;const Ot=ct.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Ot.clippingPlanes=Y.uniform),gn(L,Bt),ct.needsLights=rn(L),ct.lightsStateVersion=It,ct.needsLights&&(Ot.ambientLightColor.value=K.state.ambient,Ot.lightProbe.value=K.state.probe,Ot.directionalLights.value=K.state.directional,Ot.directionalLightShadows.value=K.state.directionalShadow,Ot.spotLights.value=K.state.spot,Ot.spotLightShadows.value=K.state.spotShadow,Ot.rectAreaLights.value=K.state.rectArea,Ot.ltc_1.value=K.state.rectAreaLTC1,Ot.ltc_2.value=K.state.rectAreaLTC2,Ot.pointLights.value=K.state.point,Ot.pointLightShadows.value=K.state.pointShadow,Ot.hemisphereLights.value=K.state.hemi,Ot.directionalShadowMap.value=K.state.directionalShadowMap,Ot.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Ot.spotShadowMap.value=K.state.spotShadowMap,Ot.spotLightMatrix.value=K.state.spotLightMatrix,Ot.spotLightMap.value=K.state.spotLightMap,Ot.pointShadowMap.value=K.state.pointShadowMap,Ot.pointShadowMatrix.value=K.state.pointShadowMatrix),ct.currentProgram=Wt,ct.uniformsList=null,Wt}function mn(L){if(L.uniformsList===null){const q=L.currentProgram.getUniforms();L.uniformsList=Zr.seqWithValue(q.seq,L.uniforms)}return L.uniformsList}function gn(L,q){const ot=$.get(L);ot.outputColorSpace=q.outputColorSpace,ot.batching=q.batching,ot.batchingColor=q.batchingColor,ot.instancing=q.instancing,ot.instancingColor=q.instancingColor,ot.instancingMorph=q.instancingMorph,ot.skinning=q.skinning,ot.morphTargets=q.morphTargets,ot.morphNormals=q.morphNormals,ot.morphColors=q.morphColors,ot.morphTargetsCount=q.morphTargetsCount,ot.numClippingPlanes=q.numClippingPlanes,ot.numIntersection=q.numClipIntersection,ot.vertexAlphas=q.vertexAlphas,ot.vertexTangents=q.vertexTangents,ot.toneMapping=q.toneMapping}function _n(L,q,ot,ct,K){q.isScene!==!0&&(q=gt),P.resetTextureUnits();const Dt=q.fog,It=ct.isMeshStandardMaterial?q.environment:null,Bt=R===null?S.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:$i,Nt=(ct.isMeshStandardMaterial?N:E).get(ct.envMap||It),kt=ct.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,Wt=!!ot.attributes.tangent&&(!!ct.normalMap||ct.anisotropy>0),Ot=!!ot.morphAttributes.position,Kt=!!ot.morphAttributes.normal,oe=!!ot.morphAttributes.color;let ue=0;ct.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(ue=S.toneMapping);const He=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,ee=He!==void 0?He.length:0,Gt=$.get(ct),An=l.state.lights;if(J===!0&&(tt===!0||L!==v)){const je=L===v&&ct.id===x;Y.setState(ct,L,je)}let ne=!1;ct.version===Gt.__version?(Gt.needsLights&&Gt.lightsStateVersion!==An.state.version||Gt.outputColorSpace!==Bt||K.isBatchedMesh&&Gt.batching===!1||!K.isBatchedMesh&&Gt.batching===!0||K.isBatchedMesh&&Gt.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&Gt.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&Gt.instancing===!1||!K.isInstancedMesh&&Gt.instancing===!0||K.isSkinnedMesh&&Gt.skinning===!1||!K.isSkinnedMesh&&Gt.skinning===!0||K.isInstancedMesh&&Gt.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Gt.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Gt.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Gt.instancingMorph===!1&&K.morphTexture!==null||Gt.envMap!==Nt||ct.fog===!0&&Gt.fog!==Dt||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==Y.numPlanes||Gt.numIntersection!==Y.numIntersection)||Gt.vertexAlphas!==kt||Gt.vertexTangents!==Wt||Gt.morphTargets!==Ot||Gt.morphNormals!==Kt||Gt.morphColors!==oe||Gt.toneMapping!==ue||Gt.morphTargetsCount!==ee)&&(ne=!0):(ne=!0,Gt.__version=ct.version);let sn=Gt.currentProgram;ne===!0&&(sn=Ve(ct,q,K));let Mi=!1,Ye=!1,ji=!1;const fe=sn.getUniforms(),vn=Gt.uniforms;if(vt.useProgram(sn.program)&&(Mi=!0,Ye=!0,ji=!0),ct.id!==x&&(x=ct.id,Ye=!0),Mi||v!==L){vt.buffers.depth.getReversed()?(H.copy(L.projectionMatrix),uc(H),fc(H),fe.setValue(I,"projectionMatrix",H)):fe.setValue(I,"projectionMatrix",L.projectionMatrix),fe.setValue(I,"viewMatrix",L.matrixWorldInverse);const Bn=fe.map.cameraPosition;Bn!==void 0&&Bn.setValue(I,nt.setFromMatrixPosition(L.matrixWorld)),wt.logarithmicDepthBuffer&&fe.setValue(I,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(ct.isMeshPhongMaterial||ct.isMeshToonMaterial||ct.isMeshLambertMaterial||ct.isMeshBasicMaterial||ct.isMeshStandardMaterial||ct.isShaderMaterial)&&fe.setValue(I,"isOrthographic",L.isOrthographicCamera===!0),v!==L&&(v=L,Ye=!0,ji=!0)}if(K.isSkinnedMesh){fe.setOptional(I,K,"bindMatrix"),fe.setOptional(I,K,"bindMatrixInverse");const je=K.skeleton;je&&(je.boneTexture===null&&je.computeBoneTexture(),fe.setValue(I,"boneTexture",je.boneTexture,P))}K.isBatchedMesh&&(fe.setOptional(I,K,"batchingTexture"),fe.setValue(I,"batchingTexture",K._matricesTexture,P),fe.setOptional(I,K,"batchingIdTexture"),fe.setValue(I,"batchingIdTexture",K._indirectTexture,P),fe.setOptional(I,K,"batchingColorTexture"),K._colorsTexture!==null&&fe.setValue(I,"batchingColorTexture",K._colorsTexture,P));const Ji=ot.morphAttributes;if((Ji.position!==void 0||Ji.normal!==void 0||Ji.color!==void 0)&&Mt.update(K,ot,sn),(Ye||Gt.receiveShadow!==K.receiveShadow)&&(Gt.receiveShadow=K.receiveShadow,fe.setValue(I,"receiveShadow",K.receiveShadow)),ct.isMeshGouraudMaterial&&ct.envMap!==null&&(vn.envMap.value=Nt,vn.flipEnvMap.value=Nt.isCubeTexture&&Nt.isRenderTargetTexture===!1?-1:1),ct.isMeshStandardMaterial&&ct.envMap===null&&q.environment!==null&&(vn.envMapIntensity.value=q.environmentIntensity),Ye&&(fe.setValue(I,"toneMappingExposure",S.toneMappingExposure),Gt.needsLights&&Ne(vn,ji),Dt&&ct.fog===!0&&mt.refreshFogUniforms(vn,Dt),mt.refreshMaterialUniforms(vn,ct,G,O,l.state.transmissionRenderTarget[L.id]),Zr.upload(I,mn(Gt),vn,P)),ct.isShaderMaterial&&ct.uniformsNeedUpdate===!0&&(Zr.upload(I,mn(Gt),vn,P),ct.uniformsNeedUpdate=!1),ct.isSpriteMaterial&&fe.setValue(I,"center",K.center),fe.setValue(I,"modelViewMatrix",K.modelViewMatrix),fe.setValue(I,"normalMatrix",K.normalMatrix),fe.setValue(I,"modelMatrix",K.matrixWorld),ct.isShaderMaterial||ct.isRawShaderMaterial){const je=ct.uniformsGroups;for(let Bn=0,zn=je.length;Bn<zn;Bn++){const _a=je[Bn];z.update(_a,sn),z.bind(_a,sn)}}return sn}function Ne(L,q){L.ambientLightColor.needsUpdate=q,L.lightProbe.needsUpdate=q,L.directionalLights.needsUpdate=q,L.directionalLightShadows.needsUpdate=q,L.pointLights.needsUpdate=q,L.pointLightShadows.needsUpdate=q,L.spotLights.needsUpdate=q,L.spotLightShadows.needsUpdate=q,L.rectAreaLights.needsUpdate=q,L.hemisphereLights.needsUpdate=q}function rn(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(L,q,ot){$.get(L.texture).__webglTexture=q,$.get(L.depthTexture).__webglTexture=ot;const ct=$.get(L);ct.__hasExternalTextures=!0,ct.__autoAllocateDepthBuffer=ot===void 0,ct.__autoAllocateDepthBuffer||bt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ct.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(L,q){const ot=$.get(L);ot.__webglFramebuffer=q,ot.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(L,q=0,ot=0){R=L,A=q,T=ot;let ct=!0,K=null,Dt=!1,It=!1;if(L){const Nt=$.get(L);if(Nt.__useDefaultFramebuffer!==void 0)vt.bindFramebuffer(I.FRAMEBUFFER,null),ct=!1;else if(Nt.__webglFramebuffer===void 0)P.setupRenderTarget(L);else if(Nt.__hasExternalTextures)P.rebindTextures(L,$.get(L.texture).__webglTexture,$.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){const Ot=L.depthTexture;if(Nt.__boundDepthTexture!==Ot){if(Ot!==null&&$.has(Ot)&&(L.width!==Ot.image.width||L.height!==Ot.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(L)}}const kt=L.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(It=!0);const Wt=$.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Wt[q])?K=Wt[q][ot]:K=Wt[q],Dt=!0):L.samples>0&&P.useMultisampledRTT(L)===!1?K=$.get(L).__webglMultisampledFramebuffer:Array.isArray(Wt)?K=Wt[ot]:K=Wt,b.copy(L.viewport),D.copy(L.scissor),C=L.scissorTest}else b.copy(it).multiplyScalar(G).floor(),D.copy(_t).multiplyScalar(G).floor(),C=yt;if(vt.bindFramebuffer(I.FRAMEBUFFER,K)&&ct&&vt.drawBuffers(L,K),vt.viewport(b),vt.scissor(D),vt.setScissorTest(C),Dt){const Nt=$.get(L.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+q,Nt.__webglTexture,ot)}else if(It){const Nt=$.get(L.texture),kt=q||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Nt.__webglTexture,ot||0,kt)}x=-1},this.readRenderTargetPixels=function(L,q,ot,ct,K,Dt,It){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Bt=$.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&It!==void 0&&(Bt=Bt[It]),Bt){vt.bindFramebuffer(I.FRAMEBUFFER,Bt);try{const Nt=L.texture,kt=Nt.format,Wt=Nt.type;if(!wt.textureFormatReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!wt.textureTypeReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=L.width-ct&&ot>=0&&ot<=L.height-K&&I.readPixels(q,ot,ct,K,At.convert(kt),At.convert(Wt),Dt)}finally{const Nt=R!==null?$.get(R).__webglFramebuffer:null;vt.bindFramebuffer(I.FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(L,q,ot,ct,K,Dt,It){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Bt=$.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&It!==void 0&&(Bt=Bt[It]),Bt){const Nt=L.texture,kt=Nt.format,Wt=Nt.type;if(!wt.textureFormatReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!wt.textureTypeReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(q>=0&&q<=L.width-ct&&ot>=0&&ot<=L.height-K){vt.bindFramebuffer(I.FRAMEBUFFER,Bt);const Ot=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Ot),I.bufferData(I.PIXEL_PACK_BUFFER,Dt.byteLength,I.STREAM_READ),I.readPixels(q,ot,ct,K,At.convert(kt),At.convert(Wt),0);const Kt=R!==null?$.get(R).__webglFramebuffer:null;vt.bindFramebuffer(I.FRAMEBUFFER,Kt);const oe=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await lc(I,oe,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Ot),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Dt),I.deleteBuffer(Ot),I.deleteSync(oe),Dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(L,q=null,ot=0){L.isTexture!==!0&&(pr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),q=arguments[0]||null,L=arguments[1]);const ct=Math.pow(2,-ot),K=Math.floor(L.image.width*ct),Dt=Math.floor(L.image.height*ct),It=q!==null?q.x:0,Bt=q!==null?q.y:0;P.setTexture2D(L,0),I.copyTexSubImage2D(I.TEXTURE_2D,ot,0,0,It,Bt,K,Dt),vt.unbindTexture()},this.copyTextureToTexture=function(L,q,ot=null,ct=null,K=0){L.isTexture!==!0&&(pr("WebGLRenderer: copyTextureToTexture function signature has changed."),ct=arguments[0]||null,L=arguments[1],q=arguments[2],K=arguments[3]||0,ot=null);let Dt,It,Bt,Nt,kt,Wt,Ot,Kt,oe;const ue=L.isCompressedTexture?L.mipmaps[K]:L.image;ot!==null?(Dt=ot.max.x-ot.min.x,It=ot.max.y-ot.min.y,Bt=ot.isBox3?ot.max.z-ot.min.z:1,Nt=ot.min.x,kt=ot.min.y,Wt=ot.isBox3?ot.min.z:0):(Dt=ue.width,It=ue.height,Bt=ue.depth||1,Nt=0,kt=0,Wt=0),ct!==null?(Ot=ct.x,Kt=ct.y,oe=ct.z):(Ot=0,Kt=0,oe=0);const He=At.convert(q.format),ee=At.convert(q.type);let Gt;q.isData3DTexture?(P.setTexture3D(q,0),Gt=I.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(P.setTexture2DArray(q,0),Gt=I.TEXTURE_2D_ARRAY):(P.setTexture2D(q,0),Gt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,q.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,q.unpackAlignment);const An=I.getParameter(I.UNPACK_ROW_LENGTH),ne=I.getParameter(I.UNPACK_IMAGE_HEIGHT),sn=I.getParameter(I.UNPACK_SKIP_PIXELS),Mi=I.getParameter(I.UNPACK_SKIP_ROWS),Ye=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,ue.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ue.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Nt),I.pixelStorei(I.UNPACK_SKIP_ROWS,kt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Wt);const ji=L.isDataArrayTexture||L.isData3DTexture,fe=q.isDataArrayTexture||q.isData3DTexture;if(L.isRenderTargetTexture||L.isDepthTexture){const vn=$.get(L),Ji=$.get(q),je=$.get(vn.__renderTarget),Bn=$.get(Ji.__renderTarget);vt.bindFramebuffer(I.READ_FRAMEBUFFER,je.__webglFramebuffer),vt.bindFramebuffer(I.DRAW_FRAMEBUFFER,Bn.__webglFramebuffer);for(let zn=0;zn<Bt;zn++)ji&&I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,$.get(L).__webglTexture,K,Wt+zn),L.isDepthTexture?(fe&&I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,$.get(q).__webglTexture,K,oe+zn),I.blitFramebuffer(Nt,kt,Dt,It,Ot,Kt,Dt,It,I.DEPTH_BUFFER_BIT,I.NEAREST)):fe?I.copyTexSubImage3D(Gt,K,Ot,Kt,oe+zn,Nt,kt,Dt,It):I.copyTexSubImage2D(Gt,K,Ot,Kt,oe+zn,Nt,kt,Dt,It);vt.bindFramebuffer(I.READ_FRAMEBUFFER,null),vt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else fe?L.isDataTexture||L.isData3DTexture?I.texSubImage3D(Gt,K,Ot,Kt,oe,Dt,It,Bt,He,ee,ue.data):q.isCompressedArrayTexture?I.compressedTexSubImage3D(Gt,K,Ot,Kt,oe,Dt,It,Bt,He,ue.data):I.texSubImage3D(Gt,K,Ot,Kt,oe,Dt,It,Bt,He,ee,ue):L.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,K,Ot,Kt,Dt,It,He,ee,ue.data):L.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,K,Ot,Kt,ue.width,ue.height,He,ue.data):I.texSubImage2D(I.TEXTURE_2D,K,Ot,Kt,Dt,It,He,ee,ue);I.pixelStorei(I.UNPACK_ROW_LENGTH,An),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ne),I.pixelStorei(I.UNPACK_SKIP_PIXELS,sn),I.pixelStorei(I.UNPACK_SKIP_ROWS,Mi),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ye),K===0&&q.generateMipmaps&&I.generateMipmap(Gt),vt.unbindTexture()},this.copyTextureToTexture3D=function(L,q,ot=null,ct=null,K=0){return L.isTexture!==!0&&(pr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ot=arguments[0]||null,ct=arguments[1]||null,L=arguments[2],q=arguments[3],K=arguments[4]||0),pr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(L,q,ot,ct,K)},this.initRenderTarget=function(L){$.get(L).__webglFramebuffer===void 0&&P.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?P.setTextureCube(L,0):L.isData3DTexture?P.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?P.setTexture2DArray(L,0):P.setTexture2D(L,0),vt.unbindTexture()},this.resetState=function(){A=0,T=0,R=null,vt.reset(),Ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2e3}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=jt._getUnpackColorSpace()}}class bp extends Pe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Tn,this.environmentIntensity=1,this.environmentRotation=new Tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Sd extends ze{constructor(t=null,e=1,n=1,r,s,o,a,c,u=1003,p=1003,h,f){super(null,o,a,c,u,p,r,s,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class jr extends Er{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Zo extends Pe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Qt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Ap extends Zo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Gs=new re,uo=new lt,fo=new lt;class yd{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new te(512,512),this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ma,this._frameExtents=new te(1,1),this._viewportCount=1,this._viewports=[new ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;uo.setFromMatrixPosition(t.matrixWorld),e.position.copy(uo),fo.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(fo),e.updateMatrixWorld(),Gs.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gs),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Gs)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Ed extends yd{constructor(){super(new Wo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class wp extends Zo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.target=new Pe,this.shadow=new Ed}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const ho=new re;class Rp{constructor(t,e,n=0,r=1/0){this.ray=new No(t,e),this.near=n,this.far=r,this.camera=null,this.layers=new pa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ho.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ho),this}intersectObject(t,e=!0,n=[]){return aa(t,this,n,e),n.sort(po),n}intersectObjects(t,e=!0,n=[]){for(let r=0,s=t.length;r<s;r++)aa(t[r],this,n,e);return n.sort(po),n}}function po(i,t){return i.distance-t.distance}function aa(i,t,e,n){let r=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(r=!1),r===!0&&n===!0){const s=i.children;for(let o=0,a=s.length;o<a;o++)aa(s[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");const{min:Vs,max:Ii,abs:Td,sqrt:oa,acos:bd,cos:Ad,sin:wd,PI:Rd,floor:mo}=Math,Hs=i=>i<0?0:i>1?1:i*i*(3-2*i),ks=(i,t,e)=>i+(t-i)*e,vr=54,Fi=vr,Ws=4,qr=154,rr=4;function is(i,t){const e=((1-t)/(1+t))**2,n=i/(Rd*(1+t)*(1+3*e/(10+oa(4-3*e))));return[n,n*t]}function Cd(i,t,e){const n=Ii(.67,Vs(1.63,i/18)),r=1+(n-1)*.52,s=9.2*r,o=11.5*r,a=[[54,0,-.9,i,t],[56,i*.07,-1.01,i*.945,t*.995],[59,i*.21,-.86,i*.815,t*.968],[62,i*.345,-.63,i*.671,t*.91],[64,i*.429,-.31,i*.562,t*.828],[66,i*.515,.02,i*.46,t*.755],[69,i*.551,.31,i*.452,t*.717],[75,i*.546,.57,i*.43,t*.677],[84,ks(s,i*.515,.55),.92,7.05*(n*.78+.22),8.14*(n*.79+.21)],[94,s+.33,1.53,5.59*r,6.27*r],[101,s,1.98,5.27*r,5.78*r],[105,s+.04,1.56,5.06*r,5.67*r],[112,s+.21,-.03,5.39*r,6.19*r],[117,s+.52,-.86,5.35*r,6.05*r],[124,s+1.2,-.96,4.41*r,5.05*r],[131,o-.41,-.88,3.37*r,3.96*r],[136,o,-.69,3.13*r,3.84*r],[139,o+.06,-.56,3.55*r,4.07*r],[142,o+.07,-.26,3.38*r,4.45*r],[144,o+.34,.66,3.63*r,5.52*r],[146,o+.71,2.08,4.14*r,7.33*r],[148,o+1.3,5.74,4.48*r,11.12*r],[149.4,o+1.51,7.09,4.69*r,12.41*r],[151.2,o+1.57,7.21,4.66*r,12.54*r],[152.5,o+1.56,7.22,4.41*r,12.03*r],[153.1,o+1.47,7.08,3.78*r,11.22*r],[154,o+1.47,7.08,3.72*r,11.19*r]],c=new Float32Array((1+(qr-Fi)*Ws)*rr);e(c,a,0,rr,Fi,qr);const u=(m,_)=>ks(c[m],c[m+rr],_);function p(m){const _=(Ii(Fi,Vs(m,qr-.001))-Fi)*Ws,g=mo(_),d=_-g,l=g*rr;return[u(l,d),u(l+1,d),u(l+2,d),u(l+3,d)]}function h(m,_,g,d){const l=-m[_+1];if(l>=qr||l<Fi)return!1;const y=(l-Fi)*Ws,M=mo(y),S=y-M,w=M*rr,A=u(w,S),T=u(w+1,S),R=Td(m[_]),x=m[_]<0?-1:1,v=u(w+2,S)+d,b=u(w+3,S)+d;if(R>A+v)return!1;const D=(R-A)/v,C=(m[_+2]-T)/b,U=D*D+C*C;if(U>=.99999)return!1;const B=1/oa(Ii(U,1e-12));if(U<1e-10)m[_+2]=T+b;else if(A+D*v*B<0){const F=b*oa(Ii(0,1-((R-A)/v)**2));m[_+2]=T+(C<0?-1:1)*F}else m[_]=x*(A+D*v*B),m[_+2]=T+C*b*B;return!0}function f(m){const _=[];for(let g=0;g<a.length-1;g++){const d=a[g][0],l=a[g+1][0],y=Math.ceil((l-d)/(d<71?.75:2.1));for(let M=0;M<y;M++)_.push(ks(d,l,M/y))}_.push(153.1);for(const g of[-1,1])m.loft(_,32,(d,l)=>{const[y,M,S,w]=p(d),A=bd(-Vs(1,y/S)),T=(l*2-1)*A,R=Ad(T),x=wd(T),v=1-.08*Ii(0,-R)*Hs((d-143)/4),b=Ii(0,y+S*R*v),D=(1-.27*(1-Hs(b/7)))*(1-.11*Hs((d-149)/4));return[b,-d,M-w*x,D]},g,!1)}return{leg:p,project:h,build:f}}const{abs:Jr,min:jo,max:en,cos:hn,sin:Sn,PI:ti,sqrt:Qn}=Math,Fn=(i,t,e)=>jo(e,en(t,i)),Un=(i,t,e)=>i+(t-i)*e,le=i=>{const t=Fn(i,0,1);return t*t*(3-2*t)},In=4,pi=-32,Xs=155,Jn=8,Ae=(i,t,e)=>i[t]+e*(i[t+Jn]-i[t]);function qs(i,t,e,n=8,r=-32,s=155){for(let o=1;o<t[0].length;o++){const a=t.slice(1).map((p,h)=>(p[o]-t[h][o])/(p[0]-t[h][0])),c=t.map((p,h)=>{if(h===0)return a[0];if(h===t.length-1)return a[h-1];const f=a[h-1],m=a[h];return f*m<=0?0:2*f*m/(f+m)});let u=0;for(let p=0;p<=(s-r)*In;p++){const h=p/In+r;for(;u<t.length-2&&t[u+1][0]<h;)u++;const f=t[u],m=t[u+1],_=m[0]-f[0],g=Fn((h-f[0])/_,0,1),d=1-g;i[p*n+e+o-1]=f[o]*(1+2*g)*d*d+m[o]*(1+2*d)*g*g+_*g*d*(d*c[u]-g*c[u+1])}}}function Pd(i){const t=.687+(i-100)*.00135,e=((1-t)/(1+t))**2,n=i/(ti*(1+t)*(1+3*e/(10+Qn(4-3*e))));return[n,n*t]}function Jo(i){return(1+le((i-65)/14))*ti*.5}function Qo(i){return 1.8*le((i-79)/30)}function Wi(i,t){return .29*le((i-61)/8)*(t-6.25)}function tc(i,t,e,n){const r=Number.isFinite(i)?Fn(i,66,165):100,[s,o]=Pd(r),a=r/100,c=20.5+(r-100)*.175,u=1+.065*(a-1),p=1+.32*(a-1),h=1+.49*(a-1),f=1+.23*(a-1),m=n==="pants",_=Fn(t||r*.825,48,182),g=Fn(e||r+1,60,200),[d,l]=m?is(g,.763):[18.35+(a-1)*13.1,13.66+(a-1)*11.3],[y,M]=m?is(_,.727):[15.4+(a-1)*(a>1?18.75:11.9),10.9+(a-1)*(a>1?15.3:8.9)],S=m?Cd(d,l,qs):null,w=new Float32Array((1+(Xs-pi)*In)*Jn),T=[...[[-31,.035,.04,0],[-30.75,1.94,2.36,0],[-30,3.95,4.78,.08],[-28.5,5.82,7.16,.13],[-26.4,7.02,8.78,.12],[-24.1,7.65,9.6,.12],[-21.2,7.85,9.92,.19],[-18.6,7.74,9.92,.41],[-16.4,7.44,9.77,.7],[-14.2,7.04,9.29,1.05],[-12.2,6.49,8.62,1.56],[-10,5.95,8.05,1.87],[-8.75,5.67,7.69,2.04],[-8,5.59,7.41,1.8],[-7.5,5.58,6.87,1.15]].map(([F,O,G,V])=>[F,O*u,G*u,V]),[-7,5.52*p,5.96*p,.03],[-5.75,5.49*p,5.72*p,-.42],[-2.5,5.7*p,5.86*p,-.48],[-.6,6.18*p,6.17*p,-.22],[0,6.7*p,6.46*p,-.2],[.75,9.56*p,6.88*p,-.25],[2.2,c*.79,7.75*p,-.51],[3.8,c*.94,7.93*p+.098*o,-.65],[6,c*.975,6.3*p+.31*o,-.68],[11,Un(c*.93,s,.42),o*.93,-.31],[19,s,o,.54],[23,s*.995,o*.99,.71],[31,Un(s,y,.47),Un(o,M,.63),.44],[38,Un(s,y,.87),Un(o,M,.94),.21],[42,y,M,.02],[44.5,y+.26,M+.35,-.1],[45,y+.58,M+.67,-.14],[48,y+.87,M+.91,-.32],[52,Un(y+.8,d,.46),Un(M+.85,l,.43),-.52],[61,d,l,-.9],[66,d+.47,l-.05,-.94],[72,d+.9,l*.945,-.7],[79,d+1.15,l*.827,-.03],[88,d+1.38,l*.76,.59],[102,d+1.07,l*.687,1.47],[113,d+.48,l*.633,1.65],[120,d+.56,l*.644,1.04],[130,d+.71,l*.642,-.03],[140,d+.59,l*.617,-.63],[148,d+.62,l*.62,-.64],[155,d+.68,l*.65,-.25]];if(m)for(const F of T)F[0]===52?F[0]=50.8:F[0]>=61&&(F[0]-=61-vr);qs(w,T,0);for(let F=(65-pi)*In;F<w.length/Jn;F++){const O=F/In+pi,G=F*Jn;w[G+7]=w[G]-(w[G]-Qo(O))/(1-hn(Jo(O)))}const R=c+8.5*h,x=R+6*f,v=m?en(0,d+7.2-x):0,b=x+v,D=[[1.75,.778*c,-.21,0,0],[2.5,.855*c,-.2,2.75*h,3.6*h],[3.75,.946*c,-.12,4.97*h,5.18*h],[5,c,0,5.68*h,5.96*h],[9.5,c+1.31*h,.12,5.96*h,6.12*h],[14,c+2.64*h,.23,5.72*h,5.91*h],[19,c+3.92*h,.11,5.39*h,5.63*h],[24,c+5.3*h,-.5,5.23*h,5.53*h],[30,c+6.96*h,-.87,4.76*h,4.91*h],[36,R,-1,4.34*h,4.5*h],[40,R+1.17*f,-.73,4.47*h,4.72*h],[44,R+2.28*f,.03,4.35*h,4.53*h],[50,R+3.7*f,1.67,3.81*h,3.96*h],[57,b-1*f,3.68,3.01*f,3.38*f],[62,b,5,2.66*f,3.24*f],[64,b+.19,5.47,2.48*f,3.62*f],[68,b+.25,6.14,2.24*f,4.13*f],[71,b,6.4,1.96*f,4*f],[73,b-.42,6.47,1.68*f,3.53*f],[76,b-1.71*f,6.68,1.88*f,3.92*f],[77,b-2.27*f,6.72,1.78*f,3.86*f],[79,b-2.81*f,7.19,1.17*f,3.06*f],[79.75,b-2.95*f,7.46,.97*f,2.53*f],[80.75,b-3*f,7.46,0,0]];if(v)for(const F of D)F[0]<57&&(F[1]+=v*le((F[0]-12)/45));qs(w,D,3);function C(F){const O=Fn(-F,-31,Xs-.01),G=(O-pi)*In,V=Math.floor(G)*Jn,Z=G-Math.floor(G);return[Ae(w,V,Z),Ae(w,V+1,Z),Ae(w,V+2,Z)]}function U(F,O=1){const G=5+Fn(F,0,1)*57,V=(G-pi)*In,Z=Math.floor(V)*Jn+3,it=V-Math.floor(V);return[O*Ae(w,Z,it),-G,Ae(w,Z+1,it),Ae(w,Z+3,it)]}function B(F,O,G=0,V=.35){const Z=-F[O+1],it=S&&Z>=vr,_t=it&&S.project(F,O,G,V);if(it&&Z>=80.75)return _t;if(Z<-31||Z>=Xs||!Number.isFinite(Z))return!1;const yt=(Z-pi)*In,k=Math.floor(yt),J=yt-k,tt=k*Jn;let H=F[O],W=F[O+2];const nt=H<0?-1:H>0?1:G===-1?-1:1,Q=Ae(w,tt+7,J),gt=m?0:le((Z-42)/1.5)*(.36+.12*le((49.5-Z)/1.5)),ht=Ae(w,tt,J)+V+gt-Q,pt=Ae(w,tt+2,J),I=Ae(w,tt+1,J)+V+gt,Lt=en(0,Jr(H)-Q)/ht,bt=(W-pt)/I;let wt=!!_t;if(!it&&Lt*Lt+bt*bt<.99998){const vt=Qn(Lt*Lt+bt*bt);vt<1e-6?W=pt+I:(Lt>0&&(H=nt*(Q+Lt*ht/vt)),W=pt+(W-pt)/vt),wt=!0}if(Z>1.75&&Z<80.75){const vt=le((Z-63)/5)*le((75.5-Z)/2)*f,Pt=nt*(Ae(w,tt+3,J)-vt*1.01),$=Ae(w,tt+4,J)+vt*.94;if(Jr(H-Pt)<8.5*h+V){const P=le((Z-72)/3)*le((80.75-Z)/1.75)*f,E=Ae(w,tt+5,J)+V+vt*1.47+P*.28,N=Ae(w,tt+6,J)+V+vt*1.86+P*.54,X=(H+nt*Wi(Z,W)-Pt)/E,at=(W-$)/N,rt=X*X+at*at;if(rt<.99998){if(rt<1e-12)W=$+N,H=Pt-nt*Wi(Z,W);else{const mt=1/Qn(rt);W=$+at*N*mt,H=Pt+X*E*mt-nt*Wi(Z,W)}wt=!0;const Et=(en(0,Jr(H)-Q)/ht)**2;if(!it&&Et<1&&Et+((W-pt)/I)**2<.99998){const mt=N*Qn(en(0,1-((H-Pt)/E)**2)),xt=I*Qn(1-Et),j=en($+mt,pt+xt),Y=jo($-mt,pt-xt);W=j-W<W-Y?j:Y}}}}return wt?(F[O]=H,F[O+2]=W,!0):!1}return{profile:{chest:r,shoulder:c,arm:U,section:C,project:B,waist:_,hip:g,leg:S==null?void 0:S.leg},body:T,arms:D,data:w,wrist:b,wristSize:f,lower:S}}function Dd(i=100,t,e,n){return tc(i,t,e,n).profile}function ec(){const i=[],t=[],e=[];function n(o,a,c,u){i.push(o,a,c),t.push(u,u,u)}function r(o,a,c,u=1,p=!0){const h=i.length/3,f=p?a:a+1,m=u>0?(_,g,d)=>e.push(_,g,d):(_,g,d)=>e.push(_,d,g);for(let _=0;_<o.length;_++){const g=h+_*f;for(let d=0;d<f;d++){const[l,y,M,S=1]=c(o[_],d/a);if(n(u*l,y,M,S),!_||d>=a)continue;const w=g+d,A=g+(d+1)%f;m(w-f,w,A-f),m(A-f,w,A)}}for(const _ of[!0,!1]){const g=_?h:h+f*(o.length-1);let d=0,l=0,y=0;for(let S=0;S<f;S++){const w=(g+S)*3;d+=i[w],l+=i[w+1],y+=i[w+2]}const M=i.length/3;n(d/f,l/f,y/f,t[g*3]);for(let S=0;S<a;S++){const w=g+S,A=g+(S+1)%f;_?m(M,w,A):m(M,A,w)}}}function s(o,a,c){const u=new bn;u.setAttribute("position",new En(i,3)),u.setAttribute("color",new En(t,3)),u.setIndex(e),u.computeVertexNormals(),u.computeBoundingSphere();const p=new jr({color:a,roughness:c,metalness:0,vertexColors:!0}),h=new dn(u,p);return h.name=o,h.castShadow=!0,h.receiveShadow=!0,h}return{loft:r,mesh:s}}function go(i,t=2){const e=[];for(let n=0;n<i.length-1;n++){const r=i[n][0],s=i[n+1][0],o=Math.max(1,Math.ceil((s-r)/t));for(let a=0;a<o;a++)e.push(Un(r,s,a/o))}return e.push(i.at(-1)[0]),e}function Ld(i,t,e,n){const r=[[-2.59,76.92,.72,.33],[-.95,79.12,.82,.16],[.79,79.94,.85,-.02],[2.51,79.34,.81,-.28]],s=[0,.09,.18,.34,.48,.63,.8,.91,.955,.98,.995,1];for(const[o,a,c,u]of r)i.loft(s,12,(p,h)=>{const f=h*2*ti,m=Un(70.68,a,p),_=c*n*(1.21-.36*p+.037*hn(p*ti*4))*Qn(en(.003,1-Fn((p-.887)/.113,0,1)**2)),g=.07-.56*p-(2.49+u)*p**1.75,l=6.37+n*o*(.92+.095*p)+.63*p-.22*p*p+hn(f)*_;return[e+g*n+Sn(f)*_*1.17-Wi(m,l),-m,l,.79+.21*le(p/.53)]},t);i.loft(s,14,(o,a)=>{const c=a*2*ti,u=n*(1.48-.64*o)*(.55+.45*le(o/.26))*Qn(en(.003,1-Fn((o-.878)/.122,0,1)**2)),p=e-n*(.18+2.28*Sn(o*1.39)+.25*o),f=6.25+n*(1.35+3.42*Sn(o*1.79))+u*hn(c)*1.25,m=65.07+o*8.26;return[p+u*Sn(c)-Wi(m,f),-m,f,.77+.23*le(o/.68)]},t)}function Ud({profile:i,body:t,arms:e,data:n,wrist:r,wristSize:s,lower:o}){const a=ec(),c=t.filter(([h])=>h<=(o?vr:48)),u=go(c,1.46);a.loft(u,48,(h,f)=>{const[m,_,g]=i.section(-h),d=f*ti*2,l=hn(d),y=Sn(d),M=le((h+18)/9)*le((-h-6)/2),S=le((h+27)/6)*le((-h-10)/6),w=m*y*(1-.245*M*l*l*en(0,l)),A=g+_*l*(1+.077*S*y*y*en(0,l)),R=1-le((h+8.2)/2.6)*le((2.5-h)/3)*(.12+.16*en(0,l))-.08*le((h+2)/5);return[w,-h,A,R]});const p=go(e.filter(([h])=>h<=73),2.08);p[0]=2,p.splice(-1,0,71.75,72.4,72.8);for(const h of[-1,1])a.loft(p,24,(f,m)=>{const _=(f-pi)*In,g=Math.floor(_)*Jn+3,d=_-Math.floor(_),l=Ae(n,g,d),y=Ae(n,g+1,d),M=Ae(n,g+2,d),S=Ae(n,g+3,d),w=m*2*ti,A=hn(w),T=Sn(w),R=f>71?Qn(en(.04,1-((f-71)/2.08)**2)):1,x=y+S*A*R;return[l+M*T*R-Wi(f,x),-f,x,.86+.14*le((f-62)/6)]},h),Ld(a,h,r,s);return o?(o.build(a),a.mesh("Full dress form",11315620,.68)):a.mesh("Ivory dress form",14802132,.64)}function Id(i){const t=ec(),e=[44,44.23,44.55,45,46.5,47,47.21,47.46,48,50,52,54,56,59,61,63,65,67,68.5,70,72,74,76,77.5,78.5,79,79.5,80.5,82,84,87,91,95,99,102,106,110,114,117,120,123,127,132,137,141,143,145,147,148,148.45];for(const n of[-1,1])t.loft(e,32,(r,s)=>{const[o,a,c]=i.section(-r),u=le((r-65)/14),p=Jo(r),h=Qo(r),f=(o-h)/(1-hn(p)),m=(2*s-1)*p,_=hn(m),g=Sn(m),d=le((r-47)/4)*le((148-r)/3),l=r<47.46?.31-.09*hn((r-44)*1.89):0,y=(.137*Sn(7*m+n*.19*Sn(s*ti)+r*.022)+.088*hn(12*m-r*.065)+.068*hn(16*m+Sn(r*.16)))*d,M=Math.exp(-m*m*24),S=o+f*(_-1)+_*(l+y),w=c-(a+l+y)*g,A=1-le((Jr(S)-.2)/5),T=(1-.12*M-.27*A*u-.24*(r===47.46?1:0))*(.87+.13*le((r-59)/16));return[S,-r,w,T]},n,!1);return t.mesh("Charcoal trousers",4276552,.9)}function Cp(i=100,t,e,n){const r=tc(i,t,e,n),s=new Gi;return s.name="Formline dress form",s.add(Ud(r)),r.lower||s.add(Id(r.profile)),{group:s,profile:r.profile}}const _o=[[["K-44",307,1.01,52.61,6.5,24.09,8.74],["K-30",389,1.13,56.66,6.5,19.55,47.79]],[["K-39",298,.95,48.21,8.4,23.94,23.53]],[["K-23",324,1.55,83.33,2,11.09,15.71]],[["K-25",397,1.64,84.61,2,17.08,1.57]],[["K-19",146,.51,40.1,8,24.9,25.54],["K-10",211,.52,40.15,7,26.66,30.95],["K-36",276,.67,52.92,7.29,21.08,30.64]],[["K-43",277,1.12,43.28,9.67,20.28,26.72]],[["W-18",255,.69,67.68,8,11.51,37.21]]],ci=(i,t,e)=>Math.max(t,Math.min(e,i));function Fd(i,t){const e=_o[i]||_o[0];let n=e[0],r=n;for(const a of e){if(r=a,a[1]>=t)break;n=a}t===r[1]&&(n=r);const s=n===r?0:(t-n[1])/(r[1]-n[1]),o=a=>n[a]+(r[a]-n[a])*s;return{ids:n===r?[n[0]]:[n[0],r[0]],gsm:o(1),mm:o(2),dc:o(3),folds:o(4),height:o(5),uneven:o(6)}}function br(i){const t=ci(Number(i==null?void 0:i.weight)||360,125,600),e=Fd(i==null?void 0:i.mat,t),n=ci(t/e.gsm,.6,1.65),r=Math.sqrt((100-e.dc)/50),s=e.height/22,o=ci((.72*r+.28*s)*n**-.32,.5,1.23),a=ci((7.5/e.folds)**.6,.81,1.42),c=(i==null?void 0:i.mat)===5?(3.08/1.44*(1.31/1.09))**.3:1;return{compliance:ci(r**2/Math.sqrt(n),.5,1.35),softness:o,spacing:a,grain:c,depth:ci((.65*s+.35*r)*n**-.28,.49,1.3),skew:ci(e.uneven/100,.05,.42),skin:(e.mm*n**.5-1)/20}}function Nd({d:i,m:t,profile:e,xyzAt:n,paths:r,torso:s,point:o,grid:a,neckX:c,neckZ:u,chestZ:p}){const{min:h,max:f,PI:m,sin:_,cos:g}=Math,d=s[0].length,l=[],y=C=>h(1,f(0,C)),M=C=>(C=y(C),C*C*(3-2*C)),S=[.52,.67,.92,1,.97,.94,.9,.94,1,.94,.86,.74,.64,.56],w=br(i),A=h(1.11,f(.85,1+(w.softness-1)*.62)),T=[0,0,0,0,.12,1.32,2.58,3.95,4.18,3.1,3.1,3.55,3.11,0],x=1-M((t.hood-40)/10)*M((t.chest-e.chest-38)/26),v=M((t.hood*.628-.46*t.length)/13)*M((t.hem-t.chest-28)/45),b=M((33-t.hood)/11),D=f(p,e.section(-19)[1]+1);for(let C=0;C<d;C++){const U=C*2*m/d-m,B=_(U),F=g(U),O=s[0][(d-C)%d],[G,V,Z]=n(O),it=M((.93-Math.abs(F))/.64),_t=f(0,-F),yt=M((F-.48)/.52),k=M((F-.27)/.53),J=M((.36-F)/.78),tt=f(4.3,5.65+(-.4+1.2*J)*it+.08*(t.hood-38)-1.65*_t**6+.23*_(3*U)),H=x*A*M((F+.5)/1.09),W=1+x*(.054*B-.53*B*B),nt=t.hood*.628*yt*W*(1-.36*v),Q=5.4+.045*(t.hood-38)+b*.82+_t*1.15+(D-u+2.8)*k,ht=2.32*(yt*yt),pt=_(6*U+.5)*.22,I=[[0,0],[.34,tt*.58],[.74,tt*.88],[1.42,tt],[2.36,tt-.28],[Q*.57,tt*.78+pt-.12*nt],[Q*.79,tt*.59+pt-.24*nt],[Q*.94,tt*.33-.43*nt+pt],[Q-.38*ht,tt*.07-.74*nt],[Q-.35-ht,-.55-nt],[Q-1.65-ht,-.74-nt],[Q-2.58-.61*ht,-.4-nt*.56],[h(Q-3.1,Q*.68),.84-.19*nt],[h(Q-3.45,1.46+1.23*_t),.82]];l.push(I.map(([Lt,bt],wt)=>{if(wt===0)return O;const vt=(1.1+(.6+1.3*J)*it)*M((wt-3)/5)*M((14-wt)/2),$=M((wt-1)/3)*M((14-wt)/3)*H*(.65+(1.23*yt+1.18*it)*M((8-wt)/3)),P=x*yt*h(.97,A)*T[wt],E=M((-bt-8)/11),N=x*yt*A*M((wt-3)/3)*M((13-wt)/4)*(1-.77*E),X=9*U-.126*bt-.36,at=1.01*g(X)+.38*g(14*U+.071*bt-.82),rt=.126*k*M((wt-3)/3)+.19*yt*M((wt-6)/3),Et=G+B*Lt*(1-x*rt*M((13-wt)/2)),mt=4*f(0,w.skin)*_t*M((wt-9)/3),xt=V+bt+vt+mt+.45*M((wt-1)/2)-.2*_(wt*.45)*yt-$+.86*b*_t*M((wt-3)/4)*M((14-wt)/2),j=Z-F*Lt+P+N*at;return o(Et,xt,j,wt===1||wt>=12?.91:wt<4?.54:.27,2,S[wt])}))}return l.push(l[0]),a(l,2,()=>"hood"),r.push({ids:l.slice(0,-1).map(C=>C[3]),type:"edge",closed:!0},{ids:l[d/2],type:"seam",closed:!0}),l}const{PI:Kn,cos:qn,sin:he,abs:Ze,max:Yt,min:ve,hypot:vo,pow:sr}=Math,ar=Kn*2,_e=(i,t,e)=>i+(t-i)*e,Oi=i=>ve(1,Yt(i,0)),Zt=i=>(i=Oi(i),i*i*(3-2*i)),Ni=(i,t)=>Array.from({length:i},(e,n)=>t(n)),Yr=48,or=32,li=i=>(1-i*i)*Math.exp(-.5*i*i);function Od(i,t){const e=i.dims,n=i.kind==="tee",r=n||i.kind==="sweater",s=n?2:e.band,o=[],a=[],c=[],u=[],p=[],h=[],f=[],m=[],_=[];function g($,P,E,N,X,at=1,rt=0){const Et=a.length;return o.push($,P,E),a.push(N),c.push(X),f.push(at),m.push(rt),Et}const d=$=>o.slice($*3,$*3+3),l=($,P,E)=>{var X,at,rt;const N=$[0].length;for(let Et=0;Et<$.length;Et++)for(let mt=0;mt<N;mt++){const xt=$[Et][mt],j=(mt+1)%N,Y=(mt+2)%N;if(xt<0)continue;const ft=$[Et][j],dt=(X=$[Et+1])==null?void 0:X[mt],Mt=(at=$[Et+1])==null?void 0:at[j];if(ft>=0&&!(P===2?Et===$.length-1:Et===0&&P)&&u.push([xt,ft,"stretch"]),dt>=0&&u.push([xt,dt,"stretch"]),ft>=0&&dt>=0&&Mt>=0){u.push([xt,Mt,"shear"],[ft,dt,"shear"]),P===-1?p.push(xt,ft,dt,ft,Mt,dt):!P&&Et===k-1&&mt%24>=8&&mt%24<12?p.push(xt,dt,Mt,xt,Mt,ft):p.push(xt,dt,ft,ft,dt,Mt);const st=E(Et,mt);h.push(st,st)}ft>=0&&$[Et][Y]>=0&&u.push([xt,$[Et][Y],"bend"]),dt>=0&&((rt=$[Et+2])==null?void 0:rt[mt])>=0&&u.push([xt,$[Et+2][mt],"bend"])}},y=e.chest-t.chest,M=Oi((y+4)/31),S=n?ve(e.chest,e.hem)-t.chest:y,w=M*(1-Zt((S-(n?35:28))/22)),A=br(i),T=A.softness,R=Zt((S+3)/23)*Zt((e.length-s-42)/18)*(1-Zt((Ze(e.chest-e.hem)-15)/57)),x=T*R,v=n?0:T*(.33+.67*R)*Zt((e.length-e.band-32)/27),b=Yt(13.9,e.chest*.133,t.section(-19)[1]+1.68),D=Yt(t.shoulder+2.6,ve(e.shoulder*.5,t.shoulder+10)),C=Yt(0,e.shoulder*.5-D),U=3.9+Yt(-1.5,(e.shoulder*.5-t.shoulder-4)*.38)+.22*C,B=Yt(U+8,24.4,ve(e.length*.43,24+(e.chest-120)*.106,n?U+e.sleeve*.82:1/0)),F=Yt(t.arm(.17,1)[3]+.7,ve(b*.72,14.2)),O=t.arm(Oi((B-5)/57),1),G=O[0]-O[3]-.88,V=$=>{const P=t.arm(Oi((-$-5)/57),1);return P[0]-P[3]-.95-1.6*Zt((-$-25)/12)},Z=n?e.band:2.45,it=r?Yt(7.2,.5*e.neck)+Z*.72:Yt(8.75,t.section(0)[0]+1.25),_t=r?Yt(8,.43*e.neck)+Z*.57:Yt(8.4,t.section(0)[1]+1.1);function yt($){const[P,E,N]=t.section($[1]-.38),X=vo($[0]/(P+.61),($[2]-N)/(E+.61));return X<1&&($[0]/=X,$[2]=N+($[2]-N)/X),$}const k=4,J=10,tt=26,H=29;function W($,P){const E=qn($),N=he($),X=_e(G,D,(E+1)*.5)-N*N*2.35;return[P*X,_e(-B,-U,(E+1)*.5),-F*N+.15]}const nt=n?Zt((y-7)/5):0,Q=Zt((y+7)/13)*(1-Zt((y-25)/23)),gt=n?_e(.68,.16,nt):.77,ht=n?_e(1.39,1.06,nt):2.25,pt=9*2.54,Lt=Zt((e.length-s-B-14)/21)*Q*(n?.62:r?1.68:2.05+1.36*Zt(y/pt)),bt=Ni(H+1,$=>Ni(Yr,P=>{const E=ar*P/Yr,N=he(E),X=qn(E),at=P<=24?P-12:36-P,rt=Ze(at),Et=P<=24?1:-1;if($>k&&$<J&&rt<5)return-1;const mt=r?.37-5.95*Yt(0,X)**1.5-1.7*ve(0,X)**2:1.15-Yt(0,X)*6.1+ve(X,0)*.22,xt=[N*it,mt,X*_t-.15];r&&yt(xt);let j,Y=.01,ft=1,dt=0;function Mt(st){const Tt=(st-k)/(J-k);if(rt<=5){const ut=rt===5?Math.sign(at)*(5+st-k):st===k?at:at>=0?16-at:-16-at;return W(ut*ar/or,Et)}const[At,Ft,z]=W(Math.sign(at)*(5+st-k)*ar/or,Et),St=(12-rt)/7,et=b*(.84+.16*Zt(Tt))+.4;return[At*he(St*1.11)/he(1.11),_e(_e(-10.4,-B,Tt),Ft,St*St),_e(X>0?et:-et+.9,z,St*St)]}if($<=k){const st=$/k,Tt=Mt(k);if(j=xt.map((At,Ft)=>_e(At,Tt[Ft],st)),j[1]+=he(st*Kn)*(r?.79+.23*Ze(N):1.25+Ze(N)*.6),j[2]+=he(st*Kn)*X*2,$>0){const At=Ft=>{const z=Ze(Ft[0])/t.shoulder;return .89-1.8*Yt(0,z-.48)-.087*Ft[2]**2-12*Yt(0,z-1.09)};j[1]=Yt(j[1],At(j)),!r&&$===k-1&&X<0&&rt>=5&&(j[1]=Yt(j[1],At(Tt)+1.56))}Y=$===0?1:$===1?.58:$===2?.24:$===3?.14:.07,ft=.76+.24*st}else if($<=J)j=Mt($),Y=.035,ft=1-.21*sr(Ze(N),5);else{const st=ve(1,($-J)/(tt-J)),Tt=Yt(0,($-tt)/(H-tt)),At=_e(e.chest,e.hem,Zt((st-.1)/.86)),Ft=1-.026*he(st*Kn)+.007*he(st*Kn*3),z=Zt((st-.77+Tt*.13)/.31),St=n?Ft:Ft*(1-.128*z),et=At*.182*St,ut=At*.133*St,Ct=(.17+.95*M)*T*(.44*he(5*E+1.2*st)+.31*qn(7*E-.5+2.5*st)+.14*he(9*E+3.3*st)),Vt=.38*he(E*3+st*10+.76*he(E*3))+.29*he(E*2-st*14),Jt=n?.18:.76,se=(st+.61*Ze(N)-.72+.024*N)*7.4,$t=w*T*N*N*(1-se*se)*Math.exp(-.61*se*se),me=N+(.044+.14*A.skew)*he(4.4*st+X)+.032*X,Ee=x*Zt((st-.03)/.56)*(.89*li((me-.58+.13*st)/(.203*A.spacing))+1.07*li((me+.41+.22*st)/(.218*A.spacing))-.38*li((me-.05)/.19)),Re=st-.84+.086*N+.113*N*N+.044*X,pn=v*(.65+.38*N*N)*li(Re/(.113*Yt(1,A.spacing))),De=1-Jt*Zt((st-.82+Tt*.08)/.23),Fe=(Ct*(1.05-.25*st-R*(.34-.03*st))+Vt*(.24+.72*st*st-R*(.07+.17*st*st))*T+(.74+.38*R)*$t+Ee*(.67+.33*X*X)+pn)*De,qe=_e(-B,-e.length+s+Lt,st)-Tt*s,Te=(.15*qn(2*E)+.42*he(3*E+.8)+.23*he(6*E+st*4))*(1-.63*Tt)+(.51-1.02*X*X+.26*N)*st*(n?x:.84*v),[Le,nn]=t.section(qe),Ve=ve(Yt(Le+.37,et+Fe),V(qe)+.13*Fe),mn=Yt(0,et+Fe-Ve),gn=[Ve*N,qe+Te,.32+(Yt(nn+.37,ut+Fe)+mn*(.18+.2*he(E*2)**2))*X],_n=Mt(J);j=gn.map((Ne,rn)=>_e(_n[rn],Ne,rn===1?ve(1,st*5):Zt(st*4.5))),Y=.009+Tt*.026,ft=1-.17*sr(Ze(N),4)*(1-st)+.02*qn(4*E),$>=tt&&(ft=$===tt?n?.87:.7:n?.97:.87,dt=n?0:1)}if($>k&&$<22&&Q>0){const[st,Tt,At]=t.section(j[1]),Ft=Tt*Math.sqrt(Yt(0,1-(j[0]/(st+.54))**2))+.56,z=Yt(0,Math.sign(X)*(j[2]-At)-Ft),St=Zt(($-k)/5)*Zt((rt-5+Yt(0,$-J))/2),et=(X>0?gt:ht)*Q;j[2]-=X*St*Zt((22-$)/7)*ve(et,z*(n?.72:.83))}return g(...j,Y,0,ft,dt)}));l(bt,0,($,P)=>$<4?"shoulder":$<13?"chest":$>=tt&&!n?"band":$>=tt-3?"hem":"length"),_.push({ids:bt[tt],type:n?"seam":"rib",closed:!0},{ids:bt[H],type:"edge",closed:!0});const wt=[];for(const $ of[-1,1]){const P=Ni(or,j=>{const Y=j-5;let ft,dt;return Y<=5?(ft=k,dt=Y):Y<=11?(ft=k+(Y-5),dt=5):Y<=21?(ft=J,dt=16-Y):(ft=J-(Y-21),dt=-5),bt[ft][$===1?12+dt:36-dt]}),E=n?9:18,N=n?11:21,X=[P],at=Yt(0,ve(8,U+e.sleeve-64.7)),rt=U+e.sleeve-(n?1.11:3.2)-.62*at,Et=Yt(n?4.45:.82,B+s+(n?6:12)-rt),mt=Yt(1,ve(2.55,(rt-s-U-12)/Yt(1,B-U-Et))),xt=Yt(6.4,ve(10.8,e.chest*.036+3.7));for(let j=1;j<=N;j++){const Y=ve(1,j/E),ft=Yt(0,(j-E)/(N-E));X.push(Ni(or,dt=>{const Mt=(dt-5)*ar/or,st=qn(Mt),Tt=he(Mt),At=d(P[dt]),Ft=n?_e(At[1],-rt+s-(1-st)*.5*Et,Y)-s*ft:_e(-U,-rt+s,Y)-s*ft-(1-st)*_e((B-U)/2,Et*.5,1-sr(1-Y,mt)),z=Oi((-Ft-5)/57),[St,,et,ut]=t.arm(z,$),Rt=_e(xt,n?e.cuff/Kn+.37:e.cuff*.54+.8,Zt(Y*.96)),Ct=Zt((Y-.76)/.24),Vt=Zt((j-E+2.7)/4.1),Jt=Zt((-Ft-62)/6),se=n?Yt(ut+.71,Rt):_e(Yt(ut+.85,Rt),Yt(ut+.55+Jt*1.1,e.cuff/Kn+.43)+.06*(e.cuff-10),Oi(Vt)),$t=(.28+.18*Y)*he((n?5:12)*Y+2*Mt+.45*he(2*Mt))+.13*he((n?7:16)*Y+3*Mt),me=(Y-.56+.059*st+.038*Tt)*8,Ee=.5-.5*Tt,Re=n?0:.66*Ee*li((me+.34*$)/A.spacing),pn=Zt((U+e.sleeve-50)/14),De=(.59+.16*$*Tt+.035*at)*pn*li((Y-.824+.076*st-.046*Tt-.024*$)/.105),Fe=n?.44*R*Zt((e.sleeve-13)/9)*Tt*Tt*li((st-.26+.24*Y+.13*$)/.43):0,qe=T*((n?.32-.05*R:.88)*(.32*he(3*Mt+Y*4)+.23*qn(5*Mt-3*Y)+$t)+Fe+(Re+De)*Zt((st+1)/.68)),Te=se+(qe*(1-Ct*(n?.55:.85))+.24*he(Kn*Y))*(1-Zt(ft)),Le=Zt((Y-.41)/.4),nn=Zt((.28-st)/1.22)*(1-Le),Ve=_e(Te,ve(Te,ut+.55),nn),mn=Ze(St)+.55+.36*(1-Le)-Jt*1.22,gn=[$*(mn+Ve*st),Ft+(n?.11:.34)*he(3*Mt+Y*9)*(1-ft),et-(Te+.5*nn)*Tt+.16+Jt*.95],_n=1-sr(1-ve(1,Y*2.95),1.8),Ne=gn.map((ot,ct)=>ct===1?_e(At[ct],ot,ve(1,.58+_n)):_e(At[ct],ot,n?Zt(Y*1.23):_n)),rn=V(Ne[1])+1.28*ve(1,j/2)+.75*(1+st),L=Zt((.22-st)/.61)*ve(1,j/1.4);Ne[0]=$*_e(Ze(Ne[0]),Yt(rn,Ze(Ne[0])),L);const q=1-.17*sr(Yt(0,-st),2)*(1-Y*.5);return g(...Ne,.012+.045*Ct,$,q*(j===E?n?.9:.69:j>E?n?.96:.86:1),j>=E&&!n?1:0)}))}for(let j=1;j<=9;j++){const Y=$===1?12+j-5:36-(j-5),ft=[...bt.slice(2,4).map(Tt=>Tt[Y]),...X.slice(0,5).map(Tt=>Tt[j])],dt=Zt((5-Ze(j-5))/4),Mt=ft.map(d);for(let Tt=0;Tt<3;Tt++){const At=Mt.map(z=>z.slice()),Ft=(z,St)=>vo(At[z][0]-At[St][0],At[z][1]-At[St][1],At[z][2]-At[St][2]);for(let z=1;z<ft.length-1;z++){const St=Ft(z,z-1),et=Ft(z,z+1),ut=St/Yt(.001,St+et),Rt=dt*(z===2?.77:z<=3?.59:.31);for(let Ct=0;Ct<3;Ct++)Mt[z][Ct]=_e(At[z][Ct],_e(At[z-1][Ct],At[z+1][Ct],ut),Rt)}}const st=Zt((t.shoulder+8.6-Ze(Mt[2][0]))/3.5);Mt[1][0]+=$*dt*(.19+st*1.26),Mt[1][1]+=.38*dt,Mt[2][0]+=$*dt*st*.75,Mt[2][1]-=dt*st*.5;for(let Tt=3;Tt<=5;Tt++)Mt[Tt][0]+=$*dt*(Tt===3?1.38:Tt===4?1.16:.63);for(let Tt=1;Tt<ft.length-1;Tt++)for(let At=0;At<3;At++)o[3*ft[Tt]+At]=Mt[Tt][At]}l(X,$,j=>j>=E?"cuff":"sleeve"),wt.push(X);for(const[j,Y]of[[0,"seam"],[E,n?"seam":"rib"],[N,"edge"]])_.push({ids:X[j],closed:!0,type:Y})}const vt=[];if(r){const $=Ni(3,P=>Ni(Yr,E=>{const N=1-P/3,[X,at,rt]=d(bt[0][E]),Et=qn(E*ar/Yr),mt=Z*(.75-.5*Yt(0,Et)),xt=X*(1-N*Z*.72/it),j=rt*(1-N*mt/_t),Y=at+N*Z*(.14+.69*Yt(0,Et)**1.25-.15*ve(0,Et));return g(...yt([xt,Y,j]),.81,0,P===0?.93:P===1?1:.91,1)}));vt.push(...$,bt[0]),l(vt,2,P=>n&&P>0?"band":"neck"),_.push({ids:vt[0],type:"edge",closed:!0},{ids:bt[0],type:"rib",closed:!0})}const Pt=r?[]:Nd({d:i,m:e,profile:t,xyzAt:d,paths:_,torso:bt,point:g,grid:l,neckX:it,neckZ:_t,chestZ:b});return{rest:new Float32Array(o),pins:new Float32Array(a),regions:new Int8Array(c),links:u,tri:new Uint16Array(p),fields:h,tone:f,rib:m,torso:bt,sleeves:wt,hood:Pt,paths:_,collar:vt,kind:i.kind||"hoodie"}}const{sin:Yn,cos:cr,min:Bi,max:de,abs:gr,PI:ui}=Math,Me=(i,t,e)=>i+(t-i)*e,ca=i=>de(0,Bi(1,i)),ie=i=>(i=ca(i),i*i*(3-2*i)),lr=(i,t)=>de(i,t)+.35*de(0,1-gr(i-t)/1.4)**2,fi=i=>(1-i*i)*Math.exp(-.5*i*i),ur=(i,t)=>Array.from({length:i},(e,n)=>t(n));function Bd(i,t){const e=t!=null&&t.leg?t:Dd(i.body,i.bodyWaist,i.bodyHip,"pants"),n=i.dims,r=[],s=[],o=[],a=[],c=[],u=[],p=[],h=[],f=[];function m(j,Y,ft,dt,Mt,st=1,Tt=0){const At=s.length;return r.push(j,-Y,ft),s.push(dt),o.push(Mt),h.push(st),f.push(Tt),At}function _(j,Y,ft){var Mt,st;const dt=j[0].length;for(let Tt=0;Tt<j.length;Tt++)for(let At=0;At<dt;At++){const Ft=(At+1)%dt,z=j[Tt][At],St=j[Tt][Ft],et=(Mt=j[Tt+1])==null?void 0:Mt[At],ut=(st=j[Tt+1])==null?void 0:st[Ft];if((!Y||Tt>0)&&a.push([z,St,"stretch"],[z,j[Tt][(At+2)%dt],"bend"]),et!=null){a.push([z,et,"stretch"],[z,ut,"shear"],[St,et,"shear"]),Y<0?c.push(z,St,et,St,ut,et):c.push(z,et,St,St,et,ut);const Rt=ft(Tt,At);u.push(Rt,Rt)}j[Tt+2]&&a.push([z,j[Tt+2][At],"bend"])}}const g=48,d=36,l=3,y=10,M=16,S=29,w=8.35,A=1.78*Math.tanh(de(0,e.waist-n.waist)/30),T=1.53*Math.tanh(de(0,e.hip+5-n.hip)/30),R=de(40,68.8+w-n.rise-.48*de(0,28-n.rise))-A,x=68.8+.82*de(0,n.rise-36.4)-T,v=Bi(x-5.8,de(vr+1.5,R+n.band+5.6)),b=x+n.inseam,D=de(0,b-144),C=b-.82*D,U=1.65*Math.tanh(D/4)*(1-.75*ie((n.opening-40)/20)),B=ie((n.waist-e.waist+4)/12),F=[.88,.96,.83,.91,1.11,1.16,1][i.mat]??1,O=br(i),G=de(.64,Bi(1.36,(1-(i.weight-300)/670)*F*(.45+.55*O.softness))),V=ie((n.hip-e.hip+2)/18),Z=3.65-.62*V,it=Math.tanh(D/4.5)*(1-.45*ie((n.opening-35)/25)),[_t,yt]=is(n.waist,.727),[k,J]=is(n.hip,.763),[tt,H]=e.section(-R),[W,nt]=e.section(-v),Q=de(_t,tt+.43),gt=de(yt,H+.42),ht=de(k,W+.74),pt=de(J,nt+.73),I=ur(M+1,j=>ur(g,Y=>{const ft=Y<=g/2?1:-1,Mt=((Y<=g/2?Y:g-Y)-12)/12,st=j<=l?0:ie((j-l)/(y-l)),Tt=ca((j-y)/(M-y)),At=ie(Tt),Ft=Mt*ui*(.5+.22*At),z=cr(Ft),St=-Yn(Ft),et=j<=l?R+n.band*j/l:j<=y?Me(R+n.band,v,(j-l)/(y-l)):Me(v,x,Tt)-(Mt<0?Z:3.65)*At*Mt*Mt,ut=ie((et-R-.32*n.band)/(v-R-.32*n.band)),Rt=Me(Q,ht,ut),Ct=Me(gt,pt,ut),[Vt,Jt,se]=e.section(-et),[$t,me,Ee,Re]=e.leg(et),pn=de($t+Ee+.78,n.thigh*.304),De=ui*(.5+.22*At),Fe=Me(lr(Rt,Vt+.64),pn,At)*(z-cr(De))/(1-cr(De)),qe=Me(lr(Ct,Jt+.63),de(n.thigh*.173,Re+1),At),Te=gr(Mt),Le=Mt<0,nn=ie((j-l+.5)/3)*(1-ie((Tt-.12)/.88)),Ve=fi((Te-.61+ft*.026+.074*st-.025*Tt)/.126),mn=B*.62*(1-st)*ie((j-1)/3)*Yn(8*Ft+.28*ft),gn=nn*(.4+.77*V)*(Le?1:.52)*Ve,_n=fi((Tt+.66*Te-.91+.046*ft)/.24)*Yn(ui*Te)*st,Ne=G*(mn+gn+_n*(Le?.47:.37)*(.38+.62*V)),rn=Le?Mt*Mt*(At*(1.5+.7*V)-.75*st*(1-At)):0,L=1-(j===l?.21:0)-.06*(1-st)-.12*At*Mt**4;return m(ft*de(0,Fe+Ne*z*(1-Mt*Mt)),et+.06*st*Yn(Ft*4),Me(se,me,At)+(qe+Ne+rn)*St,j===0?1:j<=l?.54:j<6?.11:.028,3,L,j<=l?1:0)}));_(I,0,(j,Y)=>j<l?"band":j<l+3?"waist":j>M-4||Y===0||Y===g-1?"rise":"hip");const Lt=(j,Y="seam",ft=!1)=>p.push({ids:j,type:Y,closed:ft});Lt(I[0],"edge",!0),Lt(I[l],"rib",!0);for(const j of[0,24])Lt(I.slice(l).map(Y=>Y[j]));const bt=I[M][24],wt=I[M][0],vt=[bt,...ur(d-25,j=>{const Y=(j+1)/(d-24),ft=Me(r[bt*3+2],r[wt*3+2],Y);return m(0,x-(Y>.5?Z:3.65)*(1-2*Y)**2,ft,.085,3,.74)}),wt];for(let j=1;j<vt.length;j++)a.push([vt[j-1],vt[j],"seam"]),j>1&&a.push([vt[j-2],vt[j],"bend"]);const[Pt]=e.leg(101),[$]=e.leg(136),P=j=>{const[,,Y,ft]=e.leg(j);return ui*(3*(Y+ft)-Math.sqrt((3*Y+ft)*(Y+3*ft)))},E=n.thigh-P(74),X=Me(n.knee,n.opening,.25)-P(114),at=.25*ie((E-3)/3)+.09*ie((E-6)/4),rt=.57*ie((X-3.5)/4)+1.28*ie((X-7.5)/5),Et=j=>-at*ie((j-69)/10)*ie((102-j)/10)+rt*ie((j-102)/12)*ie((144-j)/13)*ie((C-j)/9),mt=[];for(const j of[-1,1]){const Y=[...ur(25,dt=>I[M][(g+j*dt)%g]),...vt.slice(1,-1)],ft=[Y];for(let dt=1;dt<=S;dt++){const Mt=dt/S,st=ie((Mt-.05)/.37),Tt=dt<=13?Me(n.thigh,n.knee,ie(dt/13)+.107*Yn(ui*dt/13)**2):Me(n.knee,n.opening,(dt-13)/(S-13));ft.push(ur(d,ut=>{const Rt=(ut-12)*ui*2/d,Ct=cr(Rt),Vt=-Yn(Rt),Jt=j*.34,se=Bi(104,Me(x,C,.55)),$t=dt<=13?Me(x,se,dt/13):dt<S?Me(se,C-1.95,(dt-13)/(S-14)):C,me=Y[ut]*3,Ee=ie(dt/5),Re=$t+(-r[me+1]-x)*(1-Ee)+(.11*Yn(3*Rt+j)+.04*cr(7*Rt))*Mt-U*ie((Mt-.8)/.2)*de(0,Vt)**2,[pn,De,Fe,qe]=e.leg(Re),Te=ca((Tt-2*ui*(Fe+qe)*.5+2)/18),Le=lr(Fe+.72,Tt*.151),nn=lr(qe+.74,Tt*.166),Ve=st*Te*.72,mn=Me(pn,Me(Pt,$,ie((Re-92)/52)),Ve),gn=Me(De,.62-.86*ie((Re-93)/42),Ve*(1-ie((Re-136)/10))),_n=lr(mn,Le+.86+.32*st),Ne=Ct+.11*Yn(5*Mt+Jt)+j*.055,rn=ie((Mt-.02)/.27)*gr(Vt)**20,L=fi((Ne-.49)/.29)-.64*fi((Ne+.48)/.32),q=(.35+.77*Te)*L*(.54+.46*gr(Vt))*(1-.42*st*(1-Te)),ot=(Re-104+Ct*4.6+j*1.8)/4.85,ct=(.33+.54*(1-Te))*(.56+.44*de(0,-Vt))*fi(ot),K=fi((Mt-.14-.045*Ct+j*.021)/.071)*(.34+.45*Te)*gr(Vt),Dt=de(0,Vt),It=fi((C-Re-8.7+3.95*Ct-j*1.3)/3.65),Bt=it*(.73+.9*Dt)*It*ie((Mt-.62)/.17),Nt=G*(.33*rn+q+K+ct+Bt),kt=de(.68,_n+(Le+Nt)*Ct),Wt=gn+Et(Re)+(nn+Nt)*Vt,Ot=1-(1-Bi(1,dt/6))**2,Kt=(1-.2*de(0,-Ct)**3)*(1-(dt===S-1?.14:0))*(1+.047*rn);return m(Me(r[me],j*kt,Ot),Re,Me(r[me+2],Wt,Ot),.009+.046*(1-Ee),4*j,Kt)}));const At=ft[dt];let Ft=0,z=0,St=0;for(let ut=0;ut<d;ut++){const Rt=At[ut]*3,Ct=At[(ut+1)%d]*3;z+=r[Rt],St+=r[Rt+2],Ft+=Math.hypot(r[Rt]-r[Ct],r[Rt+2]-r[Ct+2])}const et=ie(dt/3)*ie((S-dt)/3)*Bi(.084,de(0,1-Tt/Ft));for(const ut of At){const Rt=3*ut;r[Rt]+=et*(z/d-r[Rt]),r[Rt+2]+=et*(St/d-r[Rt+2])}}_(ft,j,dt=>dt<6?"thigh":dt===6||dt===7?"inseam":dt<17?"knee":dt<S-4?"inseam":"opening"),Lt(ft[S-1],"seam",!0),Lt(ft[S],"edge",!0),Lt([...I.slice(l).map(dt=>dt[j>0?12:36]),...ft.slice(1).map(dt=>dt[12])]),Lt(ft.map(dt=>dt[30])),mt.push(ft)}const xt={band:I[2][0],waist:I[0][3],hip:I[10][5],rise:I[14][0],thigh:mt[1][4][3],knee:mt[1][13][3],inseam:mt[1][20][34],opening:mt[1][S][3]};return{kind:"pants",rest:new Float32Array(r),pins:new Float32Array(s),regions:new Int8Array(o),links:a,tri:new Uint16Array(c),fields:u,tone:h,rib:f,seat:I,legs:mt,paths:p,anchors:xt,sleeves:[],torso:I,hood:[]}}function Pp(i,t){return i.kind==="pants"?Bd(i,t):Od(i,t)}function zd(i,t){const e=Uint32Array.from({length:t},(_,g)=>g),n=Math.max(0,2*t-1),r=new Float64Array(6*n),s=new Int32Array(n),o=new Int32Array(n),a=new Int32Array(n);let c=0;const u=(_,g)=>i[_*6+g]+i[_*6+g+3];function p(_,g,d,l){let y=_,M=g-1;for(;y<M;){const S=u(e[y+M>>>1],l);let w=y,A=M;for(;w<=A;){for(;u(e[w],l)<S;)w++;for(;u(e[A],l)>S;)A--;if(w<=A){const T=e[w];e[w++]=e[A],e[A--]=T}}if(d<=A)M=A;else if(d>=w)y=w;else break}}function h(_,g){const d=c++;if(g-_===1)a[d]=o[d]=e[_];else{o[d]=-1;let l=0,y=-1;for(let S=0;S<3;S++){let w=1/0,A=-1/0;for(let T=_;T<g;T++){const R=u(e[T],S);w=Math.min(w,R),A=Math.max(A,R)}A-w>y&&(l=S,y=A-w)}const M=_+g>>>1;p(_,g,M,l),h(_,M),h(M,g),a[d]=Math.min(a[d+1],a[s[d+1]])}s[d]=c}function f(){!c&&t&&h(0,t);for(let _=c-1;_>=0;_--){const g=_*6,d=o[_];if(d>=0)for(let l=0;l<6;l++)r[g+l]=i[d*6+l];else{const l=g+6,y=s[_+1]*6;for(let M=0;M<3;M++)r[g+M]=Math.min(r[l+M],r[y+M]),r[g+3+M]=Math.max(r[l+3+M],r[y+3+M])}}}function m(_,g,d,l,y=t,M=0){const S=_[g],w=_[g+1],A=_[g+2],T=_[g+3]+M,R=_[g+4]+M,x=_[g+5]+M;for(let v=0;v<c;){const b=6*v;if(a[v]>=y||r[b]>T||r[b+1]>R||r[b+2]>x||r[b+3]+M<S||r[b+4]+M<w||r[b+5]+M<A){v=s[v];continue}const D=o[v++];if(D>=0&&l(d,D)===!1)return!1}return!0}return{refit:f,visit:m}}const{abs:Ht,min:Vi,max:Ln,sqrt:Gd}=Math;function Zn(i,t,e,n,r,s=!1){const o=3*e,a=3*n,c=3*r,u=t[o]-t[a],p=t[o+1]-t[a+1],h=t[o+2]-t[a+2],f=t[c]-t[a],m=t[c+1]-t[a+1],_=t[c+2]-t[a+2],g=i[o]-i[a]-u,d=i[o+1]-i[a+1]-p,l=i[o+2]-i[a+2]-h,y=i[c]-i[a]-f,M=i[c+1]-i[a+1]-m,S=i[c+2]-i[a+2]-_,w=p*_-h*m,A=h*f-u*_,T=u*m-p*f,R=d*_-l*m+p*S-h*M,x=l*f-g*_+h*y-u*S,v=g*m-d*f+u*M-p*y,b=d*S-l*M,D=l*y-g*S,C=g*M-d*y,U=Ln(Ht(w),Ht(R),Ht(b)),B=Ln(Ht(A),Ht(x),Ht(D)),F=Ln(Ht(T),Ht(v),Ht(C)),O=Ln(U,B,F);function G(W){if(!(W>0&&W<=1.000000001))return 2;const nt=u+g*W,Q=p+d*W,gt=h+l*W,ht=f+y*W,pt=m+M*W,I=_+S*W,Lt=ht*ht+pt*pt+I*I,bt=128*Number.EPSILON*Ln(1,Ht(t[o]),Ht(t[o+1]),Ht(t[o+2]),Ht(u),Ht(p),Ht(h),Ht(f),Ht(m),Ht(_),W*Ht(g),W*Ht(d),W*Ht(l),W*Ht(y),W*Ht(M),W*Ht(S));if(Lt<=bt*bt)return s||nt*nt+Q*Q+gt*gt<=bt*bt?Vi(1,W):2;const wt=(nt*ht+Q*pt+gt*I)/Lt;return!s&&(wt<-1e-8||wt>1.00000001)?2:(nt-wt*ht)**2+(Q-wt*pt)**2+(gt-wt*I)**2<=(bt*(1+Ht(wt)))**2?Vi(1,W):2}const V=Ln(Ht(u),Ht(p),Ht(h),Ht(f),Ht(m),Ht(_),Ht(g),Ht(d),Ht(l),Ht(y),Ht(M),Ht(S)),Z=64*Number.EPSILON*V*Ln(V,Ht(t[o]),Ht(t[o+1]),Ht(t[o+2]),Ht(i[o]),Ht(i[o+1]),Ht(i[o+2]));if(O===0||!s&&O<=Z){let W=function(Q,gt,ht,pt,I,Lt){const bt=pt*pt+I*I+Lt*Lt;return bt?G(-(Q*pt+gt*I+ht*Lt)/bt):2};if(s)return 2;const nt=Vi(W(u,p,h,g,d,l),W(u-f,p-m,h-_,g-y,d-M,l-S));if(O===0||nt<=1)return nt}const it=O===U?b:O===B?D:C,_t=O===U?R:O===B?x:v,yt=O===U?w:O===B?A:T;if(Ht(yt)>Ht(it)+Ht(_t)+O*1e-10)return 2;if(Ht(it)<1e-13*O)return Ht(_t)<1e-13*O?2:G(-yt/_t);const k=_t*_t-4*it*yt,J=Ht(k)<=Ln(1e-13*O,8*Z)*O;if(k<0&&!J)return 2;const tt=-.5*(_t+(_t<0?-1:1)*Gd(Ln(0,k))),H=Vi(G(tt/it),G(yt/tt));return J&&H>1?G(-_t/(2*it)):H}function xo(i,t,e,n,r,s,o){return o?Vi(Zn(i,t,e,r,s),Zn(i,t,n,r,s),Zn(i,t,r,e,n),Zn(i,t,s,e,n)):Vi(Zn(i,t,e,n,r),Zn(i,t,e,r,s),Zn(i,t,e,s,n))}const{abs:zt,min:fr,max:ln,sqrt:hr}=Math;function $n(i,t,e,n,r,s,o,a,c){return i*(r*c-s*a)-t*(n*c-s*o)+e*(n*a-r*o)}function Mo(i,t,e,n,r,s,o,a,c,u,p,h,f,m){let _,g;if(zt(u)>=zt(p)&&zt(u)>=zt(h)){if(u===0)return!1;_=(t*c-e*a)/u,g=(r*e-s*t)/u}else zt(p)>=zt(h)?(_=(e*o-i*c)/p,g=(s*i-n*e)/p):(_=(i*a-t*o)/h,g=(n*t-r*i)/h);if(!(g>=-1e-7&&g<=1.0000001))return!1;if(f){if(!(_<=1e-7&&_>=-1.0000001))return!1;m[0]=1+_,m[1]=-_,m[2]=g-1,m[3]=-g}else{if(!(_>=-1e-7&&_+g<=1.0000001))return!1;m[0]=1,m[1]=_+g-1,m[2]=-_,m[3]=-g}return!0}function Vd(i){const t=new Int32Array(4),e=new Float64Array(4),n=new Float64Array(4);function r(o,a,c,u,p,h,f,m,_,g,d){t[0]=c,t[1]=u,t[2]=p,t[3]=h;const l=d/hr(m*m+_*_+g*g);m*=l,_*=l,g*=l;let y=0,M=0;for(let w=0;w<4;w++){const A=t[w],T=3*A,R=e[w];y+=R*R*a[A],M+=R*(o[T]*m+o[T+1]*_+o[T+2]*g)}if(y<1e-10||M>=f)return!1;let S=0;for(let w=0;w<4;w++)S=ln(S,zt(e[w])*a[t[w]]);S>4*y&&(y=S/4);for(let w=0;w<4;w++){const A=t[w],T=3*A,R=a[A]*e[w]*(f-M)/y;o[T]+=m*R,o[T+1]+=_*R,o[T+2]+=g*R}return!0}function s(o,a,c,u,p,h,f,m,_,g=!1){s.initial=!1;const d=3*u,l=3*p,y=3*h,M=3*f,S=m?y:l,w=m?l:y,A=m?d:l,T=a[d]-a[S],R=a[d+1]-a[S+1],x=a[d+2]-a[S+2],v=a[w]-a[A],b=a[w+1]-a[A+1],D=a[w+2]-a[A+2],C=a[M]-a[S],U=a[M+1]-a[S+1],B=a[M+2]-a[S+2],F=o[d]-o[S]-T,O=o[d+1]-o[S+1]-R,G=o[d+2]-o[S+2]-x,V=o[w]-o[A]-v,Z=o[w+1]-o[A+1]-b,it=o[w+2]-o[A+2]-D,_t=o[M]-o[S]-C,yt=o[M+1]-o[S+1]-U,k=o[M+2]-o[S+2]-B,J=$n(T,R,x,v,b,D,C,U,B),tt=$n(F,O,G,v,b,D,C,U,B)+$n(T,R,x,V,Z,it,C,U,B)+$n(T,R,x,v,b,D,_t,yt,k),H=$n(F,O,G,V,Z,it,C,U,B)+$n(F,O,G,v,b,D,_t,yt,k)+$n(T,R,x,V,Z,it,_t,yt,k),W=$n(F,O,G,V,Z,it,_t,yt,k),nt=ln(zt(T),zt(R),zt(x),zt(v),zt(b),zt(D),zt(C),zt(U),zt(B),zt(F),zt(O),zt(G),zt(V),zt(Z),zt(it),zt(_t),zt(yt),zt(k),1e-8),Q=ln(nt,zt(a[d]),zt(a[d+1]),zt(a[d+2]),zt(o[d]),zt(o[d+1]),zt(o[d+2])),gt=ln(1e-17,96*Number.EPSILON*Q*nt*nt);if(zt(J)>zt(tt)+zt(H)+zt(W)+gt)return!1;if((g||i)&&zt(J)<=gt){const vt=b*B-D*U,Pt=D*C-v*B,$=v*U-b*C;if(zt(J)<=ln(zt(vt),zt(Pt),zt($))*32*Number.EPSILON*Q&&(s.initial=Mo(T,R,x,v,b,D,C,U,B,vt,Pt,$,m,e)),s.initial&&i){const P=i(a,u,p,h,f,vt,Pt,$,m),E=zt(tt)>gt?tt:zt(H)>gt?H:W;if(P*E<0){if(g)return 0;if(r(o,c,u,p,h,f,_,vt,Pt,$,P))return!0}}}let ht=2;if(ln(zt(J),zt(tt),zt(H),zt(W))<=gt&&(ht=xo(o,a,u,p,h,f,m),!(J||tt||H||W)&&ht>1))return!1;let pt=1;n[0]=0;const I=H*H-3*W*tt;if(W===0){if(H!==0){const vt=-tt/(2*H);vt>0&&vt<1&&(n[pt++]=vt)}}else if(I>0){const vt=-H-(H<0?-1:1)*hr(I),Pt=vt/(3*W),$=tt/vt;fr(Pt,$)>0&&fr(Pt,$)<1&&(n[pt++]=fr(Pt,$)),ln(Pt,$)>0&&ln(Pt,$)<1&&(n[pt++]=ln(Pt,$))}n[pt++]=1;let Lt=J;for(let vt=1;vt<pt;vt++){let Pt=n[vt-1],$=n[vt];const P=Lt;if(Lt=((W*$+H)*$+tt)*$+J,zt(Lt)<=16*Number.EPSILON*(((zt(W)*$+zt(H))*$+zt(tt))*$+zt(J))&&(Lt=0),P===0)continue;const E=P>0&&Lt>0||P<0&&Lt<0;if(E&&(vt===pt-1||zt(Lt)>gt||ln(zt(J),zt(tt),zt(H),zt(W))<=gt))continue;let N=P,X=E?0:Lt;for(let z=0;X!==0&&z<(g?36:25);z++){const St=(Pt+$)*.5,et=((W*St+H)*St+tt)*St+J;if(et===0){Pt=$=St;break}et>0==P>0?(Pt=St,N=et):($=St,X=et)}const at=Pt+($-Pt)*(N/(N-X));if(!(at>0&&at<=1))continue;if(at>=ht)break;const rt=T+at*F,Et=R+at*O,mt=x+at*G,xt=v+at*V,j=b+at*Z,Y=D+at*it,ft=C+at*_t,dt=U+at*yt,Mt=B+at*k;let st=j*Mt-Y*dt,Tt=Y*ft-xt*Mt,At=xt*dt-j*ft;const Ft=st*st+Tt*Tt+At*At;if(!Ft){m&&(ht=fr(ht,xo(o,a,u,p,h,f,!0)));continue}if(!(E&&zt(rt*st+Et*Tt+mt*At)>fr(1e-8,32*Number.EPSILON*Q)*hr(Ft))&&Mo(rt,Et,mt,xt,j,Y,ft,dt,Mt,st,Tt,At,m,e)&&!(m&&Ft<1e-18*(xt*xt+j*j+Y*Y)*(ft*ft+dt*dt+Mt*Mt)&&ln(zt(Et*Y-mt*j),zt(mt*xt-rt*Y),zt(rt*j-Et*xt))>1.000001*hr(Ft)+128*Number.EPSILON*Q*hr(xt*xt+j*j+Y*Y))){if(g)return at;if(r(o,c,u,p,h,f,_,st,Tt,At,P<0?-1:1))return!0}}if(ht>1)return!1;if(g)return ht;const bt=ht*.975;let wt=!1;for(const vt of[u,p,h,f])if(c[vt])for(let Pt=3*vt;Pt<3*vt+3;Pt++)o[Pt]!==a[Pt]&&(wt=!0),o[Pt]=a[Pt]+(o[Pt]-a[Pt])*bt;return wt}return s}const{min:nc,max:So,abs:Ys}=Math;function Hd(i,t){const e=new Int32Array(t).fill(-1),n=new Int32Array(i.length);for(let r=0;r<i.length;r++){const s=i[r];n[r]=e[s],e[s]=r}return function(s,o,a,c,u,p,h,f,m){let _=0,g=0;const d=1e-9*So(Ys(p),Ys(h),Ys(f));for(let l=0;l<=+m;l++){const y=l?c:o,M=l?u:a,S=3*y;for(let w=e[y];w!==-1;w=n[w]){const A=w%3,T=i[w+(A===2?-2:1)],R=i[w+(A===0?2:-1)];if(!(m&&T!==M&&R!==M))for(let x=0;x<(m?1:2);x++){const v=3*(x||m&&T===M?R:T),b=((s[v]-s[S])*p+(s[v+1]-s[S+1])*h+(s[v+2]-s[S+2])*f)*(l?-1:1);_=nc(_,b),g=So(g,b)}}}return+(g>d)-+(_<-d)}}function kd(i,t,e,n,r){const s=3*e,o=3*n,a=3*r,c=t[o]-t[s],u=t[o+1]-t[s+1],p=t[o+2]-t[s+2],h=t[a]-t[s],f=t[a+1]-t[s+1],m=t[a+2]-t[s+2],_=u*m-p*f,g=p*h-c*m,d=c*f-u*h,l=i[o]-i[s],y=i[o+1]-i[s+1],M=i[o+2]-i[s+2],S=i[a]-i[s],w=i[a+1]-i[s+1],A=i[a+2]-i[s+2],T=_*(u*A-p*w+y*m-M*f)+g*(p*S-c*A+M*h-l*m)+d*(c*w-u*S+l*f-y*h),R=_*(y*A-M*w)+g*(M*S-l*A)+d*(l*w-y*S);return T>0&&R>0?2:Zn(i,t,e,n,r,!0)}function Wd(i){const t=i.length,e=new Int32Array(t),n=new Float64Array(t),r=new Float64Array(4*t);function s(p){for(;e[p]!==p;)e[p]=e[e[p]],p=e[p];return p}function o(){e.fill(-1)}function a(p){return e[p]<0&&(e[p]=p,n[p]=1),s(p)}function c(p,h,f,m,_){const g=a(p),d=a(h),l=a(f),y=a(m);e[d]=e[l]=e[y]=g,n[g]=nc(_,n[g],n[d],n[l],n[y])}function u(p,h,f){r.fill(0);for(let m=0;m<t;m++)if(e[m]>=0){const _=s(m)*4,g=3*m;if(i[m]){if(r[_+3]>=0){const d=1/i[m];for(let l=0;l<3;l++)r[_+l]+=(p[g+l]-h[g+l])*d;r[_+3]+=d}}else{for(let d=0;d<3;d++)r[_+d]=p[g+d]-h[g+d];r[_+3]=-1}}for(let m=0;m<t;m++)if(e[m]>=0&&i[m]){const _=s(m),g=4*_,d=3*m,l=f>=5?0:n[_]*.93,y=r[g+3]<0?1:f>=7?0:1/r[g+3];for(let M=0;M<3;M++){const S=p[d+M]-h[d+M];p[d+M]=h[d+M]+l*S+(1-l)*r[g+M]*y}}}return{clear:o,limit:c,apply:u}}const{min:Ce,max:pe,sqrt:$s,abs:$r}=Math;function la(i,t){if(i[2]!=="seam")return!1;const e=3*i[0],n=3*i[1];return(i[3]??(t?Math.hypot(t[e]-t[n],t[e+1]-t[n+1],t[e+2]-t[n+2]):1/0))<1e-5}function Xd(i,t){var e,n,r;if(((e=i.tri)==null?void 0:e.length)!==((n=t.tri)==null?void 0:n.length))return!1;if(!((r=i.tri)!=null&&r.length))return!0;if(i.tri!==t.tri){for(let s=0;s<i.tri.length;s++)if(i.tri[s]!==t.tri[s])return!1}if(i.links.length!==t.links.length)return!1;for(let s=0;s<i.links.length;s++){const o=i.links[s],a=t.links[s];if(!(o[2]!=="seam"&&a[2]!=="seam")&&(la(o,i.rest)!==la(a,t.rest)||o[0]!==a[0]||o[1]!==a[1]))return!1}return!0}function qd(i,t){const e=i.tri;if(e.length%3)throw new RangeError("Incomplete triangle");const n=[],r=[],s=[],o=new Set,a=Int32Array.from({length:t},(h,f)=>f);function c(h){for(;a[h]!==h;)a[h]=a[a[h]],h=a[h];return h}for(const h of i.links)la(h,i.rest)&&(a[c(h[0])]=c(h[1]));for(let h=0;h<t;h++)a[h]=c(h);const u=new Uint8Array(t),p=[];for(let h=0;h<e.length;){const f=h;if(h+5<e.length){let g=0;for(let d=3;d<6;d++)g+=+(e[h+d]===e[h]||e[h+d]===e[h+1]||e[h+d]===e[h+2]);g===2&&(h+=3)}h+=3;const m=r.length,_=s.length;for(let g=f;g<h;g+=3)for(let d=0;d<3;d++){const l=e[g+d],y=e[g+(d+1)%3];if(!(Number.isInteger(l)&&l>=0&&l<t))throw new RangeError("Invalid triangle index");u[l]||(u[l]=1,r.push(l));const M=Ce(l,y)*t+pe(l,y);o.has(M)||(o.add(M),s.push(l,y)),n.push(l)}p.push(f,h,m,r.length,_,s.length)}for(let h=0;h<t;h++)u[h]||(p.push(e.length,e.length,r.length,r.length+1,s.length,s.length),r.push(h));return{faces:Int32Array.from(n),points:Int32Array.from(r),edges:Int32Array.from(s),tiles:Int32Array.from(p),group:a}}function Kr(i){let t=new Int32Array(i),e=0;return{clear(){e=0},add(n,r,s,o){if(e+4>t.length){const a=new Int32Array(t.length*2);a.set(t),t=a}t[e++]=n,t[e++]=r,t[e++]=s,t[e++]=o},get size(){return e},get ids(){return t}}}function Yd(i,t){const{tiles:e,points:n,edges:r,faces:s,group:o}=qd(i,t),a=new Float64Array(6*t),c=new Float64Array(3*r.length),u=new Float64Array(e.length),p=zd(u,e.length/6),h=[Kr(4*t),Kr(16*t)],f=[Kr(2*t),Kr(8*t)],m=new Uint8Array(t),_=new Uint8Array(e.length/6),g=a.slice();let d,l,y=!1,M=!1,S=0;function w(R,x){for(let v=e[R+2];v<e[R+3];v++){const b=n[v],D=6*b,C=o[b],U=a[D]-S,B=a[D+1]-S,F=a[D+2]-S,O=a[D+3]+S,G=a[D+4]+S,V=a[D+5]+S;for(let Z=e[x];Z<e[x+1];Z+=3){const it=s[Z],_t=s[Z+1],yt=s[Z+2];if(C===o[it]||C===o[_t]||C===o[yt])continue;const k=6*it,J=6*_t,tt=6*yt;O<Ce(a[k],a[J],a[tt])||U>pe(a[k+3],a[J+3],a[tt+3])||G<Ce(a[k+1],a[J+1],a[tt+1])||B>pe(a[k+4],a[J+4],a[tt+4])||V<Ce(a[k+2],a[J+2],a[tt+2])||F>pe(a[k+5],a[J+5],a[tt+5])||d.add(b,it,_t,yt)}}}function A(R,x){if(y&&R<x&&_[x])return;const v=R*6,b=x*6;w(v,b),v!==b&&w(b,v);for(let D=e[v+4];D<e[v+5];D+=2){const C=r[D],U=r[D+1],B=3*D,F=o[C],O=o[U],G=c[B]-S,V=c[B+1]-S,Z=c[B+2]-S,it=c[B+3]+S,_t=c[B+4]+S,yt=c[B+5]+S;for(let k=e[b+4];k<(v===b?D:e[b+5]);k+=2){const J=3*k;if(c[J]>it||c[J+3]<G||c[J+1]>_t||c[J+4]<V||c[J+2]>yt||c[J+5]<Z)continue;const tt=r[k],H=r[k+1];F===o[tt]||F===o[H]||O===o[tt]||O===o[H]||l.add(C,U,tt,H)}}}function T(R,x,v){const b=(S-v)*.5;if(y){let C=0;for(;C<R.length;C++){const U=C+C-C%3,B=Ce(R[C],x[C]),F=pe(R[C],x[C]);if(B<a[U]-b||F>a[U+3]+b||!m[C/3|0]&&(B<g[U]-b||F>g[U+3]+b))break}if(C===R.length)return!1}if(y=!1,M){let C=0;for(let U=0;U<t;U++){const B=U*3,F=B*2;let O=0;for(;O<3&&!(pe(R[B+O],x[B+O])>g[F+O+3]+b||Ce(R[B+O],x[B+O])<g[F+O]-b);O++);if(m[U]=+(O<3),C+=m[U],C>.21*t)break}if(!C)return!1;y=C<=.21*t}M=!0,y||(S=v+.26);const D=y?f:h;d=D[0],l=D[1],d.clear(),l.clear();for(let C=0;C<R.length;C++){const U=C+C-C%3;a[U]=Ce(R[C],x[C]),a[U+3]=pe(R[C],x[C])}y||g.set(a);for(let C=0;C<r.length;C+=2){const U=6*r[C],B=6*r[C+1],F=3*C;for(let O=0;O<3;O++)c[F+O]=Ce(a[U+O],a[B+O]),c[F+O+3]=pe(a[U+3+O],a[B+3+O])}for(let C=0;C<e.length;C+=6){const U=e[C],B=e[C+1];if(y){let F=U===B?m[n[e[C+2]]]:0;for(let O=U;O<B;O++)F|=m[s[O]];_[C/6]=F}for(let F=0;F<3;F++){let O=1/0,G=-1/0;for(let V=U;V<B;V++){const Z=6*s[V]+F;O=Ce(O,a[Z]),G=pe(G,a[Z+3])}if(U===B){const V=6*n[e[C+2]]+F;O=a[V],G=a[V+3]}u[C+F]=O,u[C+3+F]=G}}p.refit();for(let C=0;C<e.length;C+=6)(!y||_[C/6])&&p.visit(u,C,C/6,A,y?_.length:C/6+1,S);return!0}return{update:T,base:h,extra:f,moved:m,get partial(){return y}}}function ic(){return{candidatePairs:0,faceContacts:0,edgeContacts:0,swept:0,refits:0,limited:0,rejected:0}}function yo(i,t){const e=Yd(i,t.length),n=Vd(Hd(i.tri,t.length)),r=ic(),s=[new Uint8Array(t.length),new Uint8Array(t.length)],o=Wd(t);let a=s[0];function c(){r.candidatePairs=r.faceContacts=r.edgeContacts=r.swept=r.refits=r.limited=r.rejected=0}let u=0;function p(f,m,_,g,d,l,y,M,S,w){const A=d*3,T=l*3,R=y*3,x=M*3,v=S?A:R;let b=!0;for(let D=0;D<3;D++){const C=S?Ce(f[A+D],f[T+D],m[A+D],m[T+D]):Ce(f[A+D],m[A+D]),U=S?pe(f[A+D],f[T+D],m[A+D],m[T+D]):pe(f[A+D],m[A+D]),B=S?Ce(f[R+D],f[x+D],m[R+D],m[x+D]):Ce(f[T+D],f[R+D],f[x+D],m[T+D],m[R+D],m[x+D]),F=S?pe(f[R+D],f[x+D],m[R+D],m[x+D]):pe(f[T+D],f[R+D],f[x+D],m[T+D],m[R+D],m[x+D]);if(C>F+g||B>U+g)return;(C>F||B>U)&&(b=!1)}if(w){if(!b)return;const D=n(f,m,t,d,l,y,M,S,g,!0);if(D===!1||!(t[d]||t[l]||t[y]||t[M]))return;o.limit(d,l,y,M,D),u=pe(u,g),r.limited++}else if(b&&n(f,m,t,d,l,y,M,S,g))r.swept++,u=pe(u,g);else{const D=f[T]-f[v],C=f[T+1]-f[v+1],U=f[T+2]-f[v+2],B=f[x]-f[R],F=f[x+1]-f[R+1],O=f[x+2]-f[R+2],G=f[A]-f[R],V=f[A+1]-f[R+1],Z=f[A+2]-f[R+2],it=D*D+C*C+U*U,_t=B*B+F*F+O*O,yt=D*B+C*F+U*O,k=G*D+V*C+Z*U,J=G*B+V*F+Z*O,tt=it*_t-yt*yt;let H,W,nt,Q;if(S){if(Ce(it,_t)<1e-12)return;let N=tt>1e-12?Ce(1,pe(0,(yt*J-_t*k)/tt)):0;const X=Ce(1,pe(0,(J+N*yt)/_t));N=Ce(1,pe(0,(yt*X-k)/it)),H=1-N,W=N,nt=X-1,Q=-X}else if(tt<1e-12||(W=(J*yt-_t*k)/tt,Q=(k*yt-it*J)/tt,H=1,nt=-1-W-Q,pe(W,nt,Q)>1e-6))return;let gt=f[A]*H+f[T]*W+f[R]*nt+f[x]*Q,ht=f[A+1]*H+f[T+1]*W+f[R+1]*nt+f[x+1]*Q,pt=f[A+2]*H+f[T+2]*W+f[R+2]*nt+f[x+2]*Q;const I=gt*gt+ht*ht+pt*pt;if(I>=g*g)return;const Lt=$s(I);if(Lt<1e-8){gt=m[A]*H+m[T]*W+m[R]*nt+m[x]*Q,ht=m[A+1]*H+m[T+1]*W+m[R+1]*nt+m[x+1]*Q,pt=m[A+2]*H+m[T+2]*W+m[R+2]*nt+m[x+2]*Q;let N=$s(gt*gt+ht*ht+pt*pt);if(N<1e-8&&(gt=C*O-U*F,ht=U*B-D*O,pt=D*F-C*B,N=$s(gt*gt+ht*ht+pt*pt),N<1e-8))return;gt/=N,ht/=N,pt/=N}else gt/=Lt,ht/=Lt,pt/=Lt;const bt=H*H*t[d]+W*W*t[l]+nt*nt*t[y]+Q*Q*t[M];if(bt<1e-9)return;const wt=pe(bt,.25*pe($r(H)*t[d],$r(W)*t[l],$r(nt)*t[y],$r(Q)*t[M])),vt=(g-Lt)/wt,Pt=vt*H*t[d],$=vt*W*t[l],P=vt*nt*t[y],E=vt*Q*t[M];f[A]+=gt*Pt,f[A+1]+=ht*Pt,f[A+2]+=pt*Pt,f[T]+=gt*$,f[T+1]+=ht*$,f[T+2]+=pt*$,f[R]+=gt*P,f[R+1]+=ht*P,f[R+2]+=pt*P,f[x]+=gt*E,f[x+1]+=ht*E,f[x+2]+=pt*E,u=pe(u,g-Lt)}a[d]=a[l]=a[y]=a[M]=1,_[d]=_[l]=_[y]=_[M]=1,S?r.edgeContacts++:r.faceContacts++}function h(f,m,_,g,d){let l=0;for(let y=0;y<18;y++){e.update(f,m,g)&&r.refits++;const{base:M,extra:S,moved:w,partial:A}=e;r.candidatePairs=(M[0].size+M[1].size+(A?S[0].size+S[1].size:0))/4;const T=y>=2?y:0,R=s[1-y%2];a=s[y%2],a.fill(0),o.clear(),u=0;for(let b=0;b<2;b++)for(let D=0;D<=+A;D++){const C=(D?S:M)[b],U=C.ids;for(let B=0;B<C.size;B+=4){const F=U[B],O=U[B+1],G=U[B+2],V=U[B+3];y&&!(R[F]|R[O]|R[G]|R[V])||A&&D!==(w[F]|w[O]|w[G]|w[V])||p(f,m,_,g,F,O,G,V,!!b,T)}}const x=i.tri;let v=!1;for(let b=0;b<x.length;b+=3){const D=x[b],C=x[b+1],U=x[b+2];if(y&&!(R[D]|R[C]|R[U]|a[D]|a[C]|a[U])||!(t[D]||t[C]||t[U]))continue;const B=kd(f,m,D,C,U);B>1||(o.limit(D,C,U,U,B),a[D]=a[C]=a[U]=1,_[D]=_[C]=_[U]=1,r.limited++,v=!0,u=pe(u,g))}if(!u)return l;(T||v)&&o.apply(f,m,y),d&&d(a),l=pe(l,u)}return r.rejected++,f.set(m),!1}return{solve:h,stats:r,reset:c}}const{min:jn,max:_i,sqrt:tn,exp:Ks,imul:Zs,floor:mi}=Math,js=(i,t,e)=>jn(e,_i(t,i)),$d=981,Eo={stretch:0,shear:1,bend:2,seam:3},To=[[.036,.49,3.7,545,10,.27,.54],[.112,1.3,12.9,434,8.1,.18,.43],[.057,.69,6.1,471,12,.38,.64],[.083,1.02,8.7,402,9.2,.31,.55],[.165,1.49,15.6,368,8.5,.24,.32],[.195,1.63,12.5,337,10.6,.34,.52],[.041,.73,6.4,490,9.7,.3,.41]];function bo(i,t){if(!Number.isInteger(t)||t<1||i.rest.length!==3*t||i.pins&&i.pins.length!==t||i.regions&&i.regions.length!==t)throw new RangeError("Cloth vertex layout changed. Rebuild the solver.");for(let e=0;e<3*t;e++)if(!Number.isFinite(i.rest[e]))throw new RangeError("Invalid fit coordinate")}function Ao(i){return{start:new Uint32Array(i),end:new Uint32Array(i),compliance:new Float32Array(i),lambda:new Float32Array(i),current:new Float32Array(i),goal:new Float32Array(i)}}function Js(i,t,e){const n=i[t]-i[e],r=i[t+1]-i[e+1],s=i[t+2]-i[e+2];return tn(n*n+r*r+s*s)}function Qs(i,t,e,n,r){const{start:s,end:o,current:a,compliance:c,lambda:u}=e,p=r?-1:1,h=r?-1:s.length;for(let f=r?s.length-1:0;f!==h;f+=p){const m=s[f],_=o[f],g=i[_]-i[m],d=i[_+1]-i[m+1],l=i[_+2]-i[m+2],y=tn(g*g+d*d+l*l);if(y<1e-7)continue;const M=t[m/3],S=t[_/3],w=c[f]*n,A=(y-a[f]-w*u[f])/(M+S+w);u[f]+=A;const T=M*A/y,R=S*A/y;i[m]+=T*g,i[m+1]+=T*d,i[m+2]+=T*l,i[_]-=R*g,i[_+1]-=R*d,i[_+2]-=R*l}}function Kd(i){const t=1<<Math.ceil(Math.log2(_i(128,4*i))),e=t-1,n=new Int32Array(t),r=new Int32Array(i),s=(o,a,c)=>(Zs(o,73856093)^Zs(a,19349663)^Zs(c,83492791))&e;return function(a,c,u,p,h){n.fill(-1);const f=.5/h,m=h*h;for(let _=0,g=0;_<i;_++,g+=3){const d=a[g],l=a[g+1],y=a[g+2],M=u[_],S=mi(d*f-.5),w=mi(l*f-.5),A=mi(y*f-.5);for(let R=0;R<8;R++){const x=s(S+(R&1),w+(R>>1&1),A+(R>>2));for(let v=n[x];v!==-1;v=r[v]){if(u[v]===M)continue;const b=3*v,D=c[_]+c[v];if(D<1e-7)continue;let C=a[b]-a[g],U=a[b+1]-a[g+1],B=a[b+2]-a[g+2];const F=C*C+U*U+B*B;if(F>=m)continue;const O=p[b]-p[g],G=p[b+1]-p[g+1],V=p[b+2]-p[g+2],Z=O*O+G*G+V*V;if(Z<=m*4)continue;let it=tn(F);it<1e-5&&(C=O,U=G,B=V,it=tn(Z));const _t=.86*(h-tn(F))/(D*it),yt=c[_]*_t,k=c[v]*_t;a[g]-=yt*C,a[g+1]-=yt*U,a[g+2]-=yt*B,a[b]+=k*C,a[b+1]+=k*U,a[b+2]+=k*B}}const T=s(mi(a[g]*f),mi(a[g+1]*f),mi(a[g+2]*f));r[_]=n[T],n[T]=_}}}function Dp(i,t,e={}){var tt;const n=i.rest.length/3;bo(i,n);const r=new Float32Array(i.rest),s=new Float32Array(3*n),o=new Float32Array(3*n),a=new Float32Array(3*n),c=r.slice(),u=r.slice(),p=new Float32Array(n),h=new Float32Array(n),f=new Int8Array(n),m=new Uint8Array(n),_=Kd(n),g=r.slice(),d=ic();let l=(tt=i.tri)!=null&&tt.length?yo(i,p):null,y=Ao(i.links.length),M=!1;const S=c.slice();let w=y.current.slice(),A=0,T=0,R=0,x=0,v=!1,b=-1,D=[],C=[0,0,0];function U(H,W){var P,E;const nt=To[e.mat]||To[0],Q=js(Number(e.weight)||360,125,600)/360,[gt,ht,pt,I,Lt,bt,wt]=nt,vt=br(e),Pt=[gt*Q,ht*Q,pt*Q*vt.compliance,.0018];R=wt+.14*(Q-1)+vt.skin,A=Lt/tn(Q),T=bt,x=I/tn(Q),u.set(H.rest),M=!1;for(let N=0;N<n;N++){const X=js(((P=H.pins)==null?void 0:P[N])||0,0,1);p[N]=1-X,h[N]=3100*X/_i(1e-4,1-X),f[N]=((E=H.regions)==null?void 0:E[N])??0,f[N]!==f[0]&&(M=!0)}const $=y.start.length!==H.links.length;$&&(y=Ao(H.links.length),w=y.current.slice());for(let N=0;N<H.links.length;N++){const X=H.links[N],at=X[0],rt=X[1],Et=Eo[X[2]];if(!(at>=0&&at<n&&rt>=0&&rt<n&&Number.isInteger(at)&&Number.isInteger(rt)&&Number.isInteger(Et)))throw new RangeError("Invalid cloth link");const mt=at*3,xt=rt*3,j=X[3]??Js(u,mt,xt);if(!Number.isFinite(j)||j<0)throw new RangeError("Invalid rest length");W?y.current[N]=j:($||y.start[N]!==mt||y.end[N]!==xt)&&(y.current[N]=Js(c,mt,xt)),y.start[N]=mt,y.end[N]=xt,y.goal[N]=j;let Y=Pt[Et];if(Et===Eo.bend&&vt.grain!==1&&j>1e-5){const ft=jn(1,((u[mt+1]-u[xt+1])/j)**2);Y*=vt.grain**(.5-ft)}y.compliance[N]=Y}v=!W}function B(H,W=t,nt=e){var gt;bo(H,n);let Q=0;for(const ht of["chest","waist","hip"]){const pt=(W==null?void 0:W[ht])-(t==null?void 0:t[ht]);Number.isFinite(pt)&&(Q=_i(Q,Math.abs(pt)))}if(t=W,e=nt,U(H,!1),Xd(i,H)||(l=(gt=H.tri)!=null&&gt.length?yo(H,p):null),i=H,Q>3){const ht=jn(.65,3/Q);for(let pt=0;pt<r.length;pt++)r[pt]=u[pt]+(r[pt]-c[pt])*ht,s[pt]*=ht;c.set(u),y.current.set(y.goal),v=!1,it(),l&&(l.reset(),l.solve(r,u,m,R*.3,it)===!1&&(s.fill(0),it()))}b>=0&&(D=F(b))}function F(H){const W=[];for(let nt=0;nt<n;nt++){if(!p[nt]||f[nt]!==f[H])continue;const Q=Js(u,3*nt,3*H)/10;Q<1&&W.push(3*nt,p[nt]*(1-Q*Q)**2)}return W}function O(H,W){if(W==null){b=-1,D=[];return}if(!(Number.isInteger(H)&&H>=0&&H<n))throw new RangeError("Invalid grab point");!Number.isFinite(W[0])||!Number.isFinite(W[1])||!Number.isFinite(W[2])||(H!==b&&(D=F(H)),b=H,C[0]=W[0],C[1]=W[1],C[2]=W[2])}function G(H){const W=3*b;let nt=C[0]-c[W],Q=C[1]-c[W+1],gt=C[2]-c[W+2];const ht=jn(1,15/(tn(nt*nt+Q*Q+gt*gt)||1));nt=c[W]+ht*nt-r[W],Q=c[W+1]+ht*Q-r[W+1],gt=c[W+2]+ht*gt-r[W+2];const pt=jn(1-Ks(-47*H),130*H/(tn(nt*nt+Q*Q+gt*gt)||1));for(let I=0;I<D.length;I+=2){const Lt=D[I],bt=D[I+1]*pt;r[Lt]+=bt*nt,r[Lt+1]+=bt*Q,r[Lt+2]+=bt*gt}}const V=new Float32Array(3);function Z(H,W,nt,Q,gt){return V[0]=H,V[1]=W,V[2]=nt,t.project(V,0,Q,gt)}function it(H){if(t!=null&&t.project)for(let W=0,nt=0;W<n;W++,nt+=3){if(H&&!H[W])continue;const Q=r[nt],gt=r[nt+1],ht=r[nt+2],pt=f[W],I=t.shoulder?js((gt+11)*.25,0,1):0;if(!I){t.project(r,nt,pt,R)&&(m[W]=1);continue}const Lt=I*(pt===2?.9:.74),bt=R+I*(pt===2?.83:.75);r[nt+1]=gt-Lt;const wt=t.project(r,nt,pt,bt);if(r[nt+1]=gt,!wt||(m[W]=1,gt>3))continue;const vt=r[nt]-Q,Pt=r[nt+2]-ht,$=gt-Lt;let P=0,E=jn(3.5-$,tn(vt*vt+Pt*Pt)),N=vt*vt+Pt*Pt,X=r[nt],at=gt,rt=r[nt+2];const Et=.61803398875;let mt=E*(1-Et),xt=E*Et;Z(Q,$+mt,ht,pt,bt);let j=(V[0]-Q)**2+mt*mt+(V[2]-ht)**2;j<N&&(N=j,X=V[0],at=gt+mt,rt=V[2]),Z(Q,$+xt,ht,pt,bt);let Y=(V[0]-Q)**2+xt*xt+(V[2]-ht)**2;Y<N&&(N=Y,X=V[0],at=gt+xt,rt=V[2]);for(let ft=0;ft<22&&E-P>14e-5;ft++){const dt=j<Y;dt?(E=xt,xt=mt,Y=j,mt=E-Et*(E-P)):(P=mt,mt=xt,j=Y,xt=P+Et*(E-P));const Mt=dt?mt:xt;Z(Q,$+Mt,ht,pt,bt);const st=(V[0]-Q)**2+Mt*Mt+(V[2]-ht)**2;st<N&&(N=st,X=V[0],at=gt+Mt,rt=V[2]),dt?j=st:Y=st}r[nt]=X,r[nt+1]=at,r[nt+2]=rt}}function _t(H){const W=1-Ks(-26*H);let nt=0;for(let Q=0,gt=0;Q<n;Q++,gt+=3){const ht=u[gt]-c[gt],pt=u[gt+1]-c[gt+1],I=u[gt+2]-c[gt+2],Lt=ht*ht+pt*pt+I*I;nt=_i(nt,Lt);const bt=1-.31*p[Q]/(1+Lt/80),wt=Lt<1e-7?1:W;r[gt]+=bt*wt*ht,r[gt+1]+=bt*wt*pt,r[gt+2]+=bt*wt*I,c[gt]+=wt*ht,c[gt+1]+=wt*pt,c[gt+2]+=wt*I}for(let Q=0;Q<y.current.length;Q++){const gt=y.goal[Q]-y.current[Q];nt=_i(nt,gt*gt),y.current[Q]+=gt*W}nt<1e-6&&(c.set(u),y.current.set(y.goal),v=!1)}function yt(H,W=!1){l&&g.set(r);const nt=v&&l;nt&&(S.set(c),w.set(y.current)),v&&_t(H),a.set(r);const Q=H*H,gt=Ks(-A*H),ht=1/(3600*Q);for(let pt=0,I=0;pt<n;pt++,I+=3){if(!p[pt]){r[I]=c[I],r[I+1]=c[I+1],r[I+2]=c[I+2];continue}const Lt=1/(1+Q*(h[pt]+x)),bt=1/(1+Q*(h[pt]+.38*x));r[I]=c[I]+(r[I]-c[I]+s[I]*H*gt)*bt,r[I+1]=c[I+1]+(r[I+1]-c[I+1]+s[I+1]*H*gt-$d*Q)*Lt,r[I+2]=c[I+2]+(r[I+2]-c[I+2]+s[I+2]*H*gt)*bt}if(m.fill(0),y.lambda.fill(0),b>=0&&G(H),Qs(r,p,y,ht,!1),Qs(r,p,y,ht,!0),it(),M&&_(r,p,f,c,2*R),Qs(r,p,y,ht,!1),it(),l&&l.solve(r,g,m,R*.3,it)===!1){if(nt&&(c.set(S),y.current.set(w),v=!0),!W)yt(H*.5,!0),yt(H*.5,!0);else for(let pt=0;pt<s.length;pt++)m[pt/3|0]&&(s[pt]*=.25);return}for(let pt=0,I=0;pt<n;pt++,I+=3){const Lt=r[I]-a[I],bt=r[I+1]-a[I+1],wt=r[I+2]-a[I+2],vt=tn(Lt*Lt+bt*bt+wt*wt),Pt=p[pt]?(m[pt]?1-T:1)*jn(1/H,175/(vt||1)):0;s[I]=Lt*Pt,s[I+1]=bt*Pt,s[I+2]=wt*Pt}}let k=.5;function J(H=1/60){if(!Number.isFinite(H)||H<=0)return 0;l==null||l.reset(),k+=jn(2,H*60);const W=mi(k);if(k-=W,!W)return 0;o.set(r);for(let Q=0;Q<W;Q++)yt(1/60);let nt=0;for(let Q=0;Q<r.length;Q+=3){const gt=r[Q]-o[Q],ht=r[Q+1]-o[Q+1],pt=r[Q+2]-o[Q+2];nt=_i(nt,gt*gt+ht*ht+pt*pt)}return tn(nt)}return U(i,!0),it(),{positions:r,step:J,retarget:B,grab:O,get contactStats(){return(l==null?void 0:l.stats)??d}}}const{min:Nn,max:vi,sin:Zd,cos:wo,PI:Ro,floor:jd,sqrt:ta,abs:Jd}=Math;function Qd(){const n=new Float32Array(1395),r=new Uint8Array(1395),s=new Int32Array(3*1395).fill(-1),o=[],a=[];let c=1395;function u(w,A,T){s[T]=c++,o.push(w),a.push(A)}for(let w=0;w<31;w++)for(let A=0;A<45;A++){const T=w*45+A;A+1<45&&u(T,T+1,T*3),w+1<31&&u(T,T+45,T*3+1),A+1<45&&w+1<31&&u(T+1,T+45,T*3+2)}const p=new Float32Array(c-1395),h=new Float32Array(1395*2),f=new Float32Array(1395),m=new Float32Array(c*3),_=[],g=[];for(let w=0;w<1395;w++)h[2*w]=w%45/2-11,h[2*w+1]=10+jd(w/45)/2;function d(w,A,T,R,x,v){const b=r[w],D=r[A],C=r[T];if(b+D+C===3){g.push(w,A,T);return}!b&&!D&&!C||(_.length=0,b&&_.push(w),b!==D&&_.push(s[R]),D&&_.push(A),D!==C&&_.push(s[x]),C&&_.push(T),C!==b&&_.push(s[v]),g.push(_[0],_[1],_[2]),_.length===4&&g.push(_[0],_[2],_[3]))}let l,y;function M(w,A){if(w===l&&A===y)return!1;l=w,y=A,g.length=0;for(let T=0;T<1395;T++){const R=h[2*T+1],x=h[2*T],v=vi(0,Nn(1,1-(24.94-R)/A)),b=Nn(1,v/.69),D=w*(.58+.42*b*(.42+.58*b)),C=Nn(R-(24.94-A),24.94-R,D-Jd(x));n[T]=C,r[T]=+(C>0);const U=x/D;f[T]=.33+Zd(Ro*v)*(.53+.096*wo(U*Ro)+.1*wo(U*7));const B=.79+.21*Nn(1,vi(0,C/.38));m.fill(B,3*T,3*T+3)}for(let T=0;T<o.length;T++){const R=o[T],x=a[T],v=n[R],b=n[x];p[T]=r[R]===r[x]?.5:vi(.003,Nn(.997,v/(v-b))),m.fill(.79,(1395+T)*3,(1395+T+1)*3)}for(let T=0;T+1<31;T++)for(let R=0;R+1<45;R++){const x=T*45+R,v=x+1,b=x+45;d(x,b,v,3*x+1,3*x+2,3*x),d(v,b,b+1,3*x+2,3*b,3*v+1)}return!0}function S(w,A){for(let T=0;T<1395;T++)A(w,3*T,h[T*2+1],h[T*2],f[T]);for(let T=0;T<p.length;T++){const R=3*o[T],x=3*a[T],v=3*(1395+T),b=p[T];w[v]=w[R]+b*(w[x]-w[R]),w[v+1]=w[R+1]+b*(w[x+1]-w[R+1]),w[v+2]=w[R+2]+b*(w[x+2]-w[R+2])}}return{ids:g,count:c,colors:m,render:S,resize:M}}function tp(){const i=[],t=[],e=new Map;function n(s,o){const a=[];for(let c=0;c<s.length;c++){const[u,p]=s[c],[h,f]=s[(c+1)%s.length],m=o(u,p),_=o(h,f);m>=0&&a.push([u,p]),m*_<0&&a.push([u+(h-u)*m/(m-_),p+(f-p)*m/(m-_)])}return a}for(let s=0;s<3;s++){const o=7.9+.4*s;for(let a=7;a<=8;a++)for(let c=2;c<=3;c++)for(const u of[1,-1]){let p=[[2.68,o],[2.68,o+.24],[3.75-s*.33,o+.24],[4-s*.33,o]];for(const f of[m=>m-c,m=>c+1-m,(m,_)=>_-a,(m,_)=>a+1-_,(m,_)=>u*(a+c+1-_-m)])p=n(p,f);if(p.length<3)continue;const h=p.map(([f,m])=>{const _=Math.round(f*1e6)+"/"+Math.round(m*1e6);return e.has(_)||(e.set(_,i.length/2),i.push(f,m)),e.get(_)});for(let f=2;f<p.length;f++){const m=h[0],_=h[f-1],g=h[f];m!==_&&m!==g&&_!==g&&t.push(m,_,g)}}}function r(s,o){for(let a=0;a<i.length;a+=2)o(s,3*a/2,i[a+1],i[a],.11)}return{ids:t,count:i.length/2,render:r}}function ep({torso:i,tri:t}){var f,m,_;const e=new Uint8Array(i.length*48);for(let g=7;g<=25;g++)for(let d=-11;d<=11;d++){const l=i[g][(d+48)%48];l>=0&&(e[l]=1)}const n=[],r=Array.from(e,()=>[]);for(let g=0;g<t.length;g+=3){const d=t[g],l=t[g+1],y=t[g+2];if(!e[d]&&!e[l]&&!e[y])continue;const M=n.length;n.push(3*d,3*l,3*y),(f=r[d])==null||f.push(M),(m=r[l])==null||m.push(M),(_=r[y])==null||_.push(M)}const s=r.map((g,d)=>e[d]?{id:d*3,ring:g}:null).filter(Boolean),o=new Float32Array(n.length),a=new Float32Array(n.length),c=new Float32Array(e.length*3),u=new Float32Array(e.length*3),p=u.slice();function h(g,d){for(const{id:l,ring:y}of s){let M=g[l];for(const S of y)for(let w=S;w<S+3;w++)e[n[w]/3]&&(M=Nn(M,g[n[w]]*1.6+.02));d[l]=M}}return function(d,l){for(let y=0;y<n.length;y+=3){const M=n[y],S=n[y+1],w=n[y+2],A=d[S]-d[M],T=d[S+1]-d[M+1],R=d[S+2]-d[M+2],x=d[w]-d[M],v=d[w+1]-d[M+1],b=d[w+2]-d[M+2],D=T*b-R*v,C=R*x-A*b,U=A*v-T*x,B=ta(D*D+C*C+U*U),F=1/vi(1e-12,B);o[y]=D*F,o[y+1]=C*F,o[y+2]=U*F,a[y]=B/ta(vi(1e-12,A*A+T*T+R*R,x*x+v*v+b*b,(A-x)**2+(T-v)**2+(R-b)**2))}for(const{id:y,ring:M}of s){let x=function(v,b,D){const C=1/vi(1e-12,ta(v*v+b*b+D*D));v*=C,b*=C,D*=C;let U=1;for(let B=0;B<M.length;B++){const F=M[B];if(U=Nn(U,o[F]*v+o[F+1]*b+o[F+2]*D),U<=T)return}S=v,w=b,A=D,T=U},S=0,w=0,A=0,T=-1/0,R=1/0;for(const v of M)R=Nn(R,a[v]);if(x(l[y],l[y+1],l[y+2]),T<.42)for(let v=0;v<M.length;v++){const b=M[v],D=o[b],C=o[b+1],U=o[b+2];for(let B=0;B<v;B++){const F=M[B],O=o[F],G=o[F+1],V=o[F+2];x(D+O,C+G,U+V);for(let Z=0;Z<B;Z++){const it=M[Z],_t=o[it]-D,yt=o[it+1]-C,k=o[it+2]-U,J=(G-C)*k-(V-U)*yt,tt=(V-U)*_t-(O-D)*k,H=(O-D)*yt-(G-C)*_t,W=J*D+tt*C+H*U<0?-1:1;x(J*W,tt*W,H*W)}}}c[y]=S,c[y+1]=w,c[y+2]=A,u[y]=T<.015?0:Nn(1,.65*R*T*vi(.12,T))}h(u,p),h(p,u);for(const{id:y}of s){const M=u[y];c[y]*=M,c[y+1]*=M,c[y+2]*=M}return c}}const{abs:rs,min:ss,max:Hi,sqrt:ea,cos:us,sin:Yi,PI:xr,exp:np}=Math,we=i=>np(-i*i),Be=i=>(i=Hi(0,ss(1,i)),i*i*(3-2*i)),ce=i=>.54*we(i+1.24)-we(i);function ip(i,t,e,n){const r=i==="tee",s=i==="sweater",o=t*xr/24,a=Yi(o),c=us(o),u=Math.asin(a)*24/xr,p=rs(u),h=ce((e-15.6+.93*p+.16*u*c-.05*(p-5)**2)/1.12)*we((p-5.8)/2.42),f=ce((e-19.2+.92*p-.88*a)/1.16)*we((p-6.7)/3),{spacing:m,skew:_}=n,g=(.32+_)*Yi(.31*e+c)+.44*c,d=ce((u-3.44-g-.103*(e-17))/(.86*m))*we((e-20.5)/7.4)+.91*ce((u+4.65+.17*(e-19)-.74*c)/(1.04*m))*we((e-19.6)/6.8),l=r?.65*ce((u+1.1-.24*(e-21))/.85)*we((e-25)/5):ce((e-23.7+.3*u+.053*u*u-.67*c)/(s?1.08:1.38))*we((u-2.6)/4.8)+.87*ce((e-23.8-.17*u-.66*c)/.96)*we((u+5.7)/3.7),y=r?.36*ce((u-1.03+.14*(e-18)+.3*c)/.77)*we((e-20.3)/5.7):.4*ce((e-21.6-.38*u+.09*u*u+_*c)/(.86*m))*we((u+2)/3.35),M=.27*ce((e-10.35+.6*p-.77*a)/(m*.92))*we((p-4.7)/2.2),S=ce((e-19.6+1.26*c+.64*a)/1.34)*we((p-9)/3);return Be((e-5)/3)*Be(((r?29:26)-e)/2.6)*((M+(.38+.078*a)*h+(.39-.098*a)*f+(r?.7:.64)*d+.62*l+y)*Be((12-p)/4.8)+.35*S)}function rp(i,t,e,n,r){const s=(t-5)*xr/16,o=us(s),a=-Yi(s);if(i==="tee"){const m=ce((e-4.65+2.64*o+.36*n+.4*a)/1.12),_=ce((o-.41+.079*e+.13*n)/.28)*we((e-5.3)/3.5);return(.29*m+.21*_)*a*a*Be(e/3)*Be((9-e)/2.5)}const c=r.spacing,u=ce((e-9.85+1.84*o-.52*a+.48*n)/(1.01*c))+.69*ce((e-11.9-.92*o+.55*a+.27*n)/(.93*c)),p=ce((e-15.42-1.15*o+.61*a-.49*n)/(.93*c)),h=ce((e-13.6+1.49*o-.38*n)/(.87*c))*we((o-.16)/.8),f=ce((o+.15-.074*e+.11*n)/.39)*we((e-5.8)/3.5);return Be((e-1)/3)*Be((18-e)/1.9)*((.31+.15*a)*u+.51*p+.24*h+.32*f*a*a)}function sp(i,t){const e=i*xr/24,n=us(e),r=Yi(e),s=ce((rs(r)-.57+.037*(t-7)+.05*r)/.134),o=ce((t-13.4+3.8*rs(r)-.47*r)/1.12);return Be((t-3)/2.3)*Be((16-t)/3)*(.26*s*we((t-6.4)/3.6)+.27*o*n*n)}function ap(i,t,e){const n=(i-12)*xr/18,r=us(n),s=-Yi(n),o=ce((t-3.2+1.48*r-.36*e)/1.03)*s*s,a=ce((r-.35+.12*Yi(t*.39+e))/.26)*we((t-15)/10)*s*s,c=ce((t-13.75-2.06*r+.41*e)/1.18)+.6*ce((t-11.7+.83*r-.43*s+.52*e)/1.08),u=ce((t-25.7+1.89*r-.31*e)/1.13)+.68*ce((t-23.4-1.54*r-.53*s)/1.34);return Be(t/2.7)*Be((29-t)/2.6)*(.36*o+.47*a+(.41-.18*s)*c+(.56+.15*s)*u)}function op(i,t){const e=i.attributes.position.count,n=i.index.array,r=new bn,s=new Map,o=[],a=[],c=[],u=new Uint8Array(e),p=(g,d,l)=>{for(let y=d;y<l;y++)for(const M of g[y])M>=0&&(u[M]=1)};if(t.kind==="pants"){p(t.seat,4,16);for(const g of t.legs)p(g,1,29)}else{p(t.torso,6,t.kind==="tee"?29:26);for(const g of t.sleeves)p(g,1,t.kind==="tee"?9:18)}function h(g,d){if(!u[g]&&!u[d])return-1;const l=ss(g,d)*e+Hi(g,d);if(s.has(l))return s.get(l);const y=e+o.length/2;return s.set(l,y),o.push(g,d),y}for(let g=0;g<n.length;g+=3){const d=n[g],l=n[g+1],y=n[g+2],M=h(d,l),S=h(l,y),w=h(d,y);for(M<0&&S<0&&w<0?a.push(d,l,y):M<0?a.push(y,w,S,w,d,l,w,l,S):S<0?a.push(d,M,w,M,l,y,M,y,w):w<0?a.push(l,S,M,S,y,d,S,d,M):a.push(d,M,w,M,l,S,w,S,y,M,S,w);c.length<a.length/3;)c.push(g/3)}const f=e+o.length/2;r.setIndex(a),r.userData.sourceFaces=new Uint32Array(c);for(const[g,d]of Object.entries(i.attributes)){const l=new Ge(new Float32Array(f*d.itemSize),d.itemSize);r.setAttribute(g,l.setUsage(35048))}const m=new Uint32Array(o);function _(g){const d=r.attributes[g],l=d.itemSize,y=d.array,M=i.attributes[g].array;y.set(M);for(let S=0,w=M.length;S<m.length;S+=2){const A=m[S]*l,T=m[S+1]*l;for(let R=0;R<l;R++)y[w++]=.5*(M[A+R]+M[T+R])}d.needsUpdate=!0}return{g:r,edges:m,interpolate:_,size:e,count:f}}function cp(i,t){const{g:e,edges:n,interpolate:r,size:s,count:o}=op(t,i),{kind:a}=i,c=a==="pants",u=[],p=[],h=new Float32Array(3*o),f=new Int32Array(s*4),m=new Float32Array(6*s),_=new Float32Array(o),g=new Float32Array(o);function d(x,v,b=0){var U,B;const D=x[0].length,C=u.length;u.push({shape:v,n:D});for(let F=b;F<x.length;F++)for(let O=0;O<D;O++){const G=x[F][O];if(G<0)continue;p[G]={u:O,v:F,panel:C};const V=(Z,it)=>f[G*4+Z]=3*(it>=0?it:G);V(0,x[F][(O+D-1)%D]),V(1,x[F][(O+1)%D]),V(2,(U=x[F-1])==null?void 0:U[O]),V(3,(B=x[F+1])==null?void 0:B[O])}}let l;c?d(i.seat,sp):d(i.torso,(x,v)=>ip(a,x,v,l));for(const[x,v]of(c?i.legs:i.sleeves).entries()){const b=x*2-1;d(v,(D,C)=>c?ap(D,C,b):rp(a,D,C,b,l),1)}function y(x){if(!((l==null?void 0:l.spacing)===x.spacing&&(l==null?void 0:l.skew)===x.skew)){l=x;for(let v=0;v<o;v++){const b=2*(v-s),D=p[b<0?v:n[b]],C=p[b<0?v:n[b+1]];if(!D||!C||D.panel!==C.panel)continue;const{shape:U,n:B}=u[D.panel],F=(D.u+C.u+(rs(D.u-C.u)>B/2?B:0))/2,O=(D.v+C.v)/2,G=3*v,V=.18;h[G]=(U(F+V,O)-U(F-V,O))/(2*V),h[G+1]=(U(F,O+V)-U(F,O-V))/(2*V),h[G+2]=ss(0,U(F,O)),g[v]=c&&D.panel&&O>20?Be((O-20)/3):0}}}r("ribs");const M=new Float32Array(3*o);r("color"),M.set(e.attributes.color.array);const S=new Float32Array(2*s),w=new Float32Array(s);function A(x,v,b){const D=x[b]-x[v],C=x[b+1]-x[v+1],U=x[b+2]-x[v+2];return ea(D*D+C*C+U*U)}function T(x,v){if(v){r("flatPos");for(let O=0;O<S.length;O++)S[O]=A(v.rest,f[O*2],f[O*2+1])}const b=x.dims,D=br(x);y(D);const C=c?b.hip-x.bodyHip:b.chest-x.body,B=(.42+.68*Be((C+4)/(c?16:25)))*D.depth,F=c?Be((b.inseam-73)/6):0;for(let O=0;O<o;O++)_[O]=B*(1-g[O]*(1-F))}function R(){r("position"),r("normal");const x=t.attributes.position.array,v=e.attributes.normal.array,b=e.attributes.color.array;for(let D=0;D<S.length;D++){const C=f[D*2],U=f[D*2+1],B=A(x,C,U),F=B/Hi(.001,S[D]),O=Be((F-.28)/.5)*Hi(.08,ss(1.55,1+4*(1-F)));D%2===0?w[D/2]=.5*O:w[(D-1)/2]+=.5*O;const G=2*O/Hi(1,B*B);for(let V=0;V<3;V++)m[D*3+V]=(x[U+V]-x[C+V])*G}for(let D=0;D<o;D++){const C=D*3,U=2*(D-s),B=U<0?D:n[U],F=U<0?D:n[U+1],O=6*B,G=6*F,V=.5*_[D]*h[C],Z=.5*_[D]*h[C+1];let it=v[C],_t=v[C+1],yt=v[C+2];const k=V*(m[O]+m[G])+Z*(m[O+3]+m[G+3]),J=V*(m[O+1]+m[G+1])+Z*(m[O+4]+m[G+4]),tt=V*(m[O+2]+m[G+2])+Z*(m[O+5]+m[G+5]),H=it*k+_t*J+yt*tt,W=1/ea(1+2.6*(k*k+J*J+tt*tt));it-=(k-it*H)*W,_t-=(J-_t*H)*W,yt-=(tt-yt*H)*W;const nt=1/ea(it*it+_t*_t+yt*yt+1e-16);v[C]=it*nt,v[C+1]=_t*nt,v[C+2]=yt*nt;const Q=.19*(w[B]+w[F])*_[D]*h[C+2]*W;b[C]=b[C+1]=b[C+2]=M[C]*Hi(.56,1+Q)}e.attributes.color.needsUpdate=!0,e.boundingSphere=t.boundingSphere}return{g:e,style:T,update:R}}function lp(){const t=new Uint8Array(65536);let e=1709;for(let o=0;o<t.length;o+=4)e=Math.imul(e,1664525)+1013904223>>>0,t[o+2]=e>>>24;const n=o=>Math.round(127.5*(1+Math.max(-1,Math.min(1,o)))),r=Math.PI*2;for(let o=0;o<128;o++)for(let a=0;a<128;a++){const c=4*(o*128+a),u=(a+.5)/128,p=(o+.5)/128,h=16*u%1-.5,f=20*p,m=Math.cos(r*(f-1.22*Math.abs(h)));t[c]=n(.6*m-.24*Math.cos(2*r*h)+.16*Math.cos(r*h)),t[c+1]=n(.78*Math.cos(r*32*(u+p))+.22*Math.cos(r*32*(u-p)));let _=0;for(let g=-3;g<=3;g++)_+=t[4*(o*128+(a+g+128)%128)+2]-127.5;t[c+3]=n(_/340)}const s=new Sd(t,128,128);return s.wrapS=s.wrapT=1e3,s.magFilter=1006,s.minFilter=1008,s.generateMipmaps=!0,s.needsUpdate=!0,s}const Co=[[6.4,.015,.085,0,.125,.022],[5.1,.011,.08,0,.08,.012],[7.2,.021,.046,0,.132,.034],[9,.019,.035,0,.15,.134],[4.8,.01,.088,0,.085,.023],[11.6,.026,.217,0,.119,.056],[8.6,.009,0,.119,.075,.016]],up=`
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
`,fp=`
 // Soft grazing response from fine fibres. Scale by the local incident
 // light so a fold in shadow does not grow an artificial bright outline.
 float graze = 1.0 - clamp(abs(dot(normal,geometryViewDir)),0.0,1.0);
 vec3 incident = min(vec3(1.45),totalDiffuse/max(diffuseColor.rgb,vec3(.012)));
 vec3 lint = incident * fibreParams.y;
 outgoingLight += lint * (graze*graze*(.9+.3*sqrt(diffuseColor.rgb))+.18);
`;function hp(i,t){const e=new te,n=new ge,r={tee:4,sweater:5,pants:6}[t]??0;i.userData.setTextile=o=>{const a=Co[o]||Co[r];e.fromArray(a),n.fromArray(a,2)},i.userData.setTextile(r),i.customProgramCacheKey=()=>t;let s;return i.addEventListener("dispose",()=>{s==null||s.dispose(),s=null}),i.onBeforeCompile=o=>{s??(s=lp()),o.uniforms.fibreMap={value:s},o.uniforms.fibreParams={value:e},o.uniforms.fibreContrast={value:n};const a=`varying vec3 yarn; varying vec4 ribData;
`;o.vertexShader="attribute vec3 flatPos; attribute vec4 ribs; "+a+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 yarn=flatPos;ribData=ribs;`),o.fragmentShader="uniform sampler2D fibreMap; uniform vec2 fibreParams; uniform vec4 fibreContrast; "+a+o.fragmentShader.replace("#include <lights_physical_fragment>",up+`
#include <lights_physical_fragment>`).replace("#include <opaque_fragment>",fp+`
#include <opaque_fragment>`)},i}const{floor:na,sin:rc,cos:sc,PI:dp,min:Qr,max:_r,hypot:pp}=Math,ua=dp*2,mp=["#303038","#e9e2d6","#26344d"],gp=(i,t)=>Array.from({length:i},(e,n)=>t(n)),dr=(i,t,e)=>{const n=new dn(i,t);return n.name=e,n.frustumCulled=!1,n.castShadow=n.receiveShadow=!0,n};function ts(i,t,e){const n=new bn,r=new Ge(new Float32Array(i*3),3);return r.setUsage(35048),n.setAttribute("position",r),e&&n.setAttribute("color",new En(e,3)),n.setIndex(new os(t,1)),n}function es(i){i.attributes.position.needsUpdate=!0,i.computeVertexNormals(),i.computeBoundingSphere()}function _p(i){const t=[],e=[];let r=0;const s=i.paths.map(u=>{const p=r,h=u.ids.length;r+=h*5;for(let f=0;f<h;f++)for(let m=0;m<5;m++){const _=m===0?1.18:m===1||m===4?.91:.72;if(e.push(_,_,_),!u.closed&&f===h-1)continue;const g=p+f*5,d=p+(f+1)%h*5,l=(m+1)%5;t.push(g+m,d+m,g+l,g+l,d+m,d+l)}return{...u,start:p,n:h,r:u.type==="seam"?.115:u.type==="rib"?.16:.19}}),o=ts(r,t,e),a=o.attributes.position.array;function c(u,p){for(const{start:h,ids:f,n:m,r:_,closed:g}of s)for(let d=0;d<m;d++){const l=f[g?(d+m-1)%m:_r(0,d-1)]*3,y=f[g?(d+1)%m:Qr(m-1,d+1)]*3,M=f[d]*3,S=p[M],w=p[M+1],A=p[M+2],T=u[y]-u[l],R=u[y+1]-u[l+1],x=u[y+2]-u[l+2],v=w*x-A*R,b=A*T-S*x,D=S*R-w*T,C=1/_r(.001,pp(v,b,D));for(let U=0;U<5;U++){const B=(h+d*5+U)*3,F=U*ua/5,O=_*(sc(F)+.18),G=_*rc(F)*C;a[B]=u[M]+O*S+G*v,a[B+1]=u[M+1]+O*w+G*b,a[B+2]=u[M+2]+O*A+G*D}}es(o)}return{g:o,update:c}}function Lp(i,t){const e=new Gi,n=t.kind||"hoodie",r=n==="pants",s=i.tone.flatMap(V=>[V,V,V]),o=hp(new jr({side:2,vertexColors:!0,roughness:.94}),n),a=new jr({side:2,vertexColors:!0,roughness:.94}),c=new jr({side:2,roughness:.65}),u=ts(i.pins.length,i.tri,s);u.setAttribute("flatPos",new Ge(i.rest.slice(),3));const p=new Float32Array(i.pins.length*4),h=(V,Z)=>{for(let it=0;it<V.length;it++){const _t=V[it],yt=ua*it/V.length;p[_t*4]=i.rib[_t],p[_t*4+1]=sc(yt),p[_t*4+2]=rc(yt),p[_t*4+3]=Z}};if(r)for(const V of i.seat.slice(0,5))h(V,168);else{for(const V of i.torso.slice(24))h(V,190);for(const V of i.sleeves)for(const Z of V.slice(16))h(Z,44);for(const V of i.collar||[])h(V,84)}u.setAttribute("ribs",new Ge(p,4));const f=dr(u,o,{tee:"T-shirt",hoodie:"Hoodie",sweater:"Sweater",pants:"Pants"}[n]);u.setAttribute("normal",new Ge(new Float32Array(i.rest.length),3));const m=cp(i,u),_=dr(m.g,o,f.name);f.visible=!1,f.name+=" hit surface";const g=_p(i),d=dr(g.g,a,"Stitching"),l=n==="hoodie"?Qd():null,y=tp(),M=n==="hoodie"?ep(i):null;let S;const w=dr(ts((l==null?void 0:l.count)||0,[],l==null?void 0:l.colors),a,"Kangaroo pocket"),A=dr(ts(y.count,y.ids),c,"Embroidery");e.add(f,_,d,w,A);let T=t.dims;const R=i.fields,x=u.attributes.position.array,v=gp(i.pins.length,()=>[]);for(let[V,Z,it]of i.links)it==="stretch"&&(v[V].push(Z*3),v[Z].push(V*3));function b(V,Z){const it=mp[V.color];o.userData.setTextile(V.mat),o.color.set(it),a.color.set(it).multiplyScalar(.88),c.color.set(it).multiplyScalar(V.color===1?.75:1.85),w.visible=n==="hoodie"&&!!V.pocket,A.visible=!r&&!!V.embroidery,Z&&(T=V.dims,u.attributes.flatPos.array.set(Z.rest),u.attributes.flatPos.needsUpdate=!0),m.style(V,Z)}b(t,i);function D(V,Z,it,_t,yt){const k=i.torso,J=Qr(25,_r(4,it)),tt=na(J),H=J-tt,W=_t+48,nt=na(W)%48,Q=(nt+1)%48,gt=W-na(W),ht=k[tt][nt]*3,pt=k[tt][Q]*3,I=k[tt+1][nt]*3,Lt=k[tt+1][Q]*3,bt=gt+H>1,wt=bt?Lt:ht,vt=bt?gt+H-1:1-gt-H,Pt=bt?1-H:gt,$=bt?1-gt:H,P=S||u.attributes.normal.array;for(let E=0;E<3;E++){const N=P[wt+E]*vt+P[pt+E]*Pt+P[I+E]*$;V[Z+E]=x[wt+E]*vt+x[pt+E]*Pt+x[I+E]*$+N*yt}}let C=t.dims.pocket,U=t.dims.length,B=t.dims.hem;const F=new Float32Array(x.length);function O(){const V=u.attributes.normal.array;F.set(V);for(let Z=0;Z<v.length;Z++){const it=Z*3,_t=v[Z],yt=F[it],k=F[it+1],J=F[it+2];let tt=yt,H=k,W=J;for(let Q=0;Q<_t.length;Q++){const gt=_t[Q],ht=F[gt],pt=F[gt+1],I=F[gt+2],Lt=.225*_r(0,yt*ht+k*pt+J*I)**2;tt+=Lt*ht,H+=Lt*pt,W+=Lt*I}const nt=1/Math.sqrt(tt*tt+H*H+W*W+1e-20);V[it]=tt*nt,V[it+1]=H*nt,V[it+2]=W*nt}u.attributes.normal.needsUpdate=!0}function G(V,Z,it=!1){x.set(V),es(u),O(),m.update(),g.update(x,u.attributes.normal.array);const _t=T;if(M&&(w.visible||A.visible)&&(S=M(x,u.attributes.normal.array)),w.visible){const yt=it?1:.31;C+=(_t.pocket-C)*yt,U+=(_t.length-U)*yt,B+=(_t.hem-B)*yt;const k=Qr(1.35,C/(B*.326))*48/ua,J=Qr(14.8,16*.57*C/_r(13,U-_t.band-24)),tt=w.geometry;l.resize(k,J)&&(tt.index.count===l.ids.length?(tt.index.array.set(l.ids),tt.index.needsUpdate=!0):(tt.dispose(),tt.setIndex(new os(l.ids,1))),tt.attributes.color.array.set(l.colors),tt.attributes.color.needsUpdate=!0),l.render(tt.attributes.position.array,D),es(tt)}A.visible&&(y.render(A.geometry.attributes.position.array,D),es(A.geometry))}return{group:e,main:f,cloth:_,pocket:w,fields:R,style:b,update:G}}const{abs:ac,ceil:Po,floor:Do,max:Xe,min:Mn,round:Xi,sqrt:fa}=Math,ha=new Float32Array(8193);for(let i=0;i<ha.length;i++){const t=i/8192;ha[i]=255*(t<=.0031308?12.92*t:1.055*t**(1/2.4)-.055)}const ia=i=>ha[Mn(8192,Xe(0,Xi(i*8192)))],yn=448,vp=new re().set(.59,0,.807,0,.532,.752,-.389,0,.607,-.66,-.443,0,0,0,0,1);function xp(i,t,e){const n=t.array,r=e.elements,s=yn/190,o=yn*.5-.5;for(let a=0,c=0;a<n.length;a+=3,c+=6){const u=n[a],p=n[a+1],h=n[a+2];i[c]=o+s*(r[0]*u+r[4]*p+r[8]*h+r[12]),i[c+1]=o+s*(r[1]*u+r[5]*p+r[9]*h+r[13]),i[c+2]=r[2]*u+r[6]*p+r[10]*h+r[14]}}function Mp(i,t,e,n){if(n<.07)return 0;const r=Xi(i[t]),s=Xi(i[t+1]);if(r<6||s<6||r>=yn-6||s>=yn-6)return 0;const o=r+s*yn,a=i[t+2]-.2,c=a-.58/n,u=a-1.32/n,p=a-3.15/n,h=yn,f=(e[o]<c)*2+(e[o-1]<u)+(e[o+1]<u)+(e[o-h]<u)+(e[o+h]<u),m=(e[o-3-h]<p)+(e[o+3+h]<p)+(e[o+1-3*h]<p)+(e[o-1+3*h]<p),_=(e[o-4+4*h]<p)+(e[o+4-4*h]<p)+(e[o+4+4*h]<p)+(e[o-4-4*h]<p);return(f*.075+m*.075+_*.0625)*Mn(1,(n-.07)*4)}function Sp(i,t,e,n,r,s,o,a,c){const{position:u,normal:p,color:h}=t.attributes,f=u.array,m=p==null?void 0:p.array,_=e.vertexColors&&(h==null?void 0:h.array),g=n.elements,d=r.elements,l=e.color,y=l.r,M=l.g,S=l.b,A=.008+.034*(1-(e.roughness??.85)),T=!e.isMeshBasicMaterial,R=e.polygonOffset?e.polygonOffsetUnits*1e-6:0,x=(s-1)*.5,v=(o-1)*.5;for(let b=0,D=0,C=0;b<f.length;b+=3,D+=9,C+=(h==null?void 0:h.itemSize)||3){const U=f[b],B=f[b+1],F=f[b+2];i[D]=x+(g[0]*U+g[4]*B+g[8]*F+g[12])*s*.5,i[D+1]=v-(g[1]*U+g[5]*B+g[9]*F+g[13])*o*.5,i[D+2]=g[2]*U+g[6]*B+g[10]*F+g[14]+R;let O=0,G=0,V=1;if(T&&m){const Z=m[b],it=m[b+1],_t=m[b+2];O=d[0]*Z+d[3]*it+d[6]*_t,G=d[1]*Z+d[4]*it+d[7]*_t,V=d[2]*Z+d[5]*it+d[8]*_t;const yt=1/(fa(O*O+G*G+V*V)||1);O*=yt,G*=yt,V*=yt}for(let Z=D+3;Z<=D+6;Z+=3){let it=1,_t=0;if(T){const yt=Xe(0,-.607*O+.66*G+.443*V),k=Xe(0,.83*O+.12*G+.544*V),J=Xe(0,ac(O)*.77+G*.42-V*.46),tt=a?Mp(a,b*2,c,yt):0;it=(.27+.095*G+.24*k+.39*J*J)*(1-.19*tt)+.84*yt*(1-.83*tt);const H=Xe(0,-.357*O+.389*G+.849*V),W=H*H,nt=W*W;_t=(A*nt*nt*W+.017*J*J*J)*(1-.65*tt)}i[Z]=ia((y*it+_t)*(_?_[C]:1)),i[Z+1]=ia((M*it+_t)*(_?_[C+1]:1)),i[Z+2]=ia((S*it+_t)*(_?_[C+2]:1)),O=-O,G=-G,V=-V}}}function Lo(i,t,e,n,r,s,o,a,c){const u=s?9:6;for(let p=e;p+2<n;p+=3){let h=(t?t[p]:p)*u,f=(t?t[p+1]:p+1)*u,m=(t?t[p+2]:p+2)*u,_=!1;if(i[h+1]>i[f+1]){const ht=h;h=f,f=ht,_=!_}if(i[f+1]>i[m+1]){const ht=f;f=m,m=ht,_=!_}if(i[h+1]>i[f+1]){const ht=h;h=f,f=ht,_=!_}const g=i[h],d=i[h+1],l=i[f+1],y=i[m+1],M=Xe(0,Po(d)),S=Mn(a-1,Do(y));if(M>S)continue;const w=i[f]-g,A=l-d,T=i[m]-g,R=y-d,x=w*R-T*A;if(!(ac(x)>1e-7))continue;const v=i[h+2],b=i[f+2]-v,D=i[m+2]-v,C=s&&x>0!==_?6:3,U=i[h+C],B=i[h+C+1],F=i[h+C+2],O=i[f+C]-U,G=i[f+C+1]-B,V=i[f+C+2]-F,Z=i[m+C]-U,it=i[m+C+1]-B,_t=i[m+C+2]-F,yt=T/R,k=A?w/A:0,J=R===A?0:(T-w)/(R-A),tt=R/x,H=-A/x,W=-T/x,nt=w/x,Q=b*tt+D*H,gt=b*W+D*nt;for(let ht=M;ht<=S;ht++){const pt=ht-d,I=g+pt*yt,Lt=ht<l||l===y?g+pt*k:i[f]+(ht-l)*J,bt=Xe(0,Po(Mn(I,Lt)-1e-6)),wt=Mn(o-1,Do(Xe(I,Lt)+1e-6));if(bt>wt)continue;const vt=bt-g;let Pt=v+vt*Q+pt*gt;if(!s){for(let E=ht*o+bt,N=ht*o+wt;E<=N;E++,Pt+=Q)Pt<r[E]&&(r[E]=Pt);continue}let $=vt*tt+pt*W,P=vt*H+pt*nt;for(let E=ht*o+bt,N=ht*o+wt;E<=N;E++,Pt+=Q,$+=tt,P+=H){if(Pt>r[E]||Pt<-1||Pt>1)continue;r[E]=Pt;const X=E*4;s[X]=U+$*O+P*Z,s[X+1]=B+$*G+P*it,s[X+2]=F+$*V+P*_t,s[X+3]=c}}}}function yp(i,t,e,n){const r=e*8;for(let s=0,o=0;s<n;s++)for(let a=0,c=s*2*r;a<e;a++,c+=8,o+=4){const u=i[c+3],p=i[c+7],h=i[c+r+3],f=i[c+r+7],m=u+p+h+f;if(m!==0){for(let _=0;_<3;_++){const g=c+_;t[o+_]=(u*i[g]+p*i[g+4]+h*i[g+r]+f*i[g+r+4])/m}t[o+3]=m/4}}}function Up(i,{antialias:t=!1}={}){const e=i.getContext("2d",{alpha:!0});if(!e)throw new Error("Canvas 2D unavailable");let n,r,s,o,a,c=new Float32Array(0);const u=new re,p=new re,h=new Xt,f=new re,m=new re,_=new re().makeTranslation(0,25,0),g=new WeakMap,d=new Float32Array(yn*yn);function l(w,A,T=!1){w=Xe(1,w),A=Xe(1,A);const R=T?Mn(1,fa(27e4/(w*A))):Mn(Xe(1.2,globalThis.devicePixelRatio||1),1.7,fa(59e4/(w*A))),x=Xe(1,Xi(w*R)),v=Xe(1,Xi(A*R));n&&i.width===x&&i.height===v||(i.width=x,i.height=v,n=e.createImageData(x,v),o=t?2*x:x,a=t?2*v:v,r=t?new Uint8ClampedArray(o*a*4):n.data,s=new Float32Array(o*a))}function y(w,A,T,R,x){var D;if(!(A!=null&&A.visible)||!A.color||A.isShadowMaterial||A.opacity<=0||R<=T)return;const v=w.attributes.position.count*9;v>c.length&&(c=new Float32Array(v)),Sp(c,w,A,p,h,o,a,x,d);const b=A.transparent?Xi(255*A.opacity):255;Lo(c,(D=w.index)==null?void 0:D.array,T,R,s,r,o,a,b)}function M(w,A){n&&(r.fill(0),s.fill(1/0),w.updateMatrixWorld(),A.updateMatrixWorld(),d.fill(1/0),f.copy(A.matrixWorldInverse).setPosition(0,0,0).multiply(_).premultiply(vp),w.traverseVisible(T=>{var b,D,C,U;if(!T.isMesh||T.userData.skipSoftware||!T.layers.test(A.layers)||!(T.castShadow||T.receiveShadow))return;const R=T.geometry,x=R.attributes.position;if(!x||((b=T.material)==null?void 0:b.visible)===!1||(D=T.material)!=null&&D.isShadowMaterial)return;let v=g.get(T);if((!v||v.length<x.count*6)&&(v=new Float32Array(x.count*6),g.set(T,v)),xp(v,x,m.multiplyMatrices(f,T.matrixWorld)),T.castShadow){const B=R.drawRange.start,F=Mn(B+R.drawRange.count,((C=R.index)==null?void 0:C.count)??x.count);Lo(v,(U=R.index)==null?void 0:U.array,B,F,d,null,yn,yn,255)}}),w.traverseVisible(T=>{var C;if(!T.isMesh||T.userData.skipSoftware||!T.layers.test(A.layers))return;const R=T.geometry,x=T.material;if(!R.attributes.position)return;u.multiplyMatrices(A.matrixWorldInverse,T.matrixWorld),p.multiplyMatrices(A.projectionMatrix,u),h.getNormalMatrix(u);const v=R.drawRange.start,b=Mn(v+R.drawRange.count,((C=R.index)==null?void 0:C.count)??R.attributes.position.count),D=T.receiveShadow?g.get(T):null;if(Array.isArray(x))for(const U of R.groups)y(R,x[U.materialIndex],Xe(v,U.start),Mn(b,U.start+U.count),D);else y(R,x,v,b,D)}),t&&(n.data.fill(0),yp(r,n.data,i.width,i.height)),e.putImageData(n,0,0))}function S(){r=n=s=null,c=new Float32Array(0),i.width=i.height=1}return{setSize:l,render:M,dispose:S}}export{yr as B,wp as D,Ap as H,Wo as O,Ep as P,Rp as R,bp as S,lt as V,Tp as W,Cp as a,Lp as b,Dp as c,Fd as d,Pp as g,Up as s};
