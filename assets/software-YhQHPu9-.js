import{t as Wt,f as Lc,u as Ic}from"./index-DMrgmipQ.js";/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const vc="170",mf=0,Uc=1,gf=2,pu=1,_f=2,qn=3,Ti=0,Ze=1,ln=2,Si=0,Mr=1,Nc=2,Fc=3,Oc=4,vf=5,Vi=100,xf=101,Mf=102,Sf=103,yf=104,Ef=200,bf=201,Tf=202,Af=203,ya=204,Ea=205,wf=206,Rf=207,Cf=208,Pf=209,Df=210,Lf=211,If=212,Uf=213,Nf=214,ba=0,Ta=1,Aa=2,Ar=3,wa=4,Ra=5,Ca=6,Pa=7,mu=0,Ff=1,Of=2,yi=0,Bf=1,zf=2,kf=3,Hf=4,Vf=5,Gf=6,Wf=7,gu=300,wr=301,Rr=302,Da=303,La=304,fo=306,io=1e3,Xi=1001,Ia=1002,rn=1003,Xf=1004,Ms=1005,yn=1006,vo=1007,_i=1008,ti=1009,_u=1010,vu=1011,as=1012,xc=1013,qi=1014,Zn=1015,hs=1016,Mc=1017,Sc=1018,Cr=1020,xu=35902,Mu=1021,Su=1022,En=1023,yu=1024,Eu=1025,Sr=1026,Pr=1027,bu=1028,yc=1029,Tu=1030,Ec=1031,bc=1033,Ys=33776,$s=33777,Ks=33778,Zs=33779,Ua=35840,Na=35841,Fa=35842,Oa=35843,Ba=36196,za=37492,ka=37496,Ha=37808,Va=37809,Ga=37810,Wa=37811,Xa=37812,qa=37813,Ya=37814,$a=37815,Ka=37816,Za=37817,ja=37818,Ja=37819,Qa=37820,tc=37821,js=36492,ec=36494,nc=36495,Au=36283,ic=36284,rc=36285,sc=36286,qf=3200,Yf=3201,wu=0,$f=1,gi="",an="srgb",Ur="srgb-linear",ho="linear",ae="srgb",Ki=7680,Bc=519,Kf=512,Zf=513,jf=514,Ru=515,Jf=516,Qf=517,th=518,eh=519,zc=35044,Cu=35048,kc="300 es",jn=2e3,ro=2001;class Nr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const r=this._listeners[t];if(r!==void 0){const s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,t);t.target=null}}}const Fe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xo=Math.PI/180,oc=180/Math.PI;function ds(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Fe[n&255]+Fe[n>>8&255]+Fe[n>>16&255]+Fe[n>>24&255]+"-"+Fe[t&255]+Fe[t>>8&255]+"-"+Fe[t>>16&15|64]+Fe[t>>24&255]+"-"+Fe[e&63|128]+Fe[e>>8&255]+"-"+Fe[e>>16&255]+Fe[e>>24&255]+Fe[i&255]+Fe[i>>8&255]+Fe[i>>16&255]+Fe[i>>24&255]).toLowerCase()}function Ke(n,t,e){return Math.max(t,Math.min(e,n))}function nh(n,t){return(n%t+t)%t}function Mo(n,t,e){return(1-e)*n+e*t}function zr(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ye(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class ee{constructor(t=0,e=0){ee.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Ke(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),r=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*i-a*r+t.x,this.y=s*r+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class qt{constructor(t,e,i,r,s,a,o,c,l){qt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,a,o,c,l)}set(t,e,i,r,s,a,o,c,l){const u=this.elements;return u[0]=t,u[1]=r,u[2]=o,u[3]=e,u[4]=s,u[5]=c,u[6]=i,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,r=e.elements,s=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],u=i[4],h=i[7],f=i[2],m=i[5],_=i[8],g=r[0],p=r[3],d=r[6],M=r[1],v=r[4],S=r[7],D=r[2],w=r[5],C=r[8];return s[0]=a*g+o*M+c*D,s[3]=a*p+o*v+c*w,s[6]=a*d+o*S+c*C,s[1]=l*g+u*M+h*D,s[4]=l*p+u*v+h*w,s[7]=l*d+u*S+h*C,s[2]=f*g+m*M+_*D,s[5]=f*p+m*v+_*w,s[8]=f*d+m*S+_*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8];return e*a*u-e*o*l-i*s*u+i*o*c+r*s*l-r*a*c}invert(){const t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],h=u*a-o*l,f=o*c-u*s,m=l*s-a*c,_=e*h+i*f+r*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/_;return t[0]=h*g,t[1]=(r*l-u*i)*g,t[2]=(o*i-r*a)*g,t[3]=f*g,t[4]=(u*e-r*c)*g,t[5]=(r*s-o*e)*g,t[6]=m*g,t[7]=(i*c-l*e)*g,t[8]=(a*e-i*s)*g,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,s,a,o){const c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-r*l,r*c,-r*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(So.makeScale(t,e)),this}rotate(t){return this.premultiply(So.makeRotation(-t)),this}translate(t,e){return this.premultiply(So.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const So=new qt;function Pu(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function so(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ih(){const n=so("canvas");return n.style.display="block",n}const Hc={};function ts(n){n in Hc||(Hc[n]=!0,console.warn(n))}function rh(n,t,e){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}function sh(n){const t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function oh(n){const t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Qt={enabled:!0,workingColorSpace:Ur,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ae&&(n.r=Qn(n.r),n.g=Qn(n.g),n.b=Qn(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ae&&(n.r=yr(n.r),n.g=yr(n.g),n.b=yr(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===gi?ho:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Qn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function yr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const Vc=[.64,.33,.3,.6,.15,.06],Gc=[.2126,.7152,.0722],Wc=[.3127,.329],Xc=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qc=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Qt.define({[Ur]:{primaries:Vc,whitePoint:Wc,transfer:ho,toXYZ:Xc,fromXYZ:qc,luminanceCoefficients:Gc,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:Vc,whitePoint:Wc,transfer:ae,toXYZ:Xc,fromXYZ:qc,luminanceCoefficients:Gc,outputColorSpaceConfig:{drawingBufferColorSpace:an}}});let Zi;class ah{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Zi===void 0&&(Zi=so("canvas")),Zi.width=t.width,Zi.height=t.height;const i=Zi.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Zi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=so("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const r=i.getImageData(0,0,t.width,t.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Qn(s[a]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Qn(e[i]/255)*255):e[i]=Qn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let ch=0;class Du{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ch++}),this.uuid=ds(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(yo(r[a].image)):s.push(yo(r[a]))}else s=yo(r);i.url=s}return e||(t.images[this.uuid]=i),i}}function yo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ah.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let lh=0;class We extends Nr{constructor(t=We.DEFAULT_IMAGE,e=We.DEFAULT_MAPPING,i=Xi,r=Xi,s=yn,a=_i,o=En,c=ti,l=We.DEFAULT_ANISOTROPY,u=gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lh++}),this.uuid=ds(),this.name="",this.source=new Du(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ee(0,0),this.repeat=new ee(1,1),this.center=new ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==gu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case io:t.x=t.x-Math.floor(t.x);break;case Xi:t.x=t.x<0?0:1;break;case Ia:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case io:t.y=t.y-Math.floor(t.y);break;case Xi:t.y=t.y<0?0:1;break;case Ia:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}We.DEFAULT_IMAGE=null;We.DEFAULT_MAPPING=gu;We.DEFAULT_ANISOTROPY=1;class _e{constructor(t=0,e=0,i=0,r=1){_e.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,r){return this.x=t,this.y=e,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,r=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*e+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*e+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*e+a[7]*i+a[11]*r+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,r,s;const c=t.elements,l=c[0],u=c[4],h=c[8],f=c[1],m=c[5],_=c[9],g=c[2],p=c[6],d=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-g)<.01&&Math.abs(_-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+g)<.1&&Math.abs(_+p)<.1&&Math.abs(l+m+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const v=(l+1)/2,S=(m+1)/2,D=(d+1)/2,w=(u+f)/4,C=(h+g)/4,T=(_+p)/4;return v>S&&v>D?v<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(v),r=w/i,s=C/i):S>D?S<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),i=w/r,s=T/r):D<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(D),i=C/s,r=T/s),this.set(i,r,s,e),this}let M=Math.sqrt((p-_)*(p-_)+(h-g)*(h-g)+(f-u)*(f-u));return Math.abs(M)<.001&&(M=1),this.x=(p-_)/M,this.y=(h-g)/M,this.z=(f-u)/M,this.w=Math.acos((l+m+d-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class uh extends Nr{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e);const r={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new We(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,r=t.textures.length;i<r;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Du(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Yi extends uh{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Lu extends We{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=rn,this.minFilter=rn,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class fh extends We{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=rn,this.minFilter=rn,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ps{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,s,a,o){let c=i[r+0],l=i[r+1],u=i[r+2],h=i[r+3];const f=s[a+0],m=s[a+1],_=s[a+2],g=s[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h;return}if(o===1){t[e+0]=f,t[e+1]=m,t[e+2]=_,t[e+3]=g;return}if(h!==g||c!==f||l!==m||u!==_){let p=1-o;const d=c*f+l*m+u*_+h*g,M=d>=0?1:-1,v=1-d*d;if(v>Number.EPSILON){const D=Math.sqrt(v),w=Math.atan2(D,d*M);p=Math.sin(p*w)/D,o=Math.sin(o*w)/D}const S=o*M;if(c=c*p+f*S,l=l*p+m*S,u=u*p+_*S,h=h*p+g*S,p===1-o){const D=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=D,l*=D,u*=D,h*=D}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,r,s,a){const o=i[r],c=i[r+1],l=i[r+2],u=i[r+3],h=s[a],f=s[a+1],m=s[a+2],_=s[a+3];return t[e]=o*_+u*h+c*m-l*f,t[e+1]=c*_+u*f+l*h-o*m,t[e+2]=l*_+u*m+o*f-c*h,t[e+3]=u*_-o*h-c*f-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,r=t._y,s=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(i/2),u=o(r/2),h=o(s/2),f=c(i/2),m=c(r/2),_=c(s/2);switch(a){case"XYZ":this._x=f*u*h+l*m*_,this._y=l*m*h-f*u*_,this._z=l*u*_+f*m*h,this._w=l*u*h-f*m*_;break;case"YXZ":this._x=f*u*h+l*m*_,this._y=l*m*h-f*u*_,this._z=l*u*_-f*m*h,this._w=l*u*h+f*m*_;break;case"ZXY":this._x=f*u*h-l*m*_,this._y=l*m*h+f*u*_,this._z=l*u*_+f*m*h,this._w=l*u*h-f*m*_;break;case"ZYX":this._x=f*u*h-l*m*_,this._y=l*m*h+f*u*_,this._z=l*u*_-f*m*h,this._w=l*u*h+f*m*_;break;case"YZX":this._x=f*u*h+l*m*_,this._y=l*m*h+f*u*_,this._z=l*u*_-f*m*h,this._w=l*u*h-f*m*_;break;case"XZY":this._x=f*u*h-l*m*_,this._y=l*m*h-f*u*_,this._z=l*u*_+f*m*h,this._w=l*u*h+f*m*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],r=e[4],s=e[8],a=e[1],o=e[5],c=e[9],l=e[2],u=e[6],h=e[10],f=i+o+h;if(f>0){const m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(u-c)*m,this._y=(s-l)*m,this._z=(a-r)*m}else if(i>o&&i>h){const m=2*Math.sqrt(1+i-o-h);this._w=(u-c)/m,this._x=.25*m,this._y=(r+a)/m,this._z=(s+l)/m}else if(o>h){const m=2*Math.sqrt(1+o-i-h);this._w=(s-l)/m,this._x=(r+a)/m,this._y=.25*m,this._z=(c+u)/m}else{const m=2*Math.sqrt(1+h-i-o);this._w=(a-r)/m,this._x=(s+l)/m,this._y=(c+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ke(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,r=t._y,s=t._z,a=t._w,o=e._x,c=e._y,l=e._z,u=e._w;return this._x=i*u+a*o+r*l-s*c,this._y=r*u+a*c+s*o-i*l,this._z=s*u+a*l+i*c-r*o,this._w=a*u-i*o-r*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,r=this._y,s=this._z,a=this._w;let o=a*t._w+i*t._x+r*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;const c=1-o*o;if(c<=Number.EPSILON){const m=1-e;return this._w=m*a+e*this._w,this._x=m*i+e*this._x,this._y=m*r+e*this._y,this._z=m*s+e*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,o),h=Math.sin((1-e)*u)/l,f=Math.sin(e*u)/l;return this._w=a*h+this._w*f,this._x=i*h+this._x*f,this._y=r*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class mt{constructor(t=0,e=0,i=0){mt.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Yc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Yc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*r,this.y=s[1]*e+s[4]*i+s[7]*r,this.z=s[2]*e+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,r=this.z,s=t.elements,a=1/(s[3]*e+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*e+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*e+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(t){const e=this.x,i=this.y,r=this.z,s=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*r-o*i),u=2*(o*e-s*r),h=2*(s*i-a*e);return this.x=e+c*l+a*h-o*u,this.y=i+c*u+o*l-s*h,this.z=r+c*h+s*u-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*r,this.y=s[1]*e+s[5]*i+s[9]*r,this.z=s[2]*e+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,r=t.y,s=t.z,a=e.x,o=e.y,c=e.z;return this.x=r*c-s*o,this.y=s*a-i*c,this.z=i*o-r*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Eo.copy(this).projectOnVector(t),this.sub(Eo)}reflect(t){return this.sub(Eo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Ke(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Eo=new mt,Yc=new ps;class ms{constructor(t=new mt(1/0,1/0,1/0),e=new mt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(pn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(pn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=pn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,pn):pn.fromBufferAttribute(s,a),pn.applyMatrix4(t.matrixWorld),this.expandByPoint(pn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ss.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ss.copy(i.boundingBox)),Ss.applyMatrix4(t.matrixWorld),this.union(Ss)}const r=t.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,pn),pn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(kr),ys.subVectors(this.max,kr),ji.subVectors(t.a,kr),Ji.subVectors(t.b,kr),Qi.subVectors(t.c,kr),ii.subVectors(Ji,ji),ri.subVectors(Qi,Ji),wi.subVectors(ji,Qi);let e=[0,-ii.z,ii.y,0,-ri.z,ri.y,0,-wi.z,wi.y,ii.z,0,-ii.x,ri.z,0,-ri.x,wi.z,0,-wi.x,-ii.y,ii.x,0,-ri.y,ri.x,0,-wi.y,wi.x,0];return!bo(e,ji,Ji,Qi,ys)||(e=[1,0,0,0,1,0,0,0,1],!bo(e,ji,Ji,Qi,ys))?!1:(Es.crossVectors(ii,ri),e=[Es.x,Es.y,Es.z],bo(e,ji,Ji,Qi,ys))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,pn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(pn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(kn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const kn=[new mt,new mt,new mt,new mt,new mt,new mt,new mt,new mt],pn=new mt,Ss=new ms,ji=new mt,Ji=new mt,Qi=new mt,ii=new mt,ri=new mt,wi=new mt,kr=new mt,ys=new mt,Es=new mt,Ri=new mt;function bo(n,t,e,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){Ri.fromArray(n,s);const o=r.x*Math.abs(Ri.x)+r.y*Math.abs(Ri.y)+r.z*Math.abs(Ri.z),c=t.dot(Ri),l=e.dot(Ri),u=i.dot(Ri);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}const hh=new ms,Hr=new mt,To=new mt;class Tc{constructor(t=new mt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):hh.setFromPoints(t).getCenter(i);let r=0;for(let s=0,a=t.length;s<a;s++)r=Math.max(r,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Hr.subVectors(t,this.center);const e=Hr.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(Hr,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(To.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Hr.copy(t.center).add(To)),this.expandByPoint(Hr.copy(t.center).sub(To))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Hn=new mt,Ao=new mt,bs=new mt,si=new mt,wo=new mt,Ts=new mt,Ro=new mt;class Iu{constructor(t=new mt,e=new mt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Hn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Hn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Hn.copy(this.origin).addScaledVector(this.direction,e),Hn.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){Ao.copy(t).add(e).multiplyScalar(.5),bs.copy(e).sub(t).normalize(),si.copy(this.origin).sub(Ao);const s=t.distanceTo(e)*.5,a=-this.direction.dot(bs),o=si.dot(this.direction),c=-si.dot(bs),l=si.lengthSq(),u=Math.abs(1-a*a);let h,f,m,_;if(u>0)if(h=a*c-o,f=a*o-c,_=s*u,h>=0)if(f>=-_)if(f<=_){const g=1/u;h*=g,f*=g,m=h*(h+a*f+2*o)+f*(a*h+f+2*c)+l}else f=s,h=Math.max(0,-(a*f+o)),m=-h*h+f*(f+2*c)+l;else f=-s,h=Math.max(0,-(a*f+o)),m=-h*h+f*(f+2*c)+l;else f<=-_?(h=Math.max(0,-(-a*s+o)),f=h>0?-s:Math.min(Math.max(-s,-c),s),m=-h*h+f*(f+2*c)+l):f<=_?(h=0,f=Math.min(Math.max(-s,-c),s),m=f*(f+2*c)+l):(h=Math.max(0,-(a*s+o)),f=h>0?s:Math.min(Math.max(-s,-c),s),m=-h*h+f*(f+2*c)+l);else f=a>0?-s:s,h=Math.max(0,-(a*f+o)),m=-h*h+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Ao).addScaledVector(bs,f),m}intersectSphere(t,e){Hn.subVectors(t.center,this.origin);const i=Hn.dot(this.direction),r=Hn.dot(Hn)-i*i,s=t.radius*t.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,s,a,o,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(i=(t.min.x-f.x)*l,r=(t.max.x-f.x)*l):(i=(t.max.x-f.x)*l,r=(t.min.x-f.x)*l),u>=0?(s=(t.min.y-f.y)*u,a=(t.max.y-f.y)*u):(s=(t.max.y-f.y)*u,a=(t.min.y-f.y)*u),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),h>=0?(o=(t.min.z-f.z)*h,c=(t.max.z-f.z)*h):(o=(t.max.z-f.z)*h,c=(t.min.z-f.z)*h),i>c||o>r)||((o>i||i!==i)&&(i=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,Hn)!==null}intersectTriangle(t,e,i,r,s){wo.subVectors(e,t),Ts.subVectors(i,t),Ro.crossVectors(wo,Ts);let a=this.direction.dot(Ro),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;si.subVectors(this.origin,t);const c=o*this.direction.dot(Ts.crossVectors(si,Ts));if(c<0)return null;const l=o*this.direction.dot(wo.cross(si));if(l<0||c+l>a)return null;const u=-o*si.dot(Ro);return u<0?null:this.at(u/a,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class se{constructor(t,e,i,r,s,a,o,c,l,u,h,f,m,_,g,p){se.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,a,o,c,l,u,h,f,m,_,g,p)}set(t,e,i,r,s,a,o,c,l,u,h,f,m,_,g,p){const d=this.elements;return d[0]=t,d[4]=e,d[8]=i,d[12]=r,d[1]=s,d[5]=a,d[9]=o,d[13]=c,d[2]=l,d[6]=u,d[10]=h,d[14]=f,d[3]=m,d[7]=_,d[11]=g,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new se().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,r=1/tr.setFromMatrixColumn(t,0).length(),s=1/tr.setFromMatrixColumn(t,1).length(),a=1/tr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,r=t.y,s=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){const f=a*u,m=a*h,_=o*u,g=o*h;e[0]=c*u,e[4]=-c*h,e[8]=l,e[1]=m+_*l,e[5]=f-g*l,e[9]=-o*c,e[2]=g-f*l,e[6]=_+m*l,e[10]=a*c}else if(t.order==="YXZ"){const f=c*u,m=c*h,_=l*u,g=l*h;e[0]=f+g*o,e[4]=_*o-m,e[8]=a*l,e[1]=a*h,e[5]=a*u,e[9]=-o,e[2]=m*o-_,e[6]=g+f*o,e[10]=a*c}else if(t.order==="ZXY"){const f=c*u,m=c*h,_=l*u,g=l*h;e[0]=f-g*o,e[4]=-a*h,e[8]=_+m*o,e[1]=m+_*o,e[5]=a*u,e[9]=g-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const f=a*u,m=a*h,_=o*u,g=o*h;e[0]=c*u,e[4]=_*l-m,e[8]=f*l+g,e[1]=c*h,e[5]=g*l+f,e[9]=m*l-_,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const f=a*c,m=a*l,_=o*c,g=o*l;e[0]=c*u,e[4]=g-f*h,e[8]=_*h+m,e[1]=h,e[5]=a*u,e[9]=-o*u,e[2]=-l*u,e[6]=m*h+_,e[10]=f-g*h}else if(t.order==="XZY"){const f=a*c,m=a*l,_=o*c,g=o*l;e[0]=c*u,e[4]=-h,e[8]=l*u,e[1]=f*h+g,e[5]=a*u,e[9]=m*h-_,e[2]=_*h-m,e[6]=o*u,e[10]=g*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(dh,t,ph)}lookAt(t,e,i){const r=this.elements;return Qe.subVectors(t,e),Qe.lengthSq()===0&&(Qe.z=1),Qe.normalize(),oi.crossVectors(i,Qe),oi.lengthSq()===0&&(Math.abs(i.z)===1?Qe.x+=1e-4:Qe.z+=1e-4,Qe.normalize(),oi.crossVectors(i,Qe)),oi.normalize(),As.crossVectors(Qe,oi),r[0]=oi.x,r[4]=As.x,r[8]=Qe.x,r[1]=oi.y,r[5]=As.y,r[9]=Qe.y,r[2]=oi.z,r[6]=As.z,r[10]=Qe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,r=e.elements,s=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],u=i[1],h=i[5],f=i[9],m=i[13],_=i[2],g=i[6],p=i[10],d=i[14],M=i[3],v=i[7],S=i[11],D=i[15],w=r[0],C=r[4],T=r[8],y=r[12],x=r[1],E=r[5],R=r[9],A=r[13],P=r[2],U=r[6],N=r[10],F=r[14],B=r[3],X=r[7],k=r[11],$=r[15];return s[0]=a*w+o*x+c*P+l*B,s[4]=a*C+o*E+c*U+l*X,s[8]=a*T+o*R+c*N+l*k,s[12]=a*y+o*A+c*F+l*$,s[1]=u*w+h*x+f*P+m*B,s[5]=u*C+h*E+f*U+m*X,s[9]=u*T+h*R+f*N+m*k,s[13]=u*y+h*A+f*F+m*$,s[2]=_*w+g*x+p*P+d*B,s[6]=_*C+g*E+p*U+d*X,s[10]=_*T+g*R+p*N+d*k,s[14]=_*y+g*A+p*F+d*$,s[3]=M*w+v*x+S*P+D*B,s[7]=M*C+v*E+S*U+D*X,s[11]=M*T+v*R+S*N+D*k,s[15]=M*y+v*A+S*F+D*$,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],r=t[8],s=t[12],a=t[1],o=t[5],c=t[9],l=t[13],u=t[2],h=t[6],f=t[10],m=t[14],_=t[3],g=t[7],p=t[11],d=t[15];return _*(+s*c*h-r*l*h-s*o*f+i*l*f+r*o*m-i*c*m)+g*(+e*c*m-e*l*f+s*a*f-r*a*m+r*l*u-s*c*u)+p*(+e*l*h-e*o*m-s*a*h+i*a*m+s*o*u-i*l*u)+d*(-r*o*u-e*c*h+e*o*f+r*a*h-i*a*f+i*c*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],h=t[9],f=t[10],m=t[11],_=t[12],g=t[13],p=t[14],d=t[15],M=h*p*l-g*f*l+g*c*m-o*p*m-h*c*d+o*f*d,v=_*f*l-u*p*l-_*c*m+a*p*m+u*c*d-a*f*d,S=u*g*l-_*h*l+_*o*m-a*g*m-u*o*d+a*h*d,D=_*h*c-u*g*c-_*o*f+a*g*f+u*o*p-a*h*p,w=e*M+i*v+r*S+s*D;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/w;return t[0]=M*C,t[1]=(g*f*s-h*p*s-g*r*m+i*p*m+h*r*d-i*f*d)*C,t[2]=(o*p*s-g*c*s+g*r*l-i*p*l-o*r*d+i*c*d)*C,t[3]=(h*c*s-o*f*s-h*r*l+i*f*l+o*r*m-i*c*m)*C,t[4]=v*C,t[5]=(u*p*s-_*f*s+_*r*m-e*p*m-u*r*d+e*f*d)*C,t[6]=(_*c*s-a*p*s-_*r*l+e*p*l+a*r*d-e*c*d)*C,t[7]=(a*f*s-u*c*s+u*r*l-e*f*l-a*r*m+e*c*m)*C,t[8]=S*C,t[9]=(_*h*s-u*g*s-_*i*m+e*g*m+u*i*d-e*h*d)*C,t[10]=(a*g*s-_*o*s+_*i*l-e*g*l-a*i*d+e*o*d)*C,t[11]=(u*o*s-a*h*s-u*i*l+e*h*l+a*i*m-e*o*m)*C,t[12]=D*C,t[13]=(u*g*r-_*h*r+_*i*f-e*g*f-u*i*p+e*h*p)*C,t[14]=(_*o*r-a*g*r-_*i*c+e*g*c+a*i*p-e*o*p)*C,t[15]=(a*h*r-u*o*r+u*i*c-e*h*c-a*i*f+e*o*f)*C,this}scale(t){const e=this.elements,i=t.x,r=t.y,s=t.z;return e[0]*=i,e[4]*=r,e[8]*=s,e[1]*=i,e[5]*=r,e[9]*=s,e[2]*=i,e[6]*=r,e[10]*=s,e[3]*=i,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),r=Math.sin(e),s=1-i,a=t.x,o=t.y,c=t.z,l=s*a,u=s*o;return this.set(l*a+i,l*o-r*c,l*c+r*o,0,l*o+r*c,u*o+i,u*c-r*a,0,l*c-r*o,u*c+r*a,s*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,s,a){return this.set(1,i,s,0,t,1,a,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){const r=this.elements,s=e._x,a=e._y,o=e._z,c=e._w,l=s+s,u=a+a,h=o+o,f=s*l,m=s*u,_=s*h,g=a*u,p=a*h,d=o*h,M=c*l,v=c*u,S=c*h,D=i.x,w=i.y,C=i.z;return r[0]=(1-(g+d))*D,r[1]=(m+S)*D,r[2]=(_-v)*D,r[3]=0,r[4]=(m-S)*w,r[5]=(1-(f+d))*w,r[6]=(p+M)*w,r[7]=0,r[8]=(_+v)*C,r[9]=(p-M)*C,r[10]=(1-(f+g))*C,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){const r=this.elements;let s=tr.set(r[0],r[1],r[2]).length();const a=tr.set(r[4],r[5],r[6]).length(),o=tr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],mn.copy(this);const l=1/s,u=1/a,h=1/o;return mn.elements[0]*=l,mn.elements[1]*=l,mn.elements[2]*=l,mn.elements[4]*=u,mn.elements[5]*=u,mn.elements[6]*=u,mn.elements[8]*=h,mn.elements[9]*=h,mn.elements[10]*=h,e.setFromRotationMatrix(mn),i.x=s,i.y=a,i.z=o,this}makePerspective(t,e,i,r,s,a,o=jn){const c=this.elements,l=2*s/(e-t),u=2*s/(i-r),h=(e+t)/(e-t),f=(i+r)/(i-r);let m,_;if(o===jn)m=-(a+s)/(a-s),_=-2*a*s/(a-s);else if(o===ro)m=-a/(a-s),_=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,r,s,a,o=jn){const c=this.elements,l=1/(e-t),u=1/(i-r),h=1/(a-s),f=(e+t)*l,m=(i+r)*u;let _,g;if(o===jn)_=(a+s)*h,g=-2*h;else if(o===ro)_=s*h,g=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=g,c[14]=-_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const tr=new mt,mn=new se,dh=new mt(0,0,0),ph=new mt(1,1,1),oi=new mt,As=new mt,Qe=new mt,$c=new se,Kc=new ps;class On{constructor(t=0,e=0,i=0,r=On.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const r=t.elements,s=r[0],a=r[4],o=r[8],c=r[1],l=r[5],u=r[9],h=r[2],f=r[6],m=r[10];switch(e){case"XYZ":this._y=Math.asin(Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Ke(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ke(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return $c.makeRotationFromQuaternion(t),this.setFromRotationMatrix($c,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Kc.setFromEuler(this),this.setFromQuaternion(Kc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}On.DEFAULT_ORDER="XYZ";class Ac{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let mh=0;const Zc=new mt,er=new ps,Vn=new se,ws=new mt,Vr=new mt,gh=new mt,_h=new ps,jc=new mt(1,0,0),Jc=new mt(0,1,0),Qc=new mt(0,0,1),tl={type:"added"},vh={type:"removed"},nr={type:"childadded",child:null},Co={type:"childremoved",child:null};class Ie extends Nr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mh++}),this.uuid=ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ie.DEFAULT_UP.clone();const t=new mt,e=new On,i=new ps,r=new mt(1,1,1);function s(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new se},normalMatrix:{value:new qt}}),this.matrix=new se,this.matrixWorld=new se,this.matrixAutoUpdate=Ie.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ie.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ac,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return er.setFromAxisAngle(t,e),this.quaternion.multiply(er),this}rotateOnWorldAxis(t,e){return er.setFromAxisAngle(t,e),this.quaternion.premultiply(er),this}rotateX(t){return this.rotateOnAxis(jc,t)}rotateY(t){return this.rotateOnAxis(Jc,t)}rotateZ(t){return this.rotateOnAxis(Qc,t)}translateOnAxis(t,e){return Zc.copy(t).applyQuaternion(this.quaternion),this.position.add(Zc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(jc,t)}translateY(t){return this.translateOnAxis(Jc,t)}translateZ(t){return this.translateOnAxis(Qc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Vn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ws.copy(t):ws.set(t,e,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Vr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vn.lookAt(Vr,ws,this.up):Vn.lookAt(ws,Vr,this.up),this.quaternion.setFromRotationMatrix(Vn),r&&(Vn.extractRotation(r.matrixWorld),er.setFromRotationMatrix(Vn),this.quaternion.premultiply(er.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(tl),nr.child=t,this.dispatchEvent(nr),nr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(vh),Co.child=t,this.dispatchEvent(Co),Co.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Vn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Vn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Vn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(tl),nr.child=t,this.dispatchEvent(nr),nr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vr,t,gh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vr,_h,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];s(t.shapes,h)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(t.materials,this.material[c]));r.material=o}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];r.animations.push(s(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),l=a(t.textures),u=a(t.images),h=a(t.shapes),f=a(t.skeletons),m=a(t.animations),_=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),m.length>0&&(i.animations=m),_.length>0&&(i.nodes=_)}return i.object=r,i;function a(o){const c=[];for(const l in o){const u=o[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const r=t.children[i];this.add(r.clone())}return this}}Ie.DEFAULT_UP=new mt(0,1,0);Ie.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ie.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const gn=new mt,Gn=new mt,Po=new mt,Wn=new mt,ir=new mt,rr=new mt,el=new mt,Do=new mt,Lo=new mt,Io=new mt,Uo=new _e,No=new _e,Fo=new _e;class Mn{constructor(t=new mt,e=new mt,i=new mt){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,r){r.subVectors(i,e),gn.subVectors(t,e),r.cross(gn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,i,r,s){gn.subVectors(r,e),Gn.subVectors(i,e),Po.subVectors(t,e);const a=gn.dot(gn),o=gn.dot(Gn),c=gn.dot(Po),l=Gn.dot(Gn),u=Gn.dot(Po),h=a*l-o*o;if(h===0)return s.set(0,0,0),null;const f=1/h,m=(l*c-o*u)*f,_=(a*u-o*c)*f;return s.set(1-m-_,_,m)}static containsPoint(t,e,i,r){return this.getBarycoord(t,e,i,r,Wn)===null?!1:Wn.x>=0&&Wn.y>=0&&Wn.x+Wn.y<=1}static getInterpolation(t,e,i,r,s,a,o,c){return this.getBarycoord(t,e,i,r,Wn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Wn.x),c.addScaledVector(a,Wn.y),c.addScaledVector(o,Wn.z),c)}static getInterpolatedAttribute(t,e,i,r,s,a){return Uo.setScalar(0),No.setScalar(0),Fo.setScalar(0),Uo.fromBufferAttribute(t,e),No.fromBufferAttribute(t,i),Fo.fromBufferAttribute(t,r),a.setScalar(0),a.addScaledVector(Uo,s.x),a.addScaledVector(No,s.y),a.addScaledVector(Fo,s.z),a}static isFrontFacing(t,e,i,r){return gn.subVectors(i,e),Gn.subVectors(t,e),gn.cross(Gn).dot(r)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,r){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,i,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return gn.subVectors(this.c,this.b),Gn.subVectors(this.a,this.b),gn.cross(Gn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Mn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Mn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,r,s){return Mn.getInterpolation(t,this.a,this.b,this.c,e,i,r,s)}containsPoint(t){return Mn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Mn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,r=this.b,s=this.c;let a,o;ir.subVectors(r,i),rr.subVectors(s,i),Do.subVectors(t,i);const c=ir.dot(Do),l=rr.dot(Do);if(c<=0&&l<=0)return e.copy(i);Lo.subVectors(t,r);const u=ir.dot(Lo),h=rr.dot(Lo);if(u>=0&&h<=u)return e.copy(r);const f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return a=c/(c-u),e.copy(i).addScaledVector(ir,a);Io.subVectors(t,s);const m=ir.dot(Io),_=rr.dot(Io);if(_>=0&&m<=_)return e.copy(s);const g=m*l-c*_;if(g<=0&&l>=0&&_<=0)return o=l/(l-_),e.copy(i).addScaledVector(rr,o);const p=u*_-m*h;if(p<=0&&h-u>=0&&m-_>=0)return el.subVectors(s,r),o=(h-u)/(h-u+(m-_)),e.copy(r).addScaledVector(el,o);const d=1/(p+g+f);return a=g*d,o=f*d,e.copy(i).addScaledVector(ir,a).addScaledVector(rr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Uu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ai={h:0,s:0,l:0},Rs={h:0,s:0,l:0};function Oo(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class te{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=an){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Qt.toWorkingColorSpace(this,e),this}setRGB(t,e,i,r=Qt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Qt.toWorkingColorSpace(this,r),this}setHSL(t,e,i,r=Qt.workingColorSpace){if(t=nh(t,1),e=Ke(e,0,1),i=Ke(i,0,1),e===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+e):i+e-i*e,a=2*i-s;this.r=Oo(a,s,t+1/3),this.g=Oo(a,s,t),this.b=Oo(a,s,t-1/3)}return Qt.toWorkingColorSpace(this,r),this}setStyle(t,e=an){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=an){const i=Uu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Qn(t.r),this.g=Qn(t.g),this.b=Qn(t.b),this}copyLinearToSRGB(t){return this.r=yr(t.r),this.g=yr(t.g),this.b=yr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=an){return Qt.fromWorkingColorSpace(Oe.copy(this),t),Math.round(Ke(Oe.r*255,0,255))*65536+Math.round(Ke(Oe.g*255,0,255))*256+Math.round(Ke(Oe.b*255,0,255))}getHexString(t=an){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Qt.workingColorSpace){Qt.fromWorkingColorSpace(Oe.copy(this),e);const i=Oe.r,r=Oe.g,s=Oe.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let c,l;const u=(o+a)/2;if(o===a)c=0,l=0;else{const h=a-o;switch(l=u<=.5?h/(a+o):h/(2-a-o),a){case i:c=(r-s)/h+(r<s?6:0);break;case r:c=(s-i)/h+2;break;case s:c=(i-r)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=Qt.workingColorSpace){return Qt.fromWorkingColorSpace(Oe.copy(this),e),t.r=Oe.r,t.g=Oe.g,t.b=Oe.b,t}getStyle(t=an){Qt.fromWorkingColorSpace(Oe.copy(this),t);const e=Oe.r,i=Oe.g,r=Oe.b;return t!==an?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(ai),this.setHSL(ai.h+t,ai.s+e,ai.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ai),t.getHSL(Rs);const i=Mo(ai.h,Rs.h,e),r=Mo(ai.s,Rs.s,e),s=Mo(ai.l,Rs.l,e);return this.setHSL(i,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*r,this.g=s[1]*e+s[4]*i+s[7]*r,this.b=s[2]*e+s[5]*i+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Oe=new te;te.NAMES=Uu;let xh=0;class gs extends Nr{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xh++}),this.uuid=ds(),this.name="",this.blending=Mr,this.side=Ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ya,this.blendDst=Ea,this.blendEquation=Vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new te(0,0,0),this.blendAlpha=0,this.depthFunc=Ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ki,this.stencilZFail=Ki,this.stencilZPass=Ki,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Mr&&(i.blending=this.blending),this.side!==Ti&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ya&&(i.blendSrc=this.blendSrc),this.blendDst!==Ea&&(i.blendDst=this.blendDst),this.blendEquation!==Vi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ar&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Bc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ki&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ki&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ki&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const c=s[o];delete c.metadata,a.push(c)}return a}if(e){const s=r(t.textures),a=r(t.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const r=e.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Nu extends gs{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=mu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Se=new mt,Cs=new ee;class Ee{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=zc,this.updateRanges=[],this.gpuType=Zn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Cs.fromBufferAttribute(this,e),Cs.applyMatrix3(t),this.setXY(e,Cs.x,Cs.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix3(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix4(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Se.fromBufferAttribute(this,e),Se.applyNormalMatrix(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Se.fromBufferAttribute(this,e),Se.transformDirection(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=zr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ye(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=zr(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=zr(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=zr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=zr(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),i=Ye(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),i=Ye(i,this.array),r=Ye(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),i=Ye(i,this.array),r=Ye(r,this.array),s=Ye(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==zc&&(t.usage=this.usage),t}}class po extends Ee{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Fu extends Ee{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Fn extends Ee{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Mh=0;const on=new se,Bo=new Ie,sr=new mt,tn=new ms,Gr=new ms,Re=new mt;class Bn extends Nr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mh++}),this.uuid=ds(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Pu(t)?Fu:po)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new qt().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return on.makeRotationFromQuaternion(t),this.applyMatrix4(on),this}rotateX(t){return on.makeRotationX(t),this.applyMatrix4(on),this}rotateY(t){return on.makeRotationY(t),this.applyMatrix4(on),this}rotateZ(t){return on.makeRotationZ(t),this.applyMatrix4(on),this}translate(t,e,i){return on.makeTranslation(t,e,i),this.applyMatrix4(on),this}scale(t,e,i){return on.makeScale(t,e,i),this.applyMatrix4(on),this}lookAt(t){return Bo.lookAt(t),Bo.updateMatrix(),this.applyMatrix4(Bo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(sr).negate(),this.translate(sr.x,sr.y,sr.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let r=0,s=t.length;r<s;r++){const a=t[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Fn(i,3))}else{for(let i=0,r=e.count;i<r;i++){const s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ms);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new mt(-1/0,-1/0,-1/0),new mt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){const s=e[i];tn.setFromBufferAttribute(s),this.morphTargetsRelative?(Re.addVectors(this.boundingBox.min,tn.min),this.boundingBox.expandByPoint(Re),Re.addVectors(this.boundingBox.max,tn.max),this.boundingBox.expandByPoint(Re)):(this.boundingBox.expandByPoint(tn.min),this.boundingBox.expandByPoint(tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Tc);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new mt,1/0);return}if(t){const i=this.boundingSphere.center;if(tn.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){const o=e[s];Gr.setFromBufferAttribute(o),this.morphTargetsRelative?(Re.addVectors(tn.min,Gr.min),tn.expandByPoint(Re),Re.addVectors(tn.max,Gr.max),tn.expandByPoint(Re)):(tn.expandByPoint(Gr.min),tn.expandByPoint(Gr.max))}tn.getCenter(i);let r=0;for(let s=0,a=t.count;s<a;s++)Re.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared(Re));if(e)for(let s=0,a=e.length;s<a;s++){const o=e[s],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Re.fromBufferAttribute(o,l),c&&(sr.fromBufferAttribute(t,l),Re.add(sr)),r=Math.max(r,i.distanceToSquared(Re))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ee(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let T=0;T<i.count;T++)o[T]=new mt,c[T]=new mt;const l=new mt,u=new mt,h=new mt,f=new ee,m=new ee,_=new ee,g=new mt,p=new mt;function d(T,y,x){l.fromBufferAttribute(i,T),u.fromBufferAttribute(i,y),h.fromBufferAttribute(i,x),f.fromBufferAttribute(s,T),m.fromBufferAttribute(s,y),_.fromBufferAttribute(s,x),u.sub(l),h.sub(l),m.sub(f),_.sub(f);const E=1/(m.x*_.y-_.x*m.y);isFinite(E)&&(g.copy(u).multiplyScalar(_.y).addScaledVector(h,-m.y).multiplyScalar(E),p.copy(h).multiplyScalar(m.x).addScaledVector(u,-_.x).multiplyScalar(E),o[T].add(g),o[y].add(g),o[x].add(g),c[T].add(p),c[y].add(p),c[x].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let T=0,y=M.length;T<y;++T){const x=M[T],E=x.start,R=x.count;for(let A=E,P=E+R;A<P;A+=3)d(t.getX(A+0),t.getX(A+1),t.getX(A+2))}const v=new mt,S=new mt,D=new mt,w=new mt;function C(T){D.fromBufferAttribute(r,T),w.copy(D);const y=o[T];v.copy(y),v.sub(D.multiplyScalar(D.dot(y))).normalize(),S.crossVectors(w,y);const E=S.dot(c[T])<0?-1:1;a.setXYZW(T,v.x,v.y,v.z,E)}for(let T=0,y=M.length;T<y;++T){const x=M[T],E=x.start,R=x.count;for(let A=E,P=E+R;A<P;A+=3)C(t.getX(A+0)),C(t.getX(A+1)),C(t.getX(A+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ee(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,m=i.count;f<m;f++)i.setXYZ(f,0,0,0);const r=new mt,s=new mt,a=new mt,o=new mt,c=new mt,l=new mt,u=new mt,h=new mt;if(t)for(let f=0,m=t.count;f<m;f+=3){const _=t.getX(f+0),g=t.getX(f+1),p=t.getX(f+2);r.fromBufferAttribute(e,_),s.fromBufferAttribute(e,g),a.fromBufferAttribute(e,p),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),o.fromBufferAttribute(i,_),c.fromBufferAttribute(i,g),l.fromBufferAttribute(i,p),o.add(u),c.add(u),l.add(u),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(g,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,m=e.count;f<m;f+=3)r.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Re.fromBufferAttribute(t,e),Re.normalize(),t.setXYZ(e,Re.x,Re.y,Re.z)}toNonIndexed(){function t(o,c){const l=o.array,u=o.itemSize,h=o.normalized,f=new l.constructor(c.length*u);let m=0,_=0;for(let g=0,p=c.length;g<p;g++){o.isInterleavedBufferAttribute?m=c[g]*o.data.stride+o.offset:m=c[g]*u;for(let d=0;d<u;d++)f[_++]=l[m++]}return new Ee(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Bn,i=this.index.array,r=this.attributes;for(const o in r){const c=r[o],l=t(c,i);e.setAttribute(o,l)}const s=this.morphAttributes;for(const o in s){const c=[],l=s[o];for(let u=0,h=l.length;u<h;u++){const f=l[u],m=t(f,i);c.push(m)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){const m=l[h];u.push(m.toJSON(t.data))}u.length>0&&(r[c]=u,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const r=t.attributes;for(const l in r){const u=r[l];this.setAttribute(l,u.clone(e))}const s=t.morphAttributes;for(const l in s){const u=[],h=s[l];for(let f=0,m=h.length;f<m;f++)u.push(h[f].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,u=a.length;l<u;l++){const h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const nl=new se,Ci=new Iu,Ps=new Tc,il=new mt,Ds=new mt,Ls=new mt,Is=new mt,zo=new mt,Us=new mt,rl=new mt,Ns=new mt;class bn extends Ie{constructor(t=new Bn,e=new Nu){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(r,t);const o=this.morphTargetInfluences;if(s&&o){Us.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const u=o[c],h=s[c];u!==0&&(zo.fromBufferAttribute(h,t),a?Us.addScaledVector(zo,u):Us.addScaledVector(zo.sub(e),u))}e.add(Us)}return e}raycast(t,e){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ps.copy(i.boundingSphere),Ps.applyMatrix4(s),Ci.copy(t.ray).recast(t.near),!(Ps.containsPoint(Ci.origin)===!1&&(Ci.intersectSphere(Ps,il)===null||Ci.origin.distanceToSquared(il)>(t.far-t.near)**2))&&(nl.copy(s).invert(),Ci.copy(t.ray).applyMatrix4(nl),!(i.boundingBox!==null&&Ci.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ci)))}_computeIntersections(t,e,i){let r;const s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,m=s.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,g=f.length;_<g;_++){const p=f[_],d=a[p.materialIndex],M=Math.max(p.start,m.start),v=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let S=M,D=v;S<D;S+=3){const w=o.getX(S),C=o.getX(S+1),T=o.getX(S+2);r=Fs(this,d,t,i,l,u,h,w,C,T),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=p.materialIndex,e.push(r))}}else{const _=Math.max(0,m.start),g=Math.min(o.count,m.start+m.count);for(let p=_,d=g;p<d;p+=3){const M=o.getX(p),v=o.getX(p+1),S=o.getX(p+2);r=Fs(this,a,t,i,l,u,h,M,v,S),r&&(r.faceIndex=Math.floor(p/3),e.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let _=0,g=f.length;_<g;_++){const p=f[_],d=a[p.materialIndex],M=Math.max(p.start,m.start),v=Math.min(c.count,Math.min(p.start+p.count,m.start+m.count));for(let S=M,D=v;S<D;S+=3){const w=S,C=S+1,T=S+2;r=Fs(this,d,t,i,l,u,h,w,C,T),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=p.materialIndex,e.push(r))}}else{const _=Math.max(0,m.start),g=Math.min(c.count,m.start+m.count);for(let p=_,d=g;p<d;p+=3){const M=p,v=p+1,S=p+2;r=Fs(this,a,t,i,l,u,h,M,v,S),r&&(r.faceIndex=Math.floor(p/3),e.push(r))}}}}function Sh(n,t,e,i,r,s,a,o){let c;if(t.side===Ze?c=i.intersectTriangle(a,s,r,!0,o):c=i.intersectTriangle(r,s,a,t.side===Ti,o),c===null)return null;Ns.copy(o),Ns.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(Ns);return l<e.near||l>e.far?null:{distance:l,point:Ns.clone(),object:n}}function Fs(n,t,e,i,r,s,a,o,c,l){n.getVertexPosition(o,Ds),n.getVertexPosition(c,Ls),n.getVertexPosition(l,Is);const u=Sh(n,t,e,i,Ds,Ls,Is,rl);if(u){const h=new mt;Mn.getBarycoord(rl,Ds,Ls,Is,h),r&&(u.uv=Mn.getInterpolatedAttribute(r,o,c,l,h,new ee)),s&&(u.uv1=Mn.getInterpolatedAttribute(s,o,c,l,h,new ee)),a&&(u.normal=Mn.getInterpolatedAttribute(a,o,c,l,h,new mt),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const f={a:o,b:c,c:l,normal:new mt,materialIndex:0};Mn.getNormal(Ds,Ls,Is,f.normal),u.face=f,u.barycoord=h}return u}class _s extends Bn{constructor(t=1,e=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const c=[],l=[],u=[],h=[];let f=0,m=0;_("z","y","x",-1,-1,i,e,t,a,s,0),_("z","y","x",1,-1,i,e,-t,a,s,1),_("x","z","y",1,1,t,i,e,r,a,2),_("x","z","y",1,-1,t,i,-e,r,a,3),_("x","y","z",1,-1,t,e,i,r,s,4),_("x","y","z",-1,-1,t,e,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new Fn(l,3)),this.setAttribute("normal",new Fn(u,3)),this.setAttribute("uv",new Fn(h,2));function _(g,p,d,M,v,S,D,w,C,T,y){const x=S/C,E=D/T,R=S/2,A=D/2,P=w/2,U=C+1,N=T+1;let F=0,B=0;const X=new mt;for(let k=0;k<N;k++){const $=k*E-A;for(let at=0;at<U;at++){const st=at*x-R;X[g]=st*M,X[p]=$*v,X[d]=P,l.push(X.x,X.y,X.z),X[g]=0,X[p]=0,X[d]=w>0?1:-1,u.push(X.x,X.y,X.z),h.push(at/C),h.push(1-k/T),F+=1}}for(let k=0;k<T;k++)for(let $=0;$<C;$++){const at=f+$+U*k,st=f+$+U*(k+1),z=f+($+1)+U*(k+1),Y=f+($+1)+U*k;c.push(at,st,Y),c.push(st,z,Y),B+=6}o.addGroup(m,B,y),m+=B,f+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Dr(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const r=n[e][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone():Array.isArray(r)?t[e][i]=r.slice():t[e][i]=r}}return t}function ke(n){const t={};for(let e=0;e<n.length;e++){const i=Dr(n[e]);for(const r in i)t[r]=i[r]}return t}function yh(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Ou(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Qt.workingColorSpace}const Eh={clone:Dr,merge:ke};var bh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Th=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ai extends gs{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bh,this.fragmentShader=Th,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Dr(t.uniforms),this.uniformsGroups=yh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?e.uniforms[r]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[r]={type:"m4",value:a.toArray()}:e.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Bu extends Ie{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new se,this.projectionMatrix=new se,this.projectionMatrixInverse=new se,this.coordinateSystem=jn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ci=new mt,sl=new ee,ol=new ee;class xn extends Bu{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=oc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(xo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return oc*2*Math.atan(Math.tan(xo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ci.x,ci.y).multiplyScalar(-t/ci.z),ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ci.x,ci.y).multiplyScalar(-t/ci.z)}getViewSize(t,e){return this.getViewBounds(t,sl,ol),e.subVectors(ol,sl)}setViewOffset(t,e,i,r,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(xo*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/c,e-=a.offsetY*i/l,r*=a.width/c,i*=a.height/l}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const or=-90,ar=1;class Ah extends Ie{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new xn(or,ar,t,e);r.layers=this.layers,this.add(r);const s=new xn(or,ar,t,e);s.layers=this.layers,this.add(s);const a=new xn(or,ar,t,e);a.layers=this.layers,this.add(a);const o=new xn(or,ar,t,e);o.layers=this.layers,this.add(o);const c=new xn(or,ar,t,e);c.layers=this.layers,this.add(c);const l=new xn(or,ar,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,r,s,a,o,c]=e;for(const l of e)this.remove(l);if(t===jn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ro)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,c,l,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;const g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,r),t.render(e,s),t.setRenderTarget(i,1,r),t.render(e,a),t.setRenderTarget(i,2,r),t.render(e,o),t.setRenderTarget(i,3,r),t.render(e,c),t.setRenderTarget(i,4,r),t.render(e,l),i.texture.generateMipmaps=g,t.setRenderTarget(i,5,r),t.render(e,u),t.setRenderTarget(h,f,m),t.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class zu extends We{constructor(t,e,i,r,s,a,o,c,l,u){t=t!==void 0?t:[],e=e!==void 0?e:wr,super(t,e,i,r,s,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class wh extends Yi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new zu(r,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:yn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new _s(5,5,5),s=new Ai({name:"CubemapFromEquirect",uniforms:Dr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ze,blending:Si});s.uniforms.tEquirect.value=e;const a=new bn(r,s),o=e.minFilter;return e.minFilter===_i&&(e.minFilter=yn),new Ah(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,r){const s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,r);t.setRenderTarget(s)}}const ko=new mt,Rh=new mt,Ch=new qt;class Oi{constructor(t=new mt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const r=ko.subVectors(i,e).cross(Rh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(ko),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Ch.getNormalMatrix(t),r=this.coplanarPoint(ko).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Pi=new Tc,Os=new mt;class wc{constructor(t=new Oi,e=new Oi,i=new Oi,r=new Oi,s=new Oi,a=new Oi){this.planes=[t,e,i,r,s,a]}set(t,e,i,r,s,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=jn){const i=this.planes,r=t.elements,s=r[0],a=r[1],o=r[2],c=r[3],l=r[4],u=r[5],h=r[6],f=r[7],m=r[8],_=r[9],g=r[10],p=r[11],d=r[12],M=r[13],v=r[14],S=r[15];if(i[0].setComponents(c-s,f-l,p-m,S-d).normalize(),i[1].setComponents(c+s,f+l,p+m,S+d).normalize(),i[2].setComponents(c+a,f+u,p+_,S+M).normalize(),i[3].setComponents(c-a,f-u,p-_,S-M).normalize(),i[4].setComponents(c-o,f-h,p-g,S-v).normalize(),e===jn)i[5].setComponents(c+o,f+h,p+g,S+v).normalize();else if(e===ro)i[5].setComponents(o,h,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Pi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Pi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Pi)}intersectsSprite(t){return Pi.center.set(0,0,0),Pi.radius=.7071067811865476,Pi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Pi)}intersectsSphere(t){const e=this.planes,i=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const r=e[i];if(Os.x=r.normal.x>0?t.max.x:t.min.x,Os.y=r.normal.y>0?t.max.y:t.min.y,Os.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Os)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function ku(){let n=null,t=!1,e=null,i=null;function r(s,a){e(s,a),i=n.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(r),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function Ph(n){const t=new WeakMap;function e(o,c){const l=o.array,u=o.usage,h=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,u),o.onUploadCallback();let m;if(l instanceof Float32Array)m=n.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=n.SHORT;else if(l instanceof Uint32Array)m=n.UNSIGNED_INT;else if(l instanceof Int32Array)m=n.INT;else if(l instanceof Int8Array)m=n.BYTE;else if(l instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,c,l){const u=c.array,h=c.updateRanges;if(n.bindBuffer(l,o),h.length===0)n.bufferSubData(l,0,u);else{h.sort((m,_)=>m.start-_.start);let f=0;for(let m=1;m<h.length;m++){const _=h[f],g=h[m];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++f,h[f]=g)}h.length=f+1;for(let m=0,_=h.length;m<_;m++){const g=h[m];n.bufferSubData(l,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(n.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:r,remove:s,update:a}}class mo extends Bn{constructor(t=1,e=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:r};const s=t/2,a=e/2,o=Math.floor(i),c=Math.floor(r),l=o+1,u=c+1,h=t/o,f=e/c,m=[],_=[],g=[],p=[];for(let d=0;d<u;d++){const M=d*f-a;for(let v=0;v<l;v++){const S=v*h-s;_.push(S,-M,0),g.push(0,0,1),p.push(v/o),p.push(1-d/c)}}for(let d=0;d<c;d++)for(let M=0;M<o;M++){const v=M+l*d,S=M+l*(d+1),D=M+1+l*(d+1),w=M+1+l*d;m.push(v,S,w),m.push(S,D,w)}this.setIndex(m),this.setAttribute("position",new Fn(_,3)),this.setAttribute("normal",new Fn(g,3)),this.setAttribute("uv",new Fn(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new mo(t.width,t.height,t.widthSegments,t.heightSegments)}}var Dh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lh=`#ifdef USE_ALPHAHASH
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
#endif`,Ih=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Uh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Oh=`#ifdef USE_AOMAP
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
#endif`,Bh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zh=`#ifdef USE_BATCHING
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
#endif`,kh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wh=`#ifdef USE_IRIDESCENCE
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
#endif`,Xh=`#ifdef USE_BUMPMAP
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
#endif`,qh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Yh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$h=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Kh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zh=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,jh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Jh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Qh=`#if defined( USE_COLOR_ALPHA )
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
#endif`,td=`#define PI 3.141592653589793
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
} // validated`,ed=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,nd=`vec3 transformedNormal = objectNormal;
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
#endif`,id=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,od=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ad="gl_FragColor = linearToOutputTexel( gl_FragColor );",cd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ld=`#ifdef USE_ENVMAP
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
#endif`,ud=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,fd=`#ifdef USE_ENVMAP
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
#endif`,hd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dd=`#ifdef USE_ENVMAP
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
#endif`,pd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,md=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_d=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vd=`#ifdef USE_GRADIENTMAP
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
}`,xd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Md=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yd=`uniform bool receiveShadow;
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
#endif`,Ed=`#ifdef USE_ENVMAP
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
#endif`,bd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Td=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ad=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rd=`PhysicalMaterial material;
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
#endif`,Cd=`struct PhysicalMaterial {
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
}`,Pd=`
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
#endif`,Dd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ld=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Id=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ud=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Od=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Bd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,kd=`#if defined( USE_POINTS_UV )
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
#endif`,Hd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Xd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qd=`#ifdef USE_MORPHTARGETS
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
#endif`,Yd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$d=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Kd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Qd=`#ifdef USE_NORMALMAP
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
#endif`,tp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ep=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,np=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ip=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,op=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ap=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,up=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,mp=`float getShadowMask() {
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
}`,gp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_p=`#ifdef USE_SKINNING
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
#endif`,vp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xp=`#ifdef USE_SKINNING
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
#endif`,Mp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Sp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ep=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,bp=`#ifdef USE_TRANSMISSION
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
#endif`,Tp=`#ifdef USE_TRANSMISSION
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
#endif`,Ap=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Pp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Dp=`uniform sampler2D t2D;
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
}`,Lp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ip=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Up=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Np=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fp=`#include <common>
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
}`,Op=`#if DEPTH_PACKING == 3200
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
}`,Bp=`#define DISTANCE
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
}`,zp=`#define DISTANCE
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
}`,kp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vp=`uniform float scale;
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
}`,Gp=`uniform vec3 diffuse;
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
}`,Wp=`#include <common>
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
}`,Xp=`uniform vec3 diffuse;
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
}`,qp=`#define LAMBERT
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
}`,Yp=`#define LAMBERT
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
}`,$p=`#define MATCAP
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
}`,Kp=`#define MATCAP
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
}`,Zp=`#define NORMAL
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
}`,jp=`#define NORMAL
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
}`,Jp=`#define PHONG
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
}`,Qp=`#define PHONG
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
}`,tm=`#define STANDARD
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
}`,em=`#define STANDARD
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
}`,nm=`#define TOON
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
}`,im=`#define TOON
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
}`,rm=`uniform float size;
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
}`,sm=`uniform vec3 diffuse;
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
}`,om=`#include <common>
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
}`,am=`uniform vec3 color;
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
}`,cm=`uniform float rotation;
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
}`,lm=`uniform vec3 diffuse;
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
}`,Yt={alphahash_fragment:Dh,alphahash_pars_fragment:Lh,alphamap_fragment:Ih,alphamap_pars_fragment:Uh,alphatest_fragment:Nh,alphatest_pars_fragment:Fh,aomap_fragment:Oh,aomap_pars_fragment:Bh,batching_pars_vertex:zh,batching_vertex:kh,begin_vertex:Hh,beginnormal_vertex:Vh,bsdfs:Gh,iridescence_fragment:Wh,bumpmap_pars_fragment:Xh,clipping_planes_fragment:qh,clipping_planes_pars_fragment:Yh,clipping_planes_pars_vertex:$h,clipping_planes_vertex:Kh,color_fragment:Zh,color_pars_fragment:jh,color_pars_vertex:Jh,color_vertex:Qh,common:td,cube_uv_reflection_fragment:ed,defaultnormal_vertex:nd,displacementmap_pars_vertex:id,displacementmap_vertex:rd,emissivemap_fragment:sd,emissivemap_pars_fragment:od,colorspace_fragment:ad,colorspace_pars_fragment:cd,envmap_fragment:ld,envmap_common_pars_fragment:ud,envmap_pars_fragment:fd,envmap_pars_vertex:hd,envmap_physical_pars_fragment:Ed,envmap_vertex:dd,fog_vertex:pd,fog_pars_vertex:md,fog_fragment:gd,fog_pars_fragment:_d,gradientmap_pars_fragment:vd,lightmap_pars_fragment:xd,lights_lambert_fragment:Md,lights_lambert_pars_fragment:Sd,lights_pars_begin:yd,lights_toon_fragment:bd,lights_toon_pars_fragment:Td,lights_phong_fragment:Ad,lights_phong_pars_fragment:wd,lights_physical_fragment:Rd,lights_physical_pars_fragment:Cd,lights_fragment_begin:Pd,lights_fragment_maps:Dd,lights_fragment_end:Ld,logdepthbuf_fragment:Id,logdepthbuf_pars_fragment:Ud,logdepthbuf_pars_vertex:Nd,logdepthbuf_vertex:Fd,map_fragment:Od,map_pars_fragment:Bd,map_particle_fragment:zd,map_particle_pars_fragment:kd,metalnessmap_fragment:Hd,metalnessmap_pars_fragment:Vd,morphinstance_vertex:Gd,morphcolor_vertex:Wd,morphnormal_vertex:Xd,morphtarget_pars_vertex:qd,morphtarget_vertex:Yd,normal_fragment_begin:$d,normal_fragment_maps:Kd,normal_pars_fragment:Zd,normal_pars_vertex:jd,normal_vertex:Jd,normalmap_pars_fragment:Qd,clearcoat_normal_fragment_begin:tp,clearcoat_normal_fragment_maps:ep,clearcoat_pars_fragment:np,iridescence_pars_fragment:ip,opaque_fragment:rp,packing:sp,premultiplied_alpha_fragment:op,project_vertex:ap,dithering_fragment:cp,dithering_pars_fragment:lp,roughnessmap_fragment:up,roughnessmap_pars_fragment:fp,shadowmap_pars_fragment:hp,shadowmap_pars_vertex:dp,shadowmap_vertex:pp,shadowmask_pars_fragment:mp,skinbase_vertex:gp,skinning_pars_vertex:_p,skinning_vertex:vp,skinnormal_vertex:xp,specularmap_fragment:Mp,specularmap_pars_fragment:Sp,tonemapping_fragment:yp,tonemapping_pars_fragment:Ep,transmission_fragment:bp,transmission_pars_fragment:Tp,uv_pars_fragment:Ap,uv_pars_vertex:wp,uv_vertex:Rp,worldpos_vertex:Cp,background_vert:Pp,background_frag:Dp,backgroundCube_vert:Lp,backgroundCube_frag:Ip,cube_vert:Up,cube_frag:Np,depth_vert:Fp,depth_frag:Op,distanceRGBA_vert:Bp,distanceRGBA_frag:zp,equirect_vert:kp,equirect_frag:Hp,linedashed_vert:Vp,linedashed_frag:Gp,meshbasic_vert:Wp,meshbasic_frag:Xp,meshlambert_vert:qp,meshlambert_frag:Yp,meshmatcap_vert:$p,meshmatcap_frag:Kp,meshnormal_vert:Zp,meshnormal_frag:jp,meshphong_vert:Jp,meshphong_frag:Qp,meshphysical_vert:tm,meshphysical_frag:em,meshtoon_vert:nm,meshtoon_frag:im,points_vert:rm,points_frag:sm,shadow_vert:om,shadow_frag:am,sprite_vert:cm,sprite_frag:lm},It={common:{diffuse:{value:new te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new te(16777215)},opacity:{value:1},center:{value:new ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},In={basic:{uniforms:ke([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:ke([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new te(0)}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:ke([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new te(0)},specular:{value:new te(1118481)},shininess:{value:30}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:ke([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:ke([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new te(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:ke([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:ke([It.points,It.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:ke([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:ke([It.common,It.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:ke([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:ke([It.sprite,It.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distanceRGBA:{uniforms:ke([It.common,It.displacementmap,{referencePosition:{value:new mt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distanceRGBA_vert,fragmentShader:Yt.distanceRGBA_frag},shadow:{uniforms:ke([It.lights,It.fog,{color:{value:new te(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};In.physical={uniforms:ke([In.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new te(0)},specularColor:{value:new te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};const Bs={r:0,b:0,g:0},Di=new On,um=new se;function fm(n,t,e,i,r,s,a){const o=new te(0);let c=s===!0?0:1,l,u,h=null,f=0,m=null;function _(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?e:t).get(v)),v}function g(M){let v=!1;const S=_(M);S===null?d(o,c):S&&S.isColor&&(d(S,1),v=!0);const D=n.xr.getEnvironmentBlendMode();D==="additive"?i.buffers.color.setClear(0,0,0,1,a):D==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(M,v){const S=_(v);S&&(S.isCubeTexture||S.mapping===fo)?(u===void 0&&(u=new bn(new _s(1,1,1),new Ai({name:"BackgroundCubeMaterial",uniforms:Dr(In.backgroundCube.uniforms),vertexShader:In.backgroundCube.vertexShader,fragmentShader:In.backgroundCube.fragmentShader,side:Ze,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(D,w,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Di.copy(v.backgroundRotation),Di.x*=-1,Di.y*=-1,Di.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Di.y*=-1,Di.z*=-1),u.material.uniforms.envMap.value=S,u.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(um.makeRotationFromEuler(Di)),u.material.toneMapped=Qt.getTransfer(S.colorSpace)!==ae,(h!==S||f!==S.version||m!==n.toneMapping)&&(u.material.needsUpdate=!0,h=S,f=S.version,m=n.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new bn(new mo(2,2),new Ai({name:"BackgroundMaterial",uniforms:Dr(In.background.uniforms),vertexShader:In.background.vertexShader,fragmentShader:In.background.fragmentShader,side:Ti,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Qt.getTransfer(S.colorSpace)!==ae,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||f!==S.version||m!==n.toneMapping)&&(l.material.needsUpdate=!0,h=S,f=S.version,m=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function d(M,v){M.getRGB(Bs,Ou(n)),i.buffers.color.setClear(Bs.r,Bs.g,Bs.b,v,a)}return{getClearColor:function(){return o},setClearColor:function(M,v=1){o.set(M),c=v,d(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,d(o,c)},render:g,addToRenderList:p}}function hm(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null);let s=r,a=!1;function o(x,E,R,A,P){let U=!1;const N=h(A,R,E);s!==N&&(s=N,l(s.object)),U=m(x,A,R,P),U&&_(x,A,R,P),P!==null&&t.update(P,n.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,S(x,E,R,A),P!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(P).buffer))}function c(){return n.createVertexArray()}function l(x){return n.bindVertexArray(x)}function u(x){return n.deleteVertexArray(x)}function h(x,E,R){const A=R.wireframe===!0;let P=i[x.id];P===void 0&&(P={},i[x.id]=P);let U=P[E.id];U===void 0&&(U={},P[E.id]=U);let N=U[A];return N===void 0&&(N=f(c()),U[A]=N),N}function f(x){const E=[],R=[],A=[];for(let P=0;P<e;P++)E[P]=0,R[P]=0,A[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:R,attributeDivisors:A,object:x,attributes:{},index:null}}function m(x,E,R,A){const P=s.attributes,U=E.attributes;let N=0;const F=R.getAttributes();for(const B in F)if(F[B].location>=0){const k=P[B];let $=U[B];if($===void 0&&(B==="instanceMatrix"&&x.instanceMatrix&&($=x.instanceMatrix),B==="instanceColor"&&x.instanceColor&&($=x.instanceColor)),k===void 0||k.attribute!==$||$&&k.data!==$.data)return!0;N++}return s.attributesNum!==N||s.index!==A}function _(x,E,R,A){const P={},U=E.attributes;let N=0;const F=R.getAttributes();for(const B in F)if(F[B].location>=0){let k=U[B];k===void 0&&(B==="instanceMatrix"&&x.instanceMatrix&&(k=x.instanceMatrix),B==="instanceColor"&&x.instanceColor&&(k=x.instanceColor));const $={};$.attribute=k,k&&k.data&&($.data=k.data),P[B]=$,N++}s.attributes=P,s.attributesNum=N,s.index=A}function g(){const x=s.newAttributes;for(let E=0,R=x.length;E<R;E++)x[E]=0}function p(x){d(x,0)}function d(x,E){const R=s.newAttributes,A=s.enabledAttributes,P=s.attributeDivisors;R[x]=1,A[x]===0&&(n.enableVertexAttribArray(x),A[x]=1),P[x]!==E&&(n.vertexAttribDivisor(x,E),P[x]=E)}function M(){const x=s.newAttributes,E=s.enabledAttributes;for(let R=0,A=E.length;R<A;R++)E[R]!==x[R]&&(n.disableVertexAttribArray(R),E[R]=0)}function v(x,E,R,A,P,U,N){N===!0?n.vertexAttribIPointer(x,E,R,P,U):n.vertexAttribPointer(x,E,R,A,P,U)}function S(x,E,R,A){g();const P=A.attributes,U=R.getAttributes(),N=E.defaultAttributeValues;for(const F in U){const B=U[F];if(B.location>=0){let X=P[F];if(X===void 0&&(F==="instanceMatrix"&&x.instanceMatrix&&(X=x.instanceMatrix),F==="instanceColor"&&x.instanceColor&&(X=x.instanceColor)),X!==void 0){const k=X.normalized,$=X.itemSize,at=t.get(X);if(at===void 0)continue;const st=at.buffer,z=at.type,Y=at.bytesPerElement,et=z===n.INT||z===n.UNSIGNED_INT||X.gpuType===xc;if(X.isInterleavedBufferAttribute){const H=X.data,q=H.stride,Z=X.offset;if(H.isInstancedInterleavedBuffer){for(let Q=0;Q<B.locationSize;Q++)d(B.location+Q,H.meshPerAttribute);x.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let Q=0;Q<B.locationSize;Q++)p(B.location+Q);n.bindBuffer(n.ARRAY_BUFFER,st);for(let Q=0;Q<B.locationSize;Q++)v(B.location+Q,$/B.locationSize,z,k,q*Y,(Z+$/B.locationSize*Q)*Y,et)}else{if(X.isInstancedBufferAttribute){for(let H=0;H<B.locationSize;H++)d(B.location+H,X.meshPerAttribute);x.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let H=0;H<B.locationSize;H++)p(B.location+H);n.bindBuffer(n.ARRAY_BUFFER,st);for(let H=0;H<B.locationSize;H++)v(B.location+H,$/B.locationSize,z,k,$*Y,$/B.locationSize*H*Y,et)}}else if(N!==void 0){const k=N[F];if(k!==void 0)switch(k.length){case 2:n.vertexAttrib2fv(B.location,k);break;case 3:n.vertexAttrib3fv(B.location,k);break;case 4:n.vertexAttrib4fv(B.location,k);break;default:n.vertexAttrib1fv(B.location,k)}}}}M()}function D(){T();for(const x in i){const E=i[x];for(const R in E){const A=E[R];for(const P in A)u(A[P].object),delete A[P];delete E[R]}delete i[x]}}function w(x){if(i[x.id]===void 0)return;const E=i[x.id];for(const R in E){const A=E[R];for(const P in A)u(A[P].object),delete A[P];delete E[R]}delete i[x.id]}function C(x){for(const E in i){const R=i[E];if(R[x.id]===void 0)continue;const A=R[x.id];for(const P in A)u(A[P].object),delete A[P];delete R[x.id]}}function T(){y(),a=!0,s!==r&&(s=r,l(s.object))}function y(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:T,resetDefaultState:y,dispose:D,releaseStatesOfGeometry:w,releaseStatesOfProgram:C,initAttributes:g,enableAttribute:p,disableUnusedAttributes:M}}function dm(n,t,e){let i;function r(l){i=l}function s(l,u){n.drawArrays(i,l,u),e.update(u,i,1)}function a(l,u,h){h!==0&&(n.drawArraysInstanced(i,l,u,h),e.update(u,i,h))}function o(l,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,h);let m=0;for(let _=0;_<h;_++)m+=u[_];e.update(m,i,1)}function c(l,u,h,f){if(h===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let _=0;_<l.length;_++)a(l[_],u[_],f[_]);else{m.multiDrawArraysInstancedWEBGL(i,l,0,u,0,f,0,h);let _=0;for(let g=0;g<h;g++)_+=u[g]*f[g];e.update(_,i,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function pm(n,t,e,i){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");r=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(C){return!(C!==En&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const T=C===hs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==ti&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Zn&&!T)}function c(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const h=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),D=_>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:m,maxVertexTextures:_,maxTextureSize:g,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:S,vertexTextures:D,maxSamples:w}}function mm(n){const t=this;let e=null,i=0,r=!1,s=!1;const a=new Oi,o=new qt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const m=h.length!==0||f||i!==0||r;return r=f,i=h.length,m},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,m){const _=h.clippingPlanes,g=h.clipIntersection,p=h.clipShadows,d=n.get(h);if(!r||_===null||_.length===0||s&&!p)s?u(null):l();else{const M=s?0:i,v=M*4;let S=d.clippingState||null;c.value=S,S=u(_,f,v,m);for(let D=0;D!==v;++D)S[D]=e[D];d.clippingState=S,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(h,f,m,_){const g=h!==null?h.length:0;let p=null;if(g!==0){if(p=c.value,_!==!0||p===null){const d=m+g*4,M=f.matrixWorldInverse;o.getNormalMatrix(M),(p===null||p.length<d)&&(p=new Float32Array(d));for(let v=0,S=m;v!==g;++v,S+=4)a.copy(h[v]).applyMatrix4(M,o),a.normal.toArray(p,S),p[S+3]=a.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,p}}function gm(n){let t=new WeakMap;function e(a,o){return o===Da?a.mapping=wr:o===La&&(a.mapping=Rr),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===Da||o===La)if(t.has(a)){const c=t.get(a).texture;return e(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new wh(c.height);return l.fromEquirectangularTexture(n,a),t.set(a,l),a.addEventListener("dispose",r),e(l.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}class Hu extends Bu{constructor(t=-1,e=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-t,a=i+t,o=r+e,c=r-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const mr=4,al=[.125,.215,.35,.446,.526,.582],Gi=20,Ho=new Hu,cl=new te;let Vo=null,Go=0,Wo=0,Xo=!1;const Bi=(1+Math.sqrt(5))/2,cr=1/Bi,ll=[new mt(-Bi,cr,0),new mt(Bi,cr,0),new mt(-cr,0,Bi),new mt(cr,0,Bi),new mt(0,Bi,-cr),new mt(0,Bi,cr),new mt(-1,1,-1),new mt(1,1,-1),new mt(-1,1,1),new mt(1,1,1)];class ul{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,r=100){Vo=this._renderer.getRenderTarget(),Go=this._renderer.getActiveCubeFace(),Wo=this._renderer.getActiveMipmapLevel(),Xo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,i,r,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Vo,Go,Wo),this._renderer.xr.enabled=Xo,t.scissorTest=!1,zs(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===wr||t.mapping===Rr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Vo=this._renderer.getRenderTarget(),Go=this._renderer.getActiveCubeFace(),Wo=this._renderer.getActiveMipmapLevel(),Xo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:yn,minFilter:yn,generateMipmaps:!1,type:hs,format:En,colorSpace:Ur,depthBuffer:!1},r=fl(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=fl(t,e,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=_m(s)),this._blurMaterial=vm(s,t,e)}return r}_compileMaterial(t){const e=new bn(this._lodPlanes[0],t);this._renderer.compile(e,Ho)}_sceneToCubeUV(t,e,i,r){const o=new xn(90,1,e,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(cl),u.toneMapping=yi,u.autoClear=!1;const m=new Nu({name:"PMREM.Background",side:Ze,depthWrite:!1,depthTest:!1}),_=new bn(new _s,m);let g=!1;const p=t.background;p?p.isColor&&(m.color.copy(p),t.background=null,g=!0):(m.color.copy(cl),g=!0);for(let d=0;d<6;d++){const M=d%3;M===0?(o.up.set(0,c[d],0),o.lookAt(l[d],0,0)):M===1?(o.up.set(0,0,c[d]),o.lookAt(0,l[d],0)):(o.up.set(0,c[d],0),o.lookAt(0,0,l[d]));const v=this._cubeSize;zs(r,M*v,d>2?v:0,v,v),u.setRenderTarget(r),g&&u.render(_,o),u.render(t,o)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=f,u.autoClear=h,t.background=p}_textureToCubeUV(t,e){const i=this._renderer,r=t.mapping===wr||t.mapping===Rr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=dl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hl());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new bn(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;const c=this._cubeSize;zs(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(a,Ho)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=ll[(r-s-1)%ll.length];this._blur(t,s-1,s,a,o)}e.autoClear=i}_blur(t,e,i,r,s){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,r,"latitudinal",s),this._halfBlur(a,t,i,i,r,"longitudinal",s)}_halfBlur(t,e,i,r,s,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new bn(this._lodPlanes[r],l),f=l.uniforms,m=this._sizeLods[i]-1,_=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*Gi-1),g=s/_,p=isFinite(s)?1+Math.floor(u*g):Gi;p>Gi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Gi}`);const d=[];let M=0;for(let C=0;C<Gi;++C){const T=C/g,y=Math.exp(-T*T/2);d.push(y),C===0?M+=y:C<p&&(M+=2*y)}for(let C=0;C<d.length;C++)d[C]=d[C]/M;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=d,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:v}=this;f.dTheta.value=_,f.mipInt.value=v-i;const S=this._sizeLods[r],D=3*S*(r>v-mr?r-v+mr:0),w=4*(this._cubeSize-S);zs(e,D,w,3*S,2*S),c.setRenderTarget(e),c.render(h,Ho)}}function _m(n){const t=[],e=[],i=[];let r=n;const s=n-mr+1+al.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);e.push(o);let c=1/o;a>n-mr?c=al[a-n+mr-1]:a===0&&(c=0),i.push(c);const l=1/(o-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],m=6,_=6,g=3,p=2,d=1,M=new Float32Array(g*_*m),v=new Float32Array(p*_*m),S=new Float32Array(d*_*m);for(let w=0;w<m;w++){const C=w%3*2/3-1,T=w>2?0:-1,y=[C,T,0,C+2/3,T,0,C+2/3,T+1,0,C,T,0,C+2/3,T+1,0,C,T+1,0];M.set(y,g*_*w),v.set(f,p*_*w);const x=[w,w,w,w,w,w];S.set(x,d*_*w)}const D=new Bn;D.setAttribute("position",new Ee(M,g)),D.setAttribute("uv",new Ee(v,p)),D.setAttribute("faceIndex",new Ee(S,d)),t.push(D),r>mr&&r--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function fl(n,t,e){const i=new Yi(n,t,e);return i.texture.mapping=fo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function zs(n,t,e,i,r){n.viewport.set(t,e,i,r),n.scissor.set(t,e,i,r)}function vm(n,t,e){const i=new Float32Array(Gi),r=new mt(0,1,0);return new Ai({name:"SphericalGaussianBlur",defines:{n:Gi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Rc(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function hl(){return new Ai({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Rc(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function dl(){return new Ai({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Rc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Si,depthTest:!1,depthWrite:!1})}function Rc(){return`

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
	`}function xm(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){const c=o.mapping,l=c===Da||c===La,u=c===wr||c===Rr;if(l||u){let h=t.get(o);const f=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new ul(n)),h=l?e.fromEquirectangular(o,h):e.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),h.texture;if(h!==void 0)return h.texture;{const m=o.image;return l&&m&&m.height>0||u&&m&&r(m)?(e===null&&(e=new ul(n)),h=l?e.fromEquirectangular(o):e.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),o.addEventListener("dispose",s),h.texture):null}}}return o}function r(o){let c=0;const l=6;for(let u=0;u<l;u++)o[u]!==void 0&&c++;return c===l}function s(o){const c=o.target;c.removeEventListener("dispose",s);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function Mm(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return t[i]=r,r}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const r=e(i);return r===null&&ts("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Sm(n,t,e,i){const r={},s=new WeakMap;function a(h){const f=h.target;f.index!==null&&t.remove(f.index);for(const _ in f.attributes)t.remove(f.attributes[_]);for(const _ in f.morphAttributes){const g=f.morphAttributes[_];for(let p=0,d=g.length;p<d;p++)t.remove(g[p])}f.removeEventListener("dispose",a),delete r[f.id];const m=s.get(f);m&&(t.remove(m),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(h,f){return r[f.id]===!0||(f.addEventListener("dispose",a),r[f.id]=!0,e.memory.geometries++),f}function c(h){const f=h.attributes;for(const _ in f)t.update(f[_],n.ARRAY_BUFFER);const m=h.morphAttributes;for(const _ in m){const g=m[_];for(let p=0,d=g.length;p<d;p++)t.update(g[p],n.ARRAY_BUFFER)}}function l(h){const f=[],m=h.index,_=h.attributes.position;let g=0;if(m!==null){const M=m.array;g=m.version;for(let v=0,S=M.length;v<S;v+=3){const D=M[v+0],w=M[v+1],C=M[v+2];f.push(D,w,w,C,C,D)}}else if(_!==void 0){const M=_.array;g=_.version;for(let v=0,S=M.length/3-1;v<S;v+=3){const D=v+0,w=v+1,C=v+2;f.push(D,w,w,C,C,D)}}else return;const p=new(Pu(f)?Fu:po)(f,1);p.version=g;const d=s.get(h);d&&t.remove(d),s.set(h,p)}function u(h){const f=s.get(h);if(f){const m=h.index;m!==null&&f.version<m.version&&l(h)}else l(h);return s.get(h)}return{get:o,update:c,getWireframeAttribute:u}}function ym(n,t,e){let i;function r(f){i=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function c(f,m){n.drawElements(i,m,s,f*a),e.update(m,i,1)}function l(f,m,_){_!==0&&(n.drawElementsInstanced(i,m,s,f*a,_),e.update(m,i,_))}function u(f,m,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,s,f,0,_);let p=0;for(let d=0;d<_;d++)p+=m[d];e.update(p,i,1)}function h(f,m,_,g){if(_===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<f.length;d++)l(f[d]/a,m[d],g[d]);else{p.multiDrawElementsInstancedWEBGL(i,m,0,s,f,0,g,0,_);let d=0;for(let M=0;M<_;M++)d+=m[M]*g[M];e.update(d,i,1)}}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Em(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(s/3);break;case n.LINES:e.lines+=o*(s/2);break;case n.LINE_STRIP:e.lines+=o*(s-1);break;case n.LINE_LOOP:e.lines+=o*s;break;case n.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:i}}function bm(n,t,e){const i=new WeakMap,r=new _e;function s(a,o,c){const l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let f=i.get(o);if(f===void 0||f.count!==h){let y=function(){C.dispose(),i.delete(o),o.removeEventListener("dispose",y)};f!==void 0&&f.texture.dispose();const m=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let v=0;m===!0&&(v=1),_===!0&&(v=2),g===!0&&(v=3);let S=o.attributes.position.count*v,D=1;S>t.maxTextureSize&&(D=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);const w=new Float32Array(S*D*4*h),C=new Lu(w,S,D,h);C.type=Zn,C.needsUpdate=!0;const T=v*4;for(let x=0;x<h;x++){const E=p[x],R=d[x],A=M[x],P=S*D*4*x;for(let U=0;U<E.count;U++){const N=U*T;m===!0&&(r.fromBufferAttribute(E,U),w[P+N+0]=r.x,w[P+N+1]=r.y,w[P+N+2]=r.z,w[P+N+3]=0),_===!0&&(r.fromBufferAttribute(R,U),w[P+N+4]=r.x,w[P+N+5]=r.y,w[P+N+6]=r.z,w[P+N+7]=0),g===!0&&(r.fromBufferAttribute(A,U),w[P+N+8]=r.x,w[P+N+9]=r.y,w[P+N+10]=r.z,w[P+N+11]=A.itemSize===4?r.w:1)}}f={count:h,texture:C,size:new ee(S,D)},i.set(o,f),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let m=0;for(let g=0;g<l.length;g++)m+=l[g];const _=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(n,"morphTargetBaseInfluence",_),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function Tm(n,t,e,i){let r=new WeakMap;function s(c){const l=i.render.frame,u=c.geometry,h=t.get(c,u);if(r.get(h)!==l&&(t.update(h),r.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==l&&(f.update(),r.set(f,l))}return h}function a(){r=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:a}}class Vu extends We{constructor(t,e,i,r,s,a,o,c,l,u=Sr){if(u!==Sr&&u!==Pr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Sr&&(i=qi),i===void 0&&u===Pr&&(i=Cr),super(null,r,s,a,o,c,u,i,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:rn,this.minFilter=c!==void 0?c:rn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Gu=new We,pl=new Vu(1,1),Wu=new Lu,Xu=new fh,qu=new zu,ml=[],gl=[],_l=new Float32Array(16),vl=new Float32Array(9),xl=new Float32Array(4);function Fr(n,t,e){const i=n[0];if(i<=0||i>0)return n;const r=t*e;let s=ml[r];if(s===void 0&&(s=new Float32Array(r),ml[r]=s),t!==0){i.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(s,o)}return s}function be(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Te(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function go(n,t){let e=gl[t];e===void 0&&(e=new Int32Array(t),gl[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Am(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function wm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;n.uniform2fv(this.addr,t),Te(e,t)}}function Rm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(be(e,t))return;n.uniform3fv(this.addr,t),Te(e,t)}}function Cm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;n.uniform4fv(this.addr,t),Te(e,t)}}function Pm(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(be(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Te(e,t)}else{if(be(e,i))return;xl.set(i),n.uniformMatrix2fv(this.addr,!1,xl),Te(e,i)}}function Dm(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(be(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Te(e,t)}else{if(be(e,i))return;vl.set(i),n.uniformMatrix3fv(this.addr,!1,vl),Te(e,i)}}function Lm(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(be(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Te(e,t)}else{if(be(e,i))return;_l.set(i),n.uniformMatrix4fv(this.addr,!1,_l),Te(e,i)}}function Im(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Um(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;n.uniform2iv(this.addr,t),Te(e,t)}}function Nm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(be(e,t))return;n.uniform3iv(this.addr,t),Te(e,t)}}function Fm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;n.uniform4iv(this.addr,t),Te(e,t)}}function Om(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Bm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;n.uniform2uiv(this.addr,t),Te(e,t)}}function zm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(be(e,t))return;n.uniform3uiv(this.addr,t),Te(e,t)}}function km(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;n.uniform4uiv(this.addr,t),Te(e,t)}}function Hm(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(pl.compareFunction=Ru,s=pl):s=Gu,e.setTexture2D(t||s,r)}function Vm(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture3D(t||Xu,r)}function Gm(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTextureCube(t||qu,r)}function Wm(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture2DArray(t||Wu,r)}function Xm(n){switch(n){case 5126:return Am;case 35664:return wm;case 35665:return Rm;case 35666:return Cm;case 35674:return Pm;case 35675:return Dm;case 35676:return Lm;case 5124:case 35670:return Im;case 35667:case 35671:return Um;case 35668:case 35672:return Nm;case 35669:case 35673:return Fm;case 5125:return Om;case 36294:return Bm;case 36295:return zm;case 36296:return km;case 35678:case 36198:case 36298:case 36306:case 35682:return Hm;case 35679:case 36299:case 36307:return Vm;case 35680:case 36300:case 36308:case 36293:return Gm;case 36289:case 36303:case 36311:case 36292:return Wm}}function qm(n,t){n.uniform1fv(this.addr,t)}function Ym(n,t){const e=Fr(t,this.size,2);n.uniform2fv(this.addr,e)}function $m(n,t){const e=Fr(t,this.size,3);n.uniform3fv(this.addr,e)}function Km(n,t){const e=Fr(t,this.size,4);n.uniform4fv(this.addr,e)}function Zm(n,t){const e=Fr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function jm(n,t){const e=Fr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Jm(n,t){const e=Fr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Qm(n,t){n.uniform1iv(this.addr,t)}function t0(n,t){n.uniform2iv(this.addr,t)}function e0(n,t){n.uniform3iv(this.addr,t)}function n0(n,t){n.uniform4iv(this.addr,t)}function i0(n,t){n.uniform1uiv(this.addr,t)}function r0(n,t){n.uniform2uiv(this.addr,t)}function s0(n,t){n.uniform3uiv(this.addr,t)}function o0(n,t){n.uniform4uiv(this.addr,t)}function a0(n,t,e){const i=this.cache,r=t.length,s=go(e,r);be(i,s)||(n.uniform1iv(this.addr,s),Te(i,s));for(let a=0;a!==r;++a)e.setTexture2D(t[a]||Gu,s[a])}function c0(n,t,e){const i=this.cache,r=t.length,s=go(e,r);be(i,s)||(n.uniform1iv(this.addr,s),Te(i,s));for(let a=0;a!==r;++a)e.setTexture3D(t[a]||Xu,s[a])}function l0(n,t,e){const i=this.cache,r=t.length,s=go(e,r);be(i,s)||(n.uniform1iv(this.addr,s),Te(i,s));for(let a=0;a!==r;++a)e.setTextureCube(t[a]||qu,s[a])}function u0(n,t,e){const i=this.cache,r=t.length,s=go(e,r);be(i,s)||(n.uniform1iv(this.addr,s),Te(i,s));for(let a=0;a!==r;++a)e.setTexture2DArray(t[a]||Wu,s[a])}function f0(n){switch(n){case 5126:return qm;case 35664:return Ym;case 35665:return $m;case 35666:return Km;case 35674:return Zm;case 35675:return jm;case 35676:return Jm;case 5124:case 35670:return Qm;case 35667:case 35671:return t0;case 35668:case 35672:return e0;case 35669:case 35673:return n0;case 5125:return i0;case 36294:return r0;case 36295:return s0;case 36296:return o0;case 35678:case 36198:case 36298:case 36306:case 35682:return a0;case 35679:case 36299:case 36307:return c0;case 35680:case 36300:case 36308:case 36293:return l0;case 36289:case 36303:case 36311:case 36292:return u0}}class h0{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Xm(e.type)}}class d0{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=f0(e.type)}}class p0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(t,e[o.id],i)}}}const qo=/(\w+)(\])?(\[|\.)?/g;function Ml(n,t){n.seq.push(t),n.map[t.id]=t}function m0(n,t,e){const i=n.name,r=i.length;for(qo.lastIndex=0;;){const s=qo.exec(i),a=qo.lastIndex;let o=s[1];const c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===r){Ml(e,l===void 0?new h0(o,n,t):new d0(o,n,t));break}else{let h=e.map[o];h===void 0&&(h=new p0(o),Ml(e,h)),e=h}}}class Js{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=t.getActiveUniform(e,r),a=t.getUniformLocation(e,s.name);m0(s,a,this)}}setValue(t,e,i,r){const s=this.map[e];s!==void 0&&s.setValue(t,i,r)}setOptional(t,e,i){const r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let s=0,a=e.length;s!==a;++s){const o=e[s],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,r)}}static seqWithValue(t,e){const i=[];for(let r=0,s=t.length;r!==s;++r){const a=t[r];a.id in e&&i.push(a)}return i}}function Sl(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const g0=37297;let _0=0;function v0(n,t){const e=n.split(`
`),i=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}const yl=new qt;function x0(n){Qt._getMatrix(yl,Qt.workingColorSpace,n);const t=`mat3( ${yl.elements.map(e=>e.toFixed(4))} )`;switch(Qt.getTransfer(n)){case ho:return[t,"LinearTransferOETF"];case ae:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function El(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=n.getShaderInfoLog(t).trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const a=parseInt(s[1]);return e.toUpperCase()+`

`+r+`

`+v0(n.getShaderSource(t),a)}else return r}function M0(n,t){const e=x0(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function S0(n,t){let e;switch(t){case Bf:e="Linear";break;case zf:e="Reinhard";break;case kf:e="Cineon";break;case Hf:e="ACESFilmic";break;case Gf:e="AgX";break;case Wf:e="Neutral";break;case Vf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ks=new mt;function y0(){Qt.getLuminanceCoefficients(ks);const n=ks.x.toFixed(4),t=ks.y.toFixed(4),e=ks.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function E0(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(es).join(`
`)}function b0(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function T0(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(t,r),a=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function es(n){return n!==""}function bl(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Tl(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const A0=/^[ \t]*#include +<([\w\d./]+)>/gm;function ac(n){return n.replace(A0,R0)}const w0=new Map;function R0(n,t){let e=Yt[t];if(e===void 0){const i=w0.get(t);if(i!==void 0)e=Yt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return ac(e)}const C0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Al(n){return n.replace(C0,P0)}function P0(n,t,e,i){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function wl(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function D0(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===pu?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===_f?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===qn&&(t="SHADOWMAP_TYPE_VSM"),t}function L0(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case wr:case Rr:t="ENVMAP_TYPE_CUBE";break;case fo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function I0(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Rr:t="ENVMAP_MODE_REFRACTION";break}return t}function U0(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case mu:t="ENVMAP_BLENDING_MULTIPLY";break;case Ff:t="ENVMAP_BLENDING_MIX";break;case Of:t="ENVMAP_BLENDING_ADD";break}return t}function N0(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function F0(n,t,e,i){const r=n.getContext(),s=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=D0(e),l=L0(e),u=I0(e),h=U0(e),f=N0(e),m=E0(e),_=b0(s),g=r.createProgram();let p,d,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(es).join(`
`),p.length>0&&(p+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(es).join(`
`),d.length>0&&(d+=`
`)):(p=[wl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(es).join(`
`),d=[wl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==yi?"#define TONE_MAPPING":"",e.toneMapping!==yi?Yt.tonemapping_pars_fragment:"",e.toneMapping!==yi?S0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,M0("linearToOutputTexel",e.outputColorSpace),y0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(es).join(`
`)),a=ac(a),a=bl(a,e),a=Tl(a,e),o=ac(o),o=bl(o,e),o=Tl(o,e),a=Al(a),o=Al(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,d=["#define varying in",e.glslVersion===kc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===kc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const v=M+p+a,S=M+d+o,D=Sl(r,r.VERTEX_SHADER,v),w=Sl(r,r.FRAGMENT_SHADER,S);r.attachShader(g,D),r.attachShader(g,w),e.index0AttributeName!==void 0?r.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function C(E){if(n.debug.checkShaderErrors){const R=r.getProgramInfoLog(g).trim(),A=r.getShaderInfoLog(D).trim(),P=r.getShaderInfoLog(w).trim();let U=!0,N=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(U=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,g,D,w);else{const F=El(r,D,"vertex"),B=El(r,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+R+`
`+F+`
`+B)}else R!==""?console.warn("THREE.WebGLProgram: Program Info Log:",R):(A===""||P==="")&&(N=!1);N&&(E.diagnostics={runnable:U,programLog:R,vertexShader:{log:A,prefix:p},fragmentShader:{log:P,prefix:d}})}r.deleteShader(D),r.deleteShader(w),T=new Js(r,g),y=T0(r,g)}let T;this.getUniforms=function(){return T===void 0&&C(this),T};let y;this.getAttributes=function(){return y===void 0&&C(this),y};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=r.getProgramParameter(g,g0)),x},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=_0++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=D,this.fragmentShader=w,this}let O0=0;class B0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new z0(t),e.set(t,i)),i}}class z0{constructor(t){this.id=O0++,this.code=t,this.usedTimes=0}}function k0(n,t,e,i,r,s,a){const o=new Ac,c=new B0,l=new Set,u=[],h=r.logarithmicDepthBuffer,f=r.vertexTextures;let m=r.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return l.add(y),y===0?"uv":`uv${y}`}function p(y,x,E,R,A){const P=R.fog,U=A.geometry,N=y.isMeshStandardMaterial?R.environment:null,F=(y.isMeshStandardMaterial?e:t).get(y.envMap||N),B=F&&F.mapping===fo?F.image.height:null,X=_[y.type];y.precision!==null&&(m=r.getMaxPrecision(y.precision),m!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",m,"instead."));const k=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,$=k!==void 0?k.length:0;let at=0;U.morphAttributes.position!==void 0&&(at=1),U.morphAttributes.normal!==void 0&&(at=2),U.morphAttributes.color!==void 0&&(at=3);let st,z,Y,et;if(X){const Kt=In[X];st=Kt.vertexShader,z=Kt.fragmentShader}else st=y.vertexShader,z=y.fragmentShader,c.update(y),Y=c.getVertexShaderID(y),et=c.getFragmentShaderID(y);const H=n.getRenderTarget(),q=n.state.buffers.depth.getReversed(),Z=A.isInstancedMesh===!0,Q=A.isBatchedMesh===!0,ht=!!y.map,vt=!!y.matcap,gt=!!F,O=!!y.aoMap,Pt=!!y.lightMap,At=!!y.bumpMap,Lt=!!y.normalMap,dt=!!y.displacementMap,Et=!!y.emissiveMap,W=!!y.metalnessMap,L=!!y.roughnessMap,b=y.anisotropy>0,V=y.clearcoat>0,J=y.dispersion>0,rt=y.iridescence>0,it=y.sheen>0,St=y.transmission>0,pt=b&&!!y.anisotropyMap,Mt=V&&!!y.clearcoatMap,nt=V&&!!y.clearcoatNormalMap,K=V&&!!y.clearcoatRoughnessMap,lt=rt&&!!y.iridescenceMap,xt=rt&&!!y.iridescenceThicknessMap,yt=it&&!!y.sheenColorMap,ct=it&&!!y.sheenRoughnessMap,Tt=!!y.specularMap,wt=!!y.specularColorMap,Nt=!!y.specularIntensityMap,G=St&&!!y.transmissionMap,bt=St&&!!y.thicknessMap,ot=!!y.gradientMap,_t=!!y.alphaMap,Rt=y.alphaTest>0,Ct=!!y.alphaHash,kt=!!y.extensions;let Zt=yi;y.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Zt=n.toneMapping);const oe={shaderID:X,shaderType:y.type,shaderName:y.name,vertexShader:st,fragmentShader:z,defines:y.defines,customVertexShaderID:Y,customFragmentShaderID:et,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:m,batching:Q,batchingColor:Q&&A._colorsTexture!==null,instancing:Z,instancingColor:Z&&A.instanceColor!==null,instancingMorph:Z&&A.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:H===null?n.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:Ur,alphaToCoverage:!!y.alphaToCoverage,map:ht,matcap:vt,envMap:gt,envMapMode:gt&&F.mapping,envMapCubeUVHeight:B,aoMap:O,lightMap:Pt,bumpMap:At,normalMap:Lt,displacementMap:f&&dt,emissiveMap:Et,normalMapObjectSpace:Lt&&y.normalMapType===$f,normalMapTangentSpace:Lt&&y.normalMapType===wu,metalnessMap:W,roughnessMap:L,anisotropy:b,anisotropyMap:pt,clearcoat:V,clearcoatMap:Mt,clearcoatNormalMap:nt,clearcoatRoughnessMap:K,dispersion:J,iridescence:rt,iridescenceMap:lt,iridescenceThicknessMap:xt,sheen:it,sheenColorMap:yt,sheenRoughnessMap:ct,specularMap:Tt,specularColorMap:wt,specularIntensityMap:Nt,transmission:St,transmissionMap:G,thicknessMap:bt,gradientMap:ot,opaque:y.transparent===!1&&y.blending===Mr&&y.alphaToCoverage===!1,alphaMap:_t,alphaTest:Rt,alphaHash:Ct,combine:y.combine,mapUv:ht&&g(y.map.channel),aoMapUv:O&&g(y.aoMap.channel),lightMapUv:Pt&&g(y.lightMap.channel),bumpMapUv:At&&g(y.bumpMap.channel),normalMapUv:Lt&&g(y.normalMap.channel),displacementMapUv:dt&&g(y.displacementMap.channel),emissiveMapUv:Et&&g(y.emissiveMap.channel),metalnessMapUv:W&&g(y.metalnessMap.channel),roughnessMapUv:L&&g(y.roughnessMap.channel),anisotropyMapUv:pt&&g(y.anisotropyMap.channel),clearcoatMapUv:Mt&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:nt&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&g(y.clearcoatRoughnessMap.channel),iridescenceMapUv:lt&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:ct&&g(y.sheenRoughnessMap.channel),specularMapUv:Tt&&g(y.specularMap.channel),specularColorMapUv:wt&&g(y.specularColorMap.channel),specularIntensityMapUv:Nt&&g(y.specularIntensityMap.channel),transmissionMapUv:G&&g(y.transmissionMap.channel),thicknessMapUv:bt&&g(y.thicknessMap.channel),alphaMapUv:_t&&g(y.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Lt||b),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!U.attributes.uv&&(ht||_t),fog:!!P,useFog:y.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:q,skinning:A.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:at,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&E.length>0,shadowMapType:n.shadowMap.type,toneMapping:Zt,decodeVideoTexture:ht&&y.map.isVideoTexture===!0&&Qt.getTransfer(y.map.colorSpace)===ae,decodeVideoTextureEmissive:Et&&y.emissiveMap.isVideoTexture===!0&&Qt.getTransfer(y.emissiveMap.colorSpace)===ae,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===ln,flipSided:y.side===Ze,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:kt&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&y.extensions.multiDraw===!0||Q)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return oe.vertexUv1s=l.has(1),oe.vertexUv2s=l.has(2),oe.vertexUv3s=l.has(3),l.clear(),oe}function d(y){const x=[];if(y.shaderID?x.push(y.shaderID):(x.push(y.customVertexShaderID),x.push(y.customFragmentShaderID)),y.defines!==void 0)for(const E in y.defines)x.push(E),x.push(y.defines[E]);return y.isRawShaderMaterial===!1&&(M(x,y),v(x,y),x.push(n.outputColorSpace)),x.push(y.customProgramCacheKey),x.join()}function M(y,x){y.push(x.precision),y.push(x.outputColorSpace),y.push(x.envMapMode),y.push(x.envMapCubeUVHeight),y.push(x.mapUv),y.push(x.alphaMapUv),y.push(x.lightMapUv),y.push(x.aoMapUv),y.push(x.bumpMapUv),y.push(x.normalMapUv),y.push(x.displacementMapUv),y.push(x.emissiveMapUv),y.push(x.metalnessMapUv),y.push(x.roughnessMapUv),y.push(x.anisotropyMapUv),y.push(x.clearcoatMapUv),y.push(x.clearcoatNormalMapUv),y.push(x.clearcoatRoughnessMapUv),y.push(x.iridescenceMapUv),y.push(x.iridescenceThicknessMapUv),y.push(x.sheenColorMapUv),y.push(x.sheenRoughnessMapUv),y.push(x.specularMapUv),y.push(x.specularColorMapUv),y.push(x.specularIntensityMapUv),y.push(x.transmissionMapUv),y.push(x.thicknessMapUv),y.push(x.combine),y.push(x.fogExp2),y.push(x.sizeAttenuation),y.push(x.morphTargetsCount),y.push(x.morphAttributeCount),y.push(x.numDirLights),y.push(x.numPointLights),y.push(x.numSpotLights),y.push(x.numSpotLightMaps),y.push(x.numHemiLights),y.push(x.numRectAreaLights),y.push(x.numDirLightShadows),y.push(x.numPointLightShadows),y.push(x.numSpotLightShadows),y.push(x.numSpotLightShadowsWithMaps),y.push(x.numLightProbes),y.push(x.shadowMapType),y.push(x.toneMapping),y.push(x.numClippingPlanes),y.push(x.numClipIntersection),y.push(x.depthPacking)}function v(y,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),y.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),y.push(o.mask)}function S(y){const x=_[y.type];let E;if(x){const R=In[x];E=Eh.clone(R.uniforms)}else E=y.uniforms;return E}function D(y,x){let E;for(let R=0,A=u.length;R<A;R++){const P=u[R];if(P.cacheKey===x){E=P,++E.usedTimes;break}}return E===void 0&&(E=new F0(n,x,y,s),u.push(E)),E}function w(y){if(--y.usedTimes===0){const x=u.indexOf(y);u[x]=u[u.length-1],u.pop(),y.destroy()}}function C(y){c.remove(y)}function T(){c.dispose()}return{getParameters:p,getProgramCacheKey:d,getUniforms:S,acquireProgram:D,releaseProgram:w,releaseShaderCache:C,programs:u,dispose:T}}function H0(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,c){n.get(a)[o]=c}function s(){n=new WeakMap}return{has:t,get:e,remove:i,update:r,dispose:s}}function V0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Rl(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Cl(){const n=[];let t=0;const e=[],i=[],r=[];function s(){t=0,e.length=0,i.length=0,r.length=0}function a(h,f,m,_,g,p){let d=n[t];return d===void 0?(d={id:h.id,object:h,geometry:f,material:m,groupOrder:_,renderOrder:h.renderOrder,z:g,group:p},n[t]=d):(d.id=h.id,d.object=h,d.geometry=f,d.material=m,d.groupOrder=_,d.renderOrder=h.renderOrder,d.z=g,d.group=p),t++,d}function o(h,f,m,_,g,p){const d=a(h,f,m,_,g,p);m.transmission>0?i.push(d):m.transparent===!0?r.push(d):e.push(d)}function c(h,f,m,_,g,p){const d=a(h,f,m,_,g,p);m.transmission>0?i.unshift(d):m.transparent===!0?r.unshift(d):e.unshift(d)}function l(h,f){e.length>1&&e.sort(h||V0),i.length>1&&i.sort(f||Rl),r.length>1&&r.sort(f||Rl)}function u(){for(let h=t,f=n.length;h<f;h++){const m=n[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:r,init:s,push:o,unshift:c,finish:u,sort:l}}function G0(){let n=new WeakMap;function t(i,r){const s=n.get(i);let a;return s===void 0?(a=new Cl,n.set(i,[a])):r>=s.length?(a=new Cl,s.push(a)):a=s[r],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function W0(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new mt,color:new te};break;case"SpotLight":e={position:new mt,direction:new mt,color:new te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new mt,color:new te,distance:0,decay:0};break;case"HemisphereLight":e={direction:new mt,skyColor:new te,groundColor:new te};break;case"RectAreaLight":e={color:new te,position:new mt,halfWidth:new mt,halfHeight:new mt};break}return n[t.id]=e,e}}}function X0(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let q0=0;function Y0(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function $0(n){const t=new W0,e=X0(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new mt);const r=new mt,s=new se,a=new se;function o(l){let u=0,h=0,f=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let m=0,_=0,g=0,p=0,d=0,M=0,v=0,S=0,D=0,w=0,C=0;l.sort(Y0);for(let y=0,x=l.length;y<x;y++){const E=l[y],R=E.color,A=E.intensity,P=E.distance,U=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)u+=R.r*A,h+=R.g*A,f+=R.b*A;else if(E.isLightProbe){for(let N=0;N<9;N++)i.probe[N].addScaledVector(E.sh.coefficients[N],A);C++}else if(E.isDirectionalLight){const N=t.get(E);if(N.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){const F=E.shadow,B=e.get(E);B.shadowIntensity=F.intensity,B.shadowBias=F.bias,B.shadowNormalBias=F.normalBias,B.shadowRadius=F.radius,B.shadowMapSize=F.mapSize,i.directionalShadow[m]=B,i.directionalShadowMap[m]=U,i.directionalShadowMatrix[m]=E.shadow.matrix,M++}i.directional[m]=N,m++}else if(E.isSpotLight){const N=t.get(E);N.position.setFromMatrixPosition(E.matrixWorld),N.color.copy(R).multiplyScalar(A),N.distance=P,N.coneCos=Math.cos(E.angle),N.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),N.decay=E.decay,i.spot[g]=N;const F=E.shadow;if(E.map&&(i.spotLightMap[D]=E.map,D++,F.updateMatrices(E),E.castShadow&&w++),i.spotLightMatrix[g]=F.matrix,E.castShadow){const B=e.get(E);B.shadowIntensity=F.intensity,B.shadowBias=F.bias,B.shadowNormalBias=F.normalBias,B.shadowRadius=F.radius,B.shadowMapSize=F.mapSize,i.spotShadow[g]=B,i.spotShadowMap[g]=U,S++}g++}else if(E.isRectAreaLight){const N=t.get(E);N.color.copy(R).multiplyScalar(A),N.halfWidth.set(E.width*.5,0,0),N.halfHeight.set(0,E.height*.5,0),i.rectArea[p]=N,p++}else if(E.isPointLight){const N=t.get(E);if(N.color.copy(E.color).multiplyScalar(E.intensity),N.distance=E.distance,N.decay=E.decay,E.castShadow){const F=E.shadow,B=e.get(E);B.shadowIntensity=F.intensity,B.shadowBias=F.bias,B.shadowNormalBias=F.normalBias,B.shadowRadius=F.radius,B.shadowMapSize=F.mapSize,B.shadowCameraNear=F.camera.near,B.shadowCameraFar=F.camera.far,i.pointShadow[_]=B,i.pointShadowMap[_]=U,i.pointShadowMatrix[_]=E.shadow.matrix,v++}i.point[_]=N,_++}else if(E.isHemisphereLight){const N=t.get(E);N.skyColor.copy(E.color).multiplyScalar(A),N.groundColor.copy(E.groundColor).multiplyScalar(A),i.hemi[d]=N,d++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=It.LTC_FLOAT_1,i.rectAreaLTC2=It.LTC_FLOAT_2):(i.rectAreaLTC1=It.LTC_HALF_1,i.rectAreaLTC2=It.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;const T=i.hash;(T.directionalLength!==m||T.pointLength!==_||T.spotLength!==g||T.rectAreaLength!==p||T.hemiLength!==d||T.numDirectionalShadows!==M||T.numPointShadows!==v||T.numSpotShadows!==S||T.numSpotMaps!==D||T.numLightProbes!==C)&&(i.directional.length=m,i.spot.length=g,i.rectArea.length=p,i.point.length=_,i.hemi.length=d,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=S,i.spotShadowMap.length=S,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=S+D-w,i.spotLightMap.length=D,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=C,T.directionalLength=m,T.pointLength=_,T.spotLength=g,T.rectAreaLength=p,T.hemiLength=d,T.numDirectionalShadows=M,T.numPointShadows=v,T.numSpotShadows=S,T.numSpotMaps=D,T.numLightProbes=C,i.version=q0++)}function c(l,u){let h=0,f=0,m=0,_=0,g=0;const p=u.matrixWorldInverse;for(let d=0,M=l.length;d<M;d++){const v=l[d];if(v.isDirectionalLight){const S=i.directional[h];S.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(p),h++}else if(v.isSpotLight){const S=i.spot[m];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(p),S.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(p),m++}else if(v.isRectAreaLight){const S=i.rectArea[_];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(p),a.identity(),s.copy(v.matrixWorld),s.premultiply(p),a.extractRotation(s),S.halfWidth.set(v.width*.5,0,0),S.halfHeight.set(0,v.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),_++}else if(v.isPointLight){const S=i.point[f];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(p),f++}else if(v.isHemisphereLight){const S=i.hemi[g];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(p),g++}}}return{setup:o,setupView:c,state:i}}function Pl(n){const t=new $0(n),e=[],i=[];function r(u){l.camera=u,e.length=0,i.length=0}function s(u){e.push(u)}function a(u){i.push(u)}function o(){t.setup(e)}function c(u){t.setupView(e,u)}const l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:o,setupLightsView:c,pushLight:s,pushShadow:a}}function K0(n){let t=new WeakMap;function e(r,s=0){const a=t.get(r);let o;return a===void 0?(o=new Pl(n),t.set(r,[o])):s>=a.length?(o=new Pl(n),a.push(o)):o=a[s],o}function i(){t=new WeakMap}return{get:e,dispose:i}}class Z0 extends gs{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=qf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class j0 extends gs{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const J0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Q0=`uniform sampler2D shadow_pass;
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
}`;function tg(n,t,e){let i=new wc;const r=new ee,s=new ee,a=new _e,o=new Z0({depthPacking:Yf}),c=new j0,l={},u=e.maxTextureSize,h={[Ti]:Ze,[Ze]:Ti,[ln]:ln},f=new Ai({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ee},radius:{value:4}},vertexShader:J0,fragmentShader:Q0}),m=f.clone();m.defines.HORIZONTAL_PASS=1;const _=new Bn;_.setAttribute("position",new Ee(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new bn(_,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=pu;let d=this.type;this.render=function(w,C,T){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;const y=n.getRenderTarget(),x=n.getActiveCubeFace(),E=n.getActiveMipmapLevel(),R=n.state;R.setBlending(Si),R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);const A=d!==qn&&this.type===qn,P=d===qn&&this.type!==qn;for(let U=0,N=w.length;U<N;U++){const F=w[U],B=F.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",F,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;r.copy(B.mapSize);const X=B.getFrameExtents();if(r.multiply(X),s.copy(B.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/X.x),r.x=s.x*X.x,B.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/X.y),r.y=s.y*X.y,B.mapSize.y=s.y)),B.map===null||A===!0||P===!0){const $=this.type!==qn?{minFilter:rn,magFilter:rn}:{};B.map!==null&&B.map.dispose(),B.map=new Yi(r.x,r.y,$),B.map.texture.name=F.name+".shadowMap",B.camera.updateProjectionMatrix()}n.setRenderTarget(B.map),n.clear();const k=B.getViewportCount();for(let $=0;$<k;$++){const at=B.getViewport($);a.set(s.x*at.x,s.y*at.y,s.x*at.z,s.y*at.w),R.viewport(a),B.updateMatrices(F,$),i=B.getFrustum(),S(C,T,B.camera,F,this.type)}B.isPointLightShadow!==!0&&this.type===qn&&M(B,T),B.needsUpdate=!1}d=this.type,p.needsUpdate=!1,n.setRenderTarget(y,x,E)};function M(w,C){const T=t.update(g);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Yi(r.x,r.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(C,null,T,f,g,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value=w.mapSize,m.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(C,null,T,m,g,null)}function v(w,C,T,y){let x=null;const E=T.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(E!==void 0)x=E;else if(x=T.isPointLight===!0?c:o,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const R=x.uuid,A=C.uuid;let P=l[R];P===void 0&&(P={},l[R]=P);let U=P[A];U===void 0&&(U=x.clone(),P[A]=U,C.addEventListener("dispose",D)),x=U}if(x.visible=C.visible,x.wireframe=C.wireframe,y===qn?x.side=C.shadowSide!==null?C.shadowSide:C.side:x.side=C.shadowSide!==null?C.shadowSide:h[C.side],x.alphaMap=C.alphaMap,x.alphaTest=C.alphaTest,x.map=C.map,x.clipShadows=C.clipShadows,x.clippingPlanes=C.clippingPlanes,x.clipIntersection=C.clipIntersection,x.displacementMap=C.displacementMap,x.displacementScale=C.displacementScale,x.displacementBias=C.displacementBias,x.wireframeLinewidth=C.wireframeLinewidth,x.linewidth=C.linewidth,T.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const R=n.properties.get(x);R.light=T}return x}function S(w,C,T,y,x){if(w.visible===!1)return;if(w.layers.test(C.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&x===qn)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,w.matrixWorld);const A=t.update(w),P=w.material;if(Array.isArray(P)){const U=A.groups;for(let N=0,F=U.length;N<F;N++){const B=U[N],X=P[B.materialIndex];if(X&&X.visible){const k=v(w,X,y,x);w.onBeforeShadow(n,w,C,T,A,k,B),n.renderBufferDirect(T,null,A,k,w,B),w.onAfterShadow(n,w,C,T,A,k,B)}}}else if(P.visible){const U=v(w,P,y,x);w.onBeforeShadow(n,w,C,T,A,U,null),n.renderBufferDirect(T,null,A,U,w,null),w.onAfterShadow(n,w,C,T,A,U,null)}}const R=w.children;for(let A=0,P=R.length;A<P;A++)S(R[A],C,T,y,x)}function D(w){w.target.removeEventListener("dispose",D);for(const T in l){const y=l[T],x=w.target.uuid;x in y&&(y[x].dispose(),delete y[x])}}}const eg={[ba]:Ta,[Aa]:Ca,[wa]:Pa,[Ar]:Ra,[Ta]:ba,[Ca]:Aa,[Pa]:wa,[Ra]:Ar};function ng(n,t){function e(){let G=!1;const bt=new _e;let ot=null;const _t=new _e(0,0,0,0);return{setMask:function(Rt){ot!==Rt&&!G&&(n.colorMask(Rt,Rt,Rt,Rt),ot=Rt)},setLocked:function(Rt){G=Rt},setClear:function(Rt,Ct,kt,Zt,oe){oe===!0&&(Rt*=Zt,Ct*=Zt,kt*=Zt),bt.set(Rt,Ct,kt,Zt),_t.equals(bt)===!1&&(n.clearColor(Rt,Ct,kt,Zt),_t.copy(bt))},reset:function(){G=!1,ot=null,_t.set(-1,0,0,0)}}}function i(){let G=!1,bt=!1,ot=null,_t=null,Rt=null;return{setReversed:function(Ct){if(bt!==Ct){const kt=t.get("EXT_clip_control");bt?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT);const Zt=Rt;Rt=null,this.setClear(Zt)}bt=Ct},getReversed:function(){return bt},setTest:function(Ct){Ct?H(n.DEPTH_TEST):q(n.DEPTH_TEST)},setMask:function(Ct){ot!==Ct&&!G&&(n.depthMask(Ct),ot=Ct)},setFunc:function(Ct){if(bt&&(Ct=eg[Ct]),_t!==Ct){switch(Ct){case ba:n.depthFunc(n.NEVER);break;case Ta:n.depthFunc(n.ALWAYS);break;case Aa:n.depthFunc(n.LESS);break;case Ar:n.depthFunc(n.LEQUAL);break;case wa:n.depthFunc(n.EQUAL);break;case Ra:n.depthFunc(n.GEQUAL);break;case Ca:n.depthFunc(n.GREATER);break;case Pa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}_t=Ct}},setLocked:function(Ct){G=Ct},setClear:function(Ct){Rt!==Ct&&(bt&&(Ct=1-Ct),n.clearDepth(Ct),Rt=Ct)},reset:function(){G=!1,ot=null,_t=null,Rt=null,bt=!1}}}function r(){let G=!1,bt=null,ot=null,_t=null,Rt=null,Ct=null,kt=null,Zt=null,oe=null;return{setTest:function(Kt){G||(Kt?H(n.STENCIL_TEST):q(n.STENCIL_TEST))},setMask:function(Kt){bt!==Kt&&!G&&(n.stencilMask(Kt),bt=Kt)},setFunc:function(Kt,ge,Ae){(ot!==Kt||_t!==ge||Rt!==Ae)&&(n.stencilFunc(Kt,ge,Ae),ot=Kt,_t=ge,Rt=Ae)},setOp:function(Kt,ge,Ae){(Ct!==Kt||kt!==ge||Zt!==Ae)&&(n.stencilOp(Kt,ge,Ae),Ct=Kt,kt=ge,Zt=Ae)},setLocked:function(Kt){G=Kt},setClear:function(Kt){oe!==Kt&&(n.clearStencil(Kt),oe=Kt)},reset:function(){G=!1,bt=null,ot=null,_t=null,Rt=null,Ct=null,kt=null,Zt=null,oe=null}}}const s=new e,a=new i,o=new r,c=new WeakMap,l=new WeakMap;let u={},h={},f=new WeakMap,m=[],_=null,g=!1,p=null,d=null,M=null,v=null,S=null,D=null,w=null,C=new te(0,0,0),T=0,y=!1,x=null,E=null,R=null,A=null,P=null;const U=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let N=!1,F=0;const B=n.getParameter(n.VERSION);B.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(B)[1]),N=F>=1):B.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),N=F>=2);let X=null,k={};const $=n.getParameter(n.SCISSOR_BOX),at=n.getParameter(n.VIEWPORT),st=new _e().fromArray($),z=new _e().fromArray(at);function Y(G,bt,ot,_t){const Rt=new Uint8Array(4),Ct=n.createTexture();n.bindTexture(G,Ct),n.texParameteri(G,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(G,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let kt=0;kt<ot;kt++)G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY?n.texImage3D(bt,0,n.RGBA,1,1,_t,0,n.RGBA,n.UNSIGNED_BYTE,Rt):n.texImage2D(bt+kt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Rt);return Ct}const et={};et[n.TEXTURE_2D]=Y(n.TEXTURE_2D,n.TEXTURE_2D,1),et[n.TEXTURE_CUBE_MAP]=Y(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),et[n.TEXTURE_2D_ARRAY]=Y(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),et[n.TEXTURE_3D]=Y(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),H(n.DEPTH_TEST),a.setFunc(Ar),At(!1),Lt(Uc),H(n.CULL_FACE),O(Si);function H(G){u[G]!==!0&&(n.enable(G),u[G]=!0)}function q(G){u[G]!==!1&&(n.disable(G),u[G]=!1)}function Z(G,bt){return h[G]!==bt?(n.bindFramebuffer(G,bt),h[G]=bt,G===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=bt),G===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=bt),!0):!1}function Q(G,bt){let ot=m,_t=!1;if(G){ot=f.get(bt),ot===void 0&&(ot=[],f.set(bt,ot));const Rt=G.textures;if(ot.length!==Rt.length||ot[0]!==n.COLOR_ATTACHMENT0){for(let Ct=0,kt=Rt.length;Ct<kt;Ct++)ot[Ct]=n.COLOR_ATTACHMENT0+Ct;ot.length=Rt.length,_t=!0}}else ot[0]!==n.BACK&&(ot[0]=n.BACK,_t=!0);_t&&n.drawBuffers(ot)}function ht(G){return _!==G?(n.useProgram(G),_=G,!0):!1}const vt={[Vi]:n.FUNC_ADD,[xf]:n.FUNC_SUBTRACT,[Mf]:n.FUNC_REVERSE_SUBTRACT};vt[Sf]=n.MIN,vt[yf]=n.MAX;const gt={[Ef]:n.ZERO,[bf]:n.ONE,[Tf]:n.SRC_COLOR,[ya]:n.SRC_ALPHA,[Df]:n.SRC_ALPHA_SATURATE,[Cf]:n.DST_COLOR,[wf]:n.DST_ALPHA,[Af]:n.ONE_MINUS_SRC_COLOR,[Ea]:n.ONE_MINUS_SRC_ALPHA,[Pf]:n.ONE_MINUS_DST_COLOR,[Rf]:n.ONE_MINUS_DST_ALPHA,[Lf]:n.CONSTANT_COLOR,[If]:n.ONE_MINUS_CONSTANT_COLOR,[Uf]:n.CONSTANT_ALPHA,[Nf]:n.ONE_MINUS_CONSTANT_ALPHA};function O(G,bt,ot,_t,Rt,Ct,kt,Zt,oe,Kt){if(G===Si){g===!0&&(q(n.BLEND),g=!1);return}if(g===!1&&(H(n.BLEND),g=!0),G!==vf){if(G!==p||Kt!==y){if((d!==Vi||S!==Vi)&&(n.blendEquation(n.FUNC_ADD),d=Vi,S=Vi),Kt)switch(G){case Mr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Nc:n.blendFunc(n.ONE,n.ONE);break;case Fc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Oc:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Mr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Nc:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Fc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Oc:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}M=null,v=null,D=null,w=null,C.set(0,0,0),T=0,p=G,y=Kt}return}Rt=Rt||bt,Ct=Ct||ot,kt=kt||_t,(bt!==d||Rt!==S)&&(n.blendEquationSeparate(vt[bt],vt[Rt]),d=bt,S=Rt),(ot!==M||_t!==v||Ct!==D||kt!==w)&&(n.blendFuncSeparate(gt[ot],gt[_t],gt[Ct],gt[kt]),M=ot,v=_t,D=Ct,w=kt),(Zt.equals(C)===!1||oe!==T)&&(n.blendColor(Zt.r,Zt.g,Zt.b,oe),C.copy(Zt),T=oe),p=G,y=!1}function Pt(G,bt){G.side===ln?q(n.CULL_FACE):H(n.CULL_FACE);let ot=G.side===Ze;bt&&(ot=!ot),At(ot),G.blending===Mr&&G.transparent===!1?O(Si):O(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),a.setFunc(G.depthFunc),a.setTest(G.depthTest),a.setMask(G.depthWrite),s.setMask(G.colorWrite);const _t=G.stencilWrite;o.setTest(_t),_t&&(o.setMask(G.stencilWriteMask),o.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),o.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Et(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?H(n.SAMPLE_ALPHA_TO_COVERAGE):q(n.SAMPLE_ALPHA_TO_COVERAGE)}function At(G){x!==G&&(G?n.frontFace(n.CW):n.frontFace(n.CCW),x=G)}function Lt(G){G!==mf?(H(n.CULL_FACE),G!==E&&(G===Uc?n.cullFace(n.BACK):G===gf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):q(n.CULL_FACE),E=G}function dt(G){G!==R&&(N&&n.lineWidth(G),R=G)}function Et(G,bt,ot){G?(H(n.POLYGON_OFFSET_FILL),(A!==bt||P!==ot)&&(n.polygonOffset(bt,ot),A=bt,P=ot)):q(n.POLYGON_OFFSET_FILL)}function W(G){G?H(n.SCISSOR_TEST):q(n.SCISSOR_TEST)}function L(G){G===void 0&&(G=n.TEXTURE0+U-1),X!==G&&(n.activeTexture(G),X=G)}function b(G,bt,ot){ot===void 0&&(X===null?ot=n.TEXTURE0+U-1:ot=X);let _t=k[ot];_t===void 0&&(_t={type:void 0,texture:void 0},k[ot]=_t),(_t.type!==G||_t.texture!==bt)&&(X!==ot&&(n.activeTexture(ot),X=ot),n.bindTexture(G,bt||et[G]),_t.type=G,_t.texture=bt)}function V(){const G=k[X];G!==void 0&&G.type!==void 0&&(n.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function J(){try{n.compressedTexImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function rt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function it(){try{n.texSubImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function St(){try{n.texSubImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function pt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Mt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function nt(){try{n.texStorage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function K(){try{n.texStorage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function lt(){try{n.texImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function xt(){try{n.texImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function yt(G){st.equals(G)===!1&&(n.scissor(G.x,G.y,G.z,G.w),st.copy(G))}function ct(G){z.equals(G)===!1&&(n.viewport(G.x,G.y,G.z,G.w),z.copy(G))}function Tt(G,bt){let ot=l.get(bt);ot===void 0&&(ot=new WeakMap,l.set(bt,ot));let _t=ot.get(G);_t===void 0&&(_t=n.getUniformBlockIndex(bt,G.name),ot.set(G,_t))}function wt(G,bt){const _t=l.get(bt).get(G);c.get(bt)!==_t&&(n.uniformBlockBinding(bt,_t,G.__bindingPointIndex),c.set(bt,_t))}function Nt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},X=null,k={},h={},f=new WeakMap,m=[],_=null,g=!1,p=null,d=null,M=null,v=null,S=null,D=null,w=null,C=new te(0,0,0),T=0,y=!1,x=null,E=null,R=null,A=null,P=null,st.set(0,0,n.canvas.width,n.canvas.height),z.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:H,disable:q,bindFramebuffer:Z,drawBuffers:Q,useProgram:ht,setBlending:O,setMaterial:Pt,setFlipSided:At,setCullFace:Lt,setLineWidth:dt,setPolygonOffset:Et,setScissorTest:W,activeTexture:L,bindTexture:b,unbindTexture:V,compressedTexImage2D:J,compressedTexImage3D:rt,texImage2D:lt,texImage3D:xt,updateUBOMapping:Tt,uniformBlockBinding:wt,texStorage2D:nt,texStorage3D:K,texSubImage2D:it,texSubImage3D:St,compressedTexSubImage2D:pt,compressedTexSubImage3D:Mt,scissor:yt,viewport:ct,reset:Nt}}function Dl(n,t,e,i){const r=ig(i);switch(e){case Mu:return n*t;case yu:return n*t;case Eu:return n*t*2;case bu:return n*t/r.components*r.byteLength;case yc:return n*t/r.components*r.byteLength;case Tu:return n*t*2/r.components*r.byteLength;case Ec:return n*t*2/r.components*r.byteLength;case Su:return n*t*3/r.components*r.byteLength;case En:return n*t*4/r.components*r.byteLength;case bc:return n*t*4/r.components*r.byteLength;case Ys:case $s:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ks:case Zs:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Na:case Oa:return Math.max(n,16)*Math.max(t,8)/4;case Ua:case Fa:return Math.max(n,8)*Math.max(t,8)/2;case Ba:case za:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ka:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ha:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Va:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Ga:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Wa:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Xa:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case qa:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Ya:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case $a:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Ka:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Za:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case ja:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Ja:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Qa:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case tc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case js:case ec:case nc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Au:case ic:return Math.ceil(n/4)*Math.ceil(t/4)*8;case rc:case sc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ig(n){switch(n){case ti:case _u:return{byteLength:1,components:1};case as:case vu:case hs:return{byteLength:2,components:1};case Mc:case Sc:return{byteLength:2,components:4};case qi:case xc:case Zn:return{byteLength:4,components:1};case xu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function rg(n,t,e,i,r,s,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ee,u=new WeakMap;let h;const f=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(L,b){return m?new OffscreenCanvas(L,b):so("canvas")}function g(L,b,V){let J=1;const rt=W(L);if((rt.width>V||rt.height>V)&&(J=V/Math.max(rt.width,rt.height)),J<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const it=Math.floor(J*rt.width),St=Math.floor(J*rt.height);h===void 0&&(h=_(it,St));const pt=b?_(it,St):h;return pt.width=it,pt.height=St,pt.getContext("2d").drawImage(L,0,0,it,St),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+it+"x"+St+")."),pt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),L;return L}function p(L){return L.generateMipmaps}function d(L){n.generateMipmap(L)}function M(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(L,b,V,J,rt=!1){if(L!==null){if(n[L]!==void 0)return n[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let it=b;if(b===n.RED&&(V===n.FLOAT&&(it=n.R32F),V===n.HALF_FLOAT&&(it=n.R16F),V===n.UNSIGNED_BYTE&&(it=n.R8)),b===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(it=n.R8UI),V===n.UNSIGNED_SHORT&&(it=n.R16UI),V===n.UNSIGNED_INT&&(it=n.R32UI),V===n.BYTE&&(it=n.R8I),V===n.SHORT&&(it=n.R16I),V===n.INT&&(it=n.R32I)),b===n.RG&&(V===n.FLOAT&&(it=n.RG32F),V===n.HALF_FLOAT&&(it=n.RG16F),V===n.UNSIGNED_BYTE&&(it=n.RG8)),b===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(it=n.RG8UI),V===n.UNSIGNED_SHORT&&(it=n.RG16UI),V===n.UNSIGNED_INT&&(it=n.RG32UI),V===n.BYTE&&(it=n.RG8I),V===n.SHORT&&(it=n.RG16I),V===n.INT&&(it=n.RG32I)),b===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(it=n.RGB8UI),V===n.UNSIGNED_SHORT&&(it=n.RGB16UI),V===n.UNSIGNED_INT&&(it=n.RGB32UI),V===n.BYTE&&(it=n.RGB8I),V===n.SHORT&&(it=n.RGB16I),V===n.INT&&(it=n.RGB32I)),b===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(it=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(it=n.RGBA16UI),V===n.UNSIGNED_INT&&(it=n.RGBA32UI),V===n.BYTE&&(it=n.RGBA8I),V===n.SHORT&&(it=n.RGBA16I),V===n.INT&&(it=n.RGBA32I)),b===n.RGB&&V===n.UNSIGNED_INT_5_9_9_9_REV&&(it=n.RGB9_E5),b===n.RGBA){const St=rt?ho:Qt.getTransfer(J);V===n.FLOAT&&(it=n.RGBA32F),V===n.HALF_FLOAT&&(it=n.RGBA16F),V===n.UNSIGNED_BYTE&&(it=St===ae?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT_4_4_4_4&&(it=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(it=n.RGB5_A1)}return(it===n.R16F||it===n.R32F||it===n.RG16F||it===n.RG32F||it===n.RGBA16F||it===n.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function S(L,b){let V;return L?b===null||b===qi||b===Cr?V=n.DEPTH24_STENCIL8:b===Zn?V=n.DEPTH32F_STENCIL8:b===as&&(V=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===qi||b===Cr?V=n.DEPTH_COMPONENT24:b===Zn?V=n.DEPTH_COMPONENT32F:b===as&&(V=n.DEPTH_COMPONENT16),V}function D(L,b){return p(L)===!0||L.isFramebufferTexture&&L.minFilter!==rn&&L.minFilter!==yn?Math.log2(Math.max(b.width,b.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?b.mipmaps.length:1}function w(L){const b=L.target;b.removeEventListener("dispose",w),T(b),b.isVideoTexture&&u.delete(b)}function C(L){const b=L.target;b.removeEventListener("dispose",C),x(b)}function T(L){const b=i.get(L);if(b.__webglInit===void 0)return;const V=L.source,J=f.get(V);if(J){const rt=J[b.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&y(L),Object.keys(J).length===0&&f.delete(V)}i.remove(L)}function y(L){const b=i.get(L);n.deleteTexture(b.__webglTexture);const V=L.source,J=f.get(V);delete J[b.__cacheKey],a.memory.textures--}function x(L){const b=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(b.__webglFramebuffer[J]))for(let rt=0;rt<b.__webglFramebuffer[J].length;rt++)n.deleteFramebuffer(b.__webglFramebuffer[J][rt]);else n.deleteFramebuffer(b.__webglFramebuffer[J]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[J])}else{if(Array.isArray(b.__webglFramebuffer))for(let J=0;J<b.__webglFramebuffer.length;J++)n.deleteFramebuffer(b.__webglFramebuffer[J]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let J=0;J<b.__webglColorRenderbuffer.length;J++)b.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[J]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const V=L.textures;for(let J=0,rt=V.length;J<rt;J++){const it=i.get(V[J]);it.__webglTexture&&(n.deleteTexture(it.__webglTexture),a.memory.textures--),i.remove(V[J])}i.remove(L)}let E=0;function R(){E=0}function A(){const L=E;return L>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+r.maxTextures),E+=1,L}function P(L){const b=[];return b.push(L.wrapS),b.push(L.wrapT),b.push(L.wrapR||0),b.push(L.magFilter),b.push(L.minFilter),b.push(L.anisotropy),b.push(L.internalFormat),b.push(L.format),b.push(L.type),b.push(L.generateMipmaps),b.push(L.premultiplyAlpha),b.push(L.flipY),b.push(L.unpackAlignment),b.push(L.colorSpace),b.join()}function U(L,b){const V=i.get(L);if(L.isVideoTexture&&dt(L),L.isRenderTargetTexture===!1&&L.version>0&&V.__version!==L.version){const J=L.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{z(V,L,b);return}}e.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+b)}function N(L,b){const V=i.get(L);if(L.version>0&&V.__version!==L.version){z(V,L,b);return}e.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+b)}function F(L,b){const V=i.get(L);if(L.version>0&&V.__version!==L.version){z(V,L,b);return}e.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+b)}function B(L,b){const V=i.get(L);if(L.version>0&&V.__version!==L.version){Y(V,L,b);return}e.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+b)}const X={[io]:n.REPEAT,[Xi]:n.CLAMP_TO_EDGE,[Ia]:n.MIRRORED_REPEAT},k={[rn]:n.NEAREST,[Xf]:n.NEAREST_MIPMAP_NEAREST,[Ms]:n.NEAREST_MIPMAP_LINEAR,[yn]:n.LINEAR,[vo]:n.LINEAR_MIPMAP_NEAREST,[_i]:n.LINEAR_MIPMAP_LINEAR},$={[Kf]:n.NEVER,[eh]:n.ALWAYS,[Zf]:n.LESS,[Ru]:n.LEQUAL,[jf]:n.EQUAL,[th]:n.GEQUAL,[Jf]:n.GREATER,[Qf]:n.NOTEQUAL};function at(L,b){if(b.type===Zn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===yn||b.magFilter===vo||b.magFilter===Ms||b.magFilter===_i||b.minFilter===yn||b.minFilter===vo||b.minFilter===Ms||b.minFilter===_i)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,X[b.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,X[b.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,X[b.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,k[b.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,k[b.minFilter]),b.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,$[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===rn||b.minFilter!==Ms&&b.minFilter!==_i||b.type===Zn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");n.texParameterf(L,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function st(L,b){let V=!1;L.__webglInit===void 0&&(L.__webglInit=!0,b.addEventListener("dispose",w));const J=b.source;let rt=f.get(J);rt===void 0&&(rt={},f.set(J,rt));const it=P(b);if(it!==L.__cacheKey){rt[it]===void 0&&(rt[it]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,V=!0),rt[it].usedTimes++;const St=rt[L.__cacheKey];St!==void 0&&(rt[L.__cacheKey].usedTimes--,St.usedTimes===0&&y(b)),L.__cacheKey=it,L.__webglTexture=rt[it].texture}return V}function z(L,b,V){let J=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(J=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(J=n.TEXTURE_3D);const rt=st(L,b),it=b.source;e.bindTexture(J,L.__webglTexture,n.TEXTURE0+V);const St=i.get(it);if(it.version!==St.__version||rt===!0){e.activeTexture(n.TEXTURE0+V);const pt=Qt.getPrimaries(Qt.workingColorSpace),Mt=b.colorSpace===gi?null:Qt.getPrimaries(b.colorSpace),nt=b.colorSpace===gi||pt===Mt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let K=g(b.image,!1,r.maxTextureSize);K=Et(b,K);const lt=s.convert(b.format,b.colorSpace),xt=s.convert(b.type);let yt=v(b.internalFormat,lt,xt,b.colorSpace,b.isVideoTexture);at(J,b);let ct;const Tt=b.mipmaps,wt=b.isVideoTexture!==!0,Nt=St.__version===void 0||rt===!0,G=it.dataReady,bt=D(b,K);if(b.isDepthTexture)yt=S(b.format===Pr,b.type),Nt&&(wt?e.texStorage2D(n.TEXTURE_2D,1,yt,K.width,K.height):e.texImage2D(n.TEXTURE_2D,0,yt,K.width,K.height,0,lt,xt,null));else if(b.isDataTexture)if(Tt.length>0){wt&&Nt&&e.texStorage2D(n.TEXTURE_2D,bt,yt,Tt[0].width,Tt[0].height);for(let ot=0,_t=Tt.length;ot<_t;ot++)ct=Tt[ot],wt?G&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,ct.width,ct.height,lt,xt,ct.data):e.texImage2D(n.TEXTURE_2D,ot,yt,ct.width,ct.height,0,lt,xt,ct.data);b.generateMipmaps=!1}else wt?(Nt&&e.texStorage2D(n.TEXTURE_2D,bt,yt,K.width,K.height),G&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,K.width,K.height,lt,xt,K.data)):e.texImage2D(n.TEXTURE_2D,0,yt,K.width,K.height,0,lt,xt,K.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){wt&&Nt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,bt,yt,Tt[0].width,Tt[0].height,K.depth);for(let ot=0,_t=Tt.length;ot<_t;ot++)if(ct=Tt[ot],b.format!==En)if(lt!==null)if(wt){if(G)if(b.layerUpdates.size>0){const Rt=Dl(ct.width,ct.height,b.format,b.type);for(const Ct of b.layerUpdates){const kt=ct.data.subarray(Ct*Rt/ct.data.BYTES_PER_ELEMENT,(Ct+1)*Rt/ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,Ct,ct.width,ct.height,1,lt,kt)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,0,ct.width,ct.height,K.depth,lt,ct.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ot,yt,ct.width,ct.height,K.depth,0,ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else wt?G&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,0,ct.width,ct.height,K.depth,lt,xt,ct.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ot,yt,ct.width,ct.height,K.depth,0,lt,xt,ct.data)}else{wt&&Nt&&e.texStorage2D(n.TEXTURE_2D,bt,yt,Tt[0].width,Tt[0].height);for(let ot=0,_t=Tt.length;ot<_t;ot++)ct=Tt[ot],b.format!==En?lt!==null?wt?G&&e.compressedTexSubImage2D(n.TEXTURE_2D,ot,0,0,ct.width,ct.height,lt,ct.data):e.compressedTexImage2D(n.TEXTURE_2D,ot,yt,ct.width,ct.height,0,ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):wt?G&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,ct.width,ct.height,lt,xt,ct.data):e.texImage2D(n.TEXTURE_2D,ot,yt,ct.width,ct.height,0,lt,xt,ct.data)}else if(b.isDataArrayTexture)if(wt){if(Nt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,bt,yt,K.width,K.height,K.depth),G)if(b.layerUpdates.size>0){const ot=Dl(K.width,K.height,b.format,b.type);for(const _t of b.layerUpdates){const Rt=K.data.subarray(_t*ot/K.data.BYTES_PER_ELEMENT,(_t+1)*ot/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,_t,K.width,K.height,1,lt,xt,Rt)}b.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,lt,xt,K.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,yt,K.width,K.height,K.depth,0,lt,xt,K.data);else if(b.isData3DTexture)wt?(Nt&&e.texStorage3D(n.TEXTURE_3D,bt,yt,K.width,K.height,K.depth),G&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,lt,xt,K.data)):e.texImage3D(n.TEXTURE_3D,0,yt,K.width,K.height,K.depth,0,lt,xt,K.data);else if(b.isFramebufferTexture){if(Nt)if(wt)e.texStorage2D(n.TEXTURE_2D,bt,yt,K.width,K.height);else{let ot=K.width,_t=K.height;for(let Rt=0;Rt<bt;Rt++)e.texImage2D(n.TEXTURE_2D,Rt,yt,ot,_t,0,lt,xt,null),ot>>=1,_t>>=1}}else if(Tt.length>0){if(wt&&Nt){const ot=W(Tt[0]);e.texStorage2D(n.TEXTURE_2D,bt,yt,ot.width,ot.height)}for(let ot=0,_t=Tt.length;ot<_t;ot++)ct=Tt[ot],wt?G&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,lt,xt,ct):e.texImage2D(n.TEXTURE_2D,ot,yt,lt,xt,ct);b.generateMipmaps=!1}else if(wt){if(Nt){const ot=W(K);e.texStorage2D(n.TEXTURE_2D,bt,yt,ot.width,ot.height)}G&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,lt,xt,K)}else e.texImage2D(n.TEXTURE_2D,0,yt,lt,xt,K);p(b)&&d(J),St.__version=it.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function Y(L,b,V){if(b.image.length!==6)return;const J=st(L,b),rt=b.source;e.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+V);const it=i.get(rt);if(rt.version!==it.__version||J===!0){e.activeTexture(n.TEXTURE0+V);const St=Qt.getPrimaries(Qt.workingColorSpace),pt=b.colorSpace===gi?null:Qt.getPrimaries(b.colorSpace),Mt=b.colorSpace===gi||St===pt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);const nt=b.isCompressedTexture||b.image[0].isCompressedTexture,K=b.image[0]&&b.image[0].isDataTexture,lt=[];for(let _t=0;_t<6;_t++)!nt&&!K?lt[_t]=g(b.image[_t],!0,r.maxCubemapSize):lt[_t]=K?b.image[_t].image:b.image[_t],lt[_t]=Et(b,lt[_t]);const xt=lt[0],yt=s.convert(b.format,b.colorSpace),ct=s.convert(b.type),Tt=v(b.internalFormat,yt,ct,b.colorSpace),wt=b.isVideoTexture!==!0,Nt=it.__version===void 0||J===!0,G=rt.dataReady;let bt=D(b,xt);at(n.TEXTURE_CUBE_MAP,b);let ot;if(nt){wt&&Nt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,bt,Tt,xt.width,xt.height);for(let _t=0;_t<6;_t++){ot=lt[_t].mipmaps;for(let Rt=0;Rt<ot.length;Rt++){const Ct=ot[Rt];b.format!==En?yt!==null?wt?G&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Rt,0,0,Ct.width,Ct.height,yt,Ct.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Rt,Tt,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):wt?G&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Rt,0,0,Ct.width,Ct.height,yt,ct,Ct.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Rt,Tt,Ct.width,Ct.height,0,yt,ct,Ct.data)}}}else{if(ot=b.mipmaps,wt&&Nt){ot.length>0&&bt++;const _t=W(lt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,bt,Tt,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(K){wt?G&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,lt[_t].width,lt[_t].height,yt,ct,lt[_t].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,Tt,lt[_t].width,lt[_t].height,0,yt,ct,lt[_t].data);for(let Rt=0;Rt<ot.length;Rt++){const kt=ot[Rt].image[_t].image;wt?G&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Rt+1,0,0,kt.width,kt.height,yt,ct,kt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Rt+1,Tt,kt.width,kt.height,0,yt,ct,kt.data)}}else{wt?G&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,yt,ct,lt[_t]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,Tt,yt,ct,lt[_t]);for(let Rt=0;Rt<ot.length;Rt++){const Ct=ot[Rt];wt?G&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Rt+1,0,0,yt,ct,Ct.image[_t]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Rt+1,Tt,yt,ct,Ct.image[_t])}}}p(b)&&d(n.TEXTURE_CUBE_MAP),it.__version=rt.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function et(L,b,V,J,rt,it){const St=s.convert(V.format,V.colorSpace),pt=s.convert(V.type),Mt=v(V.internalFormat,St,pt,V.colorSpace),nt=i.get(b),K=i.get(V);if(K.__renderTarget=b,!nt.__hasExternalTextures){const lt=Math.max(1,b.width>>it),xt=Math.max(1,b.height>>it);rt===n.TEXTURE_3D||rt===n.TEXTURE_2D_ARRAY?e.texImage3D(rt,it,Mt,lt,xt,b.depth,0,St,pt,null):e.texImage2D(rt,it,Mt,lt,xt,0,St,pt,null)}e.bindFramebuffer(n.FRAMEBUFFER,L),Lt(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,J,rt,K.__webglTexture,0,At(b)):(rt===n.TEXTURE_2D||rt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,J,rt,K.__webglTexture,it),e.bindFramebuffer(n.FRAMEBUFFER,null)}function H(L,b,V){if(n.bindRenderbuffer(n.RENDERBUFFER,L),b.depthBuffer){const J=b.depthTexture,rt=J&&J.isDepthTexture?J.type:null,it=S(b.stencilBuffer,rt),St=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pt=At(b);Lt(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pt,it,b.width,b.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,pt,it,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,it,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,St,n.RENDERBUFFER,L)}else{const J=b.textures;for(let rt=0;rt<J.length;rt++){const it=J[rt],St=s.convert(it.format,it.colorSpace),pt=s.convert(it.type),Mt=v(it.internalFormat,St,pt,it.colorSpace),nt=At(b);V&&Lt(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,nt,Mt,b.width,b.height):Lt(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,nt,Mt,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Mt,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function q(L,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,L),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=i.get(b.depthTexture);J.__renderTarget=b,(!J.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),U(b.depthTexture,0);const rt=J.__webglTexture,it=At(b);if(b.depthTexture.format===Sr)Lt(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,rt,0,it):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,rt,0);else if(b.depthTexture.format===Pr)Lt(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,rt,0,it):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function Z(L){const b=i.get(L),V=L.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==L.depthTexture){const J=L.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),J){const rt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,J.removeEventListener("dispose",rt)};J.addEventListener("dispose",rt),b.__depthDisposeCallback=rt}b.__boundDepthTexture=J}if(L.depthTexture&&!b.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");q(b.__webglFramebuffer,L)}else if(V){b.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[J]),b.__webglDepthbuffer[J]===void 0)b.__webglDepthbuffer[J]=n.createRenderbuffer(),H(b.__webglDepthbuffer[J],L,!1);else{const rt=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,it=b.__webglDepthbuffer[J];n.bindRenderbuffer(n.RENDERBUFFER,it),n.framebufferRenderbuffer(n.FRAMEBUFFER,rt,n.RENDERBUFFER,it)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),H(b.__webglDepthbuffer,L,!1);else{const J=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,rt=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,rt),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,rt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Q(L,b,V){const J=i.get(L);b!==void 0&&et(J.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&Z(L)}function ht(L){const b=L.texture,V=i.get(L),J=i.get(b);L.addEventListener("dispose",C);const rt=L.textures,it=L.isWebGLCubeRenderTarget===!0,St=rt.length>1;if(St||(J.__webglTexture===void 0&&(J.__webglTexture=n.createTexture()),J.__version=b.version,a.memory.textures++),it){V.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer[pt]=[];for(let Mt=0;Mt<b.mipmaps.length;Mt++)V.__webglFramebuffer[pt][Mt]=n.createFramebuffer()}else V.__webglFramebuffer[pt]=n.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer=[];for(let pt=0;pt<b.mipmaps.length;pt++)V.__webglFramebuffer[pt]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(St)for(let pt=0,Mt=rt.length;pt<Mt;pt++){const nt=i.get(rt[pt]);nt.__webglTexture===void 0&&(nt.__webglTexture=n.createTexture(),a.memory.textures++)}if(L.samples>0&&Lt(L)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let pt=0;pt<rt.length;pt++){const Mt=rt[pt];V.__webglColorRenderbuffer[pt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[pt]);const nt=s.convert(Mt.format,Mt.colorSpace),K=s.convert(Mt.type),lt=v(Mt.internalFormat,nt,K,Mt.colorSpace,L.isXRRenderTarget===!0),xt=At(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,xt,lt,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,V.__webglColorRenderbuffer[pt])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),H(V.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(it){e.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),at(n.TEXTURE_CUBE_MAP,b);for(let pt=0;pt<6;pt++)if(b.mipmaps&&b.mipmaps.length>0)for(let Mt=0;Mt<b.mipmaps.length;Mt++)et(V.__webglFramebuffer[pt][Mt],L,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Mt);else et(V.__webglFramebuffer[pt],L,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);p(b)&&d(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(St){for(let pt=0,Mt=rt.length;pt<Mt;pt++){const nt=rt[pt],K=i.get(nt);e.bindTexture(n.TEXTURE_2D,K.__webglTexture),at(n.TEXTURE_2D,nt),et(V.__webglFramebuffer,L,nt,n.COLOR_ATTACHMENT0+pt,n.TEXTURE_2D,0),p(nt)&&d(n.TEXTURE_2D)}e.unbindTexture()}else{let pt=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(pt=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(pt,J.__webglTexture),at(pt,b),b.mipmaps&&b.mipmaps.length>0)for(let Mt=0;Mt<b.mipmaps.length;Mt++)et(V.__webglFramebuffer[Mt],L,b,n.COLOR_ATTACHMENT0,pt,Mt);else et(V.__webglFramebuffer,L,b,n.COLOR_ATTACHMENT0,pt,0);p(b)&&d(pt),e.unbindTexture()}L.depthBuffer&&Z(L)}function vt(L){const b=L.textures;for(let V=0,J=b.length;V<J;V++){const rt=b[V];if(p(rt)){const it=M(L),St=i.get(rt).__webglTexture;e.bindTexture(it,St),d(it),e.unbindTexture()}}}const gt=[],O=[];function Pt(L){if(L.samples>0){if(Lt(L)===!1){const b=L.textures,V=L.width,J=L.height;let rt=n.COLOR_BUFFER_BIT;const it=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,St=i.get(L),pt=b.length>1;if(pt)for(let Mt=0;Mt<b.length;Mt++)e.bindFramebuffer(n.FRAMEBUFFER,St.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,St.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let Mt=0;Mt<b.length;Mt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(rt|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(rt|=n.STENCIL_BUFFER_BIT)),pt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,St.__webglColorRenderbuffer[Mt]);const nt=i.get(b[Mt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,nt,0)}n.blitFramebuffer(0,0,V,J,0,0,V,J,rt,n.NEAREST),c===!0&&(gt.length=0,O.length=0,gt.push(n.COLOR_ATTACHMENT0+Mt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(gt.push(it),O.push(it),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,O)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,gt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),pt)for(let Mt=0;Mt<b.length;Mt++){e.bindFramebuffer(n.FRAMEBUFFER,St.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.RENDERBUFFER,St.__webglColorRenderbuffer[Mt]);const nt=i.get(b[Mt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,St.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.TEXTURE_2D,nt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){const b=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function At(L){return Math.min(r.maxSamples,L.samples)}function Lt(L){const b=i.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function dt(L){const b=a.render.frame;u.get(L)!==b&&(u.set(L,b),L.update())}function Et(L,b){const V=L.colorSpace,J=L.format,rt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||V!==Ur&&V!==gi&&(Qt.getTransfer(V)===ae?(J!==En||rt!==ti)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),b}function W(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=A,this.resetTextureUnits=R,this.setTexture2D=U,this.setTexture2DArray=N,this.setTexture3D=F,this.setTextureCube=B,this.rebindTextures=Q,this.setupRenderTarget=ht,this.updateRenderTargetMipmap=vt,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=Z,this.setupFrameBufferTexture=et,this.useMultisampledRTT=Lt}function sg(n,t){function e(i,r=gi){let s;const a=Qt.getTransfer(r);if(i===ti)return n.UNSIGNED_BYTE;if(i===Mc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Sc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===xu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===_u)return n.BYTE;if(i===vu)return n.SHORT;if(i===as)return n.UNSIGNED_SHORT;if(i===xc)return n.INT;if(i===qi)return n.UNSIGNED_INT;if(i===Zn)return n.FLOAT;if(i===hs)return n.HALF_FLOAT;if(i===Mu)return n.ALPHA;if(i===Su)return n.RGB;if(i===En)return n.RGBA;if(i===yu)return n.LUMINANCE;if(i===Eu)return n.LUMINANCE_ALPHA;if(i===Sr)return n.DEPTH_COMPONENT;if(i===Pr)return n.DEPTH_STENCIL;if(i===bu)return n.RED;if(i===yc)return n.RED_INTEGER;if(i===Tu)return n.RG;if(i===Ec)return n.RG_INTEGER;if(i===bc)return n.RGBA_INTEGER;if(i===Ys||i===$s||i===Ks||i===Zs)if(a===ae)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Ys)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===$s)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ks)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Zs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Ys)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===$s)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ks)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Zs)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ua||i===Na||i===Fa||i===Oa)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Ua)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Na)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Fa)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Oa)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ba||i===za||i===ka)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Ba||i===za)return a===ae?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===ka)return a===ae?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ha||i===Va||i===Ga||i===Wa||i===Xa||i===qa||i===Ya||i===$a||i===Ka||i===Za||i===ja||i===Ja||i===Qa||i===tc)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Ha)return a===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Va)return a===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ga)return a===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Wa)return a===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Xa)return a===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===qa)return a===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ya)return a===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===$a)return a===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ka)return a===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Za)return a===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ja)return a===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ja)return a===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Qa)return a===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===tc)return a===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===js||i===ec||i===nc)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===js)return a===ae?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ec)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===nc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Au||i===ic||i===rc||i===sc)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===js)return s.COMPRESSED_RED_RGTC1_EXT;if(i===ic)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===rc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===sc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Cr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}class og extends xn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class gr extends Ie{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ag={type:"move"};class Yo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new mt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new mt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new mt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new mt),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,s=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const g of t.hand.values()){const p=e.getJointPose(g,i),d=this._getHandJoint(l,g);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),m=.02,_=.005;l.inputState.pinching&&f>m+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=m-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ag)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new gr;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const cg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lg=`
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

}`;class ug{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const r=new We,s=t.properties.get(r);s.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Ai({vertexShader:cg,fragmentShader:lg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new bn(new mo(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class fg extends Nr{constructor(t,e){super();const i=this;let r=null,s=1,a=null,o="local-floor",c=1,l=null,u=null,h=null,f=null,m=null,_=null;const g=new ug,p=e.getContextAttributes();let d=null,M=null;const v=[],S=[],D=new ee;let w=null;const C=new xn;C.viewport=new _e;const T=new xn;T.viewport=new _e;const y=[C,T],x=new og;let E=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let Y=v[z];return Y===void 0&&(Y=new Yo,v[z]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(z){let Y=v[z];return Y===void 0&&(Y=new Yo,v[z]=Y),Y.getGripSpace()},this.getHand=function(z){let Y=v[z];return Y===void 0&&(Y=new Yo,v[z]=Y),Y.getHandSpace()};function A(z){const Y=S.indexOf(z.inputSource);if(Y===-1)return;const et=v[Y];et!==void 0&&(et.update(z.inputSource,z.frame,l||a),et.dispatchEvent({type:z.type,data:z.inputSource}))}function P(){r.removeEventListener("select",A),r.removeEventListener("selectstart",A),r.removeEventListener("selectend",A),r.removeEventListener("squeeze",A),r.removeEventListener("squeezestart",A),r.removeEventListener("squeezeend",A),r.removeEventListener("end",P),r.removeEventListener("inputsourceschange",U);for(let z=0;z<v.length;z++){const Y=S[z];Y!==null&&(S[z]=null,v[z].disconnect(Y))}E=null,R=null,g.reset(),t.setRenderTarget(d),m=null,f=null,h=null,r=null,M=null,st.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(D.width,D.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){s=z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){o=z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(z){l=z},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return h},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(z){if(r=z,r!==null){if(d=t.getRenderTarget(),r.addEventListener("select",A),r.addEventListener("selectstart",A),r.addEventListener("selectend",A),r.addEventListener("squeeze",A),r.addEventListener("squeezestart",A),r.addEventListener("squeezeend",A),r.addEventListener("end",P),r.addEventListener("inputsourceschange",U),p.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(D),r.renderState.layers===void 0){const Y={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,e,Y),r.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new Yi(m.framebufferWidth,m.framebufferHeight,{format:En,type:ti,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let Y=null,et=null,H=null;p.depth&&(H=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Y=p.stencil?Pr:Sr,et=p.stencil?Cr:qi);const q={colorFormat:e.RGBA8,depthFormat:H,scaleFactor:s};h=new XRWebGLBinding(r,e),f=h.createProjectionLayer(q),r.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new Yi(f.textureWidth,f.textureHeight,{format:En,type:ti,depthTexture:new Vu(f.textureWidth,f.textureHeight,et,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(o),st.setContext(r),st.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function U(z){for(let Y=0;Y<z.removed.length;Y++){const et=z.removed[Y],H=S.indexOf(et);H>=0&&(S[H]=null,v[H].disconnect(et))}for(let Y=0;Y<z.added.length;Y++){const et=z.added[Y];let H=S.indexOf(et);if(H===-1){for(let Z=0;Z<v.length;Z++)if(Z>=S.length){S.push(et),H=Z;break}else if(S[Z]===null){S[Z]=et,H=Z;break}if(H===-1)break}const q=v[H];q&&q.connect(et)}}const N=new mt,F=new mt;function B(z,Y,et){N.setFromMatrixPosition(Y.matrixWorld),F.setFromMatrixPosition(et.matrixWorld);const H=N.distanceTo(F),q=Y.projectionMatrix.elements,Z=et.projectionMatrix.elements,Q=q[14]/(q[10]-1),ht=q[14]/(q[10]+1),vt=(q[9]+1)/q[5],gt=(q[9]-1)/q[5],O=(q[8]-1)/q[0],Pt=(Z[8]+1)/Z[0],At=Q*O,Lt=Q*Pt,dt=H/(-O+Pt),Et=dt*-O;if(Y.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(Et),z.translateZ(dt),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert(),q[10]===-1)z.projectionMatrix.copy(Y.projectionMatrix),z.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{const W=Q+dt,L=ht+dt,b=At-Et,V=Lt+(H-Et),J=vt*ht/L*W,rt=gt*ht/L*W;z.projectionMatrix.makePerspective(b,V,J,rt,W,L),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}}function X(z,Y){Y===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(Y.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(r===null)return;let Y=z.near,et=z.far;g.texture!==null&&(g.depthNear>0&&(Y=g.depthNear),g.depthFar>0&&(et=g.depthFar)),x.near=T.near=C.near=Y,x.far=T.far=C.far=et,(E!==x.near||R!==x.far)&&(r.updateRenderState({depthNear:x.near,depthFar:x.far}),E=x.near,R=x.far),C.layers.mask=z.layers.mask|2,T.layers.mask=z.layers.mask|4,x.layers.mask=C.layers.mask|T.layers.mask;const H=z.parent,q=x.cameras;X(x,H);for(let Z=0;Z<q.length;Z++)X(q[Z],H);q.length===2?B(x,C,T):x.projectionMatrix.copy(C.projectionMatrix),k(z,x,H)};function k(z,Y,et){et===null?z.matrix.copy(Y.matrixWorld):(z.matrix.copy(et.matrixWorld),z.matrix.invert(),z.matrix.multiply(Y.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(Y.projectionMatrix),z.projectionMatrixInverse.copy(Y.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=oc*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(f===null&&m===null))return c},this.setFoveation=function(z){c=z,f!==null&&(f.fixedFoveation=z),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(x)};let $=null;function at(z,Y){if(u=Y.getViewerPose(l||a),_=Y,u!==null){const et=u.views;m!==null&&(t.setRenderTargetFramebuffer(M,m.framebuffer),t.setRenderTarget(M));let H=!1;et.length!==x.cameras.length&&(x.cameras.length=0,H=!0);for(let Z=0;Z<et.length;Z++){const Q=et[Z];let ht=null;if(m!==null)ht=m.getViewport(Q);else{const gt=h.getViewSubImage(f,Q);ht=gt.viewport,Z===0&&(t.setRenderTargetTextures(M,gt.colorTexture,f.ignoreDepthValues?void 0:gt.depthStencilTexture),t.setRenderTarget(M))}let vt=y[Z];vt===void 0&&(vt=new xn,vt.layers.enable(Z),vt.viewport=new _e,y[Z]=vt),vt.matrix.fromArray(Q.transform.matrix),vt.matrix.decompose(vt.position,vt.quaternion,vt.scale),vt.projectionMatrix.fromArray(Q.projectionMatrix),vt.projectionMatrixInverse.copy(vt.projectionMatrix).invert(),vt.viewport.set(ht.x,ht.y,ht.width,ht.height),Z===0&&(x.matrix.copy(vt.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),H===!0&&x.cameras.push(vt)}const q=r.enabledFeatures;if(q&&q.includes("depth-sensing")){const Z=h.getDepthInformation(et[0]);Z&&Z.isValid&&Z.texture&&g.init(t,Z,r.renderState)}}for(let et=0;et<v.length;et++){const H=S[et],q=v[et];H!==null&&q!==void 0&&q.update(H,Y,l||a)}$&&$(z,Y),Y.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Y}),_=null}const st=new ku;st.setAnimationLoop(at),this.setAnimationLoop=function(z){$=z},this.dispose=function(){}}}const Li=new On,hg=new se;function dg(n,t){function e(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function i(p,d){d.color.getRGB(p.fogColor.value,Ou(n)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function r(p,d,M,v,S){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(p,d):d.isMeshToonMaterial?(s(p,d),h(p,d)):d.isMeshPhongMaterial?(s(p,d),u(p,d)):d.isMeshStandardMaterial?(s(p,d),f(p,d),d.isMeshPhysicalMaterial&&m(p,d,S)):d.isMeshMatcapMaterial?(s(p,d),_(p,d)):d.isMeshDepthMaterial?s(p,d):d.isMeshDistanceMaterial?(s(p,d),g(p,d)):d.isMeshNormalMaterial?s(p,d):d.isLineBasicMaterial?(a(p,d),d.isLineDashedMaterial&&o(p,d)):d.isPointsMaterial?c(p,d,M,v):d.isSpriteMaterial?l(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,e(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===Ze&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,e(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===Ze&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,e(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,e(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);const M=t.get(d),v=M.envMap,S=M.envMapRotation;v&&(p.envMap.value=v,Li.copy(S),Li.x*=-1,Li.y*=-1,Li.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Li.y*=-1,Li.z*=-1),p.envMapRotation.value.setFromMatrix4(hg.makeRotationFromEuler(Li)),p.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,p.aoMapTransform))}function a(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform))}function o(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function c(p,d,M,v){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*M,p.scale.value=v*.5,d.map&&(p.map.value=d.map,e(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function l(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function u(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function h(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function f(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function m(p,d,M){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ze&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,d){d.matcap&&(p.matcap.value=d.matcap)}function g(p,d){const M=t.get(d).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function pg(n,t,e,i){let r={},s={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,v){const S=v.program;i.uniformBlockBinding(M,S)}function l(M,v){let S=r[M.id];S===void 0&&(_(M),S=u(M),r[M.id]=S,M.addEventListener("dispose",p));const D=v.program;i.updateUBOMapping(M,D);const w=t.render.frame;s[M.id]!==w&&(f(M),s[M.id]=w)}function u(M){const v=h();M.__bindingPointIndex=v;const S=n.createBuffer(),D=M.__size,w=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,D,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,S),S}function h(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){const v=r[M.id],S=M.uniforms,D=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let w=0,C=S.length;w<C;w++){const T=Array.isArray(S[w])?S[w]:[S[w]];for(let y=0,x=T.length;y<x;y++){const E=T[y];if(m(E,w,y,D)===!0){const R=E.__offset,A=Array.isArray(E.value)?E.value:[E.value];let P=0;for(let U=0;U<A.length;U++){const N=A[U],F=g(N);typeof N=="number"||typeof N=="boolean"?(E.__data[0]=N,n.bufferSubData(n.UNIFORM_BUFFER,R+P,E.__data)):N.isMatrix3?(E.__data[0]=N.elements[0],E.__data[1]=N.elements[1],E.__data[2]=N.elements[2],E.__data[3]=0,E.__data[4]=N.elements[3],E.__data[5]=N.elements[4],E.__data[6]=N.elements[5],E.__data[7]=0,E.__data[8]=N.elements[6],E.__data[9]=N.elements[7],E.__data[10]=N.elements[8],E.__data[11]=0):(N.toArray(E.__data,P),P+=F.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,R,E.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(M,v,S,D){const w=M.value,C=v+"_"+S;if(D[C]===void 0)return typeof w=="number"||typeof w=="boolean"?D[C]=w:D[C]=w.clone(),!0;{const T=D[C];if(typeof w=="number"||typeof w=="boolean"){if(T!==w)return D[C]=w,!0}else if(T.equals(w)===!1)return T.copy(w),!0}return!1}function _(M){const v=M.uniforms;let S=0;const D=16;for(let C=0,T=v.length;C<T;C++){const y=Array.isArray(v[C])?v[C]:[v[C]];for(let x=0,E=y.length;x<E;x++){const R=y[x],A=Array.isArray(R.value)?R.value:[R.value];for(let P=0,U=A.length;P<U;P++){const N=A[P],F=g(N),B=S%D,X=B%F.boundary,k=B+X;S+=X,k!==0&&D-k<F.storage&&(S+=D-k),R.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=S,S+=F.storage}}}const w=S%D;return w>0&&(S+=D-w),M.__size=S,M.__cache={},this}function g(M){const v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),v}function p(M){const v=M.target;v.removeEventListener("dispose",p);const S=a.indexOf(v.__bindingPointIndex);a.splice(S,1),n.deleteBuffer(r[v.id]),delete r[v.id],delete s[v.id]}function d(){for(const M in r)n.deleteBuffer(r[M]);a=[],r={},s={}}return{bind:c,update:l,dispose:d}}class J_{constructor(t={}){const{canvas:e=ih(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;const _=new Uint32Array(4),g=new Int32Array(4);let p=null,d=null;const M=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=an,this.toneMapping=yi,this.toneMappingExposure=1;const S=this;let D=!1,w=0,C=0,T=null,y=-1,x=null;const E=new _e,R=new _e;let A=null;const P=new te(0);let U=0,N=e.width,F=e.height,B=1,X=null,k=null;const $=new _e(0,0,N,F),at=new _e(0,0,N,F);let st=!1;const z=new wc;let Y=!1,et=!1;const H=new se,q=new se,Z=new mt,Q=new _e,ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let vt=!1;function gt(){return T===null?B:1}let O=i;function Pt(I,j){return e.getContext(I,j)}try{const I={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${vc}`),e.addEventListener("webglcontextlost",_t,!1),e.addEventListener("webglcontextrestored",Rt,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),O===null){const j="webgl2";if(O=Pt(j,I),O===null)throw Pt(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let At,Lt,dt,Et,W,L,b,V,J,rt,it,St,pt,Mt,nt,K,lt,xt,yt,ct,Tt,wt,Nt,G;function bt(){At=new Mm(O),At.init(),wt=new sg(O,At),Lt=new pm(O,At,t,wt),dt=new ng(O,At),Lt.reverseDepthBuffer&&f&&dt.buffers.depth.setReversed(!0),Et=new Em(O),W=new H0,L=new rg(O,At,dt,W,Lt,wt,Et),b=new gm(S),V=new xm(S),J=new Ph(O),Nt=new hm(O,J),rt=new Sm(O,J,Et,Nt),it=new Tm(O,rt,J,Et),yt=new bm(O,Lt,L),K=new mm(W),St=new k0(S,b,V,At,Lt,Nt,K),pt=new dg(S,W),Mt=new G0,nt=new K0(At),xt=new fm(S,b,V,dt,it,m,c),lt=new tg(S,it,Lt),G=new pg(O,Et,Lt,dt),ct=new dm(O,At,Et),Tt=new ym(O,At,Et),Et.programs=St.programs,S.capabilities=Lt,S.extensions=At,S.properties=W,S.renderLists=Mt,S.shadowMap=lt,S.state=dt,S.info=Et}bt();const ot=new fg(S,O);this.xr=ot,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const I=At.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){const I=At.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(I){I!==void 0&&(B=I,this.setSize(N,F,!1))},this.getSize=function(I){return I.set(N,F)},this.setSize=function(I,j,ut=!0){if(ot.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=I,F=j,e.width=Math.floor(I*B),e.height=Math.floor(j*B),ut===!0&&(e.style.width=I+"px",e.style.height=j+"px"),this.setViewport(0,0,I,j)},this.getDrawingBufferSize=function(I){return I.set(N*B,F*B).floor()},this.setDrawingBufferSize=function(I,j,ut){N=I,F=j,B=ut,e.width=Math.floor(I*ut),e.height=Math.floor(j*ut),this.setViewport(0,0,I,j)},this.getCurrentViewport=function(I){return I.copy(E)},this.getViewport=function(I){return I.copy($)},this.setViewport=function(I,j,ut,ft){I.isVector4?$.set(I.x,I.y,I.z,I.w):$.set(I,j,ut,ft),dt.viewport(E.copy($).multiplyScalar(B).round())},this.getScissor=function(I){return I.copy(at)},this.setScissor=function(I,j,ut,ft){I.isVector4?at.set(I.x,I.y,I.z,I.w):at.set(I,j,ut,ft),dt.scissor(R.copy(at).multiplyScalar(B).round())},this.getScissorTest=function(){return st},this.setScissorTest=function(I){dt.setScissorTest(st=I)},this.setOpaqueSort=function(I){X=I},this.setTransparentSort=function(I){k=I},this.getClearColor=function(I){return I.copy(xt.getClearColor())},this.setClearColor=function(){xt.setClearColor.apply(xt,arguments)},this.getClearAlpha=function(){return xt.getClearAlpha()},this.setClearAlpha=function(){xt.setClearAlpha.apply(xt,arguments)},this.clear=function(I=!0,j=!0,ut=!0){let ft=0;if(I){let tt=!1;if(T!==null){const Dt=T.texture.format;tt=Dt===bc||Dt===Ec||Dt===yc}if(tt){const Dt=T.texture.type,Ut=Dt===ti||Dt===qi||Dt===as||Dt===Cr||Dt===Mc||Dt===Sc,Bt=xt.getClearColor(),Ft=xt.getClearAlpha(),Gt=Bt.r,Xt=Bt.g,Ot=Bt.b;Ut?(_[0]=Gt,_[1]=Xt,_[2]=Ot,_[3]=Ft,O.clearBufferuiv(O.COLOR,0,_)):(g[0]=Gt,g[1]=Xt,g[2]=Ot,g[3]=Ft,O.clearBufferiv(O.COLOR,0,g))}else ft|=O.COLOR_BUFFER_BIT}j&&(ft|=O.DEPTH_BUFFER_BIT),ut&&(ft|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(ft)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",_t,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),Mt.dispose(),nt.dispose(),W.dispose(),b.dispose(),V.dispose(),it.dispose(),Nt.dispose(),G.dispose(),St.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",De),ot.removeEventListener("sessionend",wn),Ue.stop()};function _t(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function Rt(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;const I=Et.autoReset,j=lt.enabled,ut=lt.autoUpdate,ft=lt.needsUpdate,tt=lt.type;bt(),Et.autoReset=I,lt.enabled=j,lt.autoUpdate=ut,lt.needsUpdate=ft,lt.type=tt}function Ct(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function kt(I){const j=I.target;j.removeEventListener("dispose",kt),Zt(j)}function Zt(I){oe(I),W.remove(I)}function oe(I){const j=W.get(I).programs;j!==void 0&&(j.forEach(function(ut){St.releaseProgram(ut)}),I.isShaderMaterial&&St.releaseShaderCache(I))}this.renderBufferDirect=function(I,j,ut,ft,tt,Dt){j===null&&(j=ht);const Ut=tt.isMesh&&tt.matrixWorld.determinant()<0,Bt=Pn(I,j,ut,ft,tt);dt.setMaterial(ft,Ut);let Ft=ut.index,Gt=1;if(ft.wireframe===!0){if(Ft=rt.getWireframeAttribute(ut),Ft===void 0)return;Gt=2}const Xt=ut.drawRange,Ot=ut.attributes.position;let jt=Xt.start*Gt,ce=(Xt.start+Xt.count)*Gt;Dt!==null&&(jt=Math.max(jt,Dt.start*Gt),ce=Math.min(ce,(Dt.start+Dt.count)*Gt)),Ft!==null?(jt=Math.max(jt,0),ce=Math.min(ce,Ft.count)):Ot!=null&&(jt=Math.max(jt,0),ce=Math.min(ce,Ot.count));const fe=ce-jt;if(fe<0||fe===1/0)return;Nt.setup(tt,ft,Bt,ut,Ft);let qe,ne=ct;if(Ft!==null&&(qe=J.get(Ft),ne=Tt,ne.setIndex(qe)),tt.isMesh)ft.wireframe===!0?(dt.setLineWidth(ft.wireframeLinewidth*gt()),ne.setMode(O.LINES)):ne.setMode(O.TRIANGLES);else if(tt.isLine){let Ht=ft.linewidth;Ht===void 0&&(Ht=1),dt.setLineWidth(Ht*gt()),tt.isLineSegments?ne.setMode(O.LINES):tt.isLineLoop?ne.setMode(O.LINE_LOOP):ne.setMode(O.LINE_STRIP)}else tt.isPoints?ne.setMode(O.POINTS):tt.isSprite&&ne.setMode(O.TRIANGLES);if(tt.isBatchedMesh)if(tt._multiDrawInstances!==null)ne.renderMultiDrawInstances(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount,tt._multiDrawInstances);else if(At.get("WEBGL_multi_draw"))ne.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else{const Ht=tt._multiDrawStarts,zn=tt._multiDrawCounts,ie=tt._multiDrawCount,dn=Ft?J.get(Ft).bytesPerElement:1,$i=W.get(ft).currentProgram.getUniforms();for(let Je=0;Je<ie;Je++)$i.setValue(O,"_gl_DrawID",Je),ne.render(Ht[Je]/dn,zn[Je])}else if(tt.isInstancedMesh)ne.renderInstances(jt,fe,tt.count);else if(ut.isInstancedBufferGeometry){const Ht=ut._maxInstanceCount!==void 0?ut._maxInstanceCount:1/0,zn=Math.min(ut.instanceCount,Ht);ne.renderInstances(jt,fe,zn)}else ne.render(jt,fe)};function Kt(I,j,ut){I.transparent===!0&&I.side===ln&&I.forceSinglePass===!1?(I.side=Ze,I.needsUpdate=!0,Xe(I,j,ut),I.side=Ti,I.needsUpdate=!0,Xe(I,j,ut),I.side=ln):Xe(I,j,ut)}this.compile=function(I,j,ut=null){ut===null&&(ut=I),d=nt.get(ut),d.init(j),v.push(d),ut.traverseVisible(function(tt){tt.isLight&&tt.layers.test(j.layers)&&(d.pushLight(tt),tt.castShadow&&d.pushShadow(tt))}),I!==ut&&I.traverseVisible(function(tt){tt.isLight&&tt.layers.test(j.layers)&&(d.pushLight(tt),tt.castShadow&&d.pushShadow(tt))}),d.setupLights();const ft=new Set;return I.traverse(function(tt){if(!(tt.isMesh||tt.isPoints||tt.isLine||tt.isSprite))return;const Dt=tt.material;if(Dt)if(Array.isArray(Dt))for(let Ut=0;Ut<Dt.length;Ut++){const Bt=Dt[Ut];Kt(Bt,ut,tt),ft.add(Bt)}else Kt(Dt,ut,tt),ft.add(Dt)}),v.pop(),d=null,ft},this.compileAsync=function(I,j,ut=null){const ft=this.compile(I,j,ut);return new Promise(tt=>{function Dt(){if(ft.forEach(function(Ut){W.get(Ut).currentProgram.isReady()&&ft.delete(Ut)}),ft.size===0){tt(I);return}setTimeout(Dt,10)}At.get("KHR_parallel_shader_compile")!==null?Dt():setTimeout(Dt,10)})};let ge=null;function Ae(I){ge&&ge(I)}function De(){Ue.stop()}function wn(){Ue.start()}const Ue=new ku;Ue.setAnimationLoop(Ae),typeof self<"u"&&Ue.setContext(self),this.setAnimationLoop=function(I){ge=I,ot.setAnimationLoop(I),I===null?Ue.stop():Ue.start()},ot.addEventListener("sessionstart",De),ot.addEventListener("sessionend",wn),this.render=function(I,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(j),j=ot.getCamera()),I.isScene===!0&&I.onBeforeRender(S,I,j,T),d=nt.get(I,v.length),d.init(j),v.push(d),q.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),z.setFromProjectionMatrix(q),et=this.localClippingEnabled,Y=K.init(this.clippingPlanes,et),p=Mt.get(I,M.length),p.init(),M.push(p),ot.enabled===!0&&ot.isPresenting===!0){const Dt=S.xr.getDepthSensingMesh();Dt!==null&&Be(Dt,j,-1/0,S.sortObjects)}Be(I,j,0,S.sortObjects),p.finish(),S.sortObjects===!0&&p.sort(X,k),vt=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,vt&&xt.addToRenderList(p,I),this.info.render.frame++,Y===!0&&K.beginShadows();const ut=d.state.shadowsArray;lt.render(ut,I,j),Y===!0&&K.endShadows(),this.info.autoReset===!0&&this.info.reset();const ft=p.opaque,tt=p.transmissive;if(d.setupLights(),j.isArrayCamera){const Dt=j.cameras;if(tt.length>0)for(let Ut=0,Bt=Dt.length;Ut<Bt;Ut++){const Ft=Dt[Ut];we(ft,tt,I,Ft)}vt&&xt.render(I);for(let Ut=0,Bt=Dt.length;Ut<Bt;Ut++){const Ft=Dt[Ut];je(p,I,Ft,Ft.viewport)}}else tt.length>0&&we(ft,tt,I,j),vt&&xt.render(I),je(p,I,j);T!==null&&(L.updateMultisampleRenderTarget(T),L.updateRenderTargetMipmap(T)),I.isScene===!0&&I.onAfterRender(S,I,j),Nt.resetDefaultState(),y=-1,x=null,v.pop(),v.length>0?(d=v[v.length-1],Y===!0&&K.setGlobalState(S.clippingPlanes,d.state.camera)):d=null,M.pop(),M.length>0?p=M[M.length-1]:p=null};function Be(I,j,ut,ft){if(I.visible===!1)return;if(I.layers.test(j.layers)){if(I.isGroup)ut=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(j);else if(I.isLight)d.pushLight(I),I.castShadow&&d.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||z.intersectsSprite(I)){ft&&Q.setFromMatrixPosition(I.matrixWorld).applyMatrix4(q);const Ut=it.update(I),Bt=I.material;Bt.visible&&p.push(I,Ut,Bt,ut,Q.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||z.intersectsObject(I))){const Ut=it.update(I),Bt=I.material;if(ft&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Q.copy(I.boundingSphere.center)):(Ut.boundingSphere===null&&Ut.computeBoundingSphere(),Q.copy(Ut.boundingSphere.center)),Q.applyMatrix4(I.matrixWorld).applyMatrix4(q)),Array.isArray(Bt)){const Ft=Ut.groups;for(let Gt=0,Xt=Ft.length;Gt<Xt;Gt++){const Ot=Ft[Gt],jt=Bt[Ot.materialIndex];jt&&jt.visible&&p.push(I,Ut,jt,ut,Q.z,Ot)}}else Bt.visible&&p.push(I,Ut,Bt,ut,Q.z,null)}}const Dt=I.children;for(let Ut=0,Bt=Dt.length;Ut<Bt;Ut++)Be(Dt[Ut],j,ut,ft)}function je(I,j,ut,ft){const tt=I.opaque,Dt=I.transmissive,Ut=I.transparent;d.setupLightsView(ut),Y===!0&&K.setGlobalState(S.clippingPlanes,ut),ft&&dt.viewport(E.copy(ft)),tt.length>0&&Ne(tt,j,ut),Dt.length>0&&Ne(Dt,j,ut),Ut.length>0&&Ne(Ut,j,ut),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function we(I,j,ut,ft){if((ut.isScene===!0?ut.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[ft.id]===void 0&&(d.state.transmissionRenderTarget[ft.id]=new Yi(1,1,{generateMipmaps:!0,type:At.has("EXT_color_buffer_half_float")||At.has("EXT_color_buffer_float")?hs:ti,minFilter:_i,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qt.workingColorSpace}));const Dt=d.state.transmissionRenderTarget[ft.id],Ut=ft.viewport||E;Dt.setSize(Ut.z,Ut.w);const Bt=S.getRenderTarget();S.setRenderTarget(Dt),S.getClearColor(P),U=S.getClearAlpha(),U<1&&S.setClearColor(16777215,.5),S.clear(),vt&&xt.render(ut);const Ft=S.toneMapping;S.toneMapping=yi;const Gt=ft.viewport;if(ft.viewport!==void 0&&(ft.viewport=void 0),d.setupLightsView(ft),Y===!0&&K.setGlobalState(S.clippingPlanes,ft),Ne(I,ut,ft),L.updateMultisampleRenderTarget(Dt),L.updateRenderTargetMipmap(Dt),At.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let Ot=0,jt=j.length;Ot<jt;Ot++){const ce=j[Ot],fe=ce.object,qe=ce.geometry,ne=ce.material,Ht=ce.group;if(ne.side===ln&&fe.layers.test(ft.layers)){const zn=ne.side;ne.side=Ze,ne.needsUpdate=!0,fn(fe,ut,ft,qe,ne,Ht),ne.side=zn,ne.needsUpdate=!0,Xt=!0}}Xt===!0&&(L.updateMultisampleRenderTarget(Dt),L.updateRenderTargetMipmap(Dt))}S.setRenderTarget(Bt),S.setClearColor(P,U),Gt!==void 0&&(ft.viewport=Gt),S.toneMapping=Ft}function Ne(I,j,ut){const ft=j.isScene===!0?j.overrideMaterial:null;for(let tt=0,Dt=I.length;tt<Dt;tt++){const Ut=I[tt],Bt=Ut.object,Ft=Ut.geometry,Gt=ft===null?Ut.material:ft,Xt=Ut.group;Bt.layers.test(ut.layers)&&fn(Bt,j,ut,Ft,Gt,Xt)}}function fn(I,j,ut,ft,tt,Dt){I.onBeforeRender(S,j,ut,ft,tt,Dt),I.modelViewMatrix.multiplyMatrices(ut.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),tt.onBeforeRender(S,j,ut,ft,I,Dt),tt.transparent===!0&&tt.side===ln&&tt.forceSinglePass===!1?(tt.side=Ze,tt.needsUpdate=!0,S.renderBufferDirect(ut,j,ft,tt,I,Dt),tt.side=Ti,tt.needsUpdate=!0,S.renderBufferDirect(ut,j,ft,tt,I,Dt),tt.side=ln):S.renderBufferDirect(ut,j,ft,tt,I,Dt),I.onAfterRender(S,j,ut,ft,tt,Dt)}function Xe(I,j,ut){j.isScene!==!0&&(j=ht);const ft=W.get(I),tt=d.state.lights,Dt=d.state.shadowsArray,Ut=tt.state.version,Bt=St.getParameters(I,tt.state,Dt,j,ut),Ft=St.getProgramCacheKey(Bt);let Gt=ft.programs;ft.environment=I.isMeshStandardMaterial?j.environment:null,ft.fog=j.fog,ft.envMap=(I.isMeshStandardMaterial?V:b).get(I.envMap||ft.environment),ft.envMapRotation=ft.environment!==null&&I.envMap===null?j.environmentRotation:I.envMapRotation,Gt===void 0&&(I.addEventListener("dispose",kt),Gt=new Map,ft.programs=Gt);let Xt=Gt.get(Ft);if(Xt!==void 0){if(ft.currentProgram===Xt&&ft.lightsStateVersion===Ut)return Cn(I,Bt),Xt}else Bt.uniforms=St.getUniforms(I),I.onBeforeCompile(Bt,S),Xt=St.acquireProgram(Bt,Ft),Gt.set(Ft,Xt),ft.uniforms=Bt.uniforms;const Ot=ft.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Ot.clippingPlanes=K.uniform),Cn(I,Bt),ft.needsLights=hn(I),ft.lightsStateVersion=Ut,ft.needsLights&&(Ot.ambientLightColor.value=tt.state.ambient,Ot.lightProbe.value=tt.state.probe,Ot.directionalLights.value=tt.state.directional,Ot.directionalLightShadows.value=tt.state.directionalShadow,Ot.spotLights.value=tt.state.spot,Ot.spotLightShadows.value=tt.state.spotShadow,Ot.rectAreaLights.value=tt.state.rectArea,Ot.ltc_1.value=tt.state.rectAreaLTC1,Ot.ltc_2.value=tt.state.rectAreaLTC2,Ot.pointLights.value=tt.state.point,Ot.pointLightShadows.value=tt.state.pointShadow,Ot.hemisphereLights.value=tt.state.hemi,Ot.directionalShadowMap.value=tt.state.directionalShadowMap,Ot.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,Ot.spotShadowMap.value=tt.state.spotShadowMap,Ot.spotLightMatrix.value=tt.state.spotLightMatrix,Ot.spotLightMap.value=tt.state.spotLightMap,Ot.pointShadowMap.value=tt.state.pointShadowMap,Ot.pointShadowMatrix.value=tt.state.pointShadowMatrix),ft.currentProgram=Xt,ft.uniformsList=null,Xt}function Rn(I){if(I.uniformsList===null){const j=I.currentProgram.getUniforms();I.uniformsList=Js.seqWithValue(j.seq,I.uniforms)}return I.uniformsList}function Cn(I,j){const ut=W.get(I);ut.outputColorSpace=j.outputColorSpace,ut.batching=j.batching,ut.batchingColor=j.batchingColor,ut.instancing=j.instancing,ut.instancingColor=j.instancingColor,ut.instancingMorph=j.instancingMorph,ut.skinning=j.skinning,ut.morphTargets=j.morphTargets,ut.morphNormals=j.morphNormals,ut.morphColors=j.morphColors,ut.morphTargetsCount=j.morphTargetsCount,ut.numClippingPlanes=j.numClippingPlanes,ut.numIntersection=j.numClipIntersection,ut.vertexAlphas=j.vertexAlphas,ut.vertexTangents=j.vertexTangents,ut.toneMapping=j.toneMapping}function Pn(I,j,ut,ft,tt){j.isScene!==!0&&(j=ht),L.resetTextureUnits();const Dt=j.fog,Ut=ft.isMeshStandardMaterial?j.environment:null,Bt=T===null?S.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Ur,Ft=(ft.isMeshStandardMaterial?V:b).get(ft.envMap||Ut),Gt=ft.vertexColors===!0&&!!ut.attributes.color&&ut.attributes.color.itemSize===4,Xt=!!ut.attributes.tangent&&(!!ft.normalMap||ft.anisotropy>0),Ot=!!ut.morphAttributes.position,jt=!!ut.morphAttributes.normal,ce=!!ut.morphAttributes.color;let fe=yi;ft.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(fe=S.toneMapping);const qe=ut.morphAttributes.position||ut.morphAttributes.normal||ut.morphAttributes.color,ne=qe!==void 0?qe.length:0,Ht=W.get(ft),zn=d.state.lights;if(Y===!0&&(et===!0||I!==x)){const sn=I===x&&ft.id===y;K.setState(ft,I,sn)}let ie=!1;ft.version===Ht.__version?(Ht.needsLights&&Ht.lightsStateVersion!==zn.state.version||Ht.outputColorSpace!==Bt||tt.isBatchedMesh&&Ht.batching===!1||!tt.isBatchedMesh&&Ht.batching===!0||tt.isBatchedMesh&&Ht.batchingColor===!0&&tt.colorTexture===null||tt.isBatchedMesh&&Ht.batchingColor===!1&&tt.colorTexture!==null||tt.isInstancedMesh&&Ht.instancing===!1||!tt.isInstancedMesh&&Ht.instancing===!0||tt.isSkinnedMesh&&Ht.skinning===!1||!tt.isSkinnedMesh&&Ht.skinning===!0||tt.isInstancedMesh&&Ht.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&Ht.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&Ht.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&Ht.instancingMorph===!1&&tt.morphTexture!==null||Ht.envMap!==Ft||ft.fog===!0&&Ht.fog!==Dt||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==K.numPlanes||Ht.numIntersection!==K.numIntersection)||Ht.vertexAlphas!==Gt||Ht.vertexTangents!==Xt||Ht.morphTargets!==Ot||Ht.morphNormals!==jt||Ht.morphColors!==ce||Ht.toneMapping!==fe||Ht.morphTargetsCount!==ne)&&(ie=!0):(ie=!0,Ht.__version=ft.version);let dn=Ht.currentProgram;ie===!0&&(dn=Xe(ft,j,tt));let $i=!1,Je=!1,Or=!1;const he=dn.getUniforms(),Dn=Ht.uniforms;if(dt.useProgram(dn.program)&&($i=!0,Je=!0,Or=!0),ft.id!==y&&(y=ft.id,Je=!0),$i||x!==I){dt.buffers.depth.getReversed()?(H.copy(I.projectionMatrix),sh(H),oh(H),he.setValue(O,"projectionMatrix",H)):he.setValue(O,"projectionMatrix",I.projectionMatrix),he.setValue(O,"viewMatrix",I.matrixWorldInverse);const ei=he.map.cameraPosition;ei!==void 0&&ei.setValue(O,Z.setFromMatrixPosition(I.matrixWorld)),Lt.logarithmicDepthBuffer&&he.setValue(O,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(ft.isMeshPhongMaterial||ft.isMeshToonMaterial||ft.isMeshLambertMaterial||ft.isMeshBasicMaterial||ft.isMeshStandardMaterial||ft.isShaderMaterial)&&he.setValue(O,"isOrthographic",I.isOrthographicCamera===!0),x!==I&&(x=I,Je=!0,Or=!0)}if(tt.isSkinnedMesh){he.setOptional(O,tt,"bindMatrix"),he.setOptional(O,tt,"bindMatrixInverse");const sn=tt.skeleton;sn&&(sn.boneTexture===null&&sn.computeBoneTexture(),he.setValue(O,"boneTexture",sn.boneTexture,L))}tt.isBatchedMesh&&(he.setOptional(O,tt,"batchingTexture"),he.setValue(O,"batchingTexture",tt._matricesTexture,L),he.setOptional(O,tt,"batchingIdTexture"),he.setValue(O,"batchingIdTexture",tt._indirectTexture,L),he.setOptional(O,tt,"batchingColorTexture"),tt._colorsTexture!==null&&he.setValue(O,"batchingColorTexture",tt._colorsTexture,L));const Br=ut.morphAttributes;if((Br.position!==void 0||Br.normal!==void 0||Br.color!==void 0)&&yt.update(tt,ut,dn),(Je||Ht.receiveShadow!==tt.receiveShadow)&&(Ht.receiveShadow=tt.receiveShadow,he.setValue(O,"receiveShadow",tt.receiveShadow)),ft.isMeshGouraudMaterial&&ft.envMap!==null&&(Dn.envMap.value=Ft,Dn.flipEnvMap.value=Ft.isCubeTexture&&Ft.isRenderTargetTexture===!1?-1:1),ft.isMeshStandardMaterial&&ft.envMap===null&&j.environment!==null&&(Dn.envMapIntensity.value=j.environmentIntensity),Je&&(he.setValue(O,"toneMappingExposure",S.toneMappingExposure),Ht.needsLights&&ze(Dn,Or),Dt&&ft.fog===!0&&pt.refreshFogUniforms(Dn,Dt),pt.refreshMaterialUniforms(Dn,ft,B,F,d.state.transmissionRenderTarget[I.id]),Js.upload(O,Rn(Ht),Dn,L)),ft.isShaderMaterial&&ft.uniformsNeedUpdate===!0&&(Js.upload(O,Rn(Ht),Dn,L),ft.uniformsNeedUpdate=!1),ft.isSpriteMaterial&&he.setValue(O,"center",tt.center),he.setValue(O,"modelViewMatrix",tt.modelViewMatrix),he.setValue(O,"normalMatrix",tt.normalMatrix),he.setValue(O,"modelMatrix",tt.matrixWorld),ft.isShaderMaterial||ft.isRawShaderMaterial){const sn=ft.uniformsGroups;for(let ei=0,ni=sn.length;ei<ni;ei++){const Dc=sn[ei];G.update(Dc,dn),G.bind(Dc,dn)}}return dn}function ze(I,j){I.ambientLightColor.needsUpdate=j,I.lightProbe.needsUpdate=j,I.directionalLights.needsUpdate=j,I.directionalLightShadows.needsUpdate=j,I.pointLights.needsUpdate=j,I.pointLightShadows.needsUpdate=j,I.spotLights.needsUpdate=j,I.spotLightShadows.needsUpdate=j,I.rectAreaLights.needsUpdate=j,I.hemisphereLights.needsUpdate=j}function hn(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(I,j,ut){W.get(I.texture).__webglTexture=j,W.get(I.depthTexture).__webglTexture=ut;const ft=W.get(I);ft.__hasExternalTextures=!0,ft.__autoAllocateDepthBuffer=ut===void 0,ft.__autoAllocateDepthBuffer||At.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ft.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(I,j){const ut=W.get(I);ut.__webglFramebuffer=j,ut.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(I,j=0,ut=0){T=I,w=j,C=ut;let ft=!0,tt=null,Dt=!1,Ut=!1;if(I){const Ft=W.get(I);if(Ft.__useDefaultFramebuffer!==void 0)dt.bindFramebuffer(O.FRAMEBUFFER,null),ft=!1;else if(Ft.__webglFramebuffer===void 0)L.setupRenderTarget(I);else if(Ft.__hasExternalTextures)L.rebindTextures(I,W.get(I.texture).__webglTexture,W.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){const Ot=I.depthTexture;if(Ft.__boundDepthTexture!==Ot){if(Ot!==null&&W.has(Ot)&&(I.width!==Ot.image.width||I.height!==Ot.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(I)}}const Gt=I.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(Ut=!0);const Xt=W.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Xt[j])?tt=Xt[j][ut]:tt=Xt[j],Dt=!0):I.samples>0&&L.useMultisampledRTT(I)===!1?tt=W.get(I).__webglMultisampledFramebuffer:Array.isArray(Xt)?tt=Xt[ut]:tt=Xt,E.copy(I.viewport),R.copy(I.scissor),A=I.scissorTest}else E.copy($).multiplyScalar(B).floor(),R.copy(at).multiplyScalar(B).floor(),A=st;if(dt.bindFramebuffer(O.FRAMEBUFFER,tt)&&ft&&dt.drawBuffers(I,tt),dt.viewport(E),dt.scissor(R),dt.setScissorTest(A),Dt){const Ft=W.get(I.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ft.__webglTexture,ut)}else if(Ut){const Ft=W.get(I.texture),Gt=j||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ft.__webglTexture,ut||0,Gt)}y=-1},this.readRenderTargetPixels=function(I,j,ut,ft,tt,Dt,Ut){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Bt=W.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ut!==void 0&&(Bt=Bt[Ut]),Bt){dt.bindFramebuffer(O.FRAMEBUFFER,Bt);try{const Ft=I.texture,Gt=Ft.format,Xt=Ft.type;if(!Lt.textureFormatReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Lt.textureTypeReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=I.width-ft&&ut>=0&&ut<=I.height-tt&&O.readPixels(j,ut,ft,tt,wt.convert(Gt),wt.convert(Xt),Dt)}finally{const Ft=T!==null?W.get(T).__webglFramebuffer:null;dt.bindFramebuffer(O.FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(I,j,ut,ft,tt,Dt,Ut){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Bt=W.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ut!==void 0&&(Bt=Bt[Ut]),Bt){const Ft=I.texture,Gt=Ft.format,Xt=Ft.type;if(!Lt.textureFormatReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Lt.textureTypeReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(j>=0&&j<=I.width-ft&&ut>=0&&ut<=I.height-tt){dt.bindFramebuffer(O.FRAMEBUFFER,Bt);const Ot=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Ot),O.bufferData(O.PIXEL_PACK_BUFFER,Dt.byteLength,O.STREAM_READ),O.readPixels(j,ut,ft,tt,wt.convert(Gt),wt.convert(Xt),0);const jt=T!==null?W.get(T).__webglFramebuffer:null;dt.bindFramebuffer(O.FRAMEBUFFER,jt);const ce=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await rh(O,ce,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Ot),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Dt),O.deleteBuffer(Ot),O.deleteSync(ce),Dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(I,j=null,ut=0){I.isTexture!==!0&&(ts("WebGLRenderer: copyFramebufferToTexture function signature has changed."),j=arguments[0]||null,I=arguments[1]);const ft=Math.pow(2,-ut),tt=Math.floor(I.image.width*ft),Dt=Math.floor(I.image.height*ft),Ut=j!==null?j.x:0,Bt=j!==null?j.y:0;L.setTexture2D(I,0),O.copyTexSubImage2D(O.TEXTURE_2D,ut,0,0,Ut,Bt,tt,Dt),dt.unbindTexture()},this.copyTextureToTexture=function(I,j,ut=null,ft=null,tt=0){I.isTexture!==!0&&(ts("WebGLRenderer: copyTextureToTexture function signature has changed."),ft=arguments[0]||null,I=arguments[1],j=arguments[2],tt=arguments[3]||0,ut=null);let Dt,Ut,Bt,Ft,Gt,Xt,Ot,jt,ce;const fe=I.isCompressedTexture?I.mipmaps[tt]:I.image;ut!==null?(Dt=ut.max.x-ut.min.x,Ut=ut.max.y-ut.min.y,Bt=ut.isBox3?ut.max.z-ut.min.z:1,Ft=ut.min.x,Gt=ut.min.y,Xt=ut.isBox3?ut.min.z:0):(Dt=fe.width,Ut=fe.height,Bt=fe.depth||1,Ft=0,Gt=0,Xt=0),ft!==null?(Ot=ft.x,jt=ft.y,ce=ft.z):(Ot=0,jt=0,ce=0);const qe=wt.convert(j.format),ne=wt.convert(j.type);let Ht;j.isData3DTexture?(L.setTexture3D(j,0),Ht=O.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(L.setTexture2DArray(j,0),Ht=O.TEXTURE_2D_ARRAY):(L.setTexture2D(j,0),Ht=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,j.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,j.unpackAlignment);const zn=O.getParameter(O.UNPACK_ROW_LENGTH),ie=O.getParameter(O.UNPACK_IMAGE_HEIGHT),dn=O.getParameter(O.UNPACK_SKIP_PIXELS),$i=O.getParameter(O.UNPACK_SKIP_ROWS),Je=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,fe.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,fe.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Ft),O.pixelStorei(O.UNPACK_SKIP_ROWS,Gt),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Xt);const Or=I.isDataArrayTexture||I.isData3DTexture,he=j.isDataArrayTexture||j.isData3DTexture;if(I.isRenderTargetTexture||I.isDepthTexture){const Dn=W.get(I),Br=W.get(j),sn=W.get(Dn.__renderTarget),ei=W.get(Br.__renderTarget);dt.bindFramebuffer(O.READ_FRAMEBUFFER,sn.__webglFramebuffer),dt.bindFramebuffer(O.DRAW_FRAMEBUFFER,ei.__webglFramebuffer);for(let ni=0;ni<Bt;ni++)Or&&O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,W.get(I).__webglTexture,tt,Xt+ni),I.isDepthTexture?(he&&O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,W.get(j).__webglTexture,tt,ce+ni),O.blitFramebuffer(Ft,Gt,Dt,Ut,Ot,jt,Dt,Ut,O.DEPTH_BUFFER_BIT,O.NEAREST)):he?O.copyTexSubImage3D(Ht,tt,Ot,jt,ce+ni,Ft,Gt,Dt,Ut):O.copyTexSubImage2D(Ht,tt,Ot,jt,ce+ni,Ft,Gt,Dt,Ut);dt.bindFramebuffer(O.READ_FRAMEBUFFER,null),dt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else he?I.isDataTexture||I.isData3DTexture?O.texSubImage3D(Ht,tt,Ot,jt,ce,Dt,Ut,Bt,qe,ne,fe.data):j.isCompressedArrayTexture?O.compressedTexSubImage3D(Ht,tt,Ot,jt,ce,Dt,Ut,Bt,qe,fe.data):O.texSubImage3D(Ht,tt,Ot,jt,ce,Dt,Ut,Bt,qe,ne,fe):I.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,tt,Ot,jt,Dt,Ut,qe,ne,fe.data):I.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,tt,Ot,jt,fe.width,fe.height,qe,fe.data):O.texSubImage2D(O.TEXTURE_2D,tt,Ot,jt,Dt,Ut,qe,ne,fe);O.pixelStorei(O.UNPACK_ROW_LENGTH,zn),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ie),O.pixelStorei(O.UNPACK_SKIP_PIXELS,dn),O.pixelStorei(O.UNPACK_SKIP_ROWS,$i),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Je),tt===0&&j.generateMipmaps&&O.generateMipmap(Ht),dt.unbindTexture()},this.copyTextureToTexture3D=function(I,j,ut=null,ft=null,tt=0){return I.isTexture!==!0&&(ts("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ut=arguments[0]||null,ft=arguments[1]||null,I=arguments[2],j=arguments[3],tt=arguments[4]||0),ts('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(I,j,ut,ft,tt)},this.initRenderTarget=function(I){W.get(I).__webglFramebuffer===void 0&&L.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?L.setTextureCube(I,0):I.isData3DTexture?L.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?L.setTexture2DArray(I,0):L.setTexture2D(I,0),dt.unbindTexture()},this.resetState=function(){w=0,C=0,T=null,dt.reset(),Nt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Qt._getUnpackColorSpace()}}class Q_ extends Ie{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentIntensity=1,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class mg extends We{constructor(t=null,e=1,i=1,r,s,a,o,c,l=rn,u=rn,h,f){super(null,a,o,c,l,u,r,s,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Qs extends gs{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wu,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Yu extends Ie{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new te(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class t1 extends Yu{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.groundColor=new te(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const $o=new se,Ll=new mt,Il=new mt;class gg{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ee(512,512),this.map=null,this.mapPass=null,this.matrix=new se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wc,this._frameExtents=new ee(1,1),this._viewportCount=1,this._viewports=[new _e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Ll.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ll),Il.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Il),e.updateMatrixWorld(),$o.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix($o),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply($o)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class _g extends gg{constructor(){super(new Hu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class e1 extends Yu{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.target=new Ie,this.shadow=new _g}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Ul=new se;class n1{constructor(t,e,i=0,r=1/0){this.ray=new Iu(t,e),this.near=i,this.far=r,this.camera=null,this.layers=new Ac,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Ul.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ul),this}intersectObject(t,e=!0,i=[]){return cc(t,this,i,e),i.sort(Nl),i}intersectObjects(t,e=!0,i=[]){for(let r=0,s=t.length;r<s;r++)cc(t[r],this,i,e);return i.sort(Nl),i}}function Nl(n,t){return n.distance-t.distance}function cc(n,t,e,i){let r=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(r=!1),r===!0&&i===!0){const s=n.children;for(let a=0,o=s.length;a<o;a++)cc(s[a],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:vc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=vc);const{min:Ko,max:lr,abs:vg,sqrt:lc,acos:xg,cos:Mg,sin:Sg,PI:yg,floor:Fl}=Math,Zo=n=>n<0?0:n>1?1:n*n*(3-2*n),jo=(n,t,e)=>n+(t-n)*e,cs=54,ur=cs,Jo=4,Hs=154,Wr=4;function oo(n,t){const e=((1-t)/(1+t))**2,i=n/(yg*(1+t)*(1+3*e/(10+lc(4-3*e))));return[i,i*t]}function Eg(n,t,e){const i=lr(.67,Ko(1.63,n/18)),r=1+(i-1)*.52,s=9.2*r,a=11.5*r,o=[[54,0,-.9,n,t],[56,n*.07,-1.01,n*.945,t*.995],[59,n*.21,-.86,n*.815,t*.968],[62,n*.345,-.63,n*.671,t*.91],[64,n*.429,-.31,n*.562,t*.828],[66,n*.515,.02,n*.46,t*.755],[69,n*.551,.31,n*.452,t*.717],[75,n*.546,.57,n*.43,t*.677],[84,jo(s,n*.515,.55),.92,7.05*(i*.78+.22),8.14*(i*.79+.21)],[94,s+.33,1.53,5.59*r,6.27*r],[101,s,1.98,5.27*r,5.78*r],[105,s+.04,1.56,5.06*r,5.67*r],[112,s+.21,-.03,5.39*r,6.19*r],[117,s+.52,-.86,5.35*r,6.05*r],[124,s+1.2,-.96,4.41*r,5.05*r],[131,a-.41,-.88,3.37*r,3.96*r],[136,a,-.69,3.13*r,3.84*r],[139,a+.06,-.56,3.55*r,4.07*r],[142,a+.07,-.26,3.38*r,4.45*r],[144,a+.34,.66,3.63*r,5.52*r],[146,a+.71,2.08,4.14*r,7.33*r],[148,a+1.3,5.74,4.48*r,11.12*r],[149.4,a+1.51,7.09,4.69*r,12.41*r],[151.2,a+1.57,7.21,4.66*r,12.54*r],[152.5,a+1.56,7.22,4.41*r,12.03*r],[153.1,a+1.47,7.08,3.78*r,11.22*r],[154,a+1.47,7.08,3.72*r,11.19*r]],c=new Float32Array((1+(Hs-ur)*Jo)*Wr);e(c,o,0,Wr,ur,Hs);const l=(m,_)=>jo(c[m],c[m+Wr],_);function u(m){const _=(lr(ur,Ko(m,Hs-.001))-ur)*Jo,g=Fl(_),p=_-g,d=g*Wr;return[l(d,p),l(d+1,p),l(d+2,p),l(d+3,p)]}function h(m,_,g,p){const d=-m[_+1];if(d>=Hs||d<ur)return!1;const M=(d-ur)*Jo,v=Fl(M),S=M-v,D=v*Wr,w=l(D,S),C=l(D+1,S),T=vg(m[_]),y=m[_]<0?-1:1,x=l(D+2,S)+p,E=l(D+3,S)+p;if(T>w+x)return!1;const R=(T-w)/x,A=(m[_+2]-C)/E,P=R*R+A*A;if(P>=.99999)return!1;const U=1/lc(lr(P,1e-12));if(P<1e-10)m[_+2]=C+E;else if(w+R*x*U<0){const N=E*lc(lr(0,1-((T-w)/x)**2));m[_+2]=C+(A<0?-1:1)*N}else m[_]=y*(w+R*x*U),m[_+2]=C+A*E*U;return!0}function f(m){const _=[];for(let g=0;g<o.length-1;g++){const p=o[g][0],d=o[g+1][0],M=Math.ceil((d-p)/(p<71?.75:2.1));for(let v=0;v<M;v++)_.push(jo(p,d,v/M))}_.push(153.1);for(const g of[-1,1])m.loft(_,32,(p,d)=>{const[M,v,S,D]=u(p),w=xg(-Ko(1,M/S)),C=(d*2-1)*w,T=Mg(C),y=Sg(C),x=1-.08*lr(0,-T)*Zo((p-143)/4),E=lr(0,M+S*T*x),R=(1-.27*(1-Zo(E/7)))*(1-.11*Zo((p-149)/4));return[E,-p,v-D*y,R]},g,!1)}return{leg:u,project:h,build:f}}const{abs:to,min:$u,max:un,cos:Sn,sin:Nn,PI:Ei,sqrt:vi}=Math,Kn=(n,t,e)=>$u(e,un(t,n)),Yn=(n,t,e)=>n+(t-n)*e,ue=n=>{const t=Kn(n,0,1);return t*t*(3-2*t)},$n=4,zi=-32,Qo=155,mi=8,Ce=(n,t,e)=>n[t]+e*(n[t+mi]-n[t]);function ta(n,t,e,i=8,r=-32,s=155){for(let a=1;a<t[0].length;a++){const o=t.slice(1).map((u,h)=>(u[a]-t[h][a])/(u[0]-t[h][0])),c=t.map((u,h)=>{if(h===0)return o[0];if(h===t.length-1)return o[h-1];const f=o[h-1],m=o[h];return f*m<=0?0:2*f*m/(f+m)});let l=0;for(let u=0;u<=(s-r)*$n;u++){const h=u/$n+r;for(;l<t.length-2&&t[l+1][0]<h;)l++;const f=t[l],m=t[l+1],_=m[0]-f[0],g=Kn((h-f[0])/_,0,1),p=1-g;n[u*i+e+a-1]=f[a]*(1+2*g)*p*p+m[a]*(1+2*p)*g*g+_*g*p*(p*c[l]-g*c[l+1])}}}function bg(n){const t=.687+(n-100)*.00135,e=((1-t)/(1+t))**2,i=n/(Ei*(1+t)*(1+3*e/(10+vi(4-3*e))));return[i,i*t]}function Ku(n){return(1+ue((n-65)/14))*Ei*.5}function Zu(n){return 1.8*ue((n-79)/30)}function Er(n,t){return .29*ue((n-61)/8)*(t-6.25)}function ju(n,t,e,i){const r=Number.isFinite(n)?Kn(n,66,165):100,[s,a]=bg(r),o=r/100,c=20.5+(r-100)*.175,l=1+.065*(o-1),u=1+.32*(o-1),h=1+.49*(o-1),f=1+.23*(o-1),m=i==="pants",_=Kn(t||r*.825,48,182),g=Kn(e||r+1,60,200),[p,d]=m?oo(g,.763):[18.35+(o-1)*13.1,13.66+(o-1)*11.3],[M,v]=m?oo(_,.727):[15.4+(o-1)*(o>1?18.75:11.9),10.9+(o-1)*(o>1?15.3:8.9)],S=m?Eg(p,d,ta):null,D=new Float32Array((1+(Qo-zi)*$n)*mi),C=[...[[-31,.035,.04,0],[-30.75,1.94,2.36,0],[-30,3.95,4.78,.08],[-28.5,5.82,7.16,.13],[-26.4,7.02,8.78,.12],[-24.1,7.65,9.6,.12],[-21.2,7.85,9.92,.19],[-18.6,7.74,9.92,.41],[-16.4,7.44,9.77,.7],[-14.2,7.04,9.29,1.05],[-12.2,6.49,8.62,1.56],[-10,5.95,8.05,1.87],[-8.75,5.67,7.69,2.04],[-8,5.59,7.41,1.8],[-7.5,5.58,6.87,1.15]].map(([N,F,B,X])=>[N,F*l,B*l,X]),[-7,5.52*u,5.96*u,.03],[-5.75,5.49*u,5.72*u,-.42],[-2.5,5.7*u,5.86*u,-.48],[-.6,6.18*u,6.17*u,-.22],[0,6.7*u,6.46*u,-.2],[.75,9.56*u,6.88*u,-.25],[2.2,c*.79,7.75*u,-.51],[3.8,c*.94,7.93*u+.098*a,-.65],[6,c*.975,6.3*u+.31*a,-.68],[11,Yn(c*.93,s,.42),a*.93,-.31],[19,s,a,.54],[23,s*.995,a*.99,.71],[31,Yn(s,M,.47),Yn(a,v,.63),.44],[38,Yn(s,M,.87),Yn(a,v,.94),.21],[42,M,v,.02],[44.5,M+.26,v+.35,-.1],[45,M+.58,v+.67,-.14],[48,M+.87,v+.91,-.32],[52,Yn(M+.8,p,.46),Yn(v+.85,d,.43),-.52],[61,p,d,-.9],[66,p+.47,d-.05,-.94],[72,p+.9,d*.945,-.7],[79,p+1.15,d*.827,-.03],[88,p+1.38,d*.76,.59],[102,p+1.07,d*.687,1.47],[113,p+.48,d*.633,1.65],[120,p+.56,d*.644,1.04],[130,p+.71,d*.642,-.03],[140,p+.59,d*.617,-.63],[148,p+.62,d*.62,-.64],[155,p+.68,d*.65,-.25]];if(m)for(const N of C)N[0]===52?N[0]=50.8:N[0]>=61&&(N[0]-=61-cs);ta(D,C,0);for(let N=(65-zi)*$n;N<D.length/mi;N++){const F=N/$n+zi,B=N*mi;D[B+7]=D[B]-(D[B]-Zu(F))/(1-Sn(Ku(F)))}const T=c+8.5*h,y=T+6*f,x=m?un(0,p+7.2-y):0,E=y+x,R=[[1.75,.778*c,-.21,0,0],[2.5,.855*c,-.2,2.75*h,3.6*h],[3.75,.946*c,-.12,4.97*h,5.18*h],[5,c,0,5.68*h,5.96*h],[9.5,c+1.31*h,.12,5.96*h,6.12*h],[14,c+2.64*h,.23,5.72*h,5.91*h],[19,c+3.92*h,.11,5.39*h,5.63*h],[24,c+5.3*h,-.5,5.23*h,5.53*h],[30,c+6.96*h,-.87,4.76*h,4.91*h],[36,T,-1,4.34*h,4.5*h],[40,T+1.17*f,-.73,4.47*h,4.72*h],[44,T+2.28*f,.03,4.35*h,4.53*h],[50,T+3.7*f,1.67,3.81*h,3.96*h],[57,E-1*f,3.68,3.01*f,3.38*f],[62,E,5,2.66*f,3.24*f],[64,E+.19,5.47,2.48*f,3.62*f],[68,E+.25,6.14,2.24*f,4.13*f],[71,E,6.4,1.96*f,4*f],[73,E-.42,6.47,1.68*f,3.53*f],[76,E-1.71*f,6.68,1.88*f,3.92*f],[77,E-2.27*f,6.72,1.78*f,3.86*f],[79,E-2.81*f,7.19,1.17*f,3.06*f],[79.75,E-2.95*f,7.46,.97*f,2.53*f],[80.75,E-3*f,7.46,0,0]];if(x)for(const N of R)N[0]<57&&(N[1]+=x*ue((N[0]-12)/45));ta(D,R,3);function A(N){const F=Kn(-N,-31,Qo-.01),B=(F-zi)*$n,X=Math.floor(B)*mi,k=B-Math.floor(B);return[Ce(D,X,k),Ce(D,X+1,k),Ce(D,X+2,k)]}function P(N,F=1){const B=5+Kn(N,0,1)*57,X=(B-zi)*$n,k=Math.floor(X)*mi+3,$=X-Math.floor(X);return[F*Ce(D,k,$),-B,Ce(D,k+1,$),Ce(D,k+3,$)]}function U(N,F,B=0,X=.35){const k=-N[F+1],$=S&&k>=cs,at=$&&S.project(N,F,B,X);if($&&k>=80.75)return at;if(k<-31||k>=Qo||!Number.isFinite(k))return!1;const st=(k-zi)*$n,z=Math.floor(st),Y=st-z,et=z*mi;let H=N[F],q=N[F+2];const Z=H<0?-1:H>0?1:B===-1?-1:1,Q=Ce(D,et+7,Y),ht=m?0:ue((k-42)/1.5)*(.36+.12*ue((49.5-k)/1.5)),vt=Ce(D,et,Y)+X+ht-Q,gt=Ce(D,et+2,Y),O=Ce(D,et+1,Y)+X+ht,Pt=un(0,to(H)-Q)/vt,At=(q-gt)/O;let Lt=!!at;if(!$&&Pt*Pt+At*At<.99998){const dt=vi(Pt*Pt+At*At);dt<1e-6?q=gt+O:(Pt>0&&(H=Z*(Q+Pt*vt/dt)),q=gt+(q-gt)/dt),Lt=!0}if(k>1.75&&k<80.75){const dt=ue((k-63)/5)*ue((75.5-k)/2)*f,Et=Z*(Ce(D,et+3,Y)-dt*1.01),W=Ce(D,et+4,Y)+dt*.94;if(to(H-Et)<8.5*h+X){const L=ue((k-72)/3)*ue((80.75-k)/1.75)*f,b=Ce(D,et+5,Y)+X+dt*1.47+L*.28,V=Ce(D,et+6,Y)+X+dt*1.86+L*.54,J=(H+Z*Er(k,q)-Et)/b,rt=(q-W)/V,it=J*J+rt*rt;if(it<.99998){if(it<1e-12)q=W+V,H=Et-Z*Er(k,q);else{const pt=1/vi(it);q=W+rt*V*pt,H=Et+J*b*pt-Z*Er(k,q)}Lt=!0;const St=(un(0,to(H)-Q)/vt)**2;if(!$&&St<1&&St+((q-gt)/O)**2<.99998){const pt=V*vi(un(0,1-((H-Et)/b)**2)),Mt=O*vi(1-St),nt=un(W+pt,gt+Mt),K=$u(W-pt,gt-Mt);q=nt-q<q-K?nt:K}}}}return Lt?(N[F]=H,N[F+2]=q,!0):!1}return{profile:{chest:r,shoulder:c,arm:P,section:A,project:U,waist:_,hip:g,leg:S==null?void 0:S.leg},body:C,arms:R,data:D,wrist:E,wristSize:f,lower:S}}function Tg(n=100,t,e,i){return ju(n,t,e,i).profile}function Ju(){const n=[],t=[],e=[];function i(a,o,c,l){n.push(a,o,c),t.push(l,l,l)}function r(a,o,c,l=1,u=!0){const h=n.length/3,f=u?o:o+1,m=l>0?(_,g,p)=>e.push(_,g,p):(_,g,p)=>e.push(_,p,g);for(let _=0;_<a.length;_++){const g=h+_*f;for(let p=0;p<f;p++){const[d,M,v,S=1]=c(a[_],p/o);if(i(l*d,M,v,S),!_||p>=o)continue;const D=g+p,w=g+(p+1)%f;m(D-f,D,w-f),m(w-f,D,w)}}for(const _ of[!0,!1]){const g=_?h:h+f*(a.length-1);let p=0,d=0,M=0;for(let S=0;S<f;S++){const D=(g+S)*3;p+=n[D],d+=n[D+1],M+=n[D+2]}const v=n.length/3;i(p/f,d/f,M/f,t[g*3]);for(let S=0;S<o;S++){const D=g+S,w=g+(S+1)%f;_?m(v,D,w):m(v,w,D)}}}function s(a,o,c){const l=new Bn;l.setAttribute("position",new Fn(n,3)),l.setAttribute("color",new Fn(t,3)),l.setIndex(e),l.computeVertexNormals(),l.computeBoundingSphere();const u=new Qs({color:o,roughness:c,metalness:0,vertexColors:!0}),h=new bn(l,u);return h.name=a,h.castShadow=!0,h.receiveShadow=!0,h}return{loft:r,mesh:s}}function Ol(n,t=2){const e=[];for(let i=0;i<n.length-1;i++){const r=n[i][0],s=n[i+1][0],a=Math.max(1,Math.ceil((s-r)/t));for(let o=0;o<a;o++)e.push(Yn(r,s,o/a))}return e.push(n.at(-1)[0]),e}function Ag(n,t,e,i){const r=[[-2.59,76.92,.72,.33],[-.95,79.12,.82,.16],[.79,79.94,.85,-.02],[2.51,79.34,.81,-.28]],s=[0,.09,.18,.34,.48,.63,.8,.91,.955,.98,.995,1];for(const[a,o,c,l]of r)n.loft(s,12,(u,h)=>{const f=h*2*Ei,m=Yn(70.68,o,u),_=c*i*(1.21-.36*u+.037*Sn(u*Ei*4))*vi(un(.003,1-Kn((u-.887)/.113,0,1)**2)),g=.07-.56*u-(2.49+l)*u**1.75,d=6.37+i*a*(.92+.095*u)+.63*u-.22*u*u+Sn(f)*_;return[e+g*i+Nn(f)*_*1.17-Er(m,d),-m,d,.79+.21*ue(u/.53)]},t);n.loft(s,14,(a,o)=>{const c=o*2*Ei,l=i*(1.48-.64*a)*(.55+.45*ue(a/.26))*vi(un(.003,1-Kn((a-.878)/.122,0,1)**2)),u=e-i*(.18+2.28*Nn(a*1.39)+.25*a),f=6.25+i*(1.35+3.42*Nn(a*1.79))+l*Sn(c)*1.25,m=65.07+a*8.26;return[u+l*Nn(c)-Er(m,f),-m,f,.77+.23*ue(a/.68)]},t)}function wg({profile:n,body:t,arms:e,data:i,wrist:r,wristSize:s,lower:a}){const o=Ju(),c=t.filter(([h])=>h<=(a?cs:48)),l=Ol(c,1.46);o.loft(l,48,(h,f)=>{const[m,_,g]=n.section(-h),p=f*Ei*2,d=Sn(p),M=Nn(p),v=ue((h+18)/9)*ue((-h-6)/2),S=ue((h+27)/6)*ue((-h-10)/6),D=m*M*(1-.245*v*d*d*un(0,d)),w=g+_*d*(1+.077*S*M*M*un(0,d)),T=1-ue((h+8.2)/2.6)*ue((2.5-h)/3)*(.12+.16*un(0,d))-.08*ue((h+2)/5);return[D,-h,w,T]});const u=Ol(e.filter(([h])=>h<=73),2.08);u[0]=2,u.splice(-1,0,71.75,72.4,72.8);for(const h of[-1,1])o.loft(u,24,(f,m)=>{const _=(f-zi)*$n,g=Math.floor(_)*mi+3,p=_-Math.floor(_),d=Ce(i,g,p),M=Ce(i,g+1,p),v=Ce(i,g+2,p),S=Ce(i,g+3,p),D=m*2*Ei,w=Sn(D),C=Nn(D),T=f>71?vi(un(.04,1-((f-71)/2.08)**2)):1,y=M+S*w*T;return[d+v*C*T-Er(f,y),-f,y,.86+.14*ue((f-62)/6)]},h),Ag(o,h,r,s);return a?(a.build(o),o.mesh("Full dress form",11315620,.68)):o.mesh("Ivory dress form",14802132,.64)}function Rg(n){const t=Ju(),e=[44,44.23,44.55,45,46.5,47,47.21,47.46,48,50,52,54,56,59,61,63,65,67,68.5,70,72,74,76,77.5,78.5,79,79.5,80.5,82,84,87,91,95,99,102,106,110,114,117,120,123,127,132,137,141,143,145,147,148,148.45];for(const i of[-1,1])t.loft(e,32,(r,s)=>{const[a,o,c]=n.section(-r),l=ue((r-65)/14),u=Ku(r),h=Zu(r),f=(a-h)/(1-Sn(u)),m=(2*s-1)*u,_=Sn(m),g=Nn(m),p=ue((r-47)/4)*ue((148-r)/3),d=r<47.46?.31-.09*Sn((r-44)*1.89):0,M=(.137*Nn(7*m+i*.19*Nn(s*Ei)+r*.022)+.088*Sn(12*m-r*.065)+.068*Sn(16*m+Nn(r*.16)))*p,v=Math.exp(-m*m*24),S=a+f*(_-1)+_*(d+M),D=c-(o+d+M)*g,w=1-ue((to(S)-.2)/5),C=(1-.12*v-.27*w*l-.24*(r===47.46?1:0))*(.87+.13*ue((r-59)/16));return[S,-r,D,C]},i,!1);return t.mesh("Charcoal trousers",4276552,.9)}function i1(n=100,t,e,i){const r=ju(n,t,e,i),s=new gr;return s.name="Formline dress form",s.add(wg(r)),r.lower||s.add(Rg(r.profile)),{group:s,profile:r.profile}}const Bl=[[["K-44",307,1.01,52.61,6.5,24.09,8.74],["K-30",389,1.13,56.66,6.5,19.55,47.79]],[["K-39",298,.95,48.21,8.4,23.94,23.53]],[["K-23",324,1.55,83.33,2,11.09,15.71]],[["K-25",397,1.64,84.61,2,17.08,1.57]],[["K-19",146,.51,40.1,8,24.9,25.54],["K-10",211,.52,40.15,7,26.66,30.95],["K-36",276,.67,52.92,7.29,21.08,30.64]],[["K-43",277,1.12,43.28,9.67,20.28,26.72]],[["W-18",255,.69,67.68,8,11.51,37.21]]],Ii=(n,t,e)=>Math.max(t,Math.min(e,n));function Cg(n,t){const e=Bl[n]||Bl[0];let i=e[0],r=i;for(const o of e){if(r=o,o[1]>=t)break;i=o}t===r[1]&&(i=r);const s=i===r?0:(t-i[1])/(r[1]-i[1]),a=o=>i[o]+(r[o]-i[o])*s;return{ids:i===r?[i[0]]:[i[0],r[0]],gsm:a(1),mm:a(2),dc:a(3),folds:a(4),height:a(5),uneven:a(6)}}function vs(n){const t=Ii(Number(n==null?void 0:n.weight)||360,125,600),e=Cg(n==null?void 0:n.mat,t),i=Ii(t/e.gsm,.6,1.65),r=Math.sqrt((100-e.dc)/50),s=e.height/22,a=Ii((.72*r+.28*s)*i**-.32,.5,1.23),o=Ii((7.5/e.folds)**.6,.81,1.42),c=(n==null?void 0:n.mat)===5?(3.08/1.44*(1.31/1.09))**.3:1;return{compliance:Ii(r**2/Math.sqrt(i),.5,1.35),softness:a,spacing:o,grain:c,depth:Ii((.65*s+.35*r)*i**-.28,.49,1.3),skew:Ii(e.uneven/100,.05,.42),skin:(e.mm*i**.5-1)/20}}function Pg({d:n,m:t,profile:e,xyzAt:i,paths:r,torso:s,point:a,grid:o,neckX:c,neckZ:l,chestZ:u}){const{min:h,max:f,PI:m,sin:_,cos:g}=Math,p=s[0].length,d=[],M=P=>h(1,f(0,P)),v=P=>(P=M(P),P*P*(3-2*P)),S=[.52,.67,.92,1,.97,.94,.9,.94,1,.94,.86,.74,.64,.56],D=vs(n),w=h(1.11,f(.85,1+(D.softness-1)*.62)),C=[0,0,0,0,.12,1.32,2.58,3.95,4.18,3.1,3.1,3.55,3.11,0],y=1-v((t.hood-40)/10)*v((t.chest-e.chest-38)/26),x=v((t.hood*.628-.46*t.length)/13)*v((t.hem-t.chest-28)/45),E=v((33-t.hood)/11),R=f(u,e.section(-19)[1]+1),A=(1-E)*(1-v((e.chest-114)/25));for(let P=0;P<p;P++){const U=P*2*m/p-m,N=_(U),F=g(U),B=s[0][(p-P)%p],[X,k,$]=i(B),at=v((.93-Math.abs(F))/.64),st=f(0,-F),z=v((F-.48)/.52),Y=v((F-.27)/.53),et=v((.36-F)/.78),H=st**2,q=v((.76-Math.abs(F))/.56),Z=f(4.3,5.65+(-.4+1.2*et)*at+.08*(t.hood-38)-1.65*st**6+.23*_(3*U)),Q=y*w*v((F+.5)/1.09),ht=1+y*(.054*N-.53*N*N),vt=t.hood*.628*z*ht*(1-.36*x),gt=5.4+.045*(t.hood-38)+E*.82+st*1.15+(R-l+2.8)*Y,Pt=2.32*(z*z),At=_(6*U+.5)*.22,Lt=[[0,0],[.34,Z*.58],[.74,Z*.88],[1.42,Z],[2.36,Z-.28],[gt*.57,Z*.78+At-.12*vt],[gt*.79,Z*.59+At-.24*vt],[gt*.94,Z*.33-.43*vt+At],[gt-.38*Pt,Z*.07-.74*vt],[gt-.35-Pt,-.55-vt],[gt-1.65-Pt,-.74-vt],[gt-2.58-.61*Pt,-.4-vt*.56],[h(gt-3.1,gt*.68),.84-.19*vt],[h(gt-3.45,1.46+1.23*st),.82]];d.push(Lt.map(([dt,Et],W)=>{if(W===0)return B;const L=(1.1+(.6+1.3*et)*at)*v((W-3)/5)*v((14-W)/2),V=v((W-1)/3)*v((14-W)/3)*Q*(.65+(1.23*z+1.18*at)*v((8-W)/3)),J=y*z*h(.97,w)*C[W],rt=v((-Et-8)/11),it=y*z*w*v((W-3)/3)*v((13-W)/4)*(1-.77*rt),St=9*U-.126*Et-.36,pt=1.01*g(St)+.38*g(14*U+.071*Et-.82),Mt=.126*Y*v((W-3)/3)+.19*z*v((W-6)/3),nt=v((W-1)/7)*v((14-W)/5),K=H*(N+.11-.24*nt),lt=H*Math.exp(-2.8*Math.abs(K)),xt=v(W/2.6)*v((14-W)/2.2),yt=A*v((11-W)/3),ct=st**6*yt*v((W-2)/2),Tt=ct*Math.exp(-89*K*K),wt=ct*Math.exp(-38*(K+.17)**2),Nt=dt+yt*xt*(2.35*lt+1.1*st**5)*v((10-W)/6)+.24*wt-.27*Tt,G=X+N*Nt*(1-y*Mt*v((13-W)/2)),bt=4*f(0,D.skin)*st*v((W-9)/3),ot=v((14-W)/3)*(1-v(st/.55)+v((st-.88)/.09)),_t=A*f(ot,v((11-W)/3)),Rt=.42*h(1,e.chest/90)*A*A*v((st-.46)/.21)*v((.88-st)/.13)*v((W-9)/2)*v((13-W)/2),Ct=_t*((Et+L+.45*v((W-1)/2))*(.47*lt+.21*q)+.1*lt*dt+.66*xt*v((.2-Math.abs(F))/.21)),kt=k+Et+L+bt+.45*v((W-1)/2)-.2*_(W*.45)*z-V+.86*E*st*v((W-3)/4)*v((14-W)/2)-Ct+Rt+.13*wt-.16*Tt,Zt=$-F*Nt+J+it*pt;return a(G,kt,Zt,W===1||W>=12?.91:W<4?.54:.27,2,S[W]*(1-.34*Tt))}))}return d.push(d[0]),o(d,2,()=>"hood"),r.push({ids:d.slice(0,-1).map(P=>P[3]),type:"edge",closed:!0},{ids:d[p/2],type:"seam",closed:!0}),d}const{PI:hi,cos:li,sin:de,abs:en,max:$t,min:xe,hypot:zl,pow:Xr}=Math,qr=hi*2,ve=(n,t,e)=>n+(t-n)*e,dr=n=>xe(1,$t(n,0)),Jt=n=>(n=dr(n),n*n*(3-2*n)),fr=(n,t)=>Array.from({length:n},(e,i)=>t(i)),Vs=48,Yr=32,Ui=n=>(1-n*n)*Math.exp(-.5*n*n);function Dg(n,t){const e=n.dims,i=n.kind==="tee",r=i||n.kind==="sweater",s=i?2:e.band,a=[],o=[],c=[],l=[],u=[],h=[],f=[],m=[],_=[];function g(W,L,b,V,J,rt=1,it=0){const St=o.length;return a.push(W,L,b),o.push(V),c.push(J),f.push(rt),m.push(it),St}const p=W=>a.slice(W*3,W*3+3),d=(W,L,b)=>{var J,rt,it;const V=W[0].length;for(let St=0;St<W.length;St++)for(let pt=0;pt<V;pt++){const Mt=W[St][pt],nt=(pt+1)%V,K=(pt+2)%V;if(Mt<0)continue;const lt=W[St][nt],xt=(J=W[St+1])==null?void 0:J[pt],yt=(rt=W[St+1])==null?void 0:rt[nt];if(lt>=0&&!(L===2?St===W.length-1:St===0&&L)&&l.push([Mt,lt,"stretch"]),xt>=0&&l.push([Mt,xt,"stretch"]),lt>=0&&xt>=0&&yt>=0){l.push([Mt,yt,"shear"],[lt,xt,"shear"]),L===-1?u.push(Mt,lt,xt,lt,yt,xt):!L&&St===z-1&&pt%24>=8&&pt%24<12?u.push(Mt,xt,yt,Mt,yt,lt):u.push(Mt,xt,lt,lt,xt,yt);const ct=b(St,pt);h.push(ct,ct)}lt>=0&&W[St][K]>=0&&l.push([Mt,W[St][K],"bend"]),xt>=0&&((it=W[St+2])==null?void 0:it[pt])>=0&&l.push([Mt,W[St+2][pt],"bend"])}},M=e.chest-t.chest,v=dr((M+4)/31),S=i?xe(e.chest,e.hem)-t.chest:M,D=v*(1-Jt((S-(i?35:28))/22)),w=vs(n),C=w.softness,T=Jt((S+3)/23)*Jt((e.length-s-42)/18)*(1-Jt((en(e.chest-e.hem)-15)/57)),y=C*T,x=i?0:C*(.33+.67*T)*Jt((e.length-e.band-32)/27),E=$t(13.9,e.chest*.133,t.section(-19)[1]+1.68),R=$t(t.shoulder+2.6,xe(e.shoulder*.5,t.shoulder+10)),A=$t(0,e.shoulder*.5-R),P=3.9+$t(-1.5,(e.shoulder*.5-t.shoulder-4)*.38)+.22*A,U=$t(P+8,24.4,xe(e.length*.43,24+(e.chest-120)*.106,i?P+e.sleeve*.82:1/0)),N=$t(t.arm(.17,1)[3]+.7,xe(E*.72,14.2)),F=t.arm(dr((U-5)/57),1),B=F[0]-F[3]-.88,X=W=>{const L=t.arm(dr((-W-5)/57),1);return L[0]-L[3]-.95-1.6*Jt((-W-25)/12)},k=i?e.band:2.45,$=r?$t(7.2,.5*e.neck)+k*.72:$t(8.75,t.section(0)[0]+1.25),at=r?$t(8,.43*e.neck)+k*.57:$t(8.4,t.section(0)[1]+1.1);function st(W){const[L,b,V]=t.section(W[1]-.38),J=zl(W[0]/(L+.61),(W[2]-V)/(b+.61));return J<1&&(W[0]/=J,W[2]=V+(W[2]-V)/J),W}const z=4,Y=10,et=26,H=29;function q(W,L){const b=li(W),V=de(W),J=ve(B,R,(b+1)*.5)-V*V*2.35;return[L*J,ve(-U,-P,(b+1)*.5),-N*V+.15]}const Z=i?Jt((M-7)/5):0,Q=Jt((M+7)/13)*(1-Jt((M-25)/23)),ht=i?ve(.68,.16,Z):.77,vt=i?ve(1.39,1.06,Z):2.25,gt=9*2.54,Pt=Jt((e.length-s-U-14)/21)*Q*(i?.62:r?1.68:2.05+1.36*Jt(M/gt)),At=fr(H+1,W=>fr(Vs,L=>{const b=qr*L/Vs,V=de(b),J=li(b),rt=L<=24?L-12:36-L,it=en(rt),St=L<=24?1:-1;if(W>z&&W<Y&&it<5)return-1;const pt=r?.37-5.95*$t(0,J)**1.5-1.7*xe(0,J)**2:1.15-$t(0,J)*6.1+xe(J,0)*.22,Mt=[V*$,pt,J*at-.15];r&&st(Mt);let nt,K=.01,lt=1,xt=0;function yt(ct){const Tt=(ct-z)/(Y-z);if(it<=5){const _t=it===5?Math.sign(rt)*(5+ct-z):ct===z?rt:rt>=0?16-rt:-16-rt;return q(_t*qr/Yr,St)}const[wt,Nt,G]=q(Math.sign(rt)*(5+ct-z)*qr/Yr,St),bt=(12-it)/7,ot=E*(.84+.16*Jt(Tt))+.4;return[wt*de(bt*1.11)/de(1.11),ve(ve(-10.4,-U,Tt),Nt,bt*bt),ve(J>0?ot:-ot+.9,G,bt*bt)]}if(W<=z){const ct=W/z,Tt=yt(z);if(nt=Mt.map((wt,Nt)=>ve(wt,Tt[Nt],ct)),nt[1]+=de(ct*hi)*(r?.79+.23*en(V):1.25+en(V)*.6),nt[2]+=de(ct*hi)*J*2,W>0){const wt=Nt=>{const G=en(Nt[0])/t.shoulder;return .89-1.8*$t(0,G-.48)-.087*Nt[2]**2-12*$t(0,G-1.09)};nt[1]=$t(nt[1],wt(nt)),!r&&W===z-1&&J<0&&it>=5&&(nt[1]=$t(nt[1],wt(Tt)+1.56))}K=W===0?1:W===1?.58:W===2?.24:W===3?.14:.07,lt=.76+.24*ct}else if(W<=Y)nt=yt(W),K=.035,lt=1-.21*Xr(en(V),5);else{const ct=xe(1,(W-Y)/(et-Y)),Tt=$t(0,(W-et)/(H-et)),wt=ve(e.chest,e.hem,Jt((ct-.1)/.86)),Nt=1-.026*de(ct*hi)+.007*de(ct*hi*3),G=Jt((ct-.77+Tt*.13)/.31),bt=i?Nt:Nt*(1-.128*G),ot=wt*.182*bt,_t=wt*.133*bt,Ct=(.17+.95*v)*C*(.44*de(5*b+1.2*ct)+.31*li(7*b-.5+2.5*ct)+.14*de(9*b+3.3*ct)),kt=.38*de(b*3+ct*10+.76*de(b*3))+.29*de(b*2-ct*14),Zt=i?.18:.76,oe=(ct+.61*en(V)-.72+.024*V)*7.4,Kt=D*C*V*V*(1-oe*oe)*Math.exp(-.61*oe*oe),ge=V+(.044+.14*w.skew)*de(4.4*ct+J)+.032*J,Ae=y*Jt((ct-.03)/.56)*(.89*Ui((ge-.58+.13*ct)/(.203*w.spacing))+1.07*Ui((ge+.41+.22*ct)/(.218*w.spacing))-.38*Ui((ge-.05)/.19)),De=ct-.84+.086*V+.113*V*V+.044*J,wn=x*(.65+.38*V*V)*Ui(De/(.113*$t(1,w.spacing))),Ue=1-Zt*Jt((ct-.82+Tt*.08)/.23),Be=(Ct*(1.05-.25*ct-T*(.34-.03*ct))+kt*(.24+.72*ct*ct-T*(.07+.17*ct*ct))*C+(.74+.38*T)*Kt+Ae*(.67+.33*J*J)+wn)*Ue,je=ve(-U,-e.length+s+Pt,ct)-Tt*s,we=(.15*li(2*b)+.42*de(3*b+.8)+.23*de(6*b+ct*4))*(1-.63*Tt)+(.51-1.02*J*J+.26*V)*ct*(i?y:.84*x),[Ne,fn]=t.section(je),Xe=xe($t(Ne+.37,ot+Be),X(je)+.13*Be),Rn=$t(0,ot+Be-Xe),Cn=[Xe*V,je+we,.32+($t(fn+.37,_t+Be)+Rn*(.18+.2*de(b*2)**2))*J],Pn=yt(Y);nt=Cn.map((ze,hn)=>ve(Pn[hn],ze,hn===1?xe(1,ct*5):Jt(ct*4.5))),K=.009+Tt*.026,lt=1-.17*Xr(en(V),4)*(1-ct)+.02*li(4*b),W>=et&&(lt=W===et?i?.87:.7:i?.97:.87,xt=i?0:1)}if(W>z&&W<22&&Q>0){const[ct,Tt,wt]=t.section(nt[1]),Nt=Tt*Math.sqrt($t(0,1-(nt[0]/(ct+.54))**2))+.56,G=$t(0,Math.sign(J)*(nt[2]-wt)-Nt),bt=Jt((W-z)/5)*Jt((it-5+$t(0,W-Y))/2),ot=(J>0?ht:vt)*Q;nt[2]-=J*bt*Jt((22-W)/7)*xe(ot,G*(i?.72:.83))}return g(...nt,K,0,lt,xt)}));d(At,0,(W,L)=>W<4?"shoulder":W<13?"chest":W>=et&&!i?"band":W>=et-3?"hem":"length"),_.push({ids:At[et],type:i?"seam":"rib",closed:!0},{ids:At[H],type:"edge",closed:!0});const Lt=[];for(const W of[-1,1]){const L=fr(Yr,nt=>{const K=nt-5;let lt,xt;return K<=5?(lt=z,xt=K):K<=11?(lt=z+(K-5),xt=5):K<=21?(lt=Y,xt=16-K):(lt=Y-(K-21),xt=-5),At[lt][W===1?12+xt:36-xt]}),b=i?9:18,V=i?11:21,J=[L],rt=$t(0,xe(8,P+e.sleeve-64.7)),it=P+e.sleeve-(i?1.11:3.2)-.62*rt,St=$t(i?4.45:.82,U+s+(i?6:12)-it),pt=$t(1,xe(2.55,(it-s-P-12)/$t(1,U-P-St))),Mt=$t(6.4,xe(10.8,e.chest*.036+3.7));for(let nt=1;nt<=V;nt++){const K=xe(1,nt/b),lt=$t(0,(nt-b)/(V-b));J.push(fr(Yr,xt=>{const yt=(xt-5)*qr/Yr,ct=li(yt),Tt=de(yt),wt=p(L[xt]),Nt=i?ve(wt[1],-it+s-(1-ct)*.5*St,K)-s*lt:ve(-P,-it+s,K)-s*lt-(1-ct)*ve((U-P)/2,St*.5,1-Xr(1-K,pt)),G=dr((-Nt-5)/57),[bt,,ot,_t]=t.arm(G,W),Rt=ve(Mt,i?e.cuff/hi+.37:e.cuff*.54+.8,Jt(K*.96)),Ct=Jt((K-.76)/.24),kt=Jt((nt-b+2.7)/4.1),Zt=Jt((-Nt-62)/6),oe=i?$t(_t+.71,Rt):ve($t(_t+.85,Rt),$t(_t+.55+Zt*1.1,e.cuff/hi+.43)+.06*(e.cuff-10),dr(kt)),Kt=(.28+.18*K)*de((i?5:12)*K+2*yt+.45*de(2*yt))+.13*de((i?7:16)*K+3*yt),ge=(K-.56+.059*ct+.038*Tt)*8,Ae=.5-.5*Tt,De=i?0:.66*Ae*Ui((ge+.34*W)/w.spacing),wn=Jt((P+e.sleeve-50)/14),Ue=(.59+.16*W*Tt+.035*rt)*wn*Ui((K-.824+.076*ct-.046*Tt-.024*W)/.105),Be=i?.44*T*Jt((e.sleeve-13)/9)*Tt*Tt*Ui((ct-.26+.24*K+.13*W)/.43):0,je=C*((i?.32-.05*T:.88)*(.32*de(3*yt+K*4)+.23*li(5*yt-3*K)+Kt)+Be+(De+Ue)*Jt((ct+1)/.68)),we=oe+(je*(1-Ct*(i?.55:.85))+.24*de(hi*K))*(1-Jt(lt)),Ne=Jt((K-.41)/.4),fn=Jt((.28-ct)/1.22)*(1-Ne),Xe=ve(we,xe(we,_t+.55),fn),Rn=en(bt)+.55+.36*(1-Ne)-Zt*1.22,Cn=[W*(Rn+Xe*ct),Nt+(i?.11:.34)*de(3*yt+K*9)*(1-lt),ot-(we+.5*fn)*Tt+.16+Zt*.95],Pn=1-Xr(1-xe(1,K*2.95),1.8),ze=Cn.map((ut,ft)=>ft===1?ve(wt[ft],ut,xe(1,.58+Pn)):ve(wt[ft],ut,i?Jt(K*1.23):Pn)),hn=X(ze[1])+1.28*xe(1,nt/2)+.75*(1+ct),I=Jt((.22-ct)/.61)*xe(1,nt/1.4);ze[0]=W*ve(en(ze[0]),$t(hn,en(ze[0])),I);const j=1-.17*Xr($t(0,-ct),2)*(1-K*.5);return g(...ze,.012+.045*Ct,W,j*(nt===b?i?.9:.69:nt>b?i?.96:.86:1),nt>=b&&!i?1:0)}))}for(let nt=1;nt<=9;nt++){const K=W===1?12+nt-5:36-(nt-5),lt=[...At.slice(2,4).map(Tt=>Tt[K]),...J.slice(0,5).map(Tt=>Tt[nt])],xt=Jt((5-en(nt-5))/4),yt=lt.map(p);for(let Tt=0;Tt<3;Tt++){const wt=yt.map(G=>G.slice()),Nt=(G,bt)=>zl(wt[G][0]-wt[bt][0],wt[G][1]-wt[bt][1],wt[G][2]-wt[bt][2]);for(let G=1;G<lt.length-1;G++){const bt=Nt(G,G-1),ot=Nt(G,G+1),_t=bt/$t(.001,bt+ot),Rt=xt*(G===2?.77:G<=3?.59:.31);for(let Ct=0;Ct<3;Ct++)yt[G][Ct]=ve(wt[G][Ct],ve(wt[G-1][Ct],wt[G+1][Ct],_t),Rt)}}const ct=Jt((t.shoulder+8.6-en(yt[2][0]))/3.5);yt[1][0]+=W*xt*(.19+ct*1.26),yt[1][1]+=.38*xt,yt[2][0]+=W*xt*ct*.75,yt[2][1]-=xt*ct*.5;for(let Tt=3;Tt<=5;Tt++)yt[Tt][0]+=W*xt*(Tt===3?1.38:Tt===4?1.16:.63);for(let Tt=1;Tt<lt.length-1;Tt++)for(let wt=0;wt<3;wt++)a[3*lt[Tt]+wt]=yt[Tt][wt]}d(J,W,nt=>nt>=b?"cuff":"sleeve"),Lt.push(J);for(const[nt,K]of[[0,"seam"],[b,i?"seam":"rib"],[V,"edge"]])_.push({ids:J[nt],closed:!0,type:K})}const dt=[];if(r){const W=fr(3,L=>fr(Vs,b=>{const V=1-L/3,[J,rt,it]=p(At[0][b]),St=li(b*qr/Vs),pt=k*(.75-.5*$t(0,St)),Mt=J*(1-V*k*.72/$),nt=it*(1-V*pt/at),K=rt+V*k*(.14+.69*$t(0,St)**1.25-.15*xe(0,St));return g(...st([Mt,K,nt]),.81,0,L===0?.93:L===1?1:.91,1)}));dt.push(...W,At[0]),d(dt,2,L=>i&&L>0?"band":"neck"),_.push({ids:dt[0],type:"edge",closed:!0},{ids:At[0],type:"rib",closed:!0})}const Et=r?[]:Pg({d:n,m:e,profile:t,xyzAt:p,paths:_,torso:At,point:g,grid:d,neckX:$,neckZ:at,chestZ:E});return{rest:new Float32Array(a),pins:new Float32Array(o),regions:new Int8Array(c),links:l,tri:new Uint16Array(u),fields:h,tone:f,rib:m,torso:At,sleeves:Lt,hood:Et,paths:_,collar:dt,kind:n.kind||"hoodie"}}const{sin:ui,cos:$r,min:pr,max:pe,abs:ns,PI:Ni}=Math,ye=(n,t,e)=>n+(t-n)*e,uc=n=>pe(0,pr(1,n)),re=n=>(n=uc(n),n*n*(3-2*n)),Kr=(n,t)=>pe(n,t)+.35*pe(0,1-ns(n-t)/1.4)**2,Fi=n=>(1-n*n)*Math.exp(-.5*n*n),Zr=(n,t)=>Array.from({length:n},(e,i)=>t(i));function Lg(n,t){const e=t!=null&&t.leg?t:Tg(n.body,n.bodyWaist,n.bodyHip,"pants"),i=n.dims,r=[],s=[],a=[],o=[],c=[],l=[],u=[],h=[],f=[];function m(nt,K,lt,xt,yt,ct=1,Tt=0){const wt=s.length;return r.push(nt,-K,lt),s.push(xt),a.push(yt),h.push(ct),f.push(Tt),wt}function _(nt,K,lt){var yt,ct;const xt=nt[0].length;for(let Tt=0;Tt<nt.length;Tt++)for(let wt=0;wt<xt;wt++){const Nt=(wt+1)%xt,G=nt[Tt][wt],bt=nt[Tt][Nt],ot=(yt=nt[Tt+1])==null?void 0:yt[wt],_t=(ct=nt[Tt+1])==null?void 0:ct[Nt];if((!K||Tt>0)&&o.push([G,bt,"stretch"],[G,nt[Tt][(wt+2)%xt],"bend"]),ot!=null){o.push([G,ot,"stretch"],[G,_t,"shear"],[bt,ot,"shear"]),K<0?c.push(G,bt,ot,bt,_t,ot):c.push(G,ot,bt,bt,ot,_t);const Rt=lt(Tt,wt);l.push(Rt,Rt)}nt[Tt+2]&&o.push([G,nt[Tt+2][wt],"bend"])}}const g=48,p=36,d=3,M=10,v=16,S=29,D=8.35,w=1.78*Math.tanh(pe(0,e.waist-i.waist)/30),C=1.53*Math.tanh(pe(0,e.hip+5-i.hip)/30),T=pe(40,68.8+D-i.rise-.48*pe(0,28-i.rise))-w,y=68.8+.82*pe(0,i.rise-36.4)-C,x=pr(y-5.8,pe(cs+1.5,T+i.band+5.6)),E=y+i.inseam,R=pe(0,E-144),A=E-.82*R,P=1.65*Math.tanh(R/4)*(1-.75*re((i.opening-40)/20)),U=re((i.waist-e.waist+4)/12),N=[.88,.96,.83,.91,1.11,1.16,1][n.mat]??1,F=vs(n),B=pe(.64,pr(1.36,(1-(n.weight-300)/670)*N*(.45+.55*F.softness))),X=re((i.hip-e.hip+2)/18),k=3.65-.62*X,$=Math.tanh(R/4.5)*(1-.45*re((i.opening-35)/25)),[at,st]=oo(i.waist,.727),[z,Y]=oo(i.hip,.763),[et,H]=e.section(-T),[q,Z]=e.section(-x),Q=pe(at,et+.43),ht=pe(st,H+.42),vt=pe(z,q+.74),gt=pe(Y,Z+.73),O=Zr(v+1,nt=>Zr(g,K=>{const lt=K<=g/2?1:-1,yt=((K<=g/2?K:g-K)-12)/12,ct=nt<=d?0:re((nt-d)/(M-d)),Tt=uc((nt-M)/(v-M)),wt=re(Tt),Nt=yt*Ni*(.5+.22*wt),G=$r(Nt),bt=-ui(Nt),ot=nt<=d?T+i.band*nt/d:nt<=M?ye(T+i.band,x,(nt-d)/(M-d)):ye(x,y,Tt)-(yt<0?k:3.65)*wt*yt*yt,_t=re((ot-T-.32*i.band)/(x-T-.32*i.band)),Rt=ye(Q,vt,_t),Ct=ye(ht,gt,_t),[kt,Zt,oe]=e.section(-ot),[Kt,ge,Ae,De]=e.leg(ot),wn=pe(Kt+Ae+.78,i.thigh*.304),Ue=Ni*(.5+.22*wt),Be=ye(Kr(Rt,kt+.64),wn,wt)*(G-$r(Ue))/(1-$r(Ue)),je=ye(Kr(Ct,Zt+.63),pe(i.thigh*.173,De+1),wt),we=ns(yt),Ne=yt<0,fn=re((nt-d+.5)/3)*(1-re((Tt-.12)/.88)),Xe=Fi((we-.61+lt*.026+.074*ct-.025*Tt)/.126),Rn=U*.62*(1-ct)*re((nt-1)/3)*ui(8*Nt+.28*lt),Cn=fn*(.4+.77*X)*(Ne?1:.52)*Xe,Pn=Fi((Tt+.66*we-.91+.046*lt)/.24)*ui(Ni*we)*ct,ze=B*(Rn+Cn+Pn*(Ne?.47:.37)*(.38+.62*X)),hn=Ne?yt*yt*(wt*(1.5+.7*X)-.75*ct*(1-wt)):0,I=1-(nt===d?.21:0)-.06*(1-ct)-.12*wt*yt**4;return m(lt*pe(0,Be+ze*G*(1-yt*yt)),ot+.06*ct*ui(Nt*4),ye(oe,ge,wt)+(je+ze+hn)*bt,nt===0?1:nt<=d?.54:nt<6?.11:.028,3,I,nt<=d?1:0)}));_(O,0,(nt,K)=>nt<d?"band":nt<d+3?"waist":nt>v-4||K===0||K===g-1?"rise":"hip");const Pt=(nt,K="seam",lt=!1)=>u.push({ids:nt,type:K,closed:lt});Pt(O[0],"edge",!0),Pt(O[d],"rib",!0);for(const nt of[0,24])Pt(O.slice(d).map(K=>K[nt]));const At=O[v][24],Lt=O[v][0],dt=[At,...Zr(p-25,nt=>{const K=(nt+1)/(p-24),lt=ye(r[At*3+2],r[Lt*3+2],K);return m(0,y-(K>.5?k:3.65)*(1-2*K)**2,lt,.085,3,.74)}),Lt];for(let nt=1;nt<dt.length;nt++)o.push([dt[nt-1],dt[nt],"seam"]),nt>1&&o.push([dt[nt-2],dt[nt],"bend"]);const[Et]=e.leg(101),[W]=e.leg(136),L=nt=>{const[,,K,lt]=e.leg(nt);return Ni*(3*(K+lt)-Math.sqrt((3*K+lt)*(K+3*lt)))},b=i.thigh-L(74),J=ye(i.knee,i.opening,.25)-L(114),rt=.25*re((b-3)/3)+.09*re((b-6)/4),it=.57*re((J-3.5)/4)+1.28*re((J-7.5)/5),St=nt=>-rt*re((nt-69)/10)*re((102-nt)/10)+it*re((nt-102)/12)*re((144-nt)/13)*re((A-nt)/9),pt=[];for(const nt of[-1,1]){const K=[...Zr(25,xt=>O[v][(g+nt*xt)%g]),...dt.slice(1,-1)],lt=[K];for(let xt=1;xt<=S;xt++){const yt=xt/S,ct=re((yt-.05)/.37),Tt=xt<=13?ye(i.thigh,i.knee,re(xt/13)+.107*ui(Ni*xt/13)**2):ye(i.knee,i.opening,(xt-13)/(S-13));lt.push(Zr(p,_t=>{const Rt=(_t-12)*Ni*2/p,Ct=$r(Rt),kt=-ui(Rt),Zt=nt*.34,oe=pr(104,ye(y,A,.55)),Kt=xt<=13?ye(y,oe,xt/13):xt<S?ye(oe,A-1.95,(xt-13)/(S-14)):A,ge=K[_t]*3,Ae=re(xt/5),De=Kt+(-r[ge+1]-y)*(1-Ae)+(.11*ui(3*Rt+nt)+.04*$r(7*Rt))*yt-P*re((yt-.8)/.2)*pe(0,kt)**2,[wn,Ue,Be,je]=e.leg(De),we=uc((Tt-2*Ni*(Be+je)*.5+2)/18),Ne=Kr(Be+.72,Tt*.151),fn=Kr(je+.74,Tt*.166),Xe=ct*we*.72,Rn=ye(wn,ye(Et,W,re((De-92)/52)),Xe),Cn=ye(Ue,.62-.86*re((De-93)/42),Xe*(1-re((De-136)/10))),Pn=Kr(Rn,Ne+.86+.32*ct),ze=Ct+.11*ui(5*yt+Zt)+nt*.055,hn=re((yt-.02)/.27)*ns(kt)**20,I=Fi((ze-.49)/.29)-.64*Fi((ze+.48)/.32),j=(.35+.77*we)*I*(.54+.46*ns(kt))*(1-.42*ct*(1-we)),ut=(De-104+Ct*4.6+nt*1.8)/4.85,ft=(.33+.54*(1-we))*(.56+.44*pe(0,-kt))*Fi(ut),tt=Fi((yt-.14-.045*Ct+nt*.021)/.071)*(.34+.45*we)*ns(kt),Dt=pe(0,kt),Ut=Fi((A-De-8.7+3.95*Ct-nt*1.3)/3.65),Bt=$*(.73+.9*Dt)*Ut*re((yt-.62)/.17),Ft=B*(.33*hn+j+tt+ft+Bt),Gt=pe(.68,Pn+(Ne+Ft)*Ct),Xt=Cn+St(De)+(fn+Ft)*kt,Ot=1-(1-pr(1,xt/6))**2,jt=(1-.2*pe(0,-Ct)**3)*(1-(xt===S-1?.14:0))*(1+.047*hn);return m(ye(r[ge],nt*Gt,Ot),De,ye(r[ge+2],Xt,Ot),.009+.046*(1-Ae),4*nt,jt)}));const wt=lt[xt];let Nt=0,G=0,bt=0;for(let _t=0;_t<p;_t++){const Rt=wt[_t]*3,Ct=wt[(_t+1)%p]*3;G+=r[Rt],bt+=r[Rt+2],Nt+=Math.hypot(r[Rt]-r[Ct],r[Rt+2]-r[Ct+2])}const ot=re(xt/3)*re((S-xt)/3)*pr(.084,pe(0,1-Tt/Nt));for(const _t of wt){const Rt=3*_t;r[Rt]+=ot*(G/p-r[Rt]),r[Rt+2]+=ot*(bt/p-r[Rt+2])}}_(lt,nt,xt=>xt<6?"thigh":xt===6||xt===7?"inseam":xt<17?"knee":xt<S-4?"inseam":"opening"),Pt(lt[S-1],"seam",!0),Pt(lt[S],"edge",!0),Pt([...O.slice(d).map(xt=>xt[nt>0?12:36]),...lt.slice(1).map(xt=>xt[12])]),Pt(lt.map(xt=>xt[30])),pt.push(lt)}const Mt={band:O[2][0],waist:O[0][3],hip:O[10][5],rise:O[14][0],thigh:pt[1][4][3],knee:pt[1][13][3],inseam:pt[1][20][34],opening:pt[1][S][3]};return{kind:"pants",rest:new Float32Array(r),pins:new Float32Array(s),regions:new Int8Array(a),links:o,tri:new Uint16Array(c),fields:l,tone:h,rib:f,seat:O,legs:pt,paths:u,anchors:Mt,sleeves:[],torso:O,hood:[]}}function r1(n,t){return n.kind==="pants"?Lg(n,t):Dg(n,t)}const fc=n=>+n.toFixed(3),Qu=(n,t,e)=>Math.max(t,Math.min(e,n)),Tn=(n,t)=>[n[0]+t[0],n[1]+t[1]],xs=(n,t)=>[n[0]-t[0],n[1]-t[1]],Jn=(n,t)=>[n[0]*t,n[1]*t],ls=(n,t=[0,0])=>Math.hypot(...xs(n,t)),tf=n=>Jn(n,1/(ls(n)||1)),ef=(n,t,e)=>Tn(n,Jn(xs(t,n),e)),ea=n=>n.map(fc).join(","),Gs=(n,t)=>Array.isArray(t)&&t.length===2&&t.every(Number.isFinite)?Tn(n,t):n,hc=n=>n.slice(1).reduce((t,e,i)=>t+ls(e,n[i]),0);function kl(n,t,e){if(!e)return[n,t];const[i,r]=e;return Array.from({length:41},(s,a)=>{const o=a/40,c=1-o;return Tn(Tn(Jn(n,c*c*c),Jn(i,3*c*c*o)),Tn(Jn(r,3*c*o*o),Jn(t,o*o*o)))})}function Ig(n,t){let e=Qu(t,0,1)*hc(n);for(let i=1;i<n.length;i++){const r=n[i-1],s=n[i],a=ls(r,s);if(e<=a||i===n.length-1){const o=tf(xs(s,r));return{p:ef(r,s,e/(a||1)),n:[o[1],-o[0]]}}e-=a}}function nf(n,t){const e=n.map((a,o)=>{const[c,l]=tf(xs(n[(o+1)%n.length],a));return[l,-c]}),i=n.map((a,o)=>{const c=e[(o+n.length-1)%n.length],l=e[o],u=Math.max(.35,1+c[0]*l[0]+c[1]*l[1]);return Tn(a,Jn(Tn(l,c),t/u))}),r=Math.abs(t)*5;let s=0;for(let a=0;a<i.length&&s<128;a++){const o=i.length,c=i[a],l=i[(a+1)%o],u=l[0]-c[0],h=l[1]-c[1];let f=0;for(let m=2;m<=Math.min(96,o-2);m++){const _=(a+m)%o,g=i[_],p=i[(_+1)%o];if(f+=ls(g,i[(_+o-1)%o]),f>r)break;const d=p[0]-g[0],M=p[1]-g[1],v=u*M-h*d;if(Math.abs(v)<1e-10)continue;const S=g[0]-c[0],D=g[1]-c[1],w=(S*M-D*d)/v,C=(S*h-D*u)/v;if(w<0||C<0||w>1||C>1)continue;const T=ef(c,l,w);_>a?i.splice(a+1,m,T):(i.splice(a+1),i.splice(0,_+1,T)),s++,a=-1;break}}return i.filter((a,o)=>ls(a,i[(o+1)%i.length])>1e-5)}function Hl(n){const{chest:t,length:e,sleeve:i,shoulder:r,neck:s,depth:a,armhole:o,hem:c}=n,l=s/2,u=t/4,h=r/2,f=c/4,m=n.allowance===!1?0:Qu(+n.seam||0,0,10),_={};function g(k,$,at,st,z,Y,et){var Pt,At,Lt;const H=((At=(Pt=n.edits)==null?void 0:Pt.pieces)==null?void 0:At[k])||{},q=Gs(z,H.offset),Z=$.map((dt,Et)=>{var W;return Gs(dt,(W=H.nodes)==null?void 0:W[Et])}),Q=Z.map((dt,Et)=>{var J;const W=(Et+1)%$.length,L=Z[W],b=(J=at[Et])==null?void 0:J.map((rt,it)=>{var St,pt;return Gs(Gs(rt,(St=H.nodes)==null?void 0:St[it?W:Et]),(pt=H.handles)==null?void 0:pt[Et+"."+it])}),V=kl(dt,L,b);return{a:dt,b:L,ctrl:b,pts:V,length:hc(V),d:"M"+ea(dt)+(b?" C"+b.map(ea).join(" "):" L")+" "+ea(L)}}),ht=Q.flatMap(dt=>dt.pts.slice(0,-1)),vt=m?nf(ht,m):ht,gt=Q.map((dt,Et)=>Et?dt.d.slice(dt.d.indexOf(" ")):dt.d).join("")+"Z";for(const dt of((Lt=n.edits)==null?void 0:Lt.notches)||[])dt.id===k&&Q[dt.i]&&st.push([dt.i,dt.f]);const O=st.map(([dt,Et])=>{const{p:W,n:L}=Ig(Q[dt].pts,Et);return[Tn(W,Jn(L,m+.12)),xs(W,Jn(L,.65))]});return _[k]={id:k,xy:q,grain:Y,center:et,coords:Z,edges:Q,outline:ht,cut:vt,d:gt,marks:O,seam:m},_[k]}const p=Math.max(f,u,h),d=13;function M(k){const $=k?a:2.5,at=k?3.5:2.1,st=n.style==="boxy"?0:1.2,z=[[-l,0],[0,$],[l,0],[h,3.5],[u,o],[f,e],[-f,e],[-u,o],[-h,3.5]],Y={0:[[-l,$*.5523],[-l*.5523,$]],1:[[l*.5523,$],[l,$*.5523]],3:[[h-.7,3.5+(o-3.5)*.37],[Math.min(u,h)-at,o-2.8]],4:[[u-st*.55,o+(e-o)*.44],[f-st,e-(e-o)*.29]],6:[[-f+st,e-(e-o)*.29],[-u+st*.55,o+(e-o)*.44]],7:[[-Math.min(u,h)+at,o-2.8],[-h+.7,3.5+(o-3.5)*.37]]},et=[[3,.65],[7,.35],[4,.56],[6,.44]];return k||et.push([3,.7],[7,.3]),g(k?"front":"back",z,Y,et,[(k?-1:1)*(p+d/2),0],[[0,$+6],[0,e-6]],[0,($+e)/2])}const v=M(!0),S=M(!1),D=Math.min(o*.51,i*.64);function w(k,$){const at=Y=>[[0,0],[$*Y*.52,0],[$*Y*.6,D*.89],[$*Y,D]];let st=2,z=k+1;for(let Y=0;Y<23;Y++){const et=(st+z)/2,[H,q,Z,Q]=at(et);hc(kl(H,Q,[q,Z]))>k?z=et:st=et}return at((st+z)/2)}const[,C,T,y]=w(v.edges[3].length,-1),[,x,E,R]=w(S.edges[3].length,1),A=n.style==="long"?.49:.88,P=(R[0]-y[0])*(1-A)*.5,U=.89*(v.edges[0].length+v.edges[1].length+S.edges[0].length+S.edges[1].length),N=e+18,F=Math.max(p+d/2,(R[0]+U/2+10)/2);g("sleeve",[[0,0],R,[R[0]-P,i],[y[0]+P,i],y],{0:[x,E],4:[T,C]},[[0,.65],[0,.7],[4,.35],[2,.5]],[-F,N],[[0,3],[0,i-2]],[0,i*.55]);const B=U/2,X=5;return g("collar",[[-B,0],[B,0],[B,X],[-B,X]],{},[[0,.25],[0,.5],[0,.75],[2,.5]],[F,N+Math.min(10,i*.4)-2.5],[[-B+2,X/2],[B-2,X/2]],[0,X+6]),_}function Ug(n){const t=Object.values(n).flatMap(r=>r.cut.map(s=>Tn(s,r.xy))),e=t.map(r=>r[0]),i=t.map(r=>r[1]);return[Math.min(...e),Math.min(...i),Math.max(...e),Math.max(...i)]}function rf(n,t){var e;return(((e=n.edits)==null?void 0:e.lines)||[]).map(i=>{var s;const r=((s=t[i.id])==null?void 0:s.xy)||[0,0];return[Tn(i.a,r),Tn(i.b,r)]})}function Ng(n,t){const e=Ug(n);for(const[i,r]of rf(t,n).flat())e[0]=Math.min(e[0],i),e[1]=Math.min(e[1],r),e[2]=Math.max(e[2],i),e[3]=Math.max(e[3],r);return e}function Fg(n,t){var a;const[e,,,i]=Ng(t,n),r=[999,"Formline - units: mm - scale 1:1",0,"SECTION",2,"HEADER",9,"$ACADVER",1,"AC1009",9,"$MEASUREMENT",70,1,0,"ENDSEC",0,"SECTION",2,"ENTITIES"];function s(o,c,l=[0,0],u=!1){r.push(0,"POLYLINE",8,o,66,1,10,0,20,0,30,0,70,+u);for(const[h,f]of c)r.push(0,"VERTEX",8,o,10,fc(10*(l[0]+h-e)),20,fc(10*(i-l[1]-f)),30,0);r.push(0,"SEQEND",8,o)}for(const o of Object.values(t)){const c=o.id.toUpperCase();s(c+"_CUT",o.cut,o.xy,!0),o.seam&&s(c+"_STITCH",o.outline,o.xy,!0),s(c+"_GRAIN",o.grain,o.xy);for(const l of o.marks)s(c+"_NOTCH",l,o.xy)}for(const o of rf(n,t))s("CONSTRUCTION",o);for(const[o,c]of(((a=n.edits)==null?void 0:a.seams)||[]).entries())for(const l of c){const u=t[l.id];s("SEAM_PAIR_"+(o+1),u.edges[l.i].pts,u.xy)}return r.push(0,"ENDSEC",0,"EOF",""),r.join(`\r
`)}const{max:Vl,min:Og,hypot:Bg,sqrt:zg}=Math;function hr(n,t,e,i){return Array.from({length:33},(r,s)=>{const a=s/32,o=1-a;return[0,1].map(c=>n[c]*o*o*o+3*t[c]*a*o*o+3*e[c]*o*a*a+i[c]*a*a*a)})}function Gl(n){let t=0;for(let e=1;e<n.length;e++)t+=Bg(n[e][0]-n[e-1][0],n[e][1]-n[e-1][1]);return t}function Wl(n,t,e,i){for(let r=0;r<32;r++){const s=(n+t)/2;i(s)>e?t=s:n=s}return(n+t)/2}const na=(...n)=>n.flatMap((t,e)=>e?t.slice(1):t);function kg(n,t){const e=n.hip/4,i=n.thigh/2,r=n.knee/2,s=n.opening/2,a=Math.max(n.waist,n.hip)/4,o=18-n.band,c=n.rise-n.band,l=Og(Vl(3.4,e*.15),.7*(c-o)),u=1.6,h=i-u-l,f=h-e,m=h-a-.75,_=[h,o],g=[m+a,0],p=3.1,d=[m+zg(a**2-p**2),-p],M=(k,$,at)=>na(hr(k,[k[0],.32*o],[h,.62*o],_),hr(_,[h,o+(at-o)*.5523],[h+$*.4477,at],[h+$,at])),v=Wl(o+.1,c,c,k=>Gl(M(g,l,k))),S=M(g,l,v),D=M(d,l+2*u,v),w=(i-r)/2,C=(i-s)/2;function T(k,$,at=0){const st=v+.48*k,z=v+k,Y=[$?0:i+at,v],et=[$?w:w+r+at,st],H=[$?C:C+s+at,z];return na(hr(Y,[Y[0]+.36*(et[0]-Y[0]),v+.13*k],[et[0],st-.11*k],et),hr(et,[et[0],st+.12*k],[H[0],z-.15*k],H))}const y=Wl(n.inseam*.1,n.inseam,n.inseam,k=>Gl(T(k,!1))),x=v+.48*y,E=v+y,R=na(hr([m,0],[m,.39*o],[f,.71*o],[f,o]),hr([f,o],[f,o+.34*(v-o)],[0,v-.28*(v-o)],[0,v]),T(y,!0)),A={};for(const k of[!0,!1]){const $=k?"pantFront":"pantBack",at=k?-u:u,st=T(y,!1,at),z=k?S:D,Y=[[m,0],...z,...st.slice(1),...R.slice(1).reverse()],et=[[m,0],z[0],_,st[0],st[32],st[64],R[128],R[96],R[64],R[32]],H=[],q=(gt,O,Pt)=>H.push([[gt-Pt*(t+.12),O],[gt+Pt*.65,O]]);q(f,o,1),q(w,x,1),q(st[32][0],x,-1),k||(q(w,x+1.1,1),q(st[32][0],x+1.1,-1));const Z=i/2+at*.5,Q=v+y*.27,ht=st.findIndex(([,gt])=>gt>=Q),vt=st[ht][0]-R[R.length-st.length+ht][0];A[$]={id:$,coords:et,outline:Y,marks:H,labelWidth:vt,center:[Z,Q],grain:[[Z,v+1.8],[Z,E-3]],centerSeam:z,inner:st,outer:R,guides:[[[f,o],_],[st[32],R[96]]]}}const P=2*a,U=2*n.band,N=[[0,0],[P,0],[P,U],[0,U]];A.waistband={id:"waistband",coords:N,outline:N,marks:[[[P/2,-t],[P/2,.65]],[[P/2,U+t],[P/2,U-.65]]],grain:[[P*.05,U/2],[P*.95,U/2]],center:[P/2,U/2],guides:[[[0,U/2],[P,U/2]]]};const F=n.waist,B=Vl(1,n.band-.5),X=[[0,0],[F,0],[F,B],[0,B]];return A.elastic={id:"elastic",coords:X,outline:X,marks:[],cut:[[-t,0],[F+t,0],[F+t,B],[-t,B]],grain:[[F*.06,B/2],[F*.94,B/2]],center:[F/2,B/2]},A}const xi=(n,t,e)=>Math.max(t,Math.min(n,e)),ia=n=>n.slice(1).reduce((t,[e,i],r)=>t+Math.hypot(e-n[r][0],i-n[r][1]),0);function _r(n,t,e,i){return Array.from({length:33},(r,s)=>{const a=s/32,o=1-a;return[0,1].map(c=>o*o*o*n[c]+3*a*o*o*t[c]+3*a*a*o*e[c]+a*a*a*i[c])})}function Hg(n){const t=n.map(o=>o[0]),e=n.map(o=>o[1]),i=Math.min(...t),r=Math.min(...e),s=Math.max(...t),a=Math.max(...e);return{l:i,t:r,r:s,b:a,w:s-i,h:a-r}}function Vg(n,t,e){const i=n+t,r=p=>_r([p,.91*e],[p*.79,e*.84],[p*.44,e*.96],[0,e]);let s=0,a=i;for(let p=0;p<25;p++){const d=(s+a)/2;ia(r(d))>i?a=d:s=d}const o=(s+a)/2,c=r(o),l=[[0,e],[.5*o,0],[1.06*o,e*.11],[o,.91*e]],u=[..._r(l[0],[-.03*o,e*.61],[-.19*o,0],l[1]).slice(0,-1),..._r(l[1],[.72*o,0],[.9*o,.02*e],l[2]).slice(0,-1),..._r(l[2],[o*.93,e*.46],[o*.92,e*.62],l[3]).slice(0,-1),...c.slice(0,-1)];let h=0,f=n;for(;h<c.length-2;){const p=ia([c[h],c[h+1]]);if(f<=p)break;f-=p,h++}const m=c[h],_=c[h+1],g=m.map((p,d)=>p+f*(_[d]-p)/ia([m,_]));return{id:"hood",coords:l,outline:u,grain:[[o*.5,e*.14],[o*.5,e*.78]],center:[o*.5,e*.46],notch:g}}function Gg(n){const t=.57*n,e=[[n*.21,0],[n*.79,0],[n,t*.68],[n,t],[0,t],[0,t*.68]],i=[e[0],..._r(e[1],[.82*n,.24*t],[.87*n,.52*t],e[2]),e[3],e[4],..._r(e[5],[.13*n,.52*t],[.18*n,.24*t],e[0]).slice(0,-1)];return{id:"pocket",coords:e,outline:i,grain:[[n/2,.14*t],[n/2,.86*t]],center:[n/2,t*.53]}}function ra(n,t,e){const i=[[0,0],[t,0],[t,e],[0,e]];return{id:n,coords:i,outline:i,grain:[[t*.07,e*.5],[t*.93,e*.5]],center:[t/2,e/2],marks:[[[t/2,0],[t/2,1]],[[t/2,e],[t/2,e-1]]]}}function s1(n){if(n.kind==="pants")return["pantFront","pantBack","waistband"];const t=["front","back","sleeve"];return n.kind==="tee"?[...t,"neckband"]:n.kind==="sweater"?[...t,"neckband","band"]:[...t,"hood",...n.pocket?["pocket"]:[],"band"]}function Wg(n){return{front:Wt("Front","前片"),back:Wt("Back","后片"),sleeve:Wt("Sleeve × 2","袖片 × 2"),hood:Wt("Hood × 4","帽片 × 4"),pocket:Wt("Pocket","袋鼠兜"),hem:Wt("Hem rib","下摆罗纹"),cuff:Wt("Cuff × 2","袖口 × 2"),band:Wt("Ribbing","罗纹"),neckband:Wt("Neckband","领罗纹"),pantFront:Wt("Front leg × 2","前裤片 × 2"),pantBack:Wt("Back leg × 2","后裤片 × 2"),waistband:Wt("Waistband × 2","腰头 × 2"),elastic:Wt("Waist elastic","腰松紧带")}[n]||""}const Xl={front:"length",back:"shoulder",sleeve:"sleeve",hood:"hood",pocket:"pocket",hem:"band",cuff:"cuff",band:"band",neckband:"neck",pantFront:"hip",pantBack:"inseam",waistband:"band",elastic:"waist"},dc=n=>["hem","cuff","neckband","waistband","elastic"].includes(n);function ql(n,t){for(const e of Object.values(n))e.marks??(e.marks=[]),e.seam=t,e.cut??(e.cut=t?nf(e.outline,t):e.outline),e.key=["cuff","hem"].includes(e.id)?"band":e.id==="elastic"?"waistband":e.id,e.box=Hg(e.cut)}function Yl(n,t,e=11){const i=(o,c)=>o.reduce((l,u)=>l+c(u),e*(o.length-1)),r=t.map(o=>o.map(c=>{const l=c.map(u=>n[u]);return{items:l,w:Math.max(...l.map(u=>u.box.w)),h:i(l,u=>u.box.h)}})),s=Math.max(...r.map(o=>i(o,c=>c.w)));let a=0;for(const o of r){let c=(s-i(o,u=>u.w))/2;const l=Math.max(...o.map(u=>u.h));for(const u of o){let h=a+(l-u.h)/2;for(const f of u.items)f.xy=[c+(u.w-f.box.w)/2-f.box.l,h-f.box.t],h+=f.box.h+e;c+=u.w+e}a+=l+e}return{pieces:n,width:s,height:a-e}}function Cc(n){var q;const t=Number(n.seam??1);if(n.kind==="pants"){const Z=kg(n.dims,t);return ql(Z,t),Yl(Z,[[["pantFront"],["pantBack"]],[["waistband","elastic"]]])}const{length:e,chest:i,hem:r=i,shoulder:s,sleeve:a,cuff:o,hood:c,pocket:l,band:u,neck:h}=n.dims,f=n.kind==="tee",m=f||n.kind==="sweater",_=f?e:e-u,g=f?a:a-u,p={style:"boxy",length:_,chest:i,hem:r,shoulder:s,sleeve:g,neck:m?h:xi(i*.185,18,27),depth:m?xi(h*.43,6,11):xi(i*.08,8,12),armhole:Math.min(_*.68,xi(i*(f?.211:.235),f?17:21,36))},d=Hl(p).sleeve.coords,M=(2*o*(f?1:1.28)-(d[2][0]-d[3][0]))/2,v={pieces:{sleeve:{nodes:{2:[M,0],3:[-M,0]}}}},{front:S,back:D,sleeve:w,collar:C}=Hl({...p,seam:t,edits:v}),T={front:S,back:D,sleeve:w};if(m){const Z=f?u:2,Q=C.edges[0].length;T.neckband=ra("neckband",Q,2*Z);for(const ht of[.25,.75])T.neckband.marks.push([[Q*ht,-t],[Q*ht,.65]])}else{const Z=Vg(S.edges[0].length,D.edges[0].length,c),[Q,ht]=Z.notch;Z.marks=[[[Q,ht+t+.12],[Q,ht-.8]]],T.hood=Z,n.pocket&&(T.pocket=Gg(l))}if(f||(T.cuff=ra("cuff",2*o,2*u),T.hem=ra("hem",r*.86,2*u)),ql(T,t),m){const Z=[[["front"],["back"]],[["sleeve"],f?["neckband"]:["neckband","cuff"]]];return f||Z.push([["hem"]]),Yl(T,Z)}const y=T.hood,x=11,E=S.box,R=D.box,A=w.box,P=y.box,U=(q=T.pocket)==null?void 0:q.box,N=T.cuff.box,F=T.hem.box,B=E.w+x+R.w,X=Math.max(N.w,(U==null?void 0:U.w)??0),k=A.w+x+P.w+x+X,$=Math.max(B,k,F.w),at=Math.max(E.h,R.h)+x,st=Math.max(A.h,P.h,N.h+(U?x+U.h:0));function z(Z,Q,ht){Z.xy=[Q-Z.box.l,ht-Z.box.t]}z(S,($-B)/2,0),z(D,($-B)/2+E.w+x,0);const Y=($-k)/4;z(w,Y,at+(st-A.h)*.5),z(y,A.w+x+Y*2,at+(st-P.h)*.5);const et=$-Y-X/2,H=at+(st-N.h-(U?x+U.h:0))*.5;return U&&z(T.pocket,et-U.w/2,H),z(T.cuff,et-N.w/2,H+(U?x+U.h:0)),z(T.hem,($-F.w)/2,at+st+x),{pieces:T,width:$,height:at+st+x+F.h}}function o1(n){const{pieces:t,height:e}=Cc(n),i={front:Wt("FRONT X1","前片 X1"),back:Wt("BACK X1","后片 X1"),sleeve:Wt("SLEEVE X2 MIRROR","袖片 X2 镜像"),hood:Wt("HOOD X4 (2 PAIRS)","帽片 X4 两对"),pocket:Wt("KANGAROO POCKET X1","袋鼠兜 X1"),cuff:Wt("CUFF X2 FOLD","袖口 X2 对折"),hem:Wt("HEM RIB X1 FOLD","下摆罗纹 X1 对折"),neckband:Wt("NECKBAND X1 FOLD","领罗纹 X1 对折"),pantFront:Wt("FRONT LEG X2 MIRROR","前裤片 X2 镜像"),pantBack:Wt("BACK LEG X2 MIRROR","后裤片 X2 镜像"),waistband:Wt("WAISTBAND X2 FOLD","腰头 X2 对折"),elastic:Wt("ELASTIC X1 VERIFY TENSION","腰松紧带 X1 复核回弹")},r=[],s=n.size||"M";function a(c,l,u,h){const f=c.replace(/[^\x20-\x7E]/g,m=>"\\U+"+m.charCodeAt(0).toString(16).toUpperCase().padStart(4,"0"));r.push(0,"TEXT",8,"DRAFT_NOTES",10,Number(l.toFixed(3)),20,Number(u.toFixed(3)),30,0,40,h,1,f)}a("FORMLINE     US "+s+"     "+Wt("DRAFT / NOT FOR CUTTING","参考纸样 / 不可直接裁剪")+"     1:1 mm",0,-30,13);for(const c of Object.values(t)){const l=i[c.id],[u,h]=c.center,f=Math.min(10,(c.box.w-2*c.seam)*8/l.length,c.box.h*4);a(l,10*(u+c.xy[0])-f*.34*l.length,10*(e-h-c.xy[1])-f*.5,f)}const o=[];for(const c of Object.values(t))for(const[l,u]of c.guides||[])o.push({id:c.id,a:l,b:u});return Fg({edits:{lines:o}},t).replace("Formline - units:","Formline DRAFT / NOT FOR CUTTING - size "+s+" - units:").replace(`9\r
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
EOF`)}const br="#ea562c",sa="#303338",ao=(n,t=500)=>t+" "+n+'px "Inter","PingFang SC","Microsoft YaHei",sans-serif';function Xg(n,t,e,i,r,s,a){const o=s*(s/a<2?5:2);n.lineWidth=.68*a;const c=(l,u)=>(l%u+u)%u;for(const[l,u]of[[o,"#f0f1f2"],[o*5,"#e5e8eb"]]){n.beginPath(),n.strokeStyle=u;for(let h=c(i,l);h<t;h+=l)n.moveTo(h,0),n.lineTo(h,e);for(let h=c(r,l);h<e;h+=l)n.moveTo(0,h),n.lineTo(t,h);n.stroke()}}function qg(n,t,e){const{length:i,chest:r,hem:s=r,shoulder:a,sleeve:o,cuff:c,hood:l,pocket:u,band:h,neck:f,waist:m,rise:_,inseam:g}=t.dims,p=Wt("Panel","净片"),d=t.kind==="tee";if(t.kind==="pants"){const M=(S,D,w)=>["level",e.coords[S][0],e.coords[D][0],w,[S,D],e.coords[S][1]],v=e.id==="pantFront";switch(n){case"hip":return M(9,2,Wt("¼ hip","¼ 臀围"));case"thigh":return M(8,3,v?Wt("Front thigh","前片横裆"):Wt("Back thigh","后片横裆"));case"knee":return M(7,4,v?Wt("Front knee","前片膝宽"):Wt("Back knee","后片膝宽"));case"opening":return M(6,5,v?Wt("Front hem","前裤脚宽"):Wt("Back hem","后裤脚宽"));case"rise":return["seam",0,_-h,Wt("Front rise excl. band","净前浪不含腰头"),[1,2,3],e.centerSeam];case"inseam":return["seam",0,g,Wt("Inseam","内长"),[3,4,5],e.inner];case"waist":return["below",0,m,Wt("Relaxed","松量"),[0,1]];case"band":return["left",0,2*h,Wt("2× band","双倍腰头高"),[0,3]]}return}switch(n){case"length":return["left",0,d?i:i-h,p,[0,2,5,6]];case"neck":return["above",-f/2,f/2,Wt("Neck","领宽"),[0,2]];case"shoulder":return["above",-a/2,a/2,Wt("Shoulder","肩宽"),[3,8]];case"chest":return["above",-r/4,r/4,Wt("½ chest","半胸围"),[4,7]];case"hem":return["below",-s/4,s/4,Wt("½ hem","半下摆围"),[5,6]];case"sleeve":return["left",0,d?o:o-h,p,[0,2,3]];case"hood":return["left",0,l,Wt("Height","帽高"),[0,1]];case"pocket":return["below",0,u,"",[3,4]];case"cuff":return d?["below",e.coords[3][0],e.coords[2][0],Wt("2× cuff","双倍口宽"),[2,3]]:["below",0,2*c,Wt("2× cuff","双倍口宽"),[0,1,2,3]];case"band":return["left",0,2*h,Wt("2× rib","双倍罗纹高"),[0,3]]}}function Yg(n,t,e,i,r){const[s,a,o,c]=r,l=t.box;if(s==="seam"){const S=r[5];n.save(),n.lineWidth=2.8*i,n.strokeStyle=br,n.beginPath(),S.forEach(([C,T],y)=>y?n.lineTo(C*e,T*e):n.moveTo(C*e,T*e)),n.stroke();const D=(S.at(-1)[1]+S[0][1])*.5;n.translate(l.r*e+11*i,Math.max(80*i,D*e)),n.rotate(-Math.PI/2),n.font=ao(11*i,600),n.textAlign="center",n.textBaseline="middle",n.fillStyle=br,n.strokeStyle="#fff",n.lineWidth=3*i;const w=c+" "+Lc(o-a)+" "+Ic();n.strokeText(w,0,0),n.fillText(w,0,0),n.restore();return}const u=s!=="left",h=s==="below"?1:-1,f=u?(a+o)*e/2:l.l*e-12*i,m=s==="level"?r[5]*e:u?(s==="above"?l.t:l.b)*e+h*12*i:(a+o)*e/2,_=(o-a)*e/2;n.save(),n.translate(f,m),u||n.rotate(-Math.PI/2),n.strokeStyle=n.fillStyle=br,n.lineWidth=.95*i,n.font=ao(12*i,600),n.textAlign="center",n.textBaseline="middle";const g=(c?c+" ":"")+Lc(o-a)+" "+Ic(),p=n.measureText(g).width/2+4*i,d=p<_-6*i;n.beginPath();for(const S of[-1,1])n.moveTo(S*_,-h*8*i),n.lineTo(S*_,h*3*i),_>5*i&&(n.moveTo(S*(_-4*i),-2*i),n.lineTo(S*_,0),n.lineTo(S*(_-4*i),2*i)),n.moveTo(S*_,0),n.lineTo(S*(d?p:0),0);n.stroke();let M=0,v=d?0:h*8*i;!d&&!u&&dc(t.id)&&(n.rotate(Math.PI/2),M=(l.l+l.r)*.5*e-f,v=l.t*e-m-10*i),n.strokeStyle="#fff",n.lineWidth=3*i,n.strokeText(g,M,v),n.fillText(g,M,v),n.restore()}function $g(n,t,e,i,r,s){var v;n.save(),n.translate(t.xy[0]*e,t.xy[1]*e),n.lineJoin="round",n.lineCap="round";const a=(S,D=!1)=>{n.beginPath(),S.forEach(([w,C],T)=>T?n.lineTo(w*e,C*e):n.moveTo(w*e,C*e)),D&&n.closePath()},o=r?br:sa;if(n.strokeStyle=o,n.fillStyle=r?"#fff2e9":"#fff",n.lineWidth=(r?1.75:1.1)*i,a(t.cut,!0),n.fill(),n.stroke(),t.seam&&(n.lineWidth=.82*i,n.setLineDash([3*i,2.7*i]),a(t.outline,!0),n.stroke(),n.setLineDash([])),(v=t.guides)!=null&&v.length){n.save(),n.globalAlpha=.5,n.strokeStyle=o,n.setLineDash([4*i,4*i]);for(const S of t.guides)a(S),n.stroke();n.restore()}n.lineWidth=1.22*i;for(const S of t.marks)a(S),n.stroke();const[c,l]=t.center.map(S=>S*e),u=Wg(t.id),h=!dc(t.id),[f,m]=t.grain.map(S=>S.map(D=>D*e)),_=Math.min(13.5*i,Math.max(9.5*i,(t.box.h-2*t.seam)*e*.65));n.font=ao(_,550);const g=t.labelWidth??t.box.w-2*t.seam,p=_*Math.min(1,g*e*.85/n.measureText(u).width);n.font=ao(p,550),n.textAlign="center",n.textBaseline="middle",n.fillStyle=sa;const d=h?p*.5+7*i:n.measureText(u).width/2+7*i;if((h?Math.min(l-f[1],m[1]-l):Math.min(c-f[0],m[0]-c))>d+7*i){n.lineWidth=.9*i,n.strokeStyle=sa,n.beginPath();for(const[S,[D,w]]of[f,m].entries()){const C=S?-1:1;n.moveTo(h?c:c-C*d,h?l-C*d:l),n.lineTo(D,w);for(const T of[-1,1])n.moveTo(D,w),n.lineTo(D+(h?T*2:C*4)*i,w+(h?C*4:T*2)*i)}n.stroke()}if(dc(t.id)&&(n.lineWidth=3*i,n.strokeStyle=r?"#fff2e9":"#fff",n.strokeText(u,c,l)),n.fillText(u,c,l),r){n.lineWidth=1.45*i,n.fillStyle="#fff",n.strokeStyle=br;for(const[S,[D,w]]of t.coords.entries())n.fillStyle=s!=null&&s[4].includes(S)?br:"#fff",n.beginPath(),n.arc(D*e,w*e,2.55*i,0,Math.PI*2),n.fill(),n.stroke();s&&Yg(n,t,e,i,s)}n.restore()}function Kg(n,t,e){let i=!1;for(let r=0,s=n.length-1;r<n.length;s=r++){const a=n[r],o=n[s];a[1]>e!=o[1]>e&&t<(o[0]-a[0])*(e-a[1])/(o[1]-a[1])+a[0]&&(i=!i)}return i}function a1(n,t,e="none",i=1,r=!0,s=!0,a={},o){const c=n.getContext("2d"),l=n.width,u=n.height;if(!l||!u||!c)return null;const{pieces:h,width:f,height:m}=Cc(t),_=Math.min(l/450,u/510),g=30*_;i=xi(Number(i)||1,.25,10);const p=Math.min((l-2*g)/f,(u-2*g)/m)*i,d=Math.max(l*.2,(p*f+2*g-l)/2),M=Math.max(u*.2,(p*m+2*g-u)/2),v={x:xi(a.x||0,-d,d),y:xi(a.y||0,-M,M)},S=(l-f*p)/2+v.x,D=(u-m*p)/2+v.y;c.save(),c.setTransform(1,0,0,1,0,0),c.fillStyle="#fff",c.fillRect(0,0,l,u),s&&Xg(c,l,u,S,D,p,_),c.translate(S,D);const w=Object.values(h),C=["front","back"].includes(e)?e:"front",T=e==="pantBack"?"pantBack":"pantFront",y=t.kind==="pants"?{waist:"elastic",hip:T,thigh:T,knee:T,opening:T,rise:"pantFront",inseam:T,band:"waistband"}:{length:C,shoulder:C,chest:C,hem:C,sleeve:"sleeve",hood:"hood",neck:C,pocket:"pocket",cuff:t.kind==="tee"?"sleeve":"cuff",band:t.kind==="tee"?"neckband":"hem"},x=h[y[o]];for(const A of w){const P=e===A.key||A===x,U=x?A===x?o:null:Xl[A.id],N=r&&P&&U?qg(U,t,A):null;$g(c,A,p,_*xi(i,.55,1.22),P,N)}c.restore();const E=(A,P)=>w.find(U=>Kg(U.cut,(A-S)/p-U.xy[0],(P-D)/p-U.xy[1]));function R(A,P){const U=E(A,P);if(!U)return;const N=(A-S)/p-U.xy[0],F=(P-D)/p-U.xy[1];if(U===h.pantFront||U===h.pantBack){const[,,,B,X,k]=U.coords;if(F>k[1]-7)return"opening";if(Math.abs(F-X[1])<6)return"knee";if(Math.abs(F-B[1])<3)return"thigh";if(Math.abs(F-U.coords[2][1])<3)return"hip";if(F<B[1]&&N>U.coords[2][0]-5&&U===h.pantFront)return"rise";if(F>B[1]+5&&N>U.center[0])return"inseam";if(F<5)return"waist"}if(U===h.neckband&&t.kind==="tee")return"band";if(U===h.sleeve&&t.kind==="tee"&&F>=t.dims.sleeve-4)return"cuff";if(U===h.front||U===h.back){const B=Math.abs(N);if(t.dims.neck&&B<t.dims.neck/2+1&&F<U.coords[1][1]+4)return"neck";const[X,k,$]=U.coords.slice(3,6);if(F<=X[1]+6&&B>=X[0]*.45)return"shoulder";if(F>=$[1]-Math.min(6,($[1]-k[1])*.45))return"hem";if(Math.abs(F-k[1])<=6&&B>=k[0]*.5)return"chest"}return Xl[U.id]}return{shift:v,pick:(A,P)=>{var U;return(U=E(A,P))==null?void 0:U.key},field:R}}const{abs:Zg,min:Pc,max:sf,sqrt:jg,sin:Jg,PI:Qg}=Math,$e=(n,t,e)=>n+(t-n)*e,co=n=>Pc(1,sf(0,n)),of=n=>n-.023*Jg(2*Qg*n);function is(n,t){let e=1;for(;e<n.length-1&&n[e][1]<t;)e++;const i=n[e-1],r=n[e];return $e(i[0],r[0],co((t-i[1])/(r[1]-i[1]||1)))}function $l({pts:n,length:t},e){let i=e*t;for(let r=1;r<n.length;r++){const s=n[r-1],a=n[r],o=Math.hypot(a[0]-s[0],a[1]-s[1]);if(i<=o&&o>0)return[$e(s[0],a[0],i/o),$e(s[1],a[1],i/o)];i-=o}return n.at(-1)}function t_(n,t,e,i){const r=t.torso.length-4;for(const[o,c]of[[e.front,36],[e.back,12]]){const l=o.coords[4][1],u=o.coords[5][1],h=i?2:0,f=n();for(let m=10;m<=(i?r+3:r);m++){const _=m<=r?$e(l,u-h,(m-10)/(r-10)):u-h+h*(m-r)/3,g=is(o.edges[4].pts,_);for(let p=0;p<=24;p++){const d=of(p/24);f(t.torso[m][(c+p)%48],p,g*(2*d-1),_,p===0||p===24,m===r,co((m-10)/3))}}}i||oa(n,t.torso,r,36,e.hem),t.collar.length&&oa(n,t.collar.slice().reverse(),0,24,e.neckband);const{edges:s,coords:a}=e.sleeve;for(const o of t.sleeves){const c=n(),l=o.length-(i?3:4),u=i?2:0;for(let h=0;h<=32;h++){const[f,m]=h<16?$l(s[4],h/16):$l(s[0],(h-16)/16),_=$e(a[3][0],a[2][0],h/32),g=a[2][1];for(let p=0;p<=(i?l+2:l);p++){const d=Pc(1,p/l),M=$e(m,g-u,d)+u*sf(0,p-l)/2;c(o[p][(h+21)%32],h,$e(f,_,d),M,h===0||h===32,p===l||p===0,.47*co((p-1)/4))}}i||oa(n,o,l,21,e.cuff)}}function oa(n,t,e,i,r){const s=t[0].length,a=n(!0);for(let o=e;o<t.length;o++){const c=.5*r.coords[2][1]*(o-e)/(t.length-1-e);for(let l=0;l<=s;l++)a(t[o][(i+l)%s],l,c,r.coords[1][0]*l/s,l===0||l===s,o===e,.55)}}function e_(n,t,e){const i=n(!0);for(let r=0;r<=3;r++)for(let s=0;s<=48;s++)i(t.seat[r][(s+12)%48],s,e.waistband.coords[2][1]*r/6,e.elastic.coords[1][0]*s/48,s%24===0,r===3,.55);for(const[r,s]of t.legs.entries())for(const[a,o]of[[e.pantFront,-1],[e.pantBack,1]]){const c=a.coords,l=n(),u=n();for(let f=3;f<=10;f++){const m=(f-3)/7,_=$e(c[0][1],c[9][1],m),g=$e(c[1][1],c[2][1],m),p=is(a.outer,_),d=is(a.centerSeam,g);for(let M=0;M<=12;M++){const v=2*of(M/24),S=(12+o*M)*(r?1:-1);l(t.seat[f][(48+S)%48],M,$e(p,d,v),$e(_,g,v),M===0||M===12,f===3,.72)}}const h=s.length-1;for(let f=0;f<=h;f++){const m=f<=13?$e(c[3][1],c[4][1],f/13):$e(c[4][1],c[5][1],(f-13)/(h-13)),_=is(a.outer,m),g=is(a.inner,m);for(let p=0;p<=18;p++)u(s[f][(12+o*p+36)%36],p,$e(_,g,p/18),m,p===0||p===18,f===h-1,co(f/5))}}}function n_(n,t){if(!t.dims||!n.torso||!n.kind||n.kind!==t.kind)return null;const{pieces:e}=Cc({kind:t.kind,dims:t.dims,seam:0}),i=new Array(n.rest.length/3);function r(s=!1){function a(o,c,l,u,h,f,m){i[o]={piece:a,column:c,u:l,v:u,side:h,band:f,weight:m,folded:s,next:i[o]}}return a}return t.kind==="pants"?e_(r,n,e):t_(r,n,e,t.kind==="tee"),function(a,o,c){for(let l=i[a];l;l=l.next)for(let u=i[o];u;u=u.next){if(l.piece!==u.piece||Zg(l.column-u.column)>2)continue;const h=l.u-u.u,f=l.v-u.v,m=h*h+f*f;if(m>1e-10&&Number.isFinite(m))return c.length=jg(m),c.warp=f*f/m,c.weight=Pc(l.weight,u.weight),c.seam=l.side&&u.side&&l.column===u.column||l.band&&u.band&&l.column!==u.column,c.folded=l.folded,!0}return!1}}const i_=[1.43,1.57,1.38,1.48,1.73,1.82,1.32],r_=[1.14,1.18,1.12,1.18,1.26,1,1.24];function s_(n,t,e,i,r){const s=4*n.warp*(1-n.warp),o=(t==="bend"?(r_[i]||1)*r:i_[i]||1)**(.5-n.warp);n.compliance=(t==="shear"?o*(.81+.34*s):o)*(n.seam?.72:1)*(n.folded?.85:1);const c=(n.length>e?.009:.038)*(t==="bend"?.63:1);return e*(1+n.weight*c*Math.tanh(.37*(n.length/e-1)/c))}function o_(n,t){const e=Uint32Array.from({length:t},(_,g)=>g),i=Math.max(0,2*t-1),r=new Float64Array(6*i),s=new Int32Array(i),a=new Int32Array(i),o=new Int32Array(i);let c=0;const l=(_,g)=>n[_*6+g]+n[_*6+g+3];function u(_,g,p,d){let M=_,v=g-1;for(;M<v;){const S=l(e[M+v>>>1],d);let D=M,w=v;for(;D<=w;){for(;l(e[D],d)<S;)D++;for(;l(e[w],d)>S;)w--;if(D<=w){const C=e[D];e[D++]=e[w],e[w--]=C}}if(p<=w)v=w;else if(p>=D)M=D;else break}}function h(_,g){const p=c++;if(g-_===1)o[p]=a[p]=e[_];else{a[p]=-1;let d=0,M=-1;for(let S=0;S<3;S++){let D=1/0,w=-1/0;for(let C=_;C<g;C++){const T=l(e[C],S);D=Math.min(D,T),w=Math.max(w,T)}w-D>M&&(d=S,M=w-D)}const v=_+g>>>1;u(_,g,v,d),h(_,v),h(v,g),o[p]=Math.min(o[p+1],o[s[p+1]])}s[p]=c}function f(){!c&&t&&h(0,t);for(let _=c-1;_>=0;_--){const g=_*6,p=a[_];if(p>=0)for(let d=0;d<6;d++)r[g+d]=n[p*6+d];else{const d=g+6,M=s[_+1]*6;for(let v=0;v<3;v++)r[g+v]=Math.min(r[d+v],r[M+v]),r[g+3+v]=Math.max(r[d+3+v],r[M+3+v])}}}function m(_,g,p,d,M=t,v=0){const S=_[g],D=_[g+1],w=_[g+2],C=_[g+3]+v,T=_[g+4]+v,y=_[g+5]+v;for(let x=0;x<c;){const E=6*x;if(o[x]>=M||r[E]>C||r[E+1]>T||r[E+2]>y||r[E+3]+v<S||r[E+4]+v<D||r[E+5]+v<w){x=s[x];continue}const R=a[x++];if(R>=0&&d(p,R)===!1)return!1}return!0}return{refit:f,visit:m}}const{abs:Vt,min:vr,max:Xn,sqrt:a_}=Math;function di(n,t,e,i,r,s=!1){const a=3*e,o=3*i,c=3*r,l=t[a]-t[o],u=t[a+1]-t[o+1],h=t[a+2]-t[o+2],f=t[c]-t[o],m=t[c+1]-t[o+1],_=t[c+2]-t[o+2],g=n[a]-n[o]-l,p=n[a+1]-n[o+1]-u,d=n[a+2]-n[o+2]-h,M=n[c]-n[o]-f,v=n[c+1]-n[o+1]-m,S=n[c+2]-n[o+2]-_,D=u*_-h*m,w=h*f-l*_,C=l*m-u*f,T=p*_-d*m+u*S-h*v,y=d*f-g*_+h*M-l*S,x=g*m-p*f+l*v-u*M,E=p*S-d*v,R=d*M-g*S,A=g*v-p*M,P=Xn(Vt(D),Vt(T),Vt(E)),U=Xn(Vt(w),Vt(y),Vt(R)),N=Xn(Vt(C),Vt(x),Vt(A)),F=Xn(P,U,N);function B(q){if(!(q>0&&q<=1.000000001))return 2;const Z=l+g*q,Q=u+p*q,ht=h+d*q,vt=f+M*q,gt=m+v*q,O=_+S*q,Pt=vt*vt+gt*gt+O*O,At=128*Number.EPSILON*Xn(1,Vt(t[a]),Vt(t[a+1]),Vt(t[a+2]),Vt(l),Vt(u),Vt(h),Vt(f),Vt(m),Vt(_),q*Vt(g),q*Vt(p),q*Vt(d),q*Vt(M),q*Vt(v),q*Vt(S));if(Pt<=At*At)return s||Z*Z+Q*Q+ht*ht<=At*At?vr(1,q):2;const Lt=(Z*vt+Q*gt+ht*O)/Pt;return!s&&(Lt<-1e-8||Lt>1.00000001)?2:(Z-Lt*vt)**2+(Q-Lt*gt)**2+(ht-Lt*O)**2<=(At*(1+Vt(Lt)))**2?vr(1,q):2}const X=Xn(Vt(l),Vt(u),Vt(h),Vt(f),Vt(m),Vt(_),Vt(g),Vt(p),Vt(d),Vt(M),Vt(v),Vt(S)),k=64*Number.EPSILON*X*Xn(X,Vt(t[a]),Vt(t[a+1]),Vt(t[a+2]),Vt(n[a]),Vt(n[a+1]),Vt(n[a+2]));if(F===0||!s&&F<=k){let q=function(Q,ht,vt,gt,O,Pt){const At=gt*gt+O*O+Pt*Pt;return At?B(-(Q*gt+ht*O+vt*Pt)/At):2};if(s)return 2;const Z=vr(q(l,u,h,g,p,d),q(l-f,u-m,h-_,g-M,p-v,d-S));if(F===0||Z<=1)return Z}const $=F===P?E:F===U?R:A,at=F===P?T:F===U?y:x,st=F===P?D:F===U?w:C;if(Vt(st)>Vt($)+Vt(at)+F*1e-10)return 2;if(Vt($)<1e-13*F)return Vt(at)<1e-13*F?2:B(-st/at);const z=at*at-4*$*st,Y=Vt(z)<=Xn(1e-13*F,8*k)*F;if(z<0&&!Y)return 2;const et=-.5*(at+(at<0?-1:1)*a_(Xn(0,z))),H=vr(B(et/$),B(st/et));return Y&&H>1?B(-at/(2*$)):H}function Kl(n,t,e,i,r,s,a){return a?vr(di(n,t,e,r,s),di(n,t,i,r,s),di(n,t,r,e,i),di(n,t,s,e,i)):vr(di(n,t,e,i,r),di(n,t,e,r,s),di(n,t,e,s,i))}const{abs:zt,min:jr,max:_n,sqrt:Jr}=Math;function fi(n,t,e,i,r,s,a,o,c){return n*(r*c-s*o)-t*(i*c-s*a)+e*(i*o-r*a)}function Zl(n,t,e,i,r,s,a,o,c,l,u,h,f,m){let _,g;if(zt(l)>=zt(u)&&zt(l)>=zt(h)){if(l===0)return!1;_=(t*c-e*o)/l,g=(r*e-s*t)/l}else zt(u)>=zt(h)?(_=(e*a-n*c)/u,g=(s*n-i*e)/u):(_=(n*o-t*a)/h,g=(i*t-r*n)/h);if(!(g>=-1e-7&&g<=1.0000001))return!1;if(f){if(!(_<=1e-7&&_>=-1.0000001))return!1;m[0]=1+_,m[1]=-_,m[2]=g-1,m[3]=-g}else{if(!(_>=-1e-7&&_+g<=1.0000001))return!1;m[0]=1,m[1]=_+g-1,m[2]=-_,m[3]=-g}return!0}function c_(n){const t=new Int32Array(4),e=new Float64Array(4),i=new Float64Array(4);function r(a,o,c,l,u,h,f,m,_,g,p){t[0]=c,t[1]=l,t[2]=u,t[3]=h;const d=p/Jr(m*m+_*_+g*g);m*=d,_*=d,g*=d;let M=0,v=0;for(let D=0;D<4;D++){const w=t[D],C=3*w,T=e[D];M+=T*T*o[w],v+=T*(a[C]*m+a[C+1]*_+a[C+2]*g)}if(M<1e-10||v>=f)return!1;let S=0;for(let D=0;D<4;D++)S=_n(S,zt(e[D])*o[t[D]]);S>4*M&&(M=S/4);for(let D=0;D<4;D++){const w=t[D],C=3*w,T=o[w]*e[D]*(f-v)/M;a[C]+=m*T,a[C+1]+=_*T,a[C+2]+=g*T}return!0}function s(a,o,c,l,u,h,f,m,_,g=!1){s.initial=!1;const p=3*l,d=3*u,M=3*h,v=3*f,S=m?M:d,D=m?d:M,w=m?p:d,C=o[p]-o[S],T=o[p+1]-o[S+1],y=o[p+2]-o[S+2],x=o[D]-o[w],E=o[D+1]-o[w+1],R=o[D+2]-o[w+2],A=o[v]-o[S],P=o[v+1]-o[S+1],U=o[v+2]-o[S+2],N=a[p]-a[S]-C,F=a[p+1]-a[S+1]-T,B=a[p+2]-a[S+2]-y,X=a[D]-a[w]-x,k=a[D+1]-a[w+1]-E,$=a[D+2]-a[w+2]-R,at=a[v]-a[S]-A,st=a[v+1]-a[S+1]-P,z=a[v+2]-a[S+2]-U,Y=fi(C,T,y,x,E,R,A,P,U),et=fi(N,F,B,x,E,R,A,P,U)+fi(C,T,y,X,k,$,A,P,U)+fi(C,T,y,x,E,R,at,st,z),H=fi(N,F,B,X,k,$,A,P,U)+fi(N,F,B,x,E,R,at,st,z)+fi(C,T,y,X,k,$,at,st,z),q=fi(N,F,B,X,k,$,at,st,z),Z=_n(zt(C),zt(T),zt(y),zt(x),zt(E),zt(R),zt(A),zt(P),zt(U),zt(N),zt(F),zt(B),zt(X),zt(k),zt($),zt(at),zt(st),zt(z),1e-8),Q=_n(Z,zt(o[p]),zt(o[p+1]),zt(o[p+2]),zt(a[p]),zt(a[p+1]),zt(a[p+2])),ht=_n(1e-17,96*Number.EPSILON*Q*Z*Z);if(zt(Y)>zt(et)+zt(H)+zt(q)+ht)return!1;if((g||n)&&zt(Y)<=ht){const dt=E*U-R*P,Et=R*A-x*U,W=x*P-E*A;if(zt(Y)<=_n(zt(dt),zt(Et),zt(W))*32*Number.EPSILON*Q&&(s.initial=Zl(C,T,y,x,E,R,A,P,U,dt,Et,W,m,e)),s.initial&&n){const L=n(o,l,u,h,f,dt,Et,W,m),b=zt(et)>ht?et:zt(H)>ht?H:q;if(L*b<0){if(g)return 0;if(r(a,c,l,u,h,f,_,dt,Et,W,L))return!0}}}let vt=2;if(_n(zt(Y),zt(et),zt(H),zt(q))<=ht&&(vt=Kl(a,o,l,u,h,f,m),!(Y||et||H||q)&&vt>1))return!1;let gt=1;i[0]=0;const O=H*H-3*q*et;if(q===0){if(H!==0){const dt=-et/(2*H);dt>0&&dt<1&&(i[gt++]=dt)}}else if(O>0){const dt=-H-(H<0?-1:1)*Jr(O),Et=dt/(3*q),W=et/dt;jr(Et,W)>0&&jr(Et,W)<1&&(i[gt++]=jr(Et,W)),_n(Et,W)>0&&_n(Et,W)<1&&(i[gt++]=_n(Et,W))}i[gt++]=1;let Pt=Y;for(let dt=1;dt<gt;dt++){let Et=i[dt-1],W=i[dt];const L=Pt;if(Pt=((q*W+H)*W+et)*W+Y,zt(Pt)<=16*Number.EPSILON*(((zt(q)*W+zt(H))*W+zt(et))*W+zt(Y))&&(Pt=0),L===0)continue;const b=L>0&&Pt>0||L<0&&Pt<0;if(b&&(dt===gt-1||zt(Pt)>ht||_n(zt(Y),zt(et),zt(H),zt(q))<=ht))continue;let V=L,J=b?0:Pt;for(let G=0;J!==0&&G<(g?36:25);G++){const bt=(Et+W)*.5,ot=((q*bt+H)*bt+et)*bt+Y;if(ot===0){Et=W=bt;break}ot>0==L>0?(Et=bt,V=ot):(W=bt,J=ot)}const rt=Et+(W-Et)*(V/(V-J));if(!(rt>0&&rt<=1))continue;if(rt>=vt)break;const it=C+rt*N,St=T+rt*F,pt=y+rt*B,Mt=x+rt*X,nt=E+rt*k,K=R+rt*$,lt=A+rt*at,xt=P+rt*st,yt=U+rt*z;let ct=nt*yt-K*xt,Tt=K*lt-Mt*yt,wt=Mt*xt-nt*lt;const Nt=ct*ct+Tt*Tt+wt*wt;if(!Nt){m&&(vt=jr(vt,Kl(a,o,l,u,h,f,!0)));continue}if(!(b&&zt(it*ct+St*Tt+pt*wt)>jr(1e-8,32*Number.EPSILON*Q)*Jr(Nt))&&Zl(it,St,pt,Mt,nt,K,lt,xt,yt,ct,Tt,wt,m,e)&&!(m&&Nt<1e-18*(Mt*Mt+nt*nt+K*K)*(lt*lt+xt*xt+yt*yt)&&_n(zt(St*K-pt*nt),zt(pt*Mt-it*K),zt(it*nt-St*Mt))>1.000001*Jr(Nt)+128*Number.EPSILON*Q*Jr(Mt*Mt+nt*nt+K*K))){if(g)return rt;if(r(a,c,l,u,h,f,_,ct,Tt,wt,L<0?-1:1))return!0}}if(vt>1)return!1;if(g)return vt;const At=vt*.975;let Lt=!1;for(const dt of[l,u,h,f])if(c[dt])for(let Et=3*dt;Et<3*dt+3;Et++)a[Et]!==o[Et]&&(Lt=!0),a[Et]=o[Et]+(a[Et]-o[Et])*At;return Lt}return s}const{min:af,max:jl,abs:aa}=Math;function l_(n,t){const e=new Int32Array(t).fill(-1),i=new Int32Array(n.length);for(let r=0;r<n.length;r++){const s=n[r];i[r]=e[s],e[s]=r}return function(s,a,o,c,l,u,h,f,m){let _=0,g=0;const p=1e-9*jl(aa(u),aa(h),aa(f));for(let d=0;d<=+m;d++){const M=d?c:a,v=d?l:o,S=3*M;for(let D=e[M];D!==-1;D=i[D]){const w=D%3,C=n[D+(w===2?-2:1)],T=n[D+(w===0?2:-1)];if(!(m&&C!==v&&T!==v))for(let y=0;y<(m?1:2);y++){const x=3*(y||m&&C===v?T:C),E=((s[x]-s[S])*u+(s[x+1]-s[S+1])*h+(s[x+2]-s[S+2])*f)*(d?-1:1);_=af(_,E),g=jl(g,E)}}}return+(g>p)-+(_<-p)}}function u_(n,t,e,i,r){const s=3*e,a=3*i,o=3*r,c=t[a]-t[s],l=t[a+1]-t[s+1],u=t[a+2]-t[s+2],h=t[o]-t[s],f=t[o+1]-t[s+1],m=t[o+2]-t[s+2],_=l*m-u*f,g=u*h-c*m,p=c*f-l*h,d=n[a]-n[s],M=n[a+1]-n[s+1],v=n[a+2]-n[s+2],S=n[o]-n[s],D=n[o+1]-n[s+1],w=n[o+2]-n[s+2],C=_*(l*w-u*D+M*m-v*f)+g*(u*S-c*w+v*h-d*m)+p*(c*D-l*S+d*f-M*h),T=_*(M*w-v*D)+g*(v*S-d*w)+p*(d*D-M*S);return C>0&&T>0?2:di(n,t,e,i,r,!0)}function f_(n){const t=n.length,e=new Int32Array(t),i=new Float64Array(t),r=new Float64Array(4*t);function s(u){for(;e[u]!==u;)e[u]=e[e[u]],u=e[u];return u}function a(){e.fill(-1)}function o(u){return e[u]<0&&(e[u]=u,i[u]=1),s(u)}function c(u,h,f,m,_){const g=o(u),p=o(h),d=o(f),M=o(m);e[p]=e[d]=e[M]=g,i[g]=af(_,i[g],i[p],i[d],i[M])}function l(u,h,f){r.fill(0);for(let m=0;m<t;m++)if(e[m]>=0){const _=s(m)*4,g=3*m;if(n[m]){if(r[_+3]>=0){const p=1/n[m];for(let d=0;d<3;d++)r[_+d]+=(u[g+d]-h[g+d])*p;r[_+3]+=p}}else{for(let p=0;p<3;p++)r[_+p]=u[g+p]-h[g+p];r[_+3]=-1}}for(let m=0;m<t;m++)if(e[m]>=0&&n[m]){const _=s(m),g=4*_,p=3*m,d=f>=5?0:i[_]*.93,M=r[g+3]<0?1:f>=7?0:1/r[g+3];for(let v=0;v<3;v++){const S=u[p+v]-h[p+v];u[p+v]=h[p+v]+d*S+(1-d)*r[g+v]*M}}}return{clear:a,limit:c,apply:l}}const{min:Le,max:me,sqrt:ca,abs:Ws}=Math;function pc(n,t){if(n[2]!=="seam")return!1;const e=3*n[0],i=3*n[1];return(n[3]??(t?Math.hypot(t[e]-t[i],t[e+1]-t[i+1],t[e+2]-t[i+2]):1/0))<1e-5}function h_(n,t){var e,i,r;if(((e=n.tri)==null?void 0:e.length)!==((i=t.tri)==null?void 0:i.length))return!1;if(!((r=n.tri)!=null&&r.length))return!0;if(n.tri!==t.tri){for(let s=0;s<n.tri.length;s++)if(n.tri[s]!==t.tri[s])return!1}if(n.links.length!==t.links.length)return!1;for(let s=0;s<n.links.length;s++){const a=n.links[s],o=t.links[s];if(!(a[2]!=="seam"&&o[2]!=="seam")&&(pc(a,n.rest)!==pc(o,t.rest)||a[0]!==o[0]||a[1]!==o[1]))return!1}return!0}function d_(n,t){const e=n.tri;if(e.length%3)throw new RangeError("Incomplete triangle");const i=[],r=[],s=[],a=new Set,o=Int32Array.from({length:t},(h,f)=>f);function c(h){for(;o[h]!==h;)o[h]=o[o[h]],h=o[h];return h}for(const h of n.links)pc(h,n.rest)&&(o[c(h[0])]=c(h[1]));for(let h=0;h<t;h++)o[h]=c(h);const l=new Uint8Array(t),u=[];for(let h=0;h<e.length;){const f=h;if(h+5<e.length){let g=0;for(let p=3;p<6;p++)g+=+(e[h+p]===e[h]||e[h+p]===e[h+1]||e[h+p]===e[h+2]);g===2&&(h+=3)}h+=3;const m=r.length,_=s.length;for(let g=f;g<h;g+=3)for(let p=0;p<3;p++){const d=e[g+p],M=e[g+(p+1)%3];if(!(Number.isInteger(d)&&d>=0&&d<t))throw new RangeError("Invalid triangle index");l[d]||(l[d]=1,r.push(d));const v=Le(d,M)*t+me(d,M);a.has(v)||(a.add(v),s.push(d,M)),i.push(d)}u.push(f,h,m,r.length,_,s.length)}for(let h=0;h<t;h++)l[h]||(u.push(e.length,e.length,r.length,r.length+1,s.length,s.length),r.push(h));return{faces:Int32Array.from(i),points:Int32Array.from(r),edges:Int32Array.from(s),tiles:Int32Array.from(u),group:o}}function Xs(n){let t=new Int32Array(n),e=0;return{clear(){e=0},add(i,r,s,a){if(e+4>t.length){const o=new Int32Array(t.length*2);o.set(t),t=o}t[e++]=i,t[e++]=r,t[e++]=s,t[e++]=a},get size(){return e},get ids(){return t}}}function p_(n,t){const{tiles:e,points:i,edges:r,faces:s,group:a}=d_(n,t),o=new Float64Array(6*t),c=new Float64Array(3*r.length),l=new Float64Array(e.length),u=o_(l,e.length/6),h=[Xs(4*t),Xs(16*t)],f=[Xs(2*t),Xs(8*t)],m=new Uint8Array(t),_=new Uint8Array(e.length/6),g=o.slice();let p,d,M=!1,v=!1,S=0;function D(T,y){for(let x=e[T+2];x<e[T+3];x++){const E=i[x],R=6*E,A=a[E],P=o[R]-S,U=o[R+1]-S,N=o[R+2]-S,F=o[R+3]+S,B=o[R+4]+S,X=o[R+5]+S;for(let k=e[y];k<e[y+1];k+=3){const $=s[k],at=s[k+1],st=s[k+2];if(A===a[$]||A===a[at]||A===a[st])continue;const z=6*$,Y=6*at,et=6*st;F<Le(o[z],o[Y],o[et])||P>me(o[z+3],o[Y+3],o[et+3])||B<Le(o[z+1],o[Y+1],o[et+1])||U>me(o[z+4],o[Y+4],o[et+4])||X<Le(o[z+2],o[Y+2],o[et+2])||N>me(o[z+5],o[Y+5],o[et+5])||p.add(E,$,at,st)}}}function w(T,y){if(M&&T<y&&_[y])return;const x=T*6,E=y*6;D(x,E),x!==E&&D(E,x);for(let R=e[x+4];R<e[x+5];R+=2){const A=r[R],P=r[R+1],U=3*R,N=a[A],F=a[P],B=c[U]-S,X=c[U+1]-S,k=c[U+2]-S,$=c[U+3]+S,at=c[U+4]+S,st=c[U+5]+S;for(let z=e[E+4];z<(x===E?R:e[E+5]);z+=2){const Y=3*z;if(c[Y]>$||c[Y+3]<B||c[Y+1]>at||c[Y+4]<X||c[Y+2]>st||c[Y+5]<k)continue;const et=r[z],H=r[z+1];N===a[et]||N===a[H]||F===a[et]||F===a[H]||d.add(A,P,et,H)}}}function C(T,y,x){const E=(S-x)*.5;if(M){let A=0;for(;A<T.length;A++){const P=A+A-A%3,U=Le(T[A],y[A]),N=me(T[A],y[A]);if(U<o[P]-E||N>o[P+3]+E||!m[A/3|0]&&(U<g[P]-E||N>g[P+3]+E))break}if(A===T.length)return!1}if(M=!1,v){let A=0;for(let P=0;P<t;P++){const U=P*3,N=U*2;let F=0;for(;F<3&&!(me(T[U+F],y[U+F])>g[N+F+3]+E||Le(T[U+F],y[U+F])<g[N+F]-E);F++);if(m[P]=+(F<3),A+=m[P],A>.21*t)break}if(!A)return!1;M=A<=.21*t}v=!0,M||(S=x+.26);const R=M?f:h;p=R[0],d=R[1],p.clear(),d.clear();for(let A=0;A<T.length;A++){const P=A+A-A%3;o[P]=Le(T[A],y[A]),o[P+3]=me(T[A],y[A])}M||g.set(o);for(let A=0;A<r.length;A+=2){const P=6*r[A],U=6*r[A+1],N=3*A;for(let F=0;F<3;F++)c[N+F]=Le(o[P+F],o[U+F]),c[N+F+3]=me(o[P+3+F],o[U+3+F])}for(let A=0;A<e.length;A+=6){const P=e[A],U=e[A+1];if(M){let N=P===U?m[i[e[A+2]]]:0;for(let F=P;F<U;F++)N|=m[s[F]];_[A/6]=N}for(let N=0;N<3;N++){let F=1/0,B=-1/0;for(let X=P;X<U;X++){const k=6*s[X]+N;F=Le(F,o[k]),B=me(B,o[k+3])}if(P===U){const X=6*i[e[A+2]]+N;F=o[X],B=o[X+3]}l[A+N]=F,l[A+3+N]=B}}u.refit();for(let A=0;A<e.length;A+=6)(!M||_[A/6])&&u.visit(l,A,A/6,w,M?_.length:A/6+1,S);return!0}return{update:C,base:h,extra:f,moved:m,get partial(){return M}}}function cf(){return{candidatePairs:0,faceContacts:0,edgeContacts:0,swept:0,refits:0,limited:0,rejected:0}}function Jl(n,t){const e=p_(n,t.length),i=c_(l_(n.tri,t.length)),r=cf(),s=[new Uint8Array(t.length),new Uint8Array(t.length)],a=f_(t);let o=s[0];function c(){r.candidatePairs=r.faceContacts=r.edgeContacts=r.swept=r.refits=r.limited=r.rejected=0}let l=0;function u(f,m,_,g,p,d,M,v,S,D){const w=p*3,C=d*3,T=M*3,y=v*3,x=S?w:T;let E=!0;for(let R=0;R<3;R++){const A=S?Le(f[w+R],f[C+R],m[w+R],m[C+R]):Le(f[w+R],m[w+R]),P=S?me(f[w+R],f[C+R],m[w+R],m[C+R]):me(f[w+R],m[w+R]),U=S?Le(f[T+R],f[y+R],m[T+R],m[y+R]):Le(f[C+R],f[T+R],f[y+R],m[C+R],m[T+R],m[y+R]),N=S?me(f[T+R],f[y+R],m[T+R],m[y+R]):me(f[C+R],f[T+R],f[y+R],m[C+R],m[T+R],m[y+R]);if(A>N+g||U>P+g)return;(A>N||U>P)&&(E=!1)}if(D){if(!E)return;const R=i(f,m,t,p,d,M,v,S,g,!0);if(R===!1||!(t[p]||t[d]||t[M]||t[v]))return;a.limit(p,d,M,v,R),l=me(l,g),r.limited++}else if(E&&i(f,m,t,p,d,M,v,S,g))r.swept++,l=me(l,g);else{const R=f[C]-f[x],A=f[C+1]-f[x+1],P=f[C+2]-f[x+2],U=f[y]-f[T],N=f[y+1]-f[T+1],F=f[y+2]-f[T+2],B=f[w]-f[T],X=f[w+1]-f[T+1],k=f[w+2]-f[T+2],$=R*R+A*A+P*P,at=U*U+N*N+F*F,st=R*U+A*N+P*F,z=B*R+X*A+k*P,Y=B*U+X*N+k*F,et=$*at-st*st;let H,q,Z,Q;if(S){if(Le($,at)<1e-12)return;let V=et>1e-12?Le(1,me(0,(st*Y-at*z)/et)):0;const J=Le(1,me(0,(Y+V*st)/at));V=Le(1,me(0,(st*J-z)/$)),H=1-V,q=V,Z=J-1,Q=-J}else if(et<1e-12||(q=(Y*st-at*z)/et,Q=(z*st-$*Y)/et,H=1,Z=-1-q-Q,me(q,Z,Q)>1e-6))return;let ht=f[w]*H+f[C]*q+f[T]*Z+f[y]*Q,vt=f[w+1]*H+f[C+1]*q+f[T+1]*Z+f[y+1]*Q,gt=f[w+2]*H+f[C+2]*q+f[T+2]*Z+f[y+2]*Q;const O=ht*ht+vt*vt+gt*gt;if(O>=g*g)return;const Pt=ca(O);if(Pt<1e-8){ht=m[w]*H+m[C]*q+m[T]*Z+m[y]*Q,vt=m[w+1]*H+m[C+1]*q+m[T+1]*Z+m[y+1]*Q,gt=m[w+2]*H+m[C+2]*q+m[T+2]*Z+m[y+2]*Q;let V=ca(ht*ht+vt*vt+gt*gt);if(V<1e-8&&(ht=A*F-P*N,vt=P*U-R*F,gt=R*N-A*U,V=ca(ht*ht+vt*vt+gt*gt),V<1e-8))return;ht/=V,vt/=V,gt/=V}else ht/=Pt,vt/=Pt,gt/=Pt;const At=H*H*t[p]+q*q*t[d]+Z*Z*t[M]+Q*Q*t[v];if(At<1e-9)return;const Lt=me(At,.25*me(Ws(H)*t[p],Ws(q)*t[d],Ws(Z)*t[M],Ws(Q)*t[v])),dt=(g-Pt)/Lt,Et=dt*H*t[p],W=dt*q*t[d],L=dt*Z*t[M],b=dt*Q*t[v];f[w]+=ht*Et,f[w+1]+=vt*Et,f[w+2]+=gt*Et,f[C]+=ht*W,f[C+1]+=vt*W,f[C+2]+=gt*W,f[T]+=ht*L,f[T+1]+=vt*L,f[T+2]+=gt*L,f[y]+=ht*b,f[y+1]+=vt*b,f[y+2]+=gt*b,l=me(l,g-Pt)}o[p]=o[d]=o[M]=o[v]=1,_[p]=_[d]=_[M]=_[v]=1,S?r.edgeContacts++:r.faceContacts++}function h(f,m,_,g,p){let d=0;for(let M=0;M<18;M++){e.update(f,m,g)&&r.refits++;const{base:v,extra:S,moved:D,partial:w}=e;r.candidatePairs=(v[0].size+v[1].size+(w?S[0].size+S[1].size:0))/4;const C=M>=2?M:0,T=s[1-M%2];o=s[M%2],o.fill(0),a.clear(),l=0;for(let E=0;E<2;E++)for(let R=0;R<=+w;R++){const A=(R?S:v)[E],P=A.ids;for(let U=0;U<A.size;U+=4){const N=P[U],F=P[U+1],B=P[U+2],X=P[U+3];M&&!(T[N]|T[F]|T[B]|T[X])||w&&R!==(D[N]|D[F]|D[B]|D[X])||u(f,m,_,g,N,F,B,X,!!E,C)}}const y=n.tri;let x=!1;for(let E=0;E<y.length;E+=3){const R=y[E],A=y[E+1],P=y[E+2];if(M&&!(T[R]|T[A]|T[P]|o[R]|o[A]|o[P])||!(t[R]||t[A]||t[P]))continue;const U=u_(f,m,R,A,P);U>1||(a.limit(R,A,P,P,U),o[R]=o[A]=o[P]=1,_[R]=_[A]=_[P]=1,r.limited++,x=!0,l=me(l,g))}if(!l)return d;(C||x)&&a.apply(f,m,M),p&&p(o),d=me(d,l)}return r.rejected++,f.set(m),!1}return{solve:h,stats:r,reset:c}}const{min:pi,max:Wi,sqrt:cn,exp:la,imul:ua,floor:ki}=Math,fa=(n,t,e)=>pi(e,Wi(t,n)),m_=981,ha={stretch:0,shear:1,bend:2,seam:3},Ql=[[.036,.49,3.7,545,10,.27,.54],[.112,1.3,12.9,434,8.1,.18,.43],[.057,.69,6.1,471,12,.38,.64],[.083,1.02,8.7,402,9.2,.31,.55],[.165,1.49,15.6,368,8.5,.24,.32],[.195,1.63,12.5,337,10.6,.34,.52],[.041,.73,6.4,490,9.7,.3,.41]];function tu(n,t){if(!Number.isInteger(t)||t<1||n.rest.length!==3*t||n.pins&&n.pins.length!==t||n.regions&&n.regions.length!==t)throw new RangeError("Cloth vertex layout changed. Rebuild the solver.");for(let e=0;e<3*t;e++)if(!Number.isFinite(n.rest[e]))throw new RangeError("Invalid fit coordinate")}function eu(n){return{start:new Uint32Array(n),end:new Uint32Array(n),compliance:new Float32Array(n),lambda:new Float32Array(n),current:new Float32Array(n),goal:new Float32Array(n)}}function da(n,t,e){const i=n[t]-n[e],r=n[t+1]-n[e+1],s=n[t+2]-n[e+2];return cn(i*i+r*r+s*s)}function pa(n,t,e,i,r){const{start:s,end:a,current:o,compliance:c,lambda:l}=e,u=r?-1:1,h=r?-1:s.length;for(let f=r?s.length-1:0;f!==h;f+=u){const m=s[f],_=a[f],g=n[_]-n[m],p=n[_+1]-n[m+1],d=n[_+2]-n[m+2],M=cn(g*g+p*p+d*d);if(M<1e-7)continue;const v=t[m/3],S=t[_/3],D=c[f]*i,w=(M-o[f]-D*l[f])/(v+S+D);l[f]+=w;const C=v*w/M,T=S*w/M;n[m]+=C*g,n[m+1]+=C*p,n[m+2]+=C*d,n[_]-=T*g,n[_+1]-=T*p,n[_+2]-=T*d}}function g_(n){const t=1<<Math.ceil(Math.log2(Wi(128,4*n))),e=t-1,i=new Int32Array(t),r=new Int32Array(n),s=(a,o,c)=>(ua(a,73856093)^ua(o,19349663)^ua(c,83492791))&e;return function(o,c,l,u,h){i.fill(-1);const f=.5/h,m=h*h;for(let _=0,g=0;_<n;_++,g+=3){const p=o[g],d=o[g+1],M=o[g+2],v=l[_],S=ki(p*f-.5),D=ki(d*f-.5),w=ki(M*f-.5);for(let T=0;T<8;T++){const y=s(S+(T&1),D+(T>>1&1),w+(T>>2));for(let x=i[y];x!==-1;x=r[x]){if(l[x]===v)continue;const E=3*x,R=c[_]+c[x];if(R<1e-7)continue;let A=o[E]-o[g],P=o[E+1]-o[g+1],U=o[E+2]-o[g+2];const N=A*A+P*P+U*U;if(N>=m)continue;const F=u[E]-u[g],B=u[E+1]-u[g+1],X=u[E+2]-u[g+2],k=F*F+B*B+X*X;if(k<=m*4)continue;let $=cn(N);$<1e-5&&(A=F,P=B,U=X,$=cn(k));const at=.86*(h-cn(N))/(R*$),st=c[_]*at,z=c[x]*at;o[g]-=st*A,o[g+1]-=st*P,o[g+2]-=st*U,o[E]+=z*A,o[E+1]+=z*P,o[E+2]+=z*U}}const C=s(ki(o[g]*f),ki(o[g+1]*f),ki(o[g+2]*f));r[_]=i[C],i[C]=_}}}function c1(n,t,e={}){var et;const i=n.rest.length/3;tu(n,i);const r=new Float32Array(n.rest),s=new Float32Array(3*i),a=new Float32Array(3*i),o=new Float32Array(3*i),c=r.slice(),l=r.slice(),u=new Float32Array(i),h=new Float32Array(i),f=new Int8Array(i),m=new Uint8Array(i),_=g_(i),g=r.slice(),p=cf();let d=(et=n.tri)!=null&&et.length?Jl(n,u):null,M=eu(n.links.length),v=!1;const S=c.slice();let D=M.current.slice(),w=0,C=0,T=0,y=0,x=!1,E=-1,R=[],A=[0,0,0];function P(H,q){var V,J;const Z=Ql[e.mat]||Ql[0],Q=fa(Number(e.weight)||360,125,600)/360,[ht,vt,gt,O,Pt,At,Lt]=Z,dt=vs(e),Et=[ht*Q,vt*Q,gt*Q*dt.compliance,.0018];T=Lt+.14*(Q-1)+dt.skin,w=Pt/cn(Q),C=At,y=O/cn(Q),l.set(H.rest),v=!1;for(let rt=0;rt<i;rt++){const it=fa(((V=H.pins)==null?void 0:V[rt])||0,0,1);u[rt]=1-it,h[rt]=3100*it/Wi(1e-4,1-it),f[rt]=((J=H.regions)==null?void 0:J[rt])??0,f[rt]!==f[0]&&(v=!0)}const W=M.start.length!==H.links.length;W&&(M=eu(H.links.length),D=M.current.slice());const L=n_(H,e),b={};for(let rt=0;rt<H.links.length;rt++){const it=H.links[rt],St=it[0],pt=it[1],Mt=ha[it[2]];if(!(St>=0&&St<i&&pt>=0&&pt<i&&Number.isInteger(St)&&Number.isInteger(pt)&&Number.isInteger(Mt)))throw new RangeError("Invalid cloth link");const nt=St*3,K=pt*3;let lt=it[3]??da(l,nt,K);if(!Number.isFinite(lt)||lt<0)throw new RangeError("Invalid rest length");let xt=Et[Mt];if(L&&it[3]==null&&Mt!==ha.seam&&lt>1e-5&&L(St,pt,b))lt=s_(b,it[2],lt,e.mat,dt.grain),xt*=b.compliance;else if(Mt===ha.bend&&dt.grain!==1&&lt>1e-5){const yt=pi(1,((l[nt+1]-l[K+1])/lt)**2);xt*=dt.grain**(.5-yt)}q?M.current[rt]=lt:(W||M.start[rt]!==nt||M.end[rt]!==K)&&(M.current[rt]=da(c,nt,K)),M.start[rt]=nt,M.end[rt]=K,M.goal[rt]=lt,M.compliance[rt]=xt}x=!q}function U(H,q=t,Z=e){var ht;tu(H,i);let Q=0;for(const vt of["chest","waist","hip"]){const gt=(q==null?void 0:q[vt])-(t==null?void 0:t[vt]);Number.isFinite(gt)&&(Q=Wi(Q,Math.abs(gt)))}if(t=q,e=Z,P(H,!1),h_(n,H)||(d=(ht=H.tri)!=null&&ht.length?Jl(H,u):null),n=H,Q>3){const vt=pi(.65,3/Q);for(let gt=0;gt<r.length;gt++)r[gt]=l[gt]+(r[gt]-c[gt])*vt,s[gt]*=vt;c.set(l),M.current.set(M.goal),x=!1,$(),d&&(d.reset(),d.solve(r,l,m,T*.3,$)===!1&&(s.fill(0),$()))}E>=0&&(R=N(E))}function N(H){const q=[];for(let Z=0;Z<i;Z++){if(!u[Z]||f[Z]!==f[H])continue;const Q=da(l,3*Z,3*H)/10;Q<1&&q.push(3*Z,u[Z]*(1-Q*Q)**2)}return q}function F(H,q){if(q==null){E=-1,R=[];return}if(!(Number.isInteger(H)&&H>=0&&H<i))throw new RangeError("Invalid grab point");!Number.isFinite(q[0])||!Number.isFinite(q[1])||!Number.isFinite(q[2])||(H!==E&&(R=N(H)),E=H,A[0]=q[0],A[1]=q[1],A[2]=q[2])}function B(H){const q=3*E;let Z=A[0]-c[q],Q=A[1]-c[q+1],ht=A[2]-c[q+2];const vt=pi(1,15/(cn(Z*Z+Q*Q+ht*ht)||1));Z=c[q]+vt*Z-r[q],Q=c[q+1]+vt*Q-r[q+1],ht=c[q+2]+vt*ht-r[q+2];const gt=pi(1-la(-47*H),130*H/(cn(Z*Z+Q*Q+ht*ht)||1));for(let O=0;O<R.length;O+=2){const Pt=R[O],At=R[O+1]*gt;r[Pt]+=At*Z,r[Pt+1]+=At*Q,r[Pt+2]+=At*ht}}const X=new Float32Array(3);function k(H,q,Z,Q,ht){return X[0]=H,X[1]=q,X[2]=Z,t.project(X,0,Q,ht)}function $(H){if(t!=null&&t.project)for(let q=0,Z=0;q<i;q++,Z+=3){if(H&&!H[q])continue;const Q=r[Z],ht=r[Z+1],vt=r[Z+2],gt=f[q],O=t.shoulder?fa((ht+11)*.25,0,1):0;if(!O){t.project(r,Z,gt,T)&&(m[q]=1);continue}const Pt=O*(gt===2?.9:.74),At=T+O*(gt===2?.83:.75);r[Z+1]=ht-Pt;const Lt=t.project(r,Z,gt,At);if(r[Z+1]=ht,!Lt||(m[q]=1,ht>3))continue;const dt=r[Z]-Q,Et=r[Z+2]-vt,W=ht-Pt;let L=0,b=pi(3.5-W,cn(dt*dt+Et*Et)),V=dt*dt+Et*Et,J=r[Z],rt=ht,it=r[Z+2];const St=.61803398875;let pt=b*(1-St),Mt=b*St;k(Q,W+pt,vt,gt,At);let nt=(X[0]-Q)**2+pt*pt+(X[2]-vt)**2;nt<V&&(V=nt,J=X[0],rt=ht+pt,it=X[2]),k(Q,W+Mt,vt,gt,At);let K=(X[0]-Q)**2+Mt*Mt+(X[2]-vt)**2;K<V&&(V=K,J=X[0],rt=ht+Mt,it=X[2]);for(let lt=0;lt<22&&b-L>14e-5;lt++){const xt=nt<K;xt?(b=Mt,Mt=pt,K=nt,pt=b-St*(b-L)):(L=pt,pt=Mt,nt=K,Mt=L+St*(b-L));const yt=xt?pt:Mt;k(Q,W+yt,vt,gt,At);const ct=(X[0]-Q)**2+yt*yt+(X[2]-vt)**2;ct<V&&(V=ct,J=X[0],rt=ht+yt,it=X[2]),xt?nt=ct:K=ct}r[Z]=J,r[Z+1]=rt,r[Z+2]=it}}function at(H){const q=1-la(-26*H);let Z=0;for(let Q=0,ht=0;Q<i;Q++,ht+=3){const vt=l[ht]-c[ht],gt=l[ht+1]-c[ht+1],O=l[ht+2]-c[ht+2],Pt=vt*vt+gt*gt+O*O;Z=Wi(Z,Pt);const At=1-.31*u[Q]/(1+Pt/80),Lt=Pt<1e-7?1:q;r[ht]+=At*Lt*vt,r[ht+1]+=At*Lt*gt,r[ht+2]+=At*Lt*O,c[ht]+=Lt*vt,c[ht+1]+=Lt*gt,c[ht+2]+=Lt*O}for(let Q=0;Q<M.current.length;Q++){const ht=M.goal[Q]-M.current[Q];Z=Wi(Z,ht*ht),M.current[Q]+=ht*q}Z<1e-6&&(c.set(l),M.current.set(M.goal),x=!1)}function st(H,q=!1){d&&g.set(r);const Z=x&&d;Z&&(S.set(c),D.set(M.current)),x&&at(H),o.set(r);const Q=H*H,ht=la(-w*H),vt=1/(3600*Q);for(let gt=0,O=0;gt<i;gt++,O+=3){if(!u[gt]){r[O]=c[O],r[O+1]=c[O+1],r[O+2]=c[O+2];continue}const Pt=1/(1+Q*(h[gt]+y)),At=1/(1+Q*(h[gt]+.38*y));r[O]=c[O]+(r[O]-c[O]+s[O]*H*ht)*At,r[O+1]=c[O+1]+(r[O+1]-c[O+1]+s[O+1]*H*ht-m_*Q)*Pt,r[O+2]=c[O+2]+(r[O+2]-c[O+2]+s[O+2]*H*ht)*At}if(m.fill(0),M.lambda.fill(0),E>=0&&B(H),pa(r,u,M,vt,!1),pa(r,u,M,vt,!0),$(),v&&_(r,u,f,c,2*T),pa(r,u,M,vt,!1),$(),d&&d.solve(r,g,m,T*.3,$)===!1){if(Z&&(c.set(S),M.current.set(D),x=!0),!q)st(H*.5,!0),st(H*.5,!0);else for(let gt=0;gt<s.length;gt++)m[gt/3|0]&&(s[gt]*=.25);return}for(let gt=0,O=0;gt<i;gt++,O+=3){const Pt=r[O]-o[O],At=r[O+1]-o[O+1],Lt=r[O+2]-o[O+2],dt=cn(Pt*Pt+At*At+Lt*Lt),Et=u[gt]?(m[gt]?1-C:1)*pi(1/H,175/(dt||1)):0;s[O]=Pt*Et,s[O+1]=At*Et,s[O+2]=Lt*Et}}let z=.5;function Y(H=1/60){if(!Number.isFinite(H)||H<=0)return 0;d==null||d.reset(),z+=pi(2,H*60);const q=ki(z);if(z-=q,!q)return 0;a.set(r);for(let Q=0;Q<q;Q++)st(1/60);let Z=0;for(let Q=0;Q<r.length;Q+=3){const ht=r[Q]-a[Q],vt=r[Q+1]-a[Q+1],gt=r[Q+2]-a[Q+2];Z=Wi(Z,ht*ht+vt*vt+gt*gt)}return cn(Z)}return P(n,!0),$(),{positions:r,step:Y,retarget:U,grab:F,get contactStats(){return(d==null?void 0:d.stats)??p}}}const{min:vn,max:Mi,sin:__,cos:nu,PI:iu,floor:v_,sqrt:ma,abs:ru}=Math;function x_(){const i=new Float32Array(1395),r=new Uint8Array(1395),s=new Int32Array(3*1395).fill(-1),a=[],o=[];let c=1395;function l(T,y,x){s[x]=c++,a.push(T),o.push(y)}for(let T=0;T<31;T++)for(let y=0;y<45;y++){const x=T*45+y;y+1<45&&l(x,x+1,x*3),T+1<31&&l(x,x+45,x*3+1),y+1<45&&T+1<31&&l(x+1,x+45,x*3+2)}const u=new Float32Array(c-1395),h=new Float32Array(1395*2),f=new Float32Array(1395),m=new Float32Array(c*3),_=new Float32Array(c*3),g=new Float32Array(c),p=[],d=[];for(let T=0;T<1395;T++)h[2*T]=T%45/2-11,h[2*T+1]=10+v_(T/45)/2;function M(T,y,x,E,R,A){const P=r[T],U=r[y],N=r[x];if(P+U+N===3){d.push(T,y,x);return}!P&&!U&&!N||(p.length=0,P&&p.push(T),P!==U&&p.push(s[E]),U&&p.push(y),U!==N&&p.push(s[R]),N&&p.push(x),N!==P&&p.push(s[A]),d.push(p[0],p[1],p[2]),p.length===4&&d.push(p[0],p[2],p[3]))}let v,S,D;function w(T,y,x=35){if(T===v&&y===S&&x===D)return!1;v=T,S=y,D=x,d.length=0;for(let E=0;E<1395;E++){const R=h[2*E+1],A=h[2*E],P=Mi(0,vn(1,1-(24.94-R)/y)),U=vn(1,P/.69),N=T*(.58+.42*U*(.42+.58*U)),F=vn(R-(24.94-y),24.94-R,N-ru(A));_[3*E]=A*x/(2*T),_[3*E+1]=P*x*.57,g[E]=Mi(0,vn(vn(P,1-P)*x*.57,(N-ru(A))*x/(2*T))),i[E]=F,r[E]=+(F>0);const B=A/N;f[E]=.33+__(iu*P)*(.53+.096*nu(B*iu)+.1*nu(B*7));const X=.79+.21*vn(1,Mi(0,F/.38));m.fill(X,3*E,3*E+3)}for(let E=0;E<a.length;E++){const R=a[E],A=o[E],P=i[R],U=i[A];u[E]=r[R]===r[A]?.5:Mi(.003,vn(.997,P/(P-U)));for(let N=0;N<2;N++)_[(1395+E)*3+N]=_[3*R+N]*(1-u[E])+_[3*A+N]*u[E];m.fill(.79,(1395+E)*3,(1395+E+1)*3)}for(let E=0;E+1<31;E++)for(let R=0;R+1<45;R++){const A=E*45+R,P=A+1,U=A+45;M(A,U,P,3*A+1,3*A+2,3*A),M(P,U,U+1,3*A+2,3*U,3*P+1)}return!0}function C(T,y){for(let x=0;x<1395;x++)y(T,3*x,h[x*2+1],h[x*2],f[x]);for(let x=0;x<u.length;x++){const E=3*a[x],R=3*o[x],A=3*(1395+x),P=u[x];T[A]=T[E]+P*(T[R]-T[E]),T[A+1]=T[E+1]+P*(T[R+1]-T[E+1]),T[A+2]=T[E+2]+P*(T[R+2]-T[E+2])}}return{ids:d,count:c,colors:m,render:C,resize:w,flat:_,sewing:g}}function M_(){const n=[],t=[],e=new Map;function i(s,a){const o=[];for(let c=0;c<s.length;c++){const[l,u]=s[c],[h,f]=s[(c+1)%s.length],m=a(l,u),_=a(h,f);m>=0&&o.push([l,u]),m*_<0&&o.push([l+(h-l)*m/(m-_),u+(f-u)*m/(m-_)])}return o}for(let s=0;s<3;s++){const a=7.9+.4*s;for(let o=7;o<=8;o++)for(let c=2;c<=3;c++)for(const l of[1,-1]){let u=[[2.68,a],[2.68,a+.24],[3.75-s*.33,a+.24],[4-s*.33,a]];for(const f of[m=>m-c,m=>c+1-m,(m,_)=>_-o,(m,_)=>o+1-_,(m,_)=>l*(o+c+1-_-m)])u=i(u,f);if(u.length<3)continue;const h=u.map(([f,m])=>{const _=Math.round(f*1e6)+"/"+Math.round(m*1e6);return e.has(_)||(e.set(_,n.length/2),n.push(f,m)),e.get(_)});for(let f=2;f<u.length;f++){const m=h[0],_=h[f-1],g=h[f];m!==_&&m!==g&&_!==g&&t.push(m,_,g)}}}function r(s,a){for(let o=0;o<n.length;o+=2)a(s,3*o/2,n[o+1],n[o],.11)}return{ids:t,count:n.length/2,render:r}}function S_({torso:n,tri:t}){var f,m,_;const e=new Uint8Array(n.length*48);for(let g=7;g<=25;g++)for(let p=-11;p<=11;p++){const d=n[g][(p+48)%48];d>=0&&(e[d]=1)}const i=[],r=Array.from(e,()=>[]);for(let g=0;g<t.length;g+=3){const p=t[g],d=t[g+1],M=t[g+2];if(!e[p]&&!e[d]&&!e[M])continue;const v=i.length;i.push(3*p,3*d,3*M),(f=r[p])==null||f.push(v),(m=r[d])==null||m.push(v),(_=r[M])==null||_.push(v)}const s=r.map((g,p)=>e[p]?{id:p*3,ring:g}:null).filter(Boolean),a=new Float32Array(i.length),o=new Float32Array(i.length),c=new Float32Array(e.length*3),l=new Float32Array(e.length*3),u=l.slice();function h(g,p){for(const{id:d,ring:M}of s){let v=g[d];for(const S of M)for(let D=S;D<S+3;D++)e[i[D]/3]&&(v=vn(v,g[i[D]]*1.6+.02));p[d]=v}}return function(p,d){for(let M=0;M<i.length;M+=3){const v=i[M],S=i[M+1],D=i[M+2],w=p[S]-p[v],C=p[S+1]-p[v+1],T=p[S+2]-p[v+2],y=p[D]-p[v],x=p[D+1]-p[v+1],E=p[D+2]-p[v+2],R=C*E-T*x,A=T*y-w*E,P=w*x-C*y,U=ma(R*R+A*A+P*P),N=1/Mi(1e-12,U);a[M]=R*N,a[M+1]=A*N,a[M+2]=P*N,o[M]=U/ma(Mi(1e-12,w*w+C*C+T*T,y*y+x*x+E*E,(w-y)**2+(C-x)**2+(T-E)**2))}for(const{id:M,ring:v}of s){let y=function(x,E,R){const A=1/Mi(1e-12,ma(x*x+E*E+R*R));x*=A,E*=A,R*=A;let P=1;for(let U=0;U<v.length;U++){const N=v[U];if(P=vn(P,a[N]*x+a[N+1]*E+a[N+2]*R),P<=C)return}S=x,D=E,w=R,C=P},S=0,D=0,w=0,C=-1/0,T=1/0;for(const x of v)T=vn(T,o[x]);if(y(d[M],d[M+1],d[M+2]),C<.42)for(let x=0;x<v.length;x++){const E=v[x],R=a[E],A=a[E+1],P=a[E+2];for(let U=0;U<x;U++){const N=v[U],F=a[N],B=a[N+1],X=a[N+2];y(R+F,A+B,P+X);for(let k=0;k<U;k++){const $=v[k],at=a[$]-R,st=a[$+1]-A,z=a[$+2]-P,Y=(B-A)*z-(X-P)*st,et=(X-P)*at-(F-R)*z,H=(F-R)*st-(B-A)*at,q=Y*R+et*A+H*P<0?-1:1;y(Y*q,et*q,H*q)}}}c[M]=S,c[M+1]=D,c[M+2]=w,l[M]=C<.015?0:vn(1,.65*T*C*Mi(.12,C))}h(l,u),h(u,l);for(const{id:M}of s){const v=l[M];c[M]*=v,c[M+1]*=v,c[M+2]*=v}return c}}const{abs:lo,min:uo,max:xr,sqrt:ga,cos:_o,sin:Lr,PI:us,exp:y_}=Math,Pe=n=>y_(-n*n),Ve=n=>(n=xr(0,uo(1,n)),n*n*(3-2*n)),le=n=>.54*Pe(n+1.24)-Pe(n);function E_(n,t,e,i){const r=n==="tee",s=n==="sweater",a=t*us/24,o=Lr(a),c=_o(a),l=Math.asin(o)*24/us,u=lo(l),h=le((e-15.6+.93*u+.16*l*c-.05*(u-5)**2)/1.12)*Pe((u-5.8)/2.42),f=le((e-19.2+.92*u-.88*o)/1.16)*Pe((u-6.7)/3),{spacing:m,skew:_}=i,g=(.32+_)*Lr(.31*e+c)+.44*c,p=le((l-3.44-g-.103*(e-17))/(.86*m))*Pe((e-20.5)/7.4)+.91*le((l+4.65+.17*(e-19)-.74*c)/(1.04*m))*Pe((e-19.6)/6.8),d=r?.65*le((l+1.1-.24*(e-21))/.85)*Pe((e-25)/5):le((e-23.7+.3*l+.053*l*l-.67*c)/(s?1.08:1.38))*Pe((l-2.6)/4.8)+.87*le((e-23.8-.17*l-.66*c)/.96)*Pe((l+5.7)/3.7),M=r?.36*le((l-1.03+.14*(e-18)+.3*c)/.77)*Pe((e-20.3)/5.7):.4*le((e-21.6-.38*l+.09*l*l+_*c)/(.86*m))*Pe((l+2)/3.35),v=.27*le((e-10.35+.6*u-.77*o)/(m*.92))*Pe((u-4.7)/2.2),S=le((e-19.6+1.26*c+.64*o)/1.34)*Pe((u-9)/3);return Ve((e-5)/3)*Ve(((r?29:26)-e)/2.6)*((v+(.38+.078*o)*h+(.39-.098*o)*f+(r?.7:.64)*p+.62*d+M)*Ve((12-u)/4.8)+.35*S)}function b_(n,t,e,i,r){const s=(t-5)*us/16,a=_o(s),o=-Lr(s);if(n==="tee"){const m=le((e-4.65+2.64*a+.36*i+.4*o)/1.12),_=le((a-.41+.079*e+.13*i)/.28)*Pe((e-5.3)/3.5);return(.29*m+.21*_)*o*o*Ve(e/3)*Ve((9-e)/2.5)}const c=r.spacing,l=le((e-9.85+1.84*a-.52*o+.48*i)/(1.01*c))+.69*le((e-11.9-.92*a+.55*o+.27*i)/(.93*c)),u=le((e-15.42-1.15*a+.61*o-.49*i)/(.93*c)),h=le((e-13.6+1.49*a-.38*i)/(.87*c))*Pe((a-.16)/.8),f=le((a+.15-.074*e+.11*i)/.39)*Pe((e-5.8)/3.5);return Ve((e-1)/3)*Ve((18-e)/1.9)*((.31+.15*o)*l+.51*u+.24*h+.32*f*o*o)}function T_(n,t){const e=n*us/24,i=_o(e),r=Lr(e),s=le((lo(r)-.57+.037*(t-7)+.05*r)/.134),a=le((t-13.4+3.8*lo(r)-.47*r)/1.12);return Ve((t-3)/2.3)*Ve((16-t)/3)*(.26*s*Pe((t-6.4)/3.6)+.27*a*i*i)}function A_(n,t,e){const i=(n-12)*us/18,r=_o(i),s=-Lr(i),a=le((t-3.2+1.48*r-.36*e)/1.03)*s*s,o=le((r-.35+.12*Lr(t*.39+e))/.26)*Pe((t-15)/10)*s*s,c=le((t-13.75-2.06*r+.41*e)/1.18)+.6*le((t-11.7+.83*r-.43*s+.52*e)/1.08),l=le((t-25.7+1.89*r-.31*e)/1.13)+.68*le((t-23.4-1.54*r-.53*s)/1.34);return Ve(t/2.7)*Ve((29-t)/2.6)*(.36*a+.47*o+(.41-.18*s)*c+(.56+.15*s)*l)}function w_(n,t){const e=n.attributes.position.count,i=n.index.array,r=new Bn,s=new Map,a=[],o=[],c=[],l=new Uint8Array(e),u=(g,p,d)=>{for(let M=p;M<d;M++)for(const v of g[M])v>=0&&(l[v]=1)};if(t.kind==="pants"){u(t.seat,4,16);for(const g of t.legs)u(g,1,29)}else{u(t.torso,6,t.kind==="tee"?29:26);for(const g of t.sleeves)u(g,1,t.kind==="tee"?9:18)}function h(g,p){if(!l[g]&&!l[p])return-1;const d=uo(g,p)*e+xr(g,p);if(s.has(d))return s.get(d);const M=e+a.length/2;return s.set(d,M),a.push(g,p),M}for(let g=0;g<i.length;g+=3){const p=i[g],d=i[g+1],M=i[g+2],v=h(p,d),S=h(d,M),D=h(p,M);for(v<0&&S<0&&D<0?o.push(p,d,M):v<0?o.push(M,D,S,D,p,d,D,d,S):S<0?o.push(p,v,D,v,d,M,v,M,D):D<0?o.push(d,S,v,S,M,p,S,p,v):o.push(p,v,D,v,d,S,D,S,M,v,S,D);c.length<o.length/3;)c.push(g/3)}const f=e+a.length/2;r.setIndex(o),r.userData.sourceFaces=new Uint32Array(c);for(const[g,p]of Object.entries(n.attributes)){const d=new Ee(new Float32Array(f*p.itemSize),p.itemSize);r.setAttribute(g,d.setUsage(Cu))}const m=new Uint32Array(a);function _(g){const p=r.attributes[g],d=p.itemSize,M=p.array,v=n.attributes[g].array;M.set(v);for(let S=0,D=v.length;S<m.length;S+=2){const w=m[S]*d,C=m[S+1]*d;for(let T=0;T<d;T++)M[D++]=.5*(v[w+T]+v[C+T])}p.needsUpdate=!0}return{g:r,edges:m,interpolate:_,size:e,count:f}}function R_(n,t){const{g:e,edges:i,interpolate:r,size:s,count:a}=w_(t,n),{kind:o}=n,c=o==="pants",l=[],u=[],h=new Float32Array(3*a),f=new Int32Array(s*4),m=new Float32Array(6*s),_=new Float32Array(a),g=new Float32Array(a);function p(y,x,E=0){var P,U;const R=y[0].length,A=l.length;l.push({shape:x,n:R});for(let N=E;N<y.length;N++)for(let F=0;F<R;F++){const B=y[N][F];if(B<0)continue;u[B]={u:F,v:N,panel:A};const X=(k,$)=>f[B*4+k]=3*($>=0?$:B);X(0,y[N][(F+R-1)%R]),X(1,y[N][(F+1)%R]),X(2,(P=y[N-1])==null?void 0:P[F]),X(3,(U=y[N+1])==null?void 0:U[F])}}let d;c?p(n.seat,T_):p(n.torso,(y,x)=>E_(o,y,x,d));for(const[y,x]of(c?n.legs:n.sleeves).entries()){const E=y*2-1;p(x,(R,A)=>c?A_(R,A,E):b_(o,R,A,E,d),1)}function M(y){if(!((d==null?void 0:d.spacing)===y.spacing&&(d==null?void 0:d.skew)===y.skew)){d=y;for(let x=0;x<a;x++){const E=2*(x-s),R=u[E<0?x:i[E]],A=u[E<0?x:i[E+1]];if(!R||!A||R.panel!==A.panel)continue;const{shape:P,n:U}=l[R.panel],N=(R.u+A.u+(lo(R.u-A.u)>U/2?U:0))/2,F=(R.v+A.v)/2,B=3*x,X=.18;h[B]=(P(N+X,F)-P(N-X,F))/(2*X),h[B+1]=(P(N,F+X)-P(N,F-X))/(2*X),h[B+2]=uo(0,P(N,F)),g[x]=c&&R.panel&&F>20?Ve((F-20)/3):0}}}r("ribs");const v=new Float32Array(3*a);r("color"),v.set(e.attributes.color.array);const S=new Float32Array(2*s),D=new Float32Array(s);function w(y,x,E){const R=y[E]-y[x],A=y[E+1]-y[x+1],P=y[E+2]-y[x+2];return ga(R*R+A*A+P*P)}function C(y,x){if(x){r("flatPos"),e.attributes.sewing&&r("sewing");for(let F=0;F<S.length;F++)S[F]=w(x.rest,f[F*2],f[F*2+1])}const E=y.dims,R=vs(y);M(R);const A=c?E.hip-y.bodyHip:E.chest-y.body,U=(.42+.68*Ve((A+4)/(c?16:25)))*R.depth,N=c?Ve((E.inseam-73)/6):0;for(let F=0;F<a;F++)_[F]=U*(1-g[F]*(1-N))}function T(){r("position"),r("normal");const y=t.attributes.position.array,x=e.attributes.normal.array,E=e.attributes.color.array;for(let R=0;R<S.length;R++){const A=f[R*2],P=f[R*2+1],U=w(y,A,P),N=U/xr(.001,S[R]),F=Ve((N-.28)/.5)*xr(.08,uo(1.55,1+4*(1-N)));R%2===0?D[R/2]=.5*F:D[(R-1)/2]+=.5*F;const B=2*F/xr(1,U*U);for(let X=0;X<3;X++)m[R*3+X]=(y[P+X]-y[A+X])*B}for(let R=0;R<a;R++){const A=R*3,P=2*(R-s),U=P<0?R:i[P],N=P<0?R:i[P+1],F=6*U,B=6*N,X=.5*_[R]*h[A],k=.5*_[R]*h[A+1];let $=x[A],at=x[A+1],st=x[A+2];const z=X*(m[F]+m[B])+k*(m[F+3]+m[B+3]),Y=X*(m[F+1]+m[B+1])+k*(m[F+4]+m[B+4]),et=X*(m[F+2]+m[B+2])+k*(m[F+5]+m[B+5]),H=$*z+at*Y+st*et,q=1/ga(1+2.6*(z*z+Y*Y+et*et));$-=(z-$*H)*q,at-=(Y-at*H)*q,st-=(et-st*H)*q;const Z=1/ga($*$+at*at+st*st+1e-16);x[A]=$*Z,x[A+1]=at*Z,x[A+2]=st*Z;const Q=.19*(D[U]+D[N])*_[R]*h[A+2]*q;E[A]=E[A+1]=E[A+2]=v[A]*xr(.56,1+Q)}e.attributes.color.needsUpdate=!0,e.boundingSphere=t.boundingSphere}return{g:e,style:C,update:T}}function C_(){const t=new Uint8Array(65536);let e=1709;for(let a=0;a<t.length;a+=4)e=Math.imul(e,1664525)+1013904223>>>0,t[a+2]=e>>>24;const i=a=>Math.round(127.5*(1+Math.max(-1,Math.min(1,a)))),r=Math.PI*2;for(let a=0;a<128;a++)for(let o=0;o<128;o++){const c=4*(a*128+o),l=(o+.5)/128,u=(a+.5)/128,h=16*l%1-.5,f=20*u,m=Math.cos(r*(f-1.22*Math.abs(h)));t[c]=i(.6*m-.24*Math.cos(2*r*h)+.16*Math.cos(r*h)),t[c+1]=i(.78*Math.cos(r*32*(l+u))+.22*Math.cos(r*32*(l-u)));let _=0;for(let g=-3;g<=3;g++)_+=t[4*(a*128+(o+g+128)%128)+2]-127.5;t[c+3]=i(_/340)}const s=new mg(t,128,128);return s.wrapS=s.wrapT=io,s.magFilter=yn,s.minFilter=_i,s.generateMipmaps=!0,s.needsUpdate=!0,s}const su=[[6.4,.015,.085,0,.125,.022],[5.1,.011,.08,0,.08,.012],[7.2,.021,.046,0,.132,.034],[9,.019,.035,0,.15,.134],[4.8,.01,.088,0,.085,.023],[11.6,.026,.217,0,.119,.056],[8.6,.009,0,.119,.075,.016]],P_=`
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
 float footprint = max(.045, .62*fwidth(seamDistance));
 float ridge = abs(seamDistance-.34);
 float purl = 1.0-smoothstep(.0,footprint+.047,ridge);
 float groove = 1.0-smoothstep(.0,footprint+.11,abs(seamDistance-.42));
 float cord = 1.0-smoothstep(.0,footprint+.13,seamDistance);
 diffuseColor.rgb *= 1.0 + min(1.,.092/footprint)*(.51*purl-.36*groove-.41*cord);
`,D_=`
 // Soft grazing response from fine fibres. Scale by the local incident
 // light so a fold in shadow does not grow an artificial bright outline.
 float graze = 1.0 - clamp(abs(dot(normal,geometryViewDir)),0.0,1.0);
 vec3 incident = min(vec3(1.45),totalDiffuse/max(diffuseColor.rgb,vec3(.012)));
 vec3 lint = incident * fibreParams.y;
 outgoingLight += lint * (graze*graze*(.9+.3*sqrt(diffuseColor.rgb))+.18);
`;function L_(n,t){const e=new ee,i=new _e,r={tee:4,sweater:5,pants:6}[t]??0;n.userData.setTextile=a=>{const o=su[a]||su[r];e.fromArray(o),i.fromArray(o,2)},n.userData.setTextile(r),n.customProgramCacheKey=()=>t;let s;return n.addEventListener("dispose",()=>{s==null||s.dispose(),s=null}),n.onBeforeCompile=a=>{s??(s=C_()),a.uniforms.fibreMap={value:s},a.uniforms.fibreParams={value:e},a.uniforms.fibreContrast={value:i};const o=`varying vec3 yarn; varying vec4 ribData; varying float seamDistance;
`;a.vertexShader="attribute vec3 flatPos; attribute vec4 ribs; attribute float sewing; "+o+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 yarn=flatPos;ribData=ribs;seamDistance=sewing;`),a.fragmentShader="uniform sampler2D fibreMap; uniform vec2 fibreParams; uniform vec4 fibreContrast; "+o+a.fragmentShader.replace("#include <lights_physical_fragment>",P_+`
#include <lights_physical_fragment>`).replace("#include <opaque_fragment>",D_+`
#include <opaque_fragment>`)},n}const{floor:_a,sin:lf,cos:uf,PI:I_,min:rs,max:os,hypot:ff}=Math,mc=I_*2,U_=["#303038","#e9e2d6","#26344d"],N_=(n,t)=>Array.from({length:n},(e,i)=>t(i)),Qr=(n,t,e)=>{const i=new bn(n,t);return i.name=e,i.frustumCulled=!1,i.castShadow=i.receiveShadow=!0,i};function eo(n,t,e){const i=new Bn,r=new Ee(new Float32Array(n*3),3);return r.setUsage(Cu),i.setAttribute("position",r),e&&i.setAttribute("color",new Fn(e,3)),i.setIndex(new po(t,1)),i}function no(n){n.attributes.position.needsUpdate=!0,n.computeVertexNormals(),n.computeBoundingSphere()}function F_(n){const t=[],e=[];let r=0;const s=n.paths.map(l=>{const u=r,h=l.ids.length;r+=h*5;for(let f=0;f<h;f++)for(let m=0;m<5;m++){const _=m===0?1.18:m===1||m===4?.91:.72;if(e.push(_,_,_),!l.closed&&f===h-1)continue;const g=u+f*5,p=u+(f+1)%h*5,d=(m+1)%5;t.push(g+m,p+m,g+d,g+d,p+m,p+d)}return{...l,start:u,n:h,r:l.type==="seam"?.115:l.type==="rib"?.16:.19}}),a=eo(r,t,e),o=a.attributes.position.array;function c(l,u){for(const{start:h,ids:f,n:m,r:_,closed:g}of s)for(let p=0;p<m;p++){const d=f[g?(p+m-1)%m:os(0,p-1)]*3,M=f[g?(p+1)%m:rs(m-1,p+1)]*3,v=f[p]*3,S=u[v],D=u[v+1],w=u[v+2],C=l[M]-l[d],T=l[M+1]-l[d+1],y=l[M+2]-l[d+2],x=D*y-w*T,E=w*C-S*y,R=S*T-D*C,A=1/os(.001,ff(x,E,R));for(let P=0;P<5;P++){const U=(h+p*5+P)*3,N=P*mc/5,F=_*(uf(N)+.18),B=_*lf(N)*A;o[U]=l[v]+F*S+B*x,o[U+1]=l[v+1]+F*D+B*E,o[U+2]=l[v+2]+F*w+B*R}}no(a)}return{g:a,update:c}}function l1(n,t){const e=new gr,i=t.kind||"hoodie",r=i==="pants",s=n.tone.flatMap(k=>[k,k,k]),a=L_(new Qs({side:ln,vertexColors:!0,roughness:.94}),i),o=new Qs({side:ln,vertexColors:!0,roughness:.94}),c=new Qs({side:ln,roughness:.65}),l=eo(n.pins.length,n.tri,s);l.setAttribute("flatPos",new Ee(n.rest.slice(),3));const u=new Float32Array(n.pins.length);l.setAttribute("sewing",new Ee(u,1));const h=new Float32Array(n.pins.length*4),f=(k,$)=>{for(let at=0;at<k.length;at++){const st=k[at],z=mc*at/k.length;h[st*4]=n.rib[st],h[st*4+1]=uf(z),h[st*4+2]=lf(z),h[st*4+3]=$}};if(r)for(const k of n.seat.slice(0,5))f(k,168);else{for(const k of n.torso.slice(24))f(k,190);for(const k of n.sleeves)for(const $ of k.slice(16))f($,44);for(const k of n.collar||[])f(k,84)}l.setAttribute("ribs",new Ee(h,4));const m=Qr(l,a,{tee:"T-shirt",hoodie:"Hoodie",sweater:"Sweater",pants:"Pants"}[i]);l.setAttribute("normal",new Ee(new Float32Array(n.rest.length),3));const _=R_(n,l),g=Qr(_.g,a,m.name);m.visible=!1,m.name+=" hit surface";const p=F_(n),d=Qr(p.g,o,"Stitching"),M=i==="hoodie"?x_():null,v=M_(),S=i==="hoodie"?S_(n):null;let D;const w=Qr(eo((M==null?void 0:M.count)||0,[],M==null?void 0:M.colors),a,"Kangaroo pocket");if(M){const k=w.geometry;k.setAttribute("flatPos",new Ee(M.flat,3)),k.setAttribute("sewing",new Ee(M.sewing,1)),k.setAttribute("ribs",new Ee(new Float32Array(M.count*4),4)),k.userData.flatPanel=!0}const C=Qr(eo(v.count,v.ids),c,"Embroidery");e.add(m,g,d,w,C);let T=t.dims;const y=n.fields,x=l.attributes.position.array,E=N_(n.pins.length,()=>[]);for(let[k,$,at]of n.links)at==="stretch"&&(E[k].push($*3),E[$].push(k*3));function R(k,$){const at=U_[k.color];if(_.g.userData.fabricIndex=k.mat,w.geometry.userData.fabricIndex=k.mat,a.userData.setTextile(k.mat),a.color.set(at),o.color.set(at).multiplyScalar(.88),c.color.set(at).multiplyScalar(k.color===1?.75:1.85),w.visible=i==="hoodie"&&!!k.pocket,C.visible=!r&&!!k.embroidery,$){u.fill(5);for(const{ids:st}of $.paths)for(const z of st)u[z]=0;for(let st=0;st<E.length;st++){const z=st*3,Y=$.rest;if(u[st])for(const et of E[st])u[et/3]||(u[st]=rs(u[st],ff(Y[z]-Y[et],Y[z+1]-Y[et+1],Y[z+2]-Y[et+2])))}T=k.dims,l.attributes.flatPos.array.set($.rest),l.attributes.flatPos.needsUpdate=!0}_.style(k,$)}R(t,n);function A(k,$,at,st,z){const Y=n.torso,et=rs(25,os(4,at)),H=_a(et),q=et-H,Z=st+48,Q=_a(Z)%48,ht=(Q+1)%48,vt=Z-_a(Z),gt=Y[H][Q]*3,O=Y[H][ht]*3,Pt=Y[H+1][Q]*3,At=Y[H+1][ht]*3,Lt=vt+q>1,dt=Lt?At:gt,Et=Lt?vt+q-1:1-vt-q,W=Lt?1-q:vt,L=Lt?1-vt:q,b=D||l.attributes.normal.array;for(let V=0;V<3;V++){const J=b[dt+V]*Et+b[O+V]*W+b[Pt+V]*L;k[$+V]=x[dt+V]*Et+x[O+V]*W+x[Pt+V]*L+J*z}}let P=t.dims.pocket,U=t.dims.length,N=t.dims.hem;const F=new Float32Array(x.length);function B(){const k=l.attributes.normal.array;F.set(k);for(let $=0;$<E.length;$++){const at=$*3,st=E[$],z=F[at],Y=F[at+1],et=F[at+2];let H=z,q=Y,Z=et;for(let ht=0;ht<st.length;ht++){const vt=st[ht],gt=F[vt],O=F[vt+1],Pt=F[vt+2],At=.225*os(0,z*gt+Y*O+et*Pt)**2;H+=At*gt,q+=At*O,Z+=At*Pt}const Q=1/Math.sqrt(H*H+q*q+Z*Z+1e-20);k[at]=H*Q,k[at+1]=q*Q,k[at+2]=Z*Q}l.attributes.normal.needsUpdate=!0}function X(k,$,at=!1){x.set(k),no(l),B(),_.update(),p.update(x,l.attributes.normal.array);const st=T;if(S&&(w.visible||C.visible)&&(D=S(x,l.attributes.normal.array)),w.visible){const z=at?1:.31;P+=(st.pocket-P)*z,U+=(st.length-U)*z,N+=(st.hem-N)*z;const Y=rs(1.35,P/(N*.326))*48/mc,et=rs(14.8,16*.57*P/os(13,U-st.band-24)),H=w.geometry;M.resize(Y,et,P)&&(H.attributes.flatPos.needsUpdate=H.attributes.sewing.needsUpdate=!0,H.index.count===M.ids.length?(H.index.array.set(M.ids),H.index.needsUpdate=!0):(H.dispose(),H.setIndex(new po(M.ids,1))),H.attributes.color.array.set(M.colors),H.attributes.color.needsUpdate=!0),M.render(H.attributes.position.array,A),no(H)}C.visible&&(v.render(C.geometry.attributes.position.array,A),no(C.geometry))}return{group:e,main:m,cloth:g,pocket:w,fields:y,style:R,update:X}}const hf=[[6.4,.017,.111,0,.228,.051],[5.1,.012,.114,0,.13,.019],[7.2,.022,.069,0,.197,.062],[9,.019,.05,0,.227,.184],[4.8,.011,.112,0,.185,.031],[11.6,.026,.283,0,.142,.072],[8.6,.009,0,.184,.114,.021]],{abs:Un,max:Me,min:An,floor:Ir,sqrt:fs,sin:va,cos:Hi,atan2:O_}=Math,Ln=2*Math.PI,xa=[];function B_(n){const[t,e,i,r,s,a]=hf[n],o=[];let c=n+83143;function l(){return c=Math.imul(c,1664525)+1013904223>>>0,c/2147483648-1}const u=256,h=new Float32Array(u*u);for(let g=0;g<h.length;g++)h[g]=l();const f=(g,p)=>h[(g&255)+((p&255)<<8)],m=new Float32Array(h.length);for(let g=0,p=0;g<u;g++)for(let d=0;d<u;d++,p++){const M=d/u,v=g/u,S=M*32+.046*va(9*Ln*v)+.019*Hi(27*Ln*v),D=v*40+.06*va(4*Ln*M)+.03*va(14*Ln*M),w=S-Ir(S)-.5,T=.61*Hi(Ln*(D-1.23*Un(w)))+.29*Hi(Ln*w)-.25*Hi(2*Ln*w),y=.81*Hi(Ln*64*(M+v))+.19*Hi(Ln*64*(M-v));let x=0;for(let R=-7;R<=7;R++)x+=f(d+R,g);const E=.67*f(d,g)+.27*f(d+1,g)+.25*f(d,g-1);m[p]=i*T+r*y+s*E+a*x*.26}let _=m;for(let g=u;g>=2;g>>=1){o.push({tile:_,mask:g-1,size:g,scale:g/(2*t)});const p=new Float32Array(g*g/4);for(let d=0,M=0;d<g;d+=2)for(let v=0;v<g;v+=2){const S=d*g+v;p[M++]=(_[S]+_[S+1]+_[S+g]+_[S+g+1])*.25}_=p}return{nap:e,sizes:o}}function qs(n,t,e){const{tile:i,size:r,mask:s,scale:a}=n,o=t*a,c=e*a,l=Ir(o),u=Ir(c),h=o-l,f=c-u,m=l&s,_=l+1&s,g=(u&s)*r,p=(u+1&s)*r;return(i[g+m]*(1-h)+i[g+_]*h)*(1-f)+(i[p+m]*(1-h)+i[p+_]*h)*f}function z_(n,t){var d;const{color:e,flatPos:i,position:r,normal:s,ribs:a}=n.attributes,o=n.userData.fabricIndex,c=Number.isInteger(o)&&hf[o]?o:0,{nap:l,sizes:u}=xa[c]??(xa[c]=B_(c)),h=t.vertexColors&&(e==null?void 0:e.array),f=(i||r).array,m=s==null?void 0:s.array,_=(i==null?void 0:i.itemSize)||3,g=t.color,p=1+.16*Me(0,1-Me(g.r,g.g,g.b)*4);return{sizes:u,nap:l,c:h,sewing:(d=n.attributes.sewing)==null?void 0:d.array,step:(e==null?void 0:e.itemSize)||3,p:f,stride:_,n:m,ribs:a==null?void 0:a.array,flat:_===2||n.userData.flatPanel,red:g.r*p,green:g.g*p,blue:g.b*p,grid:u[0],coarse:u[0],blend:0,ribFilter:0}}function k_(n,t,e,i,r,s,a,o){const{p:c,stride:l,ribs:u,sizes:h}=n;let f=0;for(let y=0;y<(n.flat?2:3);y++){const x=c[l*e+y]-c[l*t+y],E=c[l*i+y]-c[l*t+y],R=x*r+E*s,A=x*a+E*o;f+=R*R+A*A}const m=h[0].scale*fs(.5*f),_=An(h.length-1,Me(0,Math.log2(m)-.18)),g=Ir(_);if(n.grid=h[g],n.coarse=h[An(h.length-1,g+1)],n.blend=_-g,n.ribFilter=0,!u||(t*=4,e*=4,i*=4,Me(u[t],u[e],u[i])<.15))return;const d=u[t+1]+u[e+1]+u[i+1],M=u[t+2]+u[e+2]+u[i+2],v=(u[e+2]-u[t+2])*d-(u[e+1]-u[t+1])*M,S=(u[i+2]-u[t+2])*d-(u[i+1]-u[t+1])*M,D=v*r+S*s,w=v*a+S*o,C=Me(u[t+3],u[e+3],u[i+3]),T=fs(D*D+w*w)*C*3/(Ln*Me(.01,d*d+M*M));n.ribFilter=An(1,Me(0,(.31-T)*6))}const H_=n=>n<.69?n:1-.0961/(n-.38),gc=new Float32Array(16385);for(let n=0;n<gc.length;n++){const t=H_(n/8192);gc[n]=255*(t<=.0031308?12.92*t:1.055*t**(1/2.4)-.055)}const Ma=n=>gc[Me(0,An(16384,n*8192+.5|0))];function V_(n,t,e,i,r,s,a,o,c,l,u,h){const{p:f,stride:m,n:_,ribs:g,grid:p,coarse:d,blend:M}=n,v=1-a-o,S=i*m,D=r*m,w=s*m,C=f[S]*v+f[D]*a+f[w]*o,T=f[S+1]*v+f[D+1]*a+f[w+1]*o;let y=qs(p,C,T);if(M>.015&&(y+=(qs(d,C,T)-y)*M),!n.flat&&_){const Y=_[S]*v+_[D]*a+_[w]*o,et=_[S+1]*v+_[D+1]*a+_[w+1]*o,H=f[S+2]*v+f[D+2]*a+f[w+2]*o;Un(Y)>.12&&(y+=(qs(p,H,T)-y)*Y*Y),Un(et)>.12&&(y+=(qs(p,C,H)-y)*et*et)}if(n.ribFilter>0){const Y=4*i,et=4*r,H=4*s,q=g[Y]*v+g[et]*a+g[H]*o;if(q>.22){const Z=g[Y+1]*v+g[et+1]*a+g[H+1]*o,Q=g[Y+2]*v+g[et+2]*a+g[H+2]*o,ht=Me(g[Y+3],g[et+3],g[H+3]),vt=Hi(O_(Q,Z)*ht-.4);y+=n.ribFilter*An(1,(q-.22)*1.55)*(.305*vt-.072*(2*vt*vt-1)-.44*y)}}const x=1/fs(Me(1e-4,c*c+l*l+u*u));c*=x,l*=x,u*=x;const E=-.607*c+.66*l+.443*u,R=Me(0,.83*c+.12*l+.544*u),A=Me(0,Un(c)*.77+l*.42-u*.46),P=Me(0,E+.12)/1.12,U=(.188+.076*l+.217*R+.396*A*A)*(1-.31*h)+1.19*P*(1-.89*h),N=1-An(1,Un(u)),F=Me(0,-.39*c+.412*l+.822*u),B=F*F*F,X=n.nap*(.06+1.2*N*N+.33*B*B)*(.25+.75*U)*(1-.57*h);if(n.sewing){const Y=n.sewing,et=v*Y[i]+a*Y[r]+o*Y[s];if(et<.65){const H=Me(0,1-Un(et-.34)/.124),q=Me(0,1-Un(et-.42)/.18);y+=.53*H-.37*q-.39*Me(0,1-et/.2)}}const k=1+y;let $=k*(n.red*U+X),at=k*(n.green*U+X),st=k*(n.blue*U+X);const z=n.c;z&&(i*=n.step,r*=n.step,s*=n.step,$*=z[i]*v+z[r]*a+z[s]*o,at*=z[i+1]*v+z[r+1]*a+z[s+1]*o,st*=z[i+2]*v+z[r+2]*a+z[s+2]*o),t[e]=Ma($),t[e+1]=Ma(at),t[e+2]=Ma(st)}function ou(n,t,e,i){const r=(n-t)*i;return r/fs(r*r+e*e)*Me(0,1-Un(r)*.105)}function G_(n,t,e,i,r){const s=[];function a(o,c,l){const u=Math.round(o/r),h=Math.round(c/r);if(!u&&!h)return;const f=fs(u*u+h*h)*r;s.push({dx:Un(u),dy:Un(h),offset:h*t+u,r:f,weight:l})}return a(.2,0,.13),a(0,.2,.13),a(.36,.36,.096),a(-.36,.36,.096),a(1.12,.25,.089),a(-.25,1.12,.089),a(1.75,2.12,.081),a(-2.12,1.75,.081),(o,c,l)=>{const u=n[o],h=An(c*2,t-1-c*2),f=An(l*2,e-1-l*2);let m=0;for(let _=0;_<s.length;_++){const{dx:g,dy:p,offset:d,r:M,weight:v}=s[_];if(h<g||f<p||!Number.isFinite(n[o+d])||!Number.isFinite(n[o-d]))continue;const S=ou(u,n[o+d],M,i)+ou(u,n[o-d],M,i);m+=v*Me(0,S-.095)}return 1-An(.48,m)}}function au(n,t,e,i,r){const s=1/(2*r+1);for(let a=0;a<i;a++){const o=a*e;let c=0;for(let l=0;l<An(e,r);l++)c+=n[o+l];for(let l=0;l<e;l++)l+r<e&&(c+=n[o+l+r]),l>r&&(c-=n[o+l-r-1]),t[l*i+a]=c*s}}function cu(n,t,e,i,r){const s=n.slice();for(let a=0;a<3;a++)au(s,r,t,e,i),au(r,s,e,t,i);return s}function lu(n,t,e,i,r){const s=Ir(i),a=Ir(r),o=i-s,c=r-a,l=a*t+s;return s<0||a<0||s>=t-1||a>=e-1?0:(n[l]*(1-o)+n[l+1]*o)*(1-c)+(n[l+t]*(1-o)+n[l+t+1]*o)*c}function W_(n,t,e,i){const r=Math.ceil(t/2),s=Math.ceil(e/2),a=new Float32Array(r*s),o=new Float32Array(r*s);for(let h=0,f=3;h<e;h++)for(let m=0;m<t;m++,f+=4)a[(h>>1)*r+(m>>1)]+=n[f]/1020;const c=An(1/(2*i),r/32,s/32),l=cu(a,r,s,Me(1,Math.round(.35*c)),o),u=cu(a,r,s,Me(1,Math.round(1.31*c)),o);for(let h=0,f=0;h<e;h++)for(let m=0;m<t;m++,f+=4){const _=n[f+3]/255;if(_===1)continue;const g=m*.5-.25,p=h*.5-.25,M=(.265*lu(l,r,s,g-.21*c,p-.28*c)+.178*lu(u,r,s,g-.79*c,p-.94*c))*(1-_);if(M<.00196)continue;const v=_+M;n[f]=(n[f]*_+33*M)/v,n[f+1]=(n[f+1]*_+29*M)/v,n[f+2]=(n[f+2]*_+33*M)/v,n[f+3]=v*255}}const{abs:df,ceil:uu,floor:fu,max:He,min:nn,round:bi,sqrt:Tr}=Math,_c=new Float32Array(8193);for(let n=0;n<_c.length;n++){const t=n/8192;_c[n]=255*(t<=.0031308?12.92*t:1.055*t**(1/2.4)-.055)}const Sa=n=>_c[nn(8192,He(0,bi(n*8192)))],Ge=448,X_=new se().set(.59,0,.807,0,.532,.752,-.389,0,.607,-.66,-.443,0,0,0,0,1),q_=new se().set(.864,0,.503,0,.252,.866,-.432,0,.435,-.5,-.748,0,0,0,0,1);function Y_(n,t,e){const i=t.array,r=e.elements,s=Ge/190,a=Ge*.5-.5;for(let o=0,c=0;o<i.length;o+=3,c+=6){const l=i[o],u=i[o+1],h=i[o+2];n[c]=a+s*(r[0]*l+r[4]*u+r[8]*h+r[12]),n[c+1]=a+s*(r[1]*l+r[5]*u+r[9]*h+r[13]),n[c+2]=r[2]*l+r[6]*u+r[10]*h+r[14]}}function $_(n,t,e,i){if(i<.07)return 0;const r=bi(n[t]),s=bi(n[t+1]);if(r<6||s<6||r>=Ge-6||s>=Ge-6)return 0;const a=r+s*Ge,o=n[t+2]-.2,c=o-.58/i,l=o-1.32/i,u=o-3.15/i,h=Ge,f=(e[a]<c)*2+(e[a-1]<l)+(e[a+1]<l)+(e[a-h]<l)+(e[a+h]<l),m=(e[a-3-h]<u)+(e[a+3+h]<u)+(e[a+1-3*h]<u)+(e[a-1+3*h]<u),_=(e[a-4+4*h]<u)+(e[a+4-4*h]<u)+(e[a+4+4*h]<u)+(e[a-4-4*h]<u);return(f*.075+m*.075+_*.0625)*nn(1,(i-.07)*4)}const ss=[];let pf=0;for(let n=-8;n<=8;n++)for(let t=-8;t<=8;t++){const e=Tr(t*t+n*n);if(e>8||e>2&&(t+n)%2)continue;const i=1/(1+.13*e*e);ss.push(n*Ge+t,(e+.55)*190/Ge,i),pf+=i}function hu(n,t,e,i){if(i<.07)return 0;const r=bi(n[t]),s=bi(n[t+1]);if(r<8||s<8||r>=Ge-8||s>=Ge-8)return 0;const a=r+s*Ge,o=n[t+2]-.2,c=Tr(He(0,1-i*i))/i;let l=0;for(let u=0;u<ss.length;u+=3){const h=ss[u+1],f=o-e[a+ss[u]]-h*c;f>0&&(l+=nn(1,f/(.47+1.05*h))*ss[u+2])}return l*nn(.76,(i-.07)*4)/pf}function K_(n,t,e,i,r,s,a,o,c,l,u){const{position:h,normal:f,color:m}=t.attributes,_=h.array,g=f==null?void 0:f.array,p=e.vertexColors&&(m==null?void 0:m.array),d=i.elements,M=r.elements,v=e.color,S=v.r,D=v.g,w=v.b,T=.008+.034*(1-(e.roughness??.85)),y=!e.isMeshBasicMaterial,x=e.polygonOffset?e.polygonOffsetUnits*1e-6:0,E=(s-1)*.5,R=(a-1)*.5;for(let A=0,P=0,U=0;A<_.length;A+=3,P+=9,U+=(m==null?void 0:m.itemSize)||3){const N=_[A],F=_[A+1],B=_[A+2];n[P]=E+(d[0]*N+d[4]*F+d[8]*B+d[12])*s*.5,n[P+1]=R-(d[1]*N+d[5]*F+d[9]*B+d[13])*a*.5,n[P+2]=d[2]*N+d[6]*F+d[10]*B+d[14]+x;let X=0,k=0,$=1;if(y&&g){const at=g[A],st=g[A+1],z=g[A+2];X=M[0]*at+M[3]*st+M[6]*z,k=M[1]*at+M[4]*st+M[7]*z,$=M[2]*at+M[5]*st+M[8]*z;const Y=1/(Tr(X*X+k*k+$*$)||1);X*=Y,k*=Y,$*=Y}if(l){const at=-(u[2]*X+u[6]*k+u[10]*$);n[P+3]=X,n[P+4]=k,n[P+5]=$,n[P+6]=o?hu(o,A*2,c,at):0,n[P+7]=o?hu(o,A*2,c,-at):0;continue}for(let at=P+3;at<=P+6;at+=3){let st=1,z=0;if(y){const Y=He(0,-.607*X+.66*k+.443*$),et=He(0,.83*X+.12*k+.544*$),H=He(0,df(X)*.77+k*.42-$*.46),q=o?$_(o,A*2,c,Y):0;st=(.27+.095*k+.24*et+.39*H*H)*(1-.19*q)+.84*Y*(1-.83*q);const Z=He(0,-.357*X+.389*k+.849*$),Q=Z*Z,ht=Q*Q;z=(T*ht*ht*Q+.017*H*H*H)*(1-.65*q)}n[at]=Sa((S*st+z)*(p?p[U]:1)),n[at+1]=Sa((D*st+z)*(p?p[U+1]:1)),n[at+2]=Sa((w*st+z)*(p?p[U+2]:1)),X=-X,k=-k,$=-$}}}function du(n,t,e,i,r,s,a,o,c,l){const u=s?9:6;for(let h=e;h+2<i;h+=3){let f=(t?t[h]:h)*u,m=(t?t[h+1]:h+1)*u,_=(t?t[h+2]:h+2)*u,g=!1;if(n[f+1]>n[m+1]){const Et=f;f=m,m=Et,g=!g}if(n[m+1]>n[_+1]){const Et=m;m=_,_=Et,g=!g}if(n[f+1]>n[m+1]){const Et=f;f=m,m=Et,g=!g}const p=n[f],d=n[f+1],M=n[m+1],v=n[_+1],S=He(0,uu(d)),D=nn(o-1,fu(v));if(S>D)continue;const w=n[m]-p,C=M-d,T=n[_]-p,y=v-d,x=w*y-T*C;if(!(df(x)>1e-7))continue;const E=n[f+2],R=n[m+2]-E,A=n[_+2]-E,P=s&&x>0!==g,U=P&&!l?6:3,N=n[f+U],F=n[f+U+1],B=n[f+U+2],X=n[m+U]-N,k=n[m+U+1]-F,$=n[m+U+2]-B,at=n[_+U]-N,st=n[_+U+1]-F,z=n[_+U+2]-B,Y=T/y,et=C?w/C:0,H=y===C?0:(T-w)/(y-C),q=y/x,Z=-C/x,Q=-T/x,ht=w/x,vt=R*q+A*Z,gt=R*Q+A*ht,O=f/9,Pt=m/9,At=_/9,Lt=P?-1:1,dt=P?7:6;l&&k_(l,O,Pt,At,q,Z,Q,ht);for(let Et=S;Et<=D;Et++){const W=Et-d,L=p+W*Y,b=Et<M||M===v?p+W*et:n[m]+(Et-M)*H,V=He(0,uu(nn(L,b)-1e-6)),J=nn(a-1,fu(He(L,b)+1e-6));if(V>J)continue;const rt=V-p;let it=E+rt*vt+W*gt;if(!s){for(let Mt=Et*a+V,nt=Et*a+J;Mt<=nt;Mt++,it+=vt)it<r[Mt]&&(r[Mt]=it);continue}let St=rt*q+W*Q,pt=rt*Z+W*ht;for(let Mt=Et*a+V,nt=Et*a+J;Mt<=nt;Mt++,it+=vt,St+=q,pt+=Z){if(it>r[Mt]||it<-1||it>1)continue;r[Mt]=it;const K=Mt*4;if(l){const lt=n[f+dt]*(1-St-pt)+n[m+dt]*St+n[_+dt]*pt;V_(l,s,K,O,Pt,At,St,pt,Lt*(N+St*X+pt*at),Lt*(F+St*k+pt*st),Lt*(B+St*$+pt*z),lt),s[K+3]=c;continue}s[K]=N+St*X+pt*at,s[K+1]=F+St*k+pt*st,s[K+2]=B+St*$+pt*z,s[K+3]=c}}}}function Z_(n,t,e,i,r){const s=e*8;for(let a=0,o=0;a<i;a++)for(let c=0,l=a*2*s;c<e;c++,l+=8,o+=4){const u=n[l+3],h=n[l+7],f=n[l+s+3],m=n[l+s+7],_=u+h+f+m;if(_===0)continue;const g=r&&_===1020?r(l/4,c,a):1;for(let p=0;p<3;p++){const d=l+p;t[o+p]=g*(u*n[d]+h*n[d+4]+f*n[d+s]+m*n[d+s+4])/_}t[o+3]=_/4}}function u1(n,{antialias:t=!1,backdrop:e=!1}={}){const i=n.getContext("2d",{alpha:!0});if(!i)throw new Error("Canvas 2D unavailable");let r,s,a,o,c,l,u=new Float32Array(0);const h=new se,f=new se,m=new qt,_=new se,g=new se,p=new se().makeTranslation(0,25,0),d=e&&t?q_:X_,M=new WeakMap,v=new Float32Array(Ge*Ge);function S(T,y,x=!1){T=He(1,T),y=He(1,y);const E=t?nn(1,Tr(145e4/(T*y))):x?nn(1,Tr(27e4/(T*y))):nn(He(1.2,globalThis.devicePixelRatio||1),1.7,Tr(59e4/(T*y))),R=He(1,bi(T*E)),A=He(1,bi(y*E));r&&n.width===R&&n.height===A||(n.width=R,n.height=A,r=i.createImageData(R,A),o=t?2*R:R,c=t?2*A:A,s=t?new Uint8ClampedArray(o*c*4):r.data,a=new Float32Array(o*c))}function D(T,y,x,E,R){var N;if(!(y!=null&&y.visible)||!y.color||y.isShadowMaterial||y.opacity<=0||E<=x)return;const A=T.attributes.position.count*9;A>u.length&&(u=new Float32Array(A));const P=t&&!y.isMeshBasicMaterial&&(T.attributes.flatPos||Number.isInteger(T.userData.fabricIndex))?z_(T,y):null;P&&(l=!0),K_(u,T,y,f,m,o,c,R,v,P,d.elements);const U=y.transparent?bi(255*y.opacity):255;du(u,(N=T.index)==null?void 0:N.array,x,E,a,s,o,c,U,P)}function w(T,y){if(r){if(l=!1,s.fill(0),a.fill(1/0),T.updateMatrixWorld(),y.updateMatrixWorld(),v.fill(1/0),_.copy(y.matrixWorldInverse).setPosition(0,0,0).multiply(p).premultiply(d),T.traverseVisible(x=>{var P,U,N,F;if(!x.isMesh||x.userData.skipSoftware||!x.layers.test(y.layers)||!(x.castShadow||x.receiveShadow))return;const E=x.geometry,R=E.attributes.position;if(!R||((P=x.material)==null?void 0:P.visible)===!1||(U=x.material)!=null&&U.isShadowMaterial)return;let A=M.get(x);if((!A||A.length<R.count*6)&&(A=new Float32Array(R.count*6),M.set(x,A)),Y_(A,R,g.multiplyMatrices(_,x.matrixWorld)),x.castShadow){const B=E.drawRange.start,X=nn(B+E.drawRange.count,((N=E.index)==null?void 0:N.count)??R.count);du(A,(F=E.index)==null?void 0:F.array,B,X,v,null,Ge,Ge,255)}}),T.traverseVisible(x=>{var N;if(!x.isMesh||x.userData.skipSoftware||!x.layers.test(y.layers))return;const E=x.geometry,R=x.material;if(!E.attributes.position)return;h.multiplyMatrices(y.matrixWorldInverse,x.matrixWorld),f.multiplyMatrices(y.projectionMatrix,h),m.getNormalMatrix(h);const A=E.drawRange.start,P=nn(A+E.drawRange.count,((N=E.index)==null?void 0:N.count)??E.attributes.position.count),U=x.receiveShadow?M.get(x):null;if(Array.isArray(R))for(const F of E.groups)D(E,R[F.materialIndex],He(A,F.start),nn(P,F.start+F.count),U);else D(E,R,A,P,U)}),t){r.data.fill(0);const x=y.isOrthographicCamera?(y.top-y.bottom)/y.zoom/c:0,E=l&&x>0?G_(a,o,c,(y.far-y.near)/2,x):null;Z_(s,r.data,n.width,n.height,E),e&&E&&W_(r.data,n.width,n.height,2*x)}i.putImageData(r,0,0)}}function C(){s=r=a=null,u=new Float32Array(0),n.width=n.height=1}return{setSize:S,render:w,dispose:C}}export{ms as B,e1 as D,Fn as F,t1 as H,Qs as M,Hu as O,_f as P,n1 as R,Q_ as S,mt as V,J_ as W,Wg as a,Xl as b,c1 as c,a1 as d,i1 as e,l1 as f,r1 as g,Cg as h,o1 as i,vs as j,ln as k,Cc as l,bn as m,Bn as n,Ee as o,s1 as p,M_ as q,u1 as s};
