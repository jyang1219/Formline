import{as as Ts,at as Ff,t as Zt,f as Zc,u as jc,au as Of,av as Pu,aq as Bf,ar as zf,aw as Du}from"./index-CxxjjUJc.js";const kf=[[["K-44",307,1.01,52.61,6.5,24.09,8.74],["K-30",389,1.13,56.66,6.5,19.55,47.79]],[["K-39",298,.95,48.21,8.4,23.94,23.53]],[["K-23",324,1.55,83.33,2,11.09,15.71]],[["K-25",397,1.64,84.61,2,17.08,1.57]],[["K-19",146,.51,40.1,8,24.9,25.54],["K-10",211,.52,40.15,7,26.66,30.95],["K-36",276,.67,52.92,7.29,21.08,30.64]],[["K-43",277,1.12,43.28,9.67,20.28,26.72]],[["W-18",255,.69,67.68,8,11.51,37.21]]],Ni=(n,t,e)=>Math.max(t,Math.min(e,n));function Hf(n,t){const e=Ts(n),i=kf[e];let r=i[0],s=r;for(const c of i){if(s=c,c[1]>=t)break;r=c}t===s[1]&&(r=s);const a=r===s?0:(t-r[1])/(s[1]-r[1]),o=c=>r[c]+(s[c]-r[c])*a;return{proxy:e!==n,ids:r===s?[r[0]]:[r[0],s[0]],gsm:o(1),mm:o(2),dc:o(3),folds:o(4),height:o(5),uneven:o(6)}}function Xr(n){const t=Ni(Number(n==null?void 0:n.weight)||360,125,600),e=Hf(n==null?void 0:n.mat,t),i=Ff(n==null?void 0:n.mat),r=Ni(t/e.gsm,.6,1.65),s=Math.sqrt((100-e.dc)/50),a=e.height/22,o=Ni((.72*s+.28*a)*r**-.32*i,.5,1.23),c=Ni((7.5/e.folds)**.6/Math.sqrt(i),.81,1.42),l=(n==null?void 0:n.mat)===5?(3.08/1.44*(1.31/1.09))**.3:1;return{compliance:Ni(s**2*i/Math.sqrt(r),.5,1.35),softness:o,spacing:c,grain:l,depth:Ni((.65*a+.35*s)*r**-.28*i,.49,1.3),skew:Ni(e.uneven/100,.05,.42),skin:(e.mm*r**.5-1)/20}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Nc="170",Vf=0,Jc=1,Gf=2,Lu=1,Wf=2,ti=3,Ii=0,un=1,xn=2,Ci=0,Lr=1,Qc=2,tl=3,el=4,Xf=5,Ki=100,qf=101,Yf=102,$f=103,Kf=104,Zf=200,jf=201,Jf=202,Qf=203,Fa=204,Oa=205,th=206,eh=207,nh=208,ih=209,rh=210,sh=211,oh=212,ah=213,ch=214,Ba=0,za=1,ka=2,Br=3,Ha=4,Va=5,Ga=6,Wa=7,Iu=0,lh=1,uh=2,Pi=0,fh=1,hh=2,dh=3,ph=4,mh=5,gh=6,_h=7,Uu=300,zr=301,kr=302,Xa=303,qa=304,bo=306,_o=1e3,Ji=1001,Ya=1002,Sn=1003,vh=1004,Us=1005,zn=1006,Co=1007,Ai=1008,ui=1009,Nu=1010,Fu=1011,xs=1012,Fc=1013,er=1014,oi=1015,As=1016,Oc=1017,Bc=1018,Hr=1020,Ou=35902,Bu=1021,zu=1022,kn=1023,ku=1024,Hu=1025,Ir=1026,Vr=1027,Vu=1028,zc=1029,Gu=1030,kc=1031,Hc=1033,ao=33776,co=33777,lo=33778,uo=33779,$a=35840,Ka=35841,Za=35842,ja=35843,Ja=36196,Qa=37492,tc=37496,ec=37808,nc=37809,ic=37810,rc=37811,sc=37812,oc=37813,ac=37814,cc=37815,lc=37816,uc=37817,fc=37818,hc=37819,dc=37820,pc=37821,fo=36492,mc=36494,gc=36495,Wu=36283,_c=36284,vc=36285,xc=36286,xh=3200,Mh=3201,Xu=0,Sh=1,Ti="",An="srgb",qr="srgb-linear",To="linear",xe="srgb",ir=7680,nl=519,yh=512,Eh=513,bh=514,qu=515,Th=516,Ah=517,wh=518,Rh=519,il=35044,Vc=35048,rl="300 es",ai=2e3,vo=2001;class Yr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const r=this._listeners[t];if(r!==void 0){const s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,t);t.target=null}}}const Xe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Po=Math.PI/180,Mc=180/Math.PI;function ws(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Xe[n&255]+Xe[n>>8&255]+Xe[n>>16&255]+Xe[n>>24&255]+"-"+Xe[t&255]+Xe[t>>8&255]+"-"+Xe[t>>16&15|64]+Xe[t>>24&255]+"-"+Xe[e&63|128]+Xe[e>>8&255]+"-"+Xe[e>>16&255]+Xe[e>>24&255]+Xe[i&255]+Xe[i>>8&255]+Xe[i>>16&255]+Xe[i>>24&255]).toLowerCase()}function ln(n,t,e){return Math.max(t,Math.min(e,n))}function Ch(n,t){return(n%t+t)%t}function Do(n,t,e){return(1-e)*n+e*t}function Kr(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function an(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class fe{constructor(t=0,e=0){fe.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ln(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),r=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*i-a*r+t.x,this.y=s*r+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class jt{constructor(t,e,i,r,s,a,o,c,l){jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,a,o,c,l)}set(t,e,i,r,s,a,o,c,l){const u=this.elements;return u[0]=t,u[1]=r,u[2]=o,u[3]=e,u[4]=s,u[5]=c,u[6]=i,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,r=e.elements,s=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],u=i[4],h=i[7],f=i[2],m=i[5],g=i[8],_=r[0],p=r[3],d=r[6],x=r[1],M=r[4],S=r[7],P=r[2],y=r[5],C=r[8];return s[0]=a*_+o*x+c*P,s[3]=a*p+o*M+c*y,s[6]=a*d+o*S+c*C,s[1]=l*_+u*x+h*P,s[4]=l*p+u*M+h*y,s[7]=l*d+u*S+h*C,s[2]=f*_+m*x+g*P,s[5]=f*p+m*M+g*y,s[8]=f*d+m*S+g*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8];return e*a*u-e*o*l-i*s*u+i*o*c+r*s*l-r*a*c}invert(){const t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],h=u*a-o*l,f=o*c-u*s,m=l*s-a*c,g=e*h+i*f+r*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=h*_,t[1]=(r*l-u*i)*_,t[2]=(o*i-r*a)*_,t[3]=f*_,t[4]=(u*e-r*c)*_,t[5]=(r*s-o*e)*_,t[6]=m*_,t[7]=(i*c-l*e)*_,t[8]=(a*e-i*s)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,s,a,o){const c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-r*l,r*c,-r*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Lo.makeScale(t,e)),this}rotate(t){return this.premultiply(Lo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Lo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Lo=new jt;function Yu(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function xo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ph(){const n=xo("canvas");return n.style.display="block",n}const sl={};function ls(n){n in sl||(sl[n]=!0,console.warn(n))}function Dh(n,t,e){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}function Lh(n){const t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Ih(n){const t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const oe={enabled:!0,workingColorSpace:qr,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===xe&&(n.r=li(n.r),n.g=li(n.g),n.b=li(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===xe&&(n.r=Ur(n.r),n.g=Ur(n.g),n.b=Ur(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Ti?To:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function li(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ur(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const ol=[.64,.33,.3,.6,.15,.06],al=[.2126,.7152,.0722],cl=[.3127,.329],ll=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ul=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);oe.define({[qr]:{primaries:ol,whitePoint:cl,transfer:To,toXYZ:ll,fromXYZ:ul,luminanceCoefficients:al,workingColorSpaceConfig:{unpackColorSpace:An},outputColorSpaceConfig:{drawingBufferColorSpace:An}},[An]:{primaries:ol,whitePoint:cl,transfer:xe,toXYZ:ll,fromXYZ:ul,luminanceCoefficients:al,outputColorSpaceConfig:{drawingBufferColorSpace:An}}});let rr;class Uh{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{rr===void 0&&(rr=xo("canvas")),rr.width=t.width,rr.height=t.height;const i=rr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=rr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=xo("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const r=i.getImageData(0,0,t.width,t.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=li(s[a]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(li(e[i]/255)*255):e[i]=li(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Nh=0;class $u{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Nh++}),this.uuid=ws(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Io(r[a].image)):s.push(Io(r[a]))}else s=Io(r);i.url=s}return e||(t.images[this.uuid]=i),i}}function Io(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Uh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Fh=0;class sn extends Yr{constructor(t=sn.DEFAULT_IMAGE,e=sn.DEFAULT_MAPPING,i=Ji,r=Ji,s=zn,a=Ai,o=kn,c=ui,l=sn.DEFAULT_ANISOTROPY,u=Ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fh++}),this.uuid=ws(),this.name="",this.source=new $u(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Uu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case _o:t.x=t.x-Math.floor(t.x);break;case Ji:t.x=t.x<0?0:1;break;case Ya:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case _o:t.y=t.y-Math.floor(t.y);break;case Ji:t.y=t.y<0?0:1;break;case Ya:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=Uu;sn.DEFAULT_ANISOTROPY=1;class be{constructor(t=0,e=0,i=0,r=1){be.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,r){return this.x=t,this.y=e,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,r=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*e+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*e+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*e+a[7]*i+a[11]*r+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,r,s;const c=t.elements,l=c[0],u=c[4],h=c[8],f=c[1],m=c[5],g=c[9],_=c[2],p=c[6],d=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+_)<.1&&Math.abs(g+p)<.1&&Math.abs(l+m+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(l+1)/2,S=(m+1)/2,P=(d+1)/2,y=(u+f)/4,C=(h+_)/4,A=(g+p)/4;return M>S&&M>P?M<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(M),r=y/i,s=C/i):S>P?S<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),i=y/r,s=A/r):P<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(P),i=C/s,r=A/s),this.set(i,r,s,e),this}let x=Math.sqrt((p-g)*(p-g)+(h-_)*(h-_)+(f-u)*(f-u));return Math.abs(x)<.001&&(x=1),this.x=(p-g)/x,this.y=(h-_)/x,this.z=(f-u)/x,this.w=Math.acos((l+m+d-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Oh extends Yr{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new be(0,0,t,e),this.scissorTest=!1,this.viewport=new be(0,0,t,e);const r={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new sn(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,r=t.textures.length;i<r;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new $u(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class nr extends Oh{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Ku extends sn{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Bh extends sn{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Rs{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,s,a,o){let c=i[r+0],l=i[r+1],u=i[r+2],h=i[r+3];const f=s[a+0],m=s[a+1],g=s[a+2],_=s[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h;return}if(o===1){t[e+0]=f,t[e+1]=m,t[e+2]=g,t[e+3]=_;return}if(h!==_||c!==f||l!==m||u!==g){let p=1-o;const d=c*f+l*m+u*g+h*_,x=d>=0?1:-1,M=1-d*d;if(M>Number.EPSILON){const P=Math.sqrt(M),y=Math.atan2(P,d*x);p=Math.sin(p*y)/P,o=Math.sin(o*y)/P}const S=o*x;if(c=c*p+f*S,l=l*p+m*S,u=u*p+g*S,h=h*p+_*S,p===1-o){const P=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=P,l*=P,u*=P,h*=P}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,r,s,a){const o=i[r],c=i[r+1],l=i[r+2],u=i[r+3],h=s[a],f=s[a+1],m=s[a+2],g=s[a+3];return t[e]=o*g+u*h+c*m-l*f,t[e+1]=c*g+u*f+l*h-o*m,t[e+2]=l*g+u*m+o*f-c*h,t[e+3]=u*g-o*h-c*f-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,r=t._y,s=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(i/2),u=o(r/2),h=o(s/2),f=c(i/2),m=c(r/2),g=c(s/2);switch(a){case"XYZ":this._x=f*u*h+l*m*g,this._y=l*m*h-f*u*g,this._z=l*u*g+f*m*h,this._w=l*u*h-f*m*g;break;case"YXZ":this._x=f*u*h+l*m*g,this._y=l*m*h-f*u*g,this._z=l*u*g-f*m*h,this._w=l*u*h+f*m*g;break;case"ZXY":this._x=f*u*h-l*m*g,this._y=l*m*h+f*u*g,this._z=l*u*g+f*m*h,this._w=l*u*h-f*m*g;break;case"ZYX":this._x=f*u*h-l*m*g,this._y=l*m*h+f*u*g,this._z=l*u*g-f*m*h,this._w=l*u*h+f*m*g;break;case"YZX":this._x=f*u*h+l*m*g,this._y=l*m*h+f*u*g,this._z=l*u*g-f*m*h,this._w=l*u*h-f*m*g;break;case"XZY":this._x=f*u*h-l*m*g,this._y=l*m*h-f*u*g,this._z=l*u*g+f*m*h,this._w=l*u*h+f*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],r=e[4],s=e[8],a=e[1],o=e[5],c=e[9],l=e[2],u=e[6],h=e[10],f=i+o+h;if(f>0){const m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(u-c)*m,this._y=(s-l)*m,this._z=(a-r)*m}else if(i>o&&i>h){const m=2*Math.sqrt(1+i-o-h);this._w=(u-c)/m,this._x=.25*m,this._y=(r+a)/m,this._z=(s+l)/m}else if(o>h){const m=2*Math.sqrt(1+o-i-h);this._w=(s-l)/m,this._x=(r+a)/m,this._y=.25*m,this._z=(c+u)/m}else{const m=2*Math.sqrt(1+h-i-o);this._w=(a-r)/m,this._x=(s+l)/m,this._y=(c+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ln(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,r=t._y,s=t._z,a=t._w,o=e._x,c=e._y,l=e._z,u=e._w;return this._x=i*u+a*o+r*l-s*c,this._y=r*u+a*c+s*o-i*l,this._z=s*u+a*l+i*c-r*o,this._w=a*u-i*o-r*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,r=this._y,s=this._z,a=this._w;let o=a*t._w+i*t._x+r*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;const c=1-o*o;if(c<=Number.EPSILON){const m=1-e;return this._w=m*a+e*this._w,this._x=m*i+e*this._x,this._y=m*r+e*this._y,this._z=m*s+e*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,o),h=Math.sin((1-e)*u)/l,f=Math.sin(e*u)/l;return this._w=a*h+this._w*f,this._x=i*h+this._x*f,this._y=r*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class mt{constructor(t=0,e=0,i=0){mt.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(fl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(fl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*r,this.y=s[1]*e+s[4]*i+s[7]*r,this.z=s[2]*e+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,r=this.z,s=t.elements,a=1/(s[3]*e+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*e+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*e+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(t){const e=this.x,i=this.y,r=this.z,s=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*r-o*i),u=2*(o*e-s*r),h=2*(s*i-a*e);return this.x=e+c*l+a*h-o*u,this.y=i+c*u+o*l-s*h,this.z=r+c*h+s*u-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*r,this.y=s[1]*e+s[5]*i+s[9]*r,this.z=s[2]*e+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,r=t.y,s=t.z,a=e.x,o=e.y,c=e.z;return this.x=r*c-s*o,this.y=s*a-i*c,this.z=i*o-r*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Uo.copy(this).projectOnVector(t),this.sub(Uo)}reflect(t){return this.sub(Uo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ln(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Uo=new mt,fl=new Rs;class Cs{constructor(t=new mt(1/0,1/0,1/0),e=new mt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Dn):Dn.fromBufferAttribute(s,a),Dn.applyMatrix4(t.matrixWorld),this.expandByPoint(Dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ns.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ns.copy(i.boundingBox)),Ns.applyMatrix4(t.matrixWorld),this.union(Ns)}const r=t.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Dn),Dn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Zr),Fs.subVectors(this.max,Zr),sr.subVectors(t.a,Zr),or.subVectors(t.b,Zr),ar.subVectors(t.c,Zr),di.subVectors(or,sr),pi.subVectors(ar,or),Fi.subVectors(sr,ar);let e=[0,-di.z,di.y,0,-pi.z,pi.y,0,-Fi.z,Fi.y,di.z,0,-di.x,pi.z,0,-pi.x,Fi.z,0,-Fi.x,-di.y,di.x,0,-pi.y,pi.x,0,-Fi.y,Fi.x,0];return!No(e,sr,or,ar,Fs)||(e=[1,0,0,0,1,0,0,0,1],!No(e,sr,or,ar,Fs))?!1:(Os.crossVectors(di,pi),e=[Os.x,Os.y,Os.z],No(e,sr,or,ar,Fs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Dn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:($n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),$n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),$n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),$n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),$n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),$n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),$n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),$n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints($n),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const $n=[new mt,new mt,new mt,new mt,new mt,new mt,new mt,new mt],Dn=new mt,Ns=new Cs,sr=new mt,or=new mt,ar=new mt,di=new mt,pi=new mt,Fi=new mt,Zr=new mt,Fs=new mt,Os=new mt,Oi=new mt;function No(n,t,e,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){Oi.fromArray(n,s);const o=r.x*Math.abs(Oi.x)+r.y*Math.abs(Oi.y)+r.z*Math.abs(Oi.z),c=t.dot(Oi),l=e.dot(Oi),u=i.dot(Oi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}const zh=new Cs,jr=new mt,Fo=new mt;class Gc{constructor(t=new mt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):zh.setFromPoints(t).getCenter(i);let r=0;for(let s=0,a=t.length;s<a;s++)r=Math.max(r,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;jr.subVectors(t,this.center);const e=jr.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(jr,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Fo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(jr.copy(t.center).add(Fo)),this.expandByPoint(jr.copy(t.center).sub(Fo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Kn=new mt,Oo=new mt,Bs=new mt,mi=new mt,Bo=new mt,zs=new mt,zo=new mt;class Zu{constructor(t=new mt,e=new mt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Kn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Kn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Kn.copy(this.origin).addScaledVector(this.direction,e),Kn.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){Oo.copy(t).add(e).multiplyScalar(.5),Bs.copy(e).sub(t).normalize(),mi.copy(this.origin).sub(Oo);const s=t.distanceTo(e)*.5,a=-this.direction.dot(Bs),o=mi.dot(this.direction),c=-mi.dot(Bs),l=mi.lengthSq(),u=Math.abs(1-a*a);let h,f,m,g;if(u>0)if(h=a*c-o,f=a*o-c,g=s*u,h>=0)if(f>=-g)if(f<=g){const _=1/u;h*=_,f*=_,m=h*(h+a*f+2*o)+f*(a*h+f+2*c)+l}else f=s,h=Math.max(0,-(a*f+o)),m=-h*h+f*(f+2*c)+l;else f=-s,h=Math.max(0,-(a*f+o)),m=-h*h+f*(f+2*c)+l;else f<=-g?(h=Math.max(0,-(-a*s+o)),f=h>0?-s:Math.min(Math.max(-s,-c),s),m=-h*h+f*(f+2*c)+l):f<=g?(h=0,f=Math.min(Math.max(-s,-c),s),m=f*(f+2*c)+l):(h=Math.max(0,-(a*s+o)),f=h>0?s:Math.min(Math.max(-s,-c),s),m=-h*h+f*(f+2*c)+l);else f=a>0?-s:s,h=Math.max(0,-(a*f+o)),m=-h*h+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Oo).addScaledVector(Bs,f),m}intersectSphere(t,e){Kn.subVectors(t.center,this.origin);const i=Kn.dot(this.direction),r=Kn.dot(Kn)-i*i,s=t.radius*t.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,s,a,o,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(i=(t.min.x-f.x)*l,r=(t.max.x-f.x)*l):(i=(t.max.x-f.x)*l,r=(t.min.x-f.x)*l),u>=0?(s=(t.min.y-f.y)*u,a=(t.max.y-f.y)*u):(s=(t.max.y-f.y)*u,a=(t.min.y-f.y)*u),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),h>=0?(o=(t.min.z-f.z)*h,c=(t.max.z-f.z)*h):(o=(t.max.z-f.z)*h,c=(t.min.z-f.z)*h),i>c||o>r)||((o>i||i!==i)&&(i=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,Kn)!==null}intersectTriangle(t,e,i,r,s){Bo.subVectors(e,t),zs.subVectors(i,t),zo.crossVectors(Bo,zs);let a=this.direction.dot(zo),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;mi.subVectors(this.origin,t);const c=o*this.direction.dot(zs.crossVectors(mi,zs));if(c<0)return null;const l=o*this.direction.dot(Bo.cross(mi));if(l<0||c+l>a)return null;const u=-o*mi.dot(zo);return u<0?null:this.at(u/a,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ge{constructor(t,e,i,r,s,a,o,c,l,u,h,f,m,g,_,p){ge.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,a,o,c,l,u,h,f,m,g,_,p)}set(t,e,i,r,s,a,o,c,l,u,h,f,m,g,_,p){const d=this.elements;return d[0]=t,d[4]=e,d[8]=i,d[12]=r,d[1]=s,d[5]=a,d[9]=o,d[13]=c,d[2]=l,d[6]=u,d[10]=h,d[14]=f,d[3]=m,d[7]=g,d[11]=_,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ge().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,r=1/cr.setFromMatrixColumn(t,0).length(),s=1/cr.setFromMatrixColumn(t,1).length(),a=1/cr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,r=t.y,s=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){const f=a*u,m=a*h,g=o*u,_=o*h;e[0]=c*u,e[4]=-c*h,e[8]=l,e[1]=m+g*l,e[5]=f-_*l,e[9]=-o*c,e[2]=_-f*l,e[6]=g+m*l,e[10]=a*c}else if(t.order==="YXZ"){const f=c*u,m=c*h,g=l*u,_=l*h;e[0]=f+_*o,e[4]=g*o-m,e[8]=a*l,e[1]=a*h,e[5]=a*u,e[9]=-o,e[2]=m*o-g,e[6]=_+f*o,e[10]=a*c}else if(t.order==="ZXY"){const f=c*u,m=c*h,g=l*u,_=l*h;e[0]=f-_*o,e[4]=-a*h,e[8]=g+m*o,e[1]=m+g*o,e[5]=a*u,e[9]=_-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const f=a*u,m=a*h,g=o*u,_=o*h;e[0]=c*u,e[4]=g*l-m,e[8]=f*l+_,e[1]=c*h,e[5]=_*l+f,e[9]=m*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const f=a*c,m=a*l,g=o*c,_=o*l;e[0]=c*u,e[4]=_-f*h,e[8]=g*h+m,e[1]=h,e[5]=a*u,e[9]=-o*u,e[2]=-l*u,e[6]=m*h+g,e[10]=f-_*h}else if(t.order==="XZY"){const f=a*c,m=a*l,g=o*c,_=o*l;e[0]=c*u,e[4]=-h,e[8]=l*u,e[1]=f*h+_,e[5]=a*u,e[9]=m*h-g,e[2]=g*h-m,e[6]=o*u,e[10]=_*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(kh,t,Hh)}lookAt(t,e,i){const r=this.elements;return mn.subVectors(t,e),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),gi.crossVectors(i,mn),gi.lengthSq()===0&&(Math.abs(i.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),gi.crossVectors(i,mn)),gi.normalize(),ks.crossVectors(mn,gi),r[0]=gi.x,r[4]=ks.x,r[8]=mn.x,r[1]=gi.y,r[5]=ks.y,r[9]=mn.y,r[2]=gi.z,r[6]=ks.z,r[10]=mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,r=e.elements,s=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],u=i[1],h=i[5],f=i[9],m=i[13],g=i[2],_=i[6],p=i[10],d=i[14],x=i[3],M=i[7],S=i[11],P=i[15],y=r[0],C=r[4],A=r[8],E=r[12],v=r[1],b=r[5],R=r[9],L=r[13],T=r[2],D=r[6],I=r[10],z=r[14],U=r[3],V=r[7],G=r[11],Z=r[15];return s[0]=a*y+o*v+c*T+l*U,s[4]=a*C+o*b+c*D+l*V,s[8]=a*A+o*R+c*I+l*G,s[12]=a*E+o*L+c*z+l*Z,s[1]=u*y+h*v+f*T+m*U,s[5]=u*C+h*b+f*D+m*V,s[9]=u*A+h*R+f*I+m*G,s[13]=u*E+h*L+f*z+m*Z,s[2]=g*y+_*v+p*T+d*U,s[6]=g*C+_*b+p*D+d*V,s[10]=g*A+_*R+p*I+d*G,s[14]=g*E+_*L+p*z+d*Z,s[3]=x*y+M*v+S*T+P*U,s[7]=x*C+M*b+S*D+P*V,s[11]=x*A+M*R+S*I+P*G,s[15]=x*E+M*L+S*z+P*Z,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],r=t[8],s=t[12],a=t[1],o=t[5],c=t[9],l=t[13],u=t[2],h=t[6],f=t[10],m=t[14],g=t[3],_=t[7],p=t[11],d=t[15];return g*(+s*c*h-r*l*h-s*o*f+i*l*f+r*o*m-i*c*m)+_*(+e*c*m-e*l*f+s*a*f-r*a*m+r*l*u-s*c*u)+p*(+e*l*h-e*o*m-s*a*h+i*a*m+s*o*u-i*l*u)+d*(-r*o*u-e*c*h+e*o*f+r*a*h-i*a*f+i*c*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],h=t[9],f=t[10],m=t[11],g=t[12],_=t[13],p=t[14],d=t[15],x=h*p*l-_*f*l+_*c*m-o*p*m-h*c*d+o*f*d,M=g*f*l-u*p*l-g*c*m+a*p*m+u*c*d-a*f*d,S=u*_*l-g*h*l+g*o*m-a*_*m-u*o*d+a*h*d,P=g*h*c-u*_*c-g*o*f+a*_*f+u*o*p-a*h*p,y=e*x+i*M+r*S+s*P;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/y;return t[0]=x*C,t[1]=(_*f*s-h*p*s-_*r*m+i*p*m+h*r*d-i*f*d)*C,t[2]=(o*p*s-_*c*s+_*r*l-i*p*l-o*r*d+i*c*d)*C,t[3]=(h*c*s-o*f*s-h*r*l+i*f*l+o*r*m-i*c*m)*C,t[4]=M*C,t[5]=(u*p*s-g*f*s+g*r*m-e*p*m-u*r*d+e*f*d)*C,t[6]=(g*c*s-a*p*s-g*r*l+e*p*l+a*r*d-e*c*d)*C,t[7]=(a*f*s-u*c*s+u*r*l-e*f*l-a*r*m+e*c*m)*C,t[8]=S*C,t[9]=(g*h*s-u*_*s-g*i*m+e*_*m+u*i*d-e*h*d)*C,t[10]=(a*_*s-g*o*s+g*i*l-e*_*l-a*i*d+e*o*d)*C,t[11]=(u*o*s-a*h*s-u*i*l+e*h*l+a*i*m-e*o*m)*C,t[12]=P*C,t[13]=(u*_*r-g*h*r+g*i*f-e*_*f-u*i*p+e*h*p)*C,t[14]=(g*o*r-a*_*r-g*i*c+e*_*c+a*i*p-e*o*p)*C,t[15]=(a*h*r-u*o*r+u*i*c-e*h*c-a*i*f+e*o*f)*C,this}scale(t){const e=this.elements,i=t.x,r=t.y,s=t.z;return e[0]*=i,e[4]*=r,e[8]*=s,e[1]*=i,e[5]*=r,e[9]*=s,e[2]*=i,e[6]*=r,e[10]*=s,e[3]*=i,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),r=Math.sin(e),s=1-i,a=t.x,o=t.y,c=t.z,l=s*a,u=s*o;return this.set(l*a+i,l*o-r*c,l*c+r*o,0,l*o+r*c,u*o+i,u*c-r*a,0,l*c-r*o,u*c+r*a,s*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,s,a){return this.set(1,i,s,0,t,1,a,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){const r=this.elements,s=e._x,a=e._y,o=e._z,c=e._w,l=s+s,u=a+a,h=o+o,f=s*l,m=s*u,g=s*h,_=a*u,p=a*h,d=o*h,x=c*l,M=c*u,S=c*h,P=i.x,y=i.y,C=i.z;return r[0]=(1-(_+d))*P,r[1]=(m+S)*P,r[2]=(g-M)*P,r[3]=0,r[4]=(m-S)*y,r[5]=(1-(f+d))*y,r[6]=(p+x)*y,r[7]=0,r[8]=(g+M)*C,r[9]=(p-x)*C,r[10]=(1-(f+_))*C,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){const r=this.elements;let s=cr.set(r[0],r[1],r[2]).length();const a=cr.set(r[4],r[5],r[6]).length(),o=cr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],Ln.copy(this);const l=1/s,u=1/a,h=1/o;return Ln.elements[0]*=l,Ln.elements[1]*=l,Ln.elements[2]*=l,Ln.elements[4]*=u,Ln.elements[5]*=u,Ln.elements[6]*=u,Ln.elements[8]*=h,Ln.elements[9]*=h,Ln.elements[10]*=h,e.setFromRotationMatrix(Ln),i.x=s,i.y=a,i.z=o,this}makePerspective(t,e,i,r,s,a,o=ai){const c=this.elements,l=2*s/(e-t),u=2*s/(i-r),h=(e+t)/(e-t),f=(i+r)/(i-r);let m,g;if(o===ai)m=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(o===vo)m=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,r,s,a,o=ai){const c=this.elements,l=1/(e-t),u=1/(i-r),h=1/(a-s),f=(e+t)*l,m=(i+r)*u;let g,_;if(o===ai)g=(a+s)*h,_=-2*h;else if(o===vo)g=s*h,_=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const cr=new mt,Ln=new ge,kh=new mt(0,0,0),Hh=new mt(1,1,1),gi=new mt,ks=new mt,mn=new mt,hl=new ge,dl=new Rs;class Yn{constructor(t=0,e=0,i=0,r=Yn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const r=t.elements,s=r[0],a=r[4],o=r[8],c=r[1],l=r[5],u=r[9],h=r[2],f=r[6],m=r[10];switch(e){case"XYZ":this._y=Math.asin(ln(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ln(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(ln(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-ln(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ln(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-ln(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return hl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(hl,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return dl.setFromEuler(this),this.setFromQuaternion(dl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Yn.DEFAULT_ORDER="XYZ";class Wc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Vh=0;const pl=new mt,lr=new Rs,Zn=new ge,Hs=new mt,Jr=new mt,Gh=new mt,Wh=new Rs,ml=new mt(1,0,0),gl=new mt(0,1,0),_l=new mt(0,0,1),vl={type:"added"},Xh={type:"removed"},ur={type:"childadded",child:null},ko={type:"childremoved",child:null};class Ge extends Yr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vh++}),this.uuid=ws(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ge.DEFAULT_UP.clone();const t=new mt,e=new Yn,i=new Rs,r=new mt(1,1,1);function s(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ge},normalMatrix:{value:new jt}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=Ge.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return lr.setFromAxisAngle(t,e),this.quaternion.multiply(lr),this}rotateOnWorldAxis(t,e){return lr.setFromAxisAngle(t,e),this.quaternion.premultiply(lr),this}rotateX(t){return this.rotateOnAxis(ml,t)}rotateY(t){return this.rotateOnAxis(gl,t)}rotateZ(t){return this.rotateOnAxis(_l,t)}translateOnAxis(t,e){return pl.copy(t).applyQuaternion(this.quaternion),this.position.add(pl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ml,t)}translateY(t){return this.translateOnAxis(gl,t)}translateZ(t){return this.translateOnAxis(_l,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Zn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Hs.copy(t):Hs.set(t,e,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Jr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zn.lookAt(Jr,Hs,this.up):Zn.lookAt(Hs,Jr,this.up),this.quaternion.setFromRotationMatrix(Zn),r&&(Zn.extractRotation(r.matrixWorld),lr.setFromRotationMatrix(Zn),this.quaternion.premultiply(lr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(vl),ur.child=t,this.dispatchEvent(ur),ur.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Xh),ko.child=t,this.dispatchEvent(ko),ko.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Zn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Zn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Zn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(vl),ur.child=t,this.dispatchEvent(ur),ur.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jr,t,Gh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jr,Wh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];s(t.shapes,h)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(t.materials,this.material[c]));r.material=o}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];r.animations.push(s(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),l=a(t.textures),u=a(t.images),h=a(t.shapes),f=a(t.skeletons),m=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=r,i;function a(o){const c=[];for(const l in o){const u=o[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const r=t.children[i];this.add(r.clone())}return this}}Ge.DEFAULT_UP=new mt(0,1,0);Ge.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const In=new mt,jn=new mt,Ho=new mt,Jn=new mt,fr=new mt,hr=new mt,xl=new mt,Vo=new mt,Go=new mt,Wo=new mt,Xo=new be,qo=new be,Yo=new be;class On{constructor(t=new mt,e=new mt,i=new mt){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,r){r.subVectors(i,e),In.subVectors(t,e),r.cross(In);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,i,r,s){In.subVectors(r,e),jn.subVectors(i,e),Ho.subVectors(t,e);const a=In.dot(In),o=In.dot(jn),c=In.dot(Ho),l=jn.dot(jn),u=jn.dot(Ho),h=a*l-o*o;if(h===0)return s.set(0,0,0),null;const f=1/h,m=(l*c-o*u)*f,g=(a*u-o*c)*f;return s.set(1-m-g,g,m)}static containsPoint(t,e,i,r){return this.getBarycoord(t,e,i,r,Jn)===null?!1:Jn.x>=0&&Jn.y>=0&&Jn.x+Jn.y<=1}static getInterpolation(t,e,i,r,s,a,o,c){return this.getBarycoord(t,e,i,r,Jn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Jn.x),c.addScaledVector(a,Jn.y),c.addScaledVector(o,Jn.z),c)}static getInterpolatedAttribute(t,e,i,r,s,a){return Xo.setScalar(0),qo.setScalar(0),Yo.setScalar(0),Xo.fromBufferAttribute(t,e),qo.fromBufferAttribute(t,i),Yo.fromBufferAttribute(t,r),a.setScalar(0),a.addScaledVector(Xo,s.x),a.addScaledVector(qo,s.y),a.addScaledVector(Yo,s.z),a}static isFrontFacing(t,e,i,r){return In.subVectors(i,e),jn.subVectors(t,e),In.cross(jn).dot(r)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,r){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,i,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return In.subVectors(this.c,this.b),jn.subVectors(this.a,this.b),In.cross(jn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return On.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return On.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,r,s){return On.getInterpolation(t,this.a,this.b,this.c,e,i,r,s)}containsPoint(t){return On.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return On.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,r=this.b,s=this.c;let a,o;fr.subVectors(r,i),hr.subVectors(s,i),Vo.subVectors(t,i);const c=fr.dot(Vo),l=hr.dot(Vo);if(c<=0&&l<=0)return e.copy(i);Go.subVectors(t,r);const u=fr.dot(Go),h=hr.dot(Go);if(u>=0&&h<=u)return e.copy(r);const f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return a=c/(c-u),e.copy(i).addScaledVector(fr,a);Wo.subVectors(t,s);const m=fr.dot(Wo),g=hr.dot(Wo);if(g>=0&&m<=g)return e.copy(s);const _=m*l-c*g;if(_<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(i).addScaledVector(hr,o);const p=u*g-m*h;if(p<=0&&h-u>=0&&m-g>=0)return xl.subVectors(s,r),o=(h-u)/(h-u+(m-g)),e.copy(r).addScaledVector(xl,o);const d=1/(p+_+f);return a=_*d,o=f*d,e.copy(i).addScaledVector(fr,a).addScaledVector(hr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const ju={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_i={h:0,s:0,l:0},Vs={h:0,s:0,l:0};function $o(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class ae{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=An){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.toWorkingColorSpace(this,e),this}setRGB(t,e,i,r=oe.workingColorSpace){return this.r=t,this.g=e,this.b=i,oe.toWorkingColorSpace(this,r),this}setHSL(t,e,i,r=oe.workingColorSpace){if(t=Ch(t,1),e=ln(e,0,1),i=ln(i,0,1),e===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+e):i+e-i*e,a=2*i-s;this.r=$o(a,s,t+1/3),this.g=$o(a,s,t),this.b=$o(a,s,t-1/3)}return oe.toWorkingColorSpace(this,r),this}setStyle(t,e=An){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=An){const i=ju[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=li(t.r),this.g=li(t.g),this.b=li(t.b),this}copyLinearToSRGB(t){return this.r=Ur(t.r),this.g=Ur(t.g),this.b=Ur(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=An){return oe.fromWorkingColorSpace(qe.copy(this),t),Math.round(ln(qe.r*255,0,255))*65536+Math.round(ln(qe.g*255,0,255))*256+Math.round(ln(qe.b*255,0,255))}getHexString(t=An){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.fromWorkingColorSpace(qe.copy(this),e);const i=qe.r,r=qe.g,s=qe.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let c,l;const u=(o+a)/2;if(o===a)c=0,l=0;else{const h=a-o;switch(l=u<=.5?h/(a+o):h/(2-a-o),a){case i:c=(r-s)/h+(r<s?6:0);break;case r:c=(s-i)/h+2;break;case s:c=(i-r)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=oe.workingColorSpace){return oe.fromWorkingColorSpace(qe.copy(this),e),t.r=qe.r,t.g=qe.g,t.b=qe.b,t}getStyle(t=An){oe.fromWorkingColorSpace(qe.copy(this),t);const e=qe.r,i=qe.g,r=qe.b;return t!==An?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(_i),this.setHSL(_i.h+t,_i.s+e,_i.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(_i),t.getHSL(Vs);const i=Do(_i.h,Vs.h,e),r=Do(_i.s,Vs.s,e),s=Do(_i.l,Vs.l,e);return this.setHSL(i,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*r,this.g=s[1]*e+s[4]*i+s[7]*r,this.b=s[2]*e+s[5]*i+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const qe=new ae;ae.NAMES=ju;let qh=0;class Ps extends Yr{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qh++}),this.uuid=ws(),this.name="",this.blending=Lr,this.side=Ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fa,this.blendDst=Oa,this.blendEquation=Ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ae(0,0,0),this.blendAlpha=0,this.depthFunc=Br,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ir,this.stencilZFail=ir,this.stencilZPass=ir,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Lr&&(i.blending=this.blending),this.side!==Ii&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Fa&&(i.blendSrc=this.blendSrc),this.blendDst!==Oa&&(i.blendDst=this.blendDst),this.blendEquation!==Ki&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Br&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==nl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ir&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ir&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ir&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const c=s[o];delete c.metadata,a.push(c)}return a}if(e){const s=r(t.textures),a=r(t.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const r=e.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ju extends Ps{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=Iu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Le=new mt,Gs=new fe;class Ce{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=il,this.updateRanges=[],this.gpuType=oi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Gs.fromBufferAttribute(this,e),Gs.applyMatrix3(t),this.setXY(e,Gs.x,Gs.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix3(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix4(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.applyNormalMatrix(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.transformDirection(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Kr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=an(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Kr(e,this.array)),e}setX(t,e){return this.normalized&&(e=an(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Kr(e,this.array)),e}setY(t,e){return this.normalized&&(e=an(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Kr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=an(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Kr(e,this.array)),e}setW(t,e){return this.normalized&&(e=an(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=an(e,this.array),i=an(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=an(e,this.array),i=an(i,this.array),r=an(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t*=this.itemSize,this.normalized&&(e=an(e,this.array),i=an(i,this.array),r=an(r,this.array),s=an(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==il&&(t.usage=this.usage),t}}class Ds extends Ce{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Qu extends Ce{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class qn extends Ce{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Yh=0;const yn=new ge,Ko=new Ge,dr=new mt,gn=new Cs,Qr=new Cs,Oe=new mt;class Vn extends Yr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yh++}),this.uuid=ws(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Yu(t)?Qu:Ds)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new jt().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return yn.makeRotationFromQuaternion(t),this.applyMatrix4(yn),this}rotateX(t){return yn.makeRotationX(t),this.applyMatrix4(yn),this}rotateY(t){return yn.makeRotationY(t),this.applyMatrix4(yn),this}rotateZ(t){return yn.makeRotationZ(t),this.applyMatrix4(yn),this}translate(t,e,i){return yn.makeTranslation(t,e,i),this.applyMatrix4(yn),this}scale(t,e,i){return yn.makeScale(t,e,i),this.applyMatrix4(yn),this}lookAt(t){return Ko.lookAt(t),Ko.updateMatrix(),this.applyMatrix4(Ko.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(dr).negate(),this.translate(dr.x,dr.y,dr.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let r=0,s=t.length;r<s;r++){const a=t[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new qn(i,3))}else{for(let i=0,r=e.count;i<r;i++){const s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new mt(-1/0,-1/0,-1/0),new mt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){const s=e[i];gn.setFromBufferAttribute(s),this.morphTargetsRelative?(Oe.addVectors(this.boundingBox.min,gn.min),this.boundingBox.expandByPoint(Oe),Oe.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(Oe)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gc);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new mt,1/0);return}if(t){const i=this.boundingSphere.center;if(gn.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){const o=e[s];Qr.setFromBufferAttribute(o),this.morphTargetsRelative?(Oe.addVectors(gn.min,Qr.min),gn.expandByPoint(Oe),Oe.addVectors(gn.max,Qr.max),gn.expandByPoint(Oe)):(gn.expandByPoint(Qr.min),gn.expandByPoint(Qr.max))}gn.getCenter(i);let r=0;for(let s=0,a=t.count;s<a;s++)Oe.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared(Oe));if(e)for(let s=0,a=e.length;s<a;s++){const o=e[s],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Oe.fromBufferAttribute(o,l),c&&(dr.fromBufferAttribute(t,l),Oe.add(dr)),r=Math.max(r,i.distanceToSquared(Oe))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ce(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let A=0;A<i.count;A++)o[A]=new mt,c[A]=new mt;const l=new mt,u=new mt,h=new mt,f=new fe,m=new fe,g=new fe,_=new mt,p=new mt;function d(A,E,v){l.fromBufferAttribute(i,A),u.fromBufferAttribute(i,E),h.fromBufferAttribute(i,v),f.fromBufferAttribute(s,A),m.fromBufferAttribute(s,E),g.fromBufferAttribute(s,v),u.sub(l),h.sub(l),m.sub(f),g.sub(f);const b=1/(m.x*g.y-g.x*m.y);isFinite(b)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(h,-m.y).multiplyScalar(b),p.copy(h).multiplyScalar(m.x).addScaledVector(u,-g.x).multiplyScalar(b),o[A].add(_),o[E].add(_),o[v].add(_),c[A].add(p),c[E].add(p),c[v].add(p))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let A=0,E=x.length;A<E;++A){const v=x[A],b=v.start,R=v.count;for(let L=b,T=b+R;L<T;L+=3)d(t.getX(L+0),t.getX(L+1),t.getX(L+2))}const M=new mt,S=new mt,P=new mt,y=new mt;function C(A){P.fromBufferAttribute(r,A),y.copy(P);const E=o[A];M.copy(E),M.sub(P.multiplyScalar(P.dot(E))).normalize(),S.crossVectors(y,E);const b=S.dot(c[A])<0?-1:1;a.setXYZW(A,M.x,M.y,M.z,b)}for(let A=0,E=x.length;A<E;++A){const v=x[A],b=v.start,R=v.count;for(let L=b,T=b+R;L<T;L+=3)C(t.getX(L+0)),C(t.getX(L+1)),C(t.getX(L+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ce(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,m=i.count;f<m;f++)i.setXYZ(f,0,0,0);const r=new mt,s=new mt,a=new mt,o=new mt,c=new mt,l=new mt,u=new mt,h=new mt;if(t)for(let f=0,m=t.count;f<m;f+=3){const g=t.getX(f+0),_=t.getX(f+1),p=t.getX(f+2);r.fromBufferAttribute(e,g),s.fromBufferAttribute(e,_),a.fromBufferAttribute(e,p),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,p),o.add(u),c.add(u),l.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,m=e.count;f<m;f+=3)r.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Oe.fromBufferAttribute(t,e),Oe.normalize(),t.setXYZ(e,Oe.x,Oe.y,Oe.z)}toNonIndexed(){function t(o,c){const l=o.array,u=o.itemSize,h=o.normalized,f=new l.constructor(c.length*u);let m=0,g=0;for(let _=0,p=c.length;_<p;_++){o.isInterleavedBufferAttribute?m=c[_]*o.data.stride+o.offset:m=c[_]*u;for(let d=0;d<u;d++)f[g++]=l[m++]}return new Ce(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Vn,i=this.index.array,r=this.attributes;for(const o in r){const c=r[o],l=t(c,i);e.setAttribute(o,l)}const s=this.morphAttributes;for(const o in s){const c=[],l=s[o];for(let u=0,h=l.length;u<h;u++){const f=l[u],m=t(f,i);c.push(m)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){const m=l[h];u.push(m.toJSON(t.data))}u.length>0&&(r[c]=u,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const r=t.attributes;for(const l in r){const u=r[l];this.setAttribute(l,u.clone(e))}const s=t.morphAttributes;for(const l in s){const u=[],h=s[l];for(let f=0,m=h.length;f<m;f++)u.push(h[f].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,u=a.length;l<u;l++){const h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ml=new ge,Bi=new Zu,Ws=new Gc,Sl=new mt,Xs=new mt,qs=new mt,Ys=new mt,Zo=new mt,$s=new mt,yl=new mt,Ks=new mt;class Rn extends Ge{constructor(t=new Vn,e=new Ju){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(r,t);const o=this.morphTargetInfluences;if(s&&o){$s.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const u=o[c],h=s[c];u!==0&&(Zo.fromBufferAttribute(h,t),a?$s.addScaledVector(Zo,u):$s.addScaledVector(Zo.sub(e),u))}e.add($s)}return e}raycast(t,e){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ws.copy(i.boundingSphere),Ws.applyMatrix4(s),Bi.copy(t.ray).recast(t.near),!(Ws.containsPoint(Bi.origin)===!1&&(Bi.intersectSphere(Ws,Sl)===null||Bi.origin.distanceToSquared(Sl)>(t.far-t.near)**2))&&(Ml.copy(s).invert(),Bi.copy(t.ray).applyMatrix4(Ml),!(i.boundingBox!==null&&Bi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Bi)))}_computeIntersections(t,e,i){let r;const s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,m=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){const p=f[g],d=a[p.materialIndex],x=Math.max(p.start,m.start),M=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let S=x,P=M;S<P;S+=3){const y=o.getX(S),C=o.getX(S+1),A=o.getX(S+2);r=Zs(this,d,t,i,l,u,h,y,C,A),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=p.materialIndex,e.push(r))}}else{const g=Math.max(0,m.start),_=Math.min(o.count,m.start+m.count);for(let p=g,d=_;p<d;p+=3){const x=o.getX(p),M=o.getX(p+1),S=o.getX(p+2);r=Zs(this,a,t,i,l,u,h,x,M,S),r&&(r.faceIndex=Math.floor(p/3),e.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){const p=f[g],d=a[p.materialIndex],x=Math.max(p.start,m.start),M=Math.min(c.count,Math.min(p.start+p.count,m.start+m.count));for(let S=x,P=M;S<P;S+=3){const y=S,C=S+1,A=S+2;r=Zs(this,d,t,i,l,u,h,y,C,A),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=p.materialIndex,e.push(r))}}else{const g=Math.max(0,m.start),_=Math.min(c.count,m.start+m.count);for(let p=g,d=_;p<d;p+=3){const x=p,M=p+1,S=p+2;r=Zs(this,a,t,i,l,u,h,x,M,S),r&&(r.faceIndex=Math.floor(p/3),e.push(r))}}}}function $h(n,t,e,i,r,s,a,o){let c;if(t.side===un?c=i.intersectTriangle(a,s,r,!0,o):c=i.intersectTriangle(r,s,a,t.side===Ii,o),c===null)return null;Ks.copy(o),Ks.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(Ks);return l<e.near||l>e.far?null:{distance:l,point:Ks.clone(),object:n}}function Zs(n,t,e,i,r,s,a,o,c,l){n.getVertexPosition(o,Xs),n.getVertexPosition(c,qs),n.getVertexPosition(l,Ys);const u=$h(n,t,e,i,Xs,qs,Ys,yl);if(u){const h=new mt;On.getBarycoord(yl,Xs,qs,Ys,h),r&&(u.uv=On.getInterpolatedAttribute(r,o,c,l,h,new fe)),s&&(u.uv1=On.getInterpolatedAttribute(s,o,c,l,h,new fe)),a&&(u.normal=On.getInterpolatedAttribute(a,o,c,l,h,new mt),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const f={a:o,b:c,c:l,normal:new mt,materialIndex:0};On.getNormal(Xs,qs,Ys,f.normal),u.face=f,u.barycoord=h}return u}class Ls extends Vn{constructor(t=1,e=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const c=[],l=[],u=[],h=[];let f=0,m=0;g("z","y","x",-1,-1,i,e,t,a,s,0),g("z","y","x",1,-1,i,e,-t,a,s,1),g("x","z","y",1,1,t,i,e,r,a,2),g("x","z","y",1,-1,t,i,-e,r,a,3),g("x","y","z",1,-1,t,e,i,r,s,4),g("x","y","z",-1,-1,t,e,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new qn(l,3)),this.setAttribute("normal",new qn(u,3)),this.setAttribute("uv",new qn(h,2));function g(_,p,d,x,M,S,P,y,C,A,E){const v=S/C,b=P/A,R=S/2,L=P/2,T=y/2,D=C+1,I=A+1;let z=0,U=0;const V=new mt;for(let G=0;G<I;G++){const Z=G*b-L;for(let ct=0;ct<D;ct++){const J=ct*v-R;V[_]=J*x,V[p]=Z*M,V[d]=T,l.push(V.x,V.y,V.z),V[_]=0,V[p]=0,V[d]=y>0?1:-1,u.push(V.x,V.y,V.z),h.push(ct/C),h.push(1-G/A),z+=1}}for(let G=0;G<A;G++)for(let Z=0;Z<C;Z++){const ct=f+Z+D*G,J=f+Z+D*(G+1),X=f+(Z+1)+D*(G+1),q=f+(Z+1)+D*G;c.push(ct,J,q),c.push(J,X,q),U+=6}o.addGroup(m,U,E),m+=U,f+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ls(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Gr(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const r=n[e][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone():Array.isArray(r)?t[e][i]=r.slice():t[e][i]=r}}return t}function tn(n){const t={};for(let e=0;e<n.length;e++){const i=Gr(n[e]);for(const r in i)t[r]=i[r]}return t}function Kh(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function tf(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}const Zh={clone:Gr,merge:tn};var jh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ui extends Ps{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jh,this.fragmentShader=Jh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Gr(t.uniforms),this.uniformsGroups=Kh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?e.uniforms[r]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[r]={type:"m4",value:a.toArray()}:e.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class ef extends Ge{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=ai}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const vi=new mt,El=new fe,bl=new fe;class Fn extends ef{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Mc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Po*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Mc*2*Math.atan(Math.tan(Po*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(vi.x,vi.y).multiplyScalar(-t/vi.z),vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(vi.x,vi.y).multiplyScalar(-t/vi.z)}getViewSize(t,e){return this.getViewBounds(t,El,bl),e.subVectors(bl,El)}setViewOffset(t,e,i,r,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Po*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/c,e-=a.offsetY*i/l,r*=a.width/c,i*=a.height/l}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const pr=-90,mr=1;class Qh extends Ge{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Fn(pr,mr,t,e);r.layers=this.layers,this.add(r);const s=new Fn(pr,mr,t,e);s.layers=this.layers,this.add(s);const a=new Fn(pr,mr,t,e);a.layers=this.layers,this.add(a);const o=new Fn(pr,mr,t,e);o.layers=this.layers,this.add(o);const c=new Fn(pr,mr,t,e);c.layers=this.layers,this.add(c);const l=new Fn(pr,mr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,r,s,a,o,c]=e;for(const l of e)this.remove(l);if(t===ai)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===vo)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,c,l,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,r),t.render(e,s),t.setRenderTarget(i,1,r),t.render(e,a),t.setRenderTarget(i,2,r),t.render(e,o),t.setRenderTarget(i,3,r),t.render(e,c),t.setRenderTarget(i,4,r),t.render(e,l),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,r),t.render(e,u),t.setRenderTarget(h,f,m),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class nf extends sn{constructor(t,e,i,r,s,a,o,c,l,u){t=t!==void 0?t:[],e=e!==void 0?e:zr,super(t,e,i,r,s,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class td extends nr{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new nf(r,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:zn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ls(5,5,5),s=new Ui({name:"CubemapFromEquirect",uniforms:Gr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:un,blending:Ci});s.uniforms.tEquirect.value=e;const a=new Rn(r,s),o=e.minFilter;return e.minFilter===Ai&&(e.minFilter=zn),new Qh(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,r){const s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,r);t.setRenderTarget(s)}}const jo=new mt,ed=new mt,nd=new jt;class Wi{constructor(t=new mt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const r=jo.subVectors(i,e).cross(ed.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(jo),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||nd.getNormalMatrix(t),r=this.coplanarPoint(jo).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const zi=new Gc,js=new mt;class Xc{constructor(t=new Wi,e=new Wi,i=new Wi,r=new Wi,s=new Wi,a=new Wi){this.planes=[t,e,i,r,s,a]}set(t,e,i,r,s,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ai){const i=this.planes,r=t.elements,s=r[0],a=r[1],o=r[2],c=r[3],l=r[4],u=r[5],h=r[6],f=r[7],m=r[8],g=r[9],_=r[10],p=r[11],d=r[12],x=r[13],M=r[14],S=r[15];if(i[0].setComponents(c-s,f-l,p-m,S-d).normalize(),i[1].setComponents(c+s,f+l,p+m,S+d).normalize(),i[2].setComponents(c+a,f+u,p+g,S+x).normalize(),i[3].setComponents(c-a,f-u,p-g,S-x).normalize(),i[4].setComponents(c-o,f-h,p-_,S-M).normalize(),e===ai)i[5].setComponents(c+o,f+h,p+_,S+M).normalize();else if(e===vo)i[5].setComponents(o,h,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),zi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),zi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(zi)}intersectsSprite(t){return zi.center.set(0,0,0),zi.radius=.7071067811865476,zi.applyMatrix4(t.matrixWorld),this.intersectsSphere(zi)}intersectsSphere(t){const e=this.planes,i=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const r=e[i];if(js.x=r.normal.x>0?t.max.x:t.min.x,js.y=r.normal.y>0?t.max.y:t.min.y,js.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(js)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function rf(){let n=null,t=!1,e=null,i=null;function r(s,a){e(s,a),i=n.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(r),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function id(n){const t=new WeakMap;function e(o,c){const l=o.array,u=o.usage,h=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,u),o.onUploadCallback();let m;if(l instanceof Float32Array)m=n.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=n.SHORT;else if(l instanceof Uint32Array)m=n.UNSIGNED_INT;else if(l instanceof Int32Array)m=n.INT;else if(l instanceof Int8Array)m=n.BYTE;else if(l instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,c,l){const u=c.array,h=c.updateRanges;if(n.bindBuffer(l,o),h.length===0)n.bufferSubData(l,0,u);else{h.sort((m,g)=>m.start-g.start);let f=0;for(let m=1;m<h.length;m++){const g=h[f],_=h[m];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,h[f]=_)}h.length=f+1;for(let m=0,g=h.length;m<g;m++){const _=h[m];n.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(n.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:r,remove:s,update:a}}class Ao extends Vn{constructor(t=1,e=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:r};const s=t/2,a=e/2,o=Math.floor(i),c=Math.floor(r),l=o+1,u=c+1,h=t/o,f=e/c,m=[],g=[],_=[],p=[];for(let d=0;d<u;d++){const x=d*f-a;for(let M=0;M<l;M++){const S=M*h-s;g.push(S,-x,0),_.push(0,0,1),p.push(M/o),p.push(1-d/c)}}for(let d=0;d<c;d++)for(let x=0;x<o;x++){const M=x+l*d,S=x+l*(d+1),P=x+1+l*(d+1),y=x+1+l*d;m.push(M,S,y),m.push(S,P,y)}this.setIndex(m),this.setAttribute("position",new qn(g,3)),this.setAttribute("normal",new qn(_,3)),this.setAttribute("uv",new qn(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ao(t.width,t.height,t.widthSegments,t.heightSegments)}}var rd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sd=`#ifdef USE_ALPHAHASH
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
#endif`,od=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ad=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ld=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ud=`#ifdef USE_AOMAP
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
#endif`,fd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hd=`#ifdef USE_BATCHING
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
#endif`,dd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,md=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_d=`#ifdef USE_IRIDESCENCE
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
#endif`,vd=`#ifdef USE_BUMPMAP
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
#endif`,xd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Md=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ed=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,bd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Td=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ad=`#if defined( USE_COLOR_ALPHA )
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
#endif`,wd=`#define PI 3.141592653589793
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
} // validated`,Rd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Cd=`vec3 transformedNormal = objectNormal;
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
#endif`,Pd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ld=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Id=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ud="gl_FragColor = linearToOutputTexel( gl_FragColor );",Nd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Fd=`#ifdef USE_ENVMAP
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
#endif`,Od=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Bd=`#ifdef USE_ENVMAP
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
#endif`,zd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kd=`#ifdef USE_ENVMAP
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
#endif`,Hd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Wd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xd=`#ifdef USE_GRADIENTMAP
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
}`,qd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Yd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$d=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Kd=`uniform bool receiveShadow;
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
#endif`,Zd=`#ifdef USE_ENVMAP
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
#endif`,jd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ep=`PhysicalMaterial material;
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
#endif`,np=`struct PhysicalMaterial {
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
}`,ip=`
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
#endif`,rp=`#if defined( RE_IndirectDiffuse )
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
#endif`,sp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,op=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ap=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,up=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,dp=`#if defined( USE_POINTS_UV )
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
#endif`,pp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_p=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,vp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xp=`#ifdef USE_MORPHTARGETS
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
#endif`,Mp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,yp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ep=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ap=`#ifdef USE_NORMALMAP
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
#endif`,wp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Pp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ip=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Up=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Np=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Fp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Op=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Vp=`float getShadowMask() {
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
}`,Gp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wp=`#ifdef USE_SKINNING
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
#endif`,Xp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qp=`#ifdef USE_SKINNING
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
#endif`,Yp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$p=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Kp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Zp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jp=`#ifdef USE_TRANSMISSION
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
#endif`,Jp=`#ifdef USE_TRANSMISSION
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
#endif`,Qp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,em=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const im=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rm=`uniform sampler2D t2D;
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
}`,sm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,om=`#ifdef ENVMAP_TYPE_CUBE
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
}`,am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lm=`#include <common>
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
}`,um=`#if DEPTH_PACKING == 3200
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
}`,fm=`#define DISTANCE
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
}`,hm=`#define DISTANCE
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
}`,dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,pm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mm=`uniform float scale;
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
}`,gm=`uniform vec3 diffuse;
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
}`,_m=`#include <common>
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
}`,vm=`uniform vec3 diffuse;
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
}`,xm=`#define LAMBERT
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
}`,Mm=`#define LAMBERT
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
}`,Sm=`#define MATCAP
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
}`,ym=`#define MATCAP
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
}`,Em=`#define NORMAL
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
}`,bm=`#define NORMAL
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
}`,Tm=`#define PHONG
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
}`,Am=`#define PHONG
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
}`,wm=`#define STANDARD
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
}`,Rm=`#define STANDARD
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
}`,Cm=`#define TOON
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
}`,Pm=`#define TOON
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
}`,Dm=`uniform float size;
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
}`,Lm=`uniform vec3 diffuse;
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
}`,Im=`#include <common>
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
}`,Um=`uniform vec3 color;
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
}`,Nm=`uniform float rotation;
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
}`,Fm=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:rd,alphahash_pars_fragment:sd,alphamap_fragment:od,alphamap_pars_fragment:ad,alphatest_fragment:cd,alphatest_pars_fragment:ld,aomap_fragment:ud,aomap_pars_fragment:fd,batching_pars_vertex:hd,batching_vertex:dd,begin_vertex:pd,beginnormal_vertex:md,bsdfs:gd,iridescence_fragment:_d,bumpmap_pars_fragment:vd,clipping_planes_fragment:xd,clipping_planes_pars_fragment:Md,clipping_planes_pars_vertex:Sd,clipping_planes_vertex:yd,color_fragment:Ed,color_pars_fragment:bd,color_pars_vertex:Td,color_vertex:Ad,common:wd,cube_uv_reflection_fragment:Rd,defaultnormal_vertex:Cd,displacementmap_pars_vertex:Pd,displacementmap_vertex:Dd,emissivemap_fragment:Ld,emissivemap_pars_fragment:Id,colorspace_fragment:Ud,colorspace_pars_fragment:Nd,envmap_fragment:Fd,envmap_common_pars_fragment:Od,envmap_pars_fragment:Bd,envmap_pars_vertex:zd,envmap_physical_pars_fragment:Zd,envmap_vertex:kd,fog_vertex:Hd,fog_pars_vertex:Vd,fog_fragment:Gd,fog_pars_fragment:Wd,gradientmap_pars_fragment:Xd,lightmap_pars_fragment:qd,lights_lambert_fragment:Yd,lights_lambert_pars_fragment:$d,lights_pars_begin:Kd,lights_toon_fragment:jd,lights_toon_pars_fragment:Jd,lights_phong_fragment:Qd,lights_phong_pars_fragment:tp,lights_physical_fragment:ep,lights_physical_pars_fragment:np,lights_fragment_begin:ip,lights_fragment_maps:rp,lights_fragment_end:sp,logdepthbuf_fragment:op,logdepthbuf_pars_fragment:ap,logdepthbuf_pars_vertex:cp,logdepthbuf_vertex:lp,map_fragment:up,map_pars_fragment:fp,map_particle_fragment:hp,map_particle_pars_fragment:dp,metalnessmap_fragment:pp,metalnessmap_pars_fragment:mp,morphinstance_vertex:gp,morphcolor_vertex:_p,morphnormal_vertex:vp,morphtarget_pars_vertex:xp,morphtarget_vertex:Mp,normal_fragment_begin:Sp,normal_fragment_maps:yp,normal_pars_fragment:Ep,normal_pars_vertex:bp,normal_vertex:Tp,normalmap_pars_fragment:Ap,clearcoat_normal_fragment_begin:wp,clearcoat_normal_fragment_maps:Rp,clearcoat_pars_fragment:Cp,iridescence_pars_fragment:Pp,opaque_fragment:Dp,packing:Lp,premultiplied_alpha_fragment:Ip,project_vertex:Up,dithering_fragment:Np,dithering_pars_fragment:Fp,roughnessmap_fragment:Op,roughnessmap_pars_fragment:Bp,shadowmap_pars_fragment:zp,shadowmap_pars_vertex:kp,shadowmap_vertex:Hp,shadowmask_pars_fragment:Vp,skinbase_vertex:Gp,skinning_pars_vertex:Wp,skinning_vertex:Xp,skinnormal_vertex:qp,specularmap_fragment:Yp,specularmap_pars_fragment:$p,tonemapping_fragment:Kp,tonemapping_pars_fragment:Zp,transmission_fragment:jp,transmission_pars_fragment:Jp,uv_pars_fragment:Qp,uv_pars_vertex:tm,uv_vertex:em,worldpos_vertex:nm,background_vert:im,background_frag:rm,backgroundCube_vert:sm,backgroundCube_frag:om,cube_vert:am,cube_frag:cm,depth_vert:lm,depth_frag:um,distanceRGBA_vert:fm,distanceRGBA_frag:hm,equirect_vert:dm,equirect_frag:pm,linedashed_vert:mm,linedashed_frag:gm,meshbasic_vert:_m,meshbasic_frag:vm,meshlambert_vert:xm,meshlambert_frag:Mm,meshmatcap_vert:Sm,meshmatcap_frag:ym,meshnormal_vert:Em,meshnormal_frag:bm,meshphong_vert:Tm,meshphong_frag:Am,meshphysical_vert:wm,meshphysical_frag:Rm,meshtoon_vert:Cm,meshtoon_frag:Pm,points_vert:Dm,points_frag:Lm,shadow_vert:Im,shadow_frag:Um,sprite_vert:Nm,sprite_frag:Fm},Ft={common:{diffuse:{value:new ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new ae(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},Wn={basic:{uniforms:tn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:tn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new ae(0)}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:tn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new ae(0)},specular:{value:new ae(1118481)},shininess:{value:30}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:tn([Ft.common,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.roughnessmap,Ft.metalnessmap,Ft.fog,Ft.lights,{emissive:{value:new ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:tn([Ft.common,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.gradientmap,Ft.fog,Ft.lights,{emissive:{value:new ae(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:tn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:tn([Ft.points,Ft.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:tn([Ft.common,Ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:tn([Ft.common,Ft.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:tn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:tn([Ft.sprite,Ft.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distanceRGBA:{uniforms:tn([Ft.common,Ft.displacementmap,{referencePosition:{value:new mt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distanceRGBA_vert,fragmentShader:te.distanceRGBA_frag},shadow:{uniforms:tn([Ft.lights,Ft.fog,{color:{value:new ae(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};Wn.physical={uniforms:tn([Wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new ae(0)},specularColor:{value:new ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};const Js={r:0,b:0,g:0},ki=new Yn,Om=new ge;function Bm(n,t,e,i,r,s,a){const o=new ae(0);let c=s===!0?0:1,l,u,h=null,f=0,m=null;function g(x){let M=x.isScene===!0?x.background:null;return M&&M.isTexture&&(M=(x.backgroundBlurriness>0?e:t).get(M)),M}function _(x){let M=!1;const S=g(x);S===null?d(o,c):S&&S.isColor&&(d(S,1),M=!0);const P=n.xr.getEnvironmentBlendMode();P==="additive"?i.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(x,M){const S=g(M);S&&(S.isCubeTexture||S.mapping===bo)?(u===void 0&&(u=new Rn(new Ls(1,1,1),new Ui({name:"BackgroundCubeMaterial",uniforms:Gr(Wn.backgroundCube.uniforms),vertexShader:Wn.backgroundCube.vertexShader,fragmentShader:Wn.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(P,y,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),ki.copy(M.backgroundRotation),ki.x*=-1,ki.y*=-1,ki.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(ki.y*=-1,ki.z*=-1),u.material.uniforms.envMap.value=S,u.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Om.makeRotationFromEuler(ki)),u.material.toneMapped=oe.getTransfer(S.colorSpace)!==xe,(h!==S||f!==S.version||m!==n.toneMapping)&&(u.material.needsUpdate=!0,h=S,f=S.version,m=n.toneMapping),u.layers.enableAll(),x.unshift(u,u.geometry,u.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Rn(new Ao(2,2),new Ui({name:"BackgroundMaterial",uniforms:Gr(Wn.background.uniforms),vertexShader:Wn.background.vertexShader,fragmentShader:Wn.background.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=oe.getTransfer(S.colorSpace)!==xe,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||f!==S.version||m!==n.toneMapping)&&(l.material.needsUpdate=!0,h=S,f=S.version,m=n.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function d(x,M){x.getRGB(Js,tf(n)),i.buffers.color.setClear(Js.r,Js.g,Js.b,M,a)}return{getClearColor:function(){return o},setClearColor:function(x,M=1){o.set(x),c=M,d(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,d(o,c)},render:_,addToRenderList:p}}function zm(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null);let s=r,a=!1;function o(v,b,R,L,T){let D=!1;const I=h(L,R,b);s!==I&&(s=I,l(s.object)),D=m(v,L,R,T),D&&g(v,L,R,T),T!==null&&t.update(T,n.ELEMENT_ARRAY_BUFFER),(D||a)&&(a=!1,S(v,b,R,L),T!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(T).buffer))}function c(){return n.createVertexArray()}function l(v){return n.bindVertexArray(v)}function u(v){return n.deleteVertexArray(v)}function h(v,b,R){const L=R.wireframe===!0;let T=i[v.id];T===void 0&&(T={},i[v.id]=T);let D=T[b.id];D===void 0&&(D={},T[b.id]=D);let I=D[L];return I===void 0&&(I=f(c()),D[L]=I),I}function f(v){const b=[],R=[],L=[];for(let T=0;T<e;T++)b[T]=0,R[T]=0,L[T]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:R,attributeDivisors:L,object:v,attributes:{},index:null}}function m(v,b,R,L){const T=s.attributes,D=b.attributes;let I=0;const z=R.getAttributes();for(const U in z)if(z[U].location>=0){const G=T[U];let Z=D[U];if(Z===void 0&&(U==="instanceMatrix"&&v.instanceMatrix&&(Z=v.instanceMatrix),U==="instanceColor"&&v.instanceColor&&(Z=v.instanceColor)),G===void 0||G.attribute!==Z||Z&&G.data!==Z.data)return!0;I++}return s.attributesNum!==I||s.index!==L}function g(v,b,R,L){const T={},D=b.attributes;let I=0;const z=R.getAttributes();for(const U in z)if(z[U].location>=0){let G=D[U];G===void 0&&(U==="instanceMatrix"&&v.instanceMatrix&&(G=v.instanceMatrix),U==="instanceColor"&&v.instanceColor&&(G=v.instanceColor));const Z={};Z.attribute=G,G&&G.data&&(Z.data=G.data),T[U]=Z,I++}s.attributes=T,s.attributesNum=I,s.index=L}function _(){const v=s.newAttributes;for(let b=0,R=v.length;b<R;b++)v[b]=0}function p(v){d(v,0)}function d(v,b){const R=s.newAttributes,L=s.enabledAttributes,T=s.attributeDivisors;R[v]=1,L[v]===0&&(n.enableVertexAttribArray(v),L[v]=1),T[v]!==b&&(n.vertexAttribDivisor(v,b),T[v]=b)}function x(){const v=s.newAttributes,b=s.enabledAttributes;for(let R=0,L=b.length;R<L;R++)b[R]!==v[R]&&(n.disableVertexAttribArray(R),b[R]=0)}function M(v,b,R,L,T,D,I){I===!0?n.vertexAttribIPointer(v,b,R,T,D):n.vertexAttribPointer(v,b,R,L,T,D)}function S(v,b,R,L){_();const T=L.attributes,D=R.getAttributes(),I=b.defaultAttributeValues;for(const z in D){const U=D[z];if(U.location>=0){let V=T[z];if(V===void 0&&(z==="instanceMatrix"&&v.instanceMatrix&&(V=v.instanceMatrix),z==="instanceColor"&&v.instanceColor&&(V=v.instanceColor)),V!==void 0){const G=V.normalized,Z=V.itemSize,ct=t.get(V);if(ct===void 0)continue;const J=ct.buffer,X=ct.type,q=ct.bytesPerElement,it=X===n.INT||X===n.UNSIGNED_INT||V.gpuType===Fc;if(V.isInterleavedBufferAttribute){const k=V.data,H=k.stride,j=V.offset;if(k.isInstancedInterleavedBuffer){for(let $=0;$<U.locationSize;$++)d(U.location+$,k.meshPerAttribute);v.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let $=0;$<U.locationSize;$++)p(U.location+$);n.bindBuffer(n.ARRAY_BUFFER,J);for(let $=0;$<U.locationSize;$++)M(U.location+$,Z/U.locationSize,X,G,H*q,(j+Z/U.locationSize*$)*q,it)}else{if(V.isInstancedBufferAttribute){for(let k=0;k<U.locationSize;k++)d(U.location+k,V.meshPerAttribute);v.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let k=0;k<U.locationSize;k++)p(U.location+k);n.bindBuffer(n.ARRAY_BUFFER,J);for(let k=0;k<U.locationSize;k++)M(U.location+k,Z/U.locationSize,X,G,Z*q,Z/U.locationSize*k*q,it)}}else if(I!==void 0){const G=I[z];if(G!==void 0)switch(G.length){case 2:n.vertexAttrib2fv(U.location,G);break;case 3:n.vertexAttrib3fv(U.location,G);break;case 4:n.vertexAttrib4fv(U.location,G);break;default:n.vertexAttrib1fv(U.location,G)}}}}x()}function P(){A();for(const v in i){const b=i[v];for(const R in b){const L=b[R];for(const T in L)u(L[T].object),delete L[T];delete b[R]}delete i[v]}}function y(v){if(i[v.id]===void 0)return;const b=i[v.id];for(const R in b){const L=b[R];for(const T in L)u(L[T].object),delete L[T];delete b[R]}delete i[v.id]}function C(v){for(const b in i){const R=i[b];if(R[v.id]===void 0)continue;const L=R[v.id];for(const T in L)u(L[T].object),delete L[T];delete R[v.id]}}function A(){E(),a=!0,s!==r&&(s=r,l(s.object))}function E(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:A,resetDefaultState:E,dispose:P,releaseStatesOfGeometry:y,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:p,disableUnusedAttributes:x}}function km(n,t,e){let i;function r(l){i=l}function s(l,u){n.drawArrays(i,l,u),e.update(u,i,1)}function a(l,u,h){h!==0&&(n.drawArraysInstanced(i,l,u,h),e.update(u,i,h))}function o(l,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,h);let m=0;for(let g=0;g<h;g++)m+=u[g];e.update(m,i,1)}function c(l,u,h,f){if(h===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<l.length;g++)a(l[g],u[g],f[g]);else{m.multiDrawArraysInstancedWEBGL(i,l,0,u,0,f,0,h);let g=0;for(let _=0;_<h;_++)g+=u[_]*f[_];e.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Hm(n,t,e,i){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");r=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(C){return!(C!==kn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const A=C===As&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==ui&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==oi&&!A)}function c(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const h=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,y=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:m,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:S,vertexTextures:P,maxSamples:y}}function Vm(n){const t=this;let e=null,i=0,r=!1,s=!1;const a=new Wi,o=new jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const m=h.length!==0||f||i!==0||r;return r=f,i=h.length,m},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,m){const g=h.clippingPlanes,_=h.clipIntersection,p=h.clipShadows,d=n.get(h);if(!r||g===null||g.length===0||s&&!p)s?u(null):l();else{const x=s?0:i,M=x*4;let S=d.clippingState||null;c.value=S,S=u(g,f,M,m);for(let P=0;P!==M;++P)S[P]=e[P];d.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(h,f,m,g){const _=h!==null?h.length:0;let p=null;if(_!==0){if(p=c.value,g!==!0||p===null){const d=m+_*4,x=f.matrixWorldInverse;o.getNormalMatrix(x),(p===null||p.length<d)&&(p=new Float32Array(d));for(let M=0,S=m;M!==_;++M,S+=4)a.copy(h[M]).applyMatrix4(x,o),a.normal.toArray(p,S),p[S+3]=a.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}function Gm(n){let t=new WeakMap;function e(a,o){return o===Xa?a.mapping=zr:o===qa&&(a.mapping=kr),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===Xa||o===qa)if(t.has(a)){const c=t.get(a).texture;return e(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new td(c.height);return l.fromEquirectangularTexture(n,a),t.set(a,l),a.addEventListener("dispose",r),e(l.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}class sf extends ef{constructor(t=-1,e=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-t,a=i+t,o=r+e,c=r-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Rr=4,Tl=[.125,.215,.35,.446,.526,.582],Zi=20,Jo=new sf,Al=new ae;let Qo=null,ta=0,ea=0,na=!1;const Xi=(1+Math.sqrt(5))/2,gr=1/Xi,wl=[new mt(-Xi,gr,0),new mt(Xi,gr,0),new mt(-gr,0,Xi),new mt(gr,0,Xi),new mt(0,Xi,-gr),new mt(0,Xi,gr),new mt(-1,1,-1),new mt(1,1,-1),new mt(-1,1,1),new mt(1,1,1)];class Rl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,r=100){Qo=this._renderer.getRenderTarget(),ta=this._renderer.getActiveCubeFace(),ea=this._renderer.getActiveMipmapLevel(),na=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,i,r,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Qo,ta,ea),this._renderer.xr.enabled=na,t.scissorTest=!1,Qs(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===zr||t.mapping===kr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Qo=this._renderer.getRenderTarget(),ta=this._renderer.getActiveCubeFace(),ea=this._renderer.getActiveMipmapLevel(),na=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:zn,minFilter:zn,generateMipmaps:!1,type:As,format:kn,colorSpace:qr,depthBuffer:!1},r=Cl(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Cl(t,e,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Wm(s)),this._blurMaterial=Xm(s,t,e)}return r}_compileMaterial(t){const e=new Rn(this._lodPlanes[0],t);this._renderer.compile(e,Jo)}_sceneToCubeUV(t,e,i,r){const o=new Fn(90,1,e,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(Al),u.toneMapping=Pi,u.autoClear=!1;const m=new Ju({name:"PMREM.Background",side:un,depthWrite:!1,depthTest:!1}),g=new Rn(new Ls,m);let _=!1;const p=t.background;p?p.isColor&&(m.color.copy(p),t.background=null,_=!0):(m.color.copy(Al),_=!0);for(let d=0;d<6;d++){const x=d%3;x===0?(o.up.set(0,c[d],0),o.lookAt(l[d],0,0)):x===1?(o.up.set(0,0,c[d]),o.lookAt(0,l[d],0)):(o.up.set(0,c[d],0),o.lookAt(0,0,l[d]));const M=this._cubeSize;Qs(r,x*M,d>2?M:0,M,M),u.setRenderTarget(r),_&&u.render(g,o),u.render(t,o)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=h,t.background=p}_textureToCubeUV(t,e){const i=this._renderer,r=t.mapping===zr||t.mapping===kr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Pl());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new Rn(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;const c=this._cubeSize;Qs(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(a,Jo)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=wl[(r-s-1)%wl.length];this._blur(t,s-1,s,a,o)}e.autoClear=i}_blur(t,e,i,r,s){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,r,"latitudinal",s),this._halfBlur(a,t,i,i,r,"longitudinal",s)}_halfBlur(t,e,i,r,s,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new Rn(this._lodPlanes[r],l),f=l.uniforms,m=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*Zi-1),_=s/g,p=isFinite(s)?1+Math.floor(u*_):Zi;p>Zi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Zi}`);const d=[];let x=0;for(let C=0;C<Zi;++C){const A=C/_,E=Math.exp(-A*A/2);d.push(E),C===0?x+=E:C<p&&(x+=2*E)}for(let C=0;C<d.length;C++)d[C]=d[C]/x;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=d,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-i;const S=this._sizeLods[r],P=3*S*(r>M-Rr?r-M+Rr:0),y=4*(this._cubeSize-S);Qs(e,P,y,3*S,2*S),c.setRenderTarget(e),c.render(h,Jo)}}function Wm(n){const t=[],e=[],i=[];let r=n;const s=n-Rr+1+Tl.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);e.push(o);let c=1/o;a>n-Rr?c=Tl[a-n+Rr-1]:a===0&&(c=0),i.push(c);const l=1/(o-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],m=6,g=6,_=3,p=2,d=1,x=new Float32Array(_*g*m),M=new Float32Array(p*g*m),S=new Float32Array(d*g*m);for(let y=0;y<m;y++){const C=y%3*2/3-1,A=y>2?0:-1,E=[C,A,0,C+2/3,A,0,C+2/3,A+1,0,C,A,0,C+2/3,A+1,0,C,A+1,0];x.set(E,_*g*y),M.set(f,p*g*y);const v=[y,y,y,y,y,y];S.set(v,d*g*y)}const P=new Vn;P.setAttribute("position",new Ce(x,_)),P.setAttribute("uv",new Ce(M,p)),P.setAttribute("faceIndex",new Ce(S,d)),t.push(P),r>Rr&&r--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Cl(n,t,e){const i=new nr(n,t,e);return i.texture.mapping=bo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Qs(n,t,e,i,r){n.viewport.set(t,e,i,r),n.scissor.set(t,e,i,r)}function Xm(n,t,e){const i=new Float32Array(Zi),r=new mt(0,1,0);return new Ui({name:"SphericalGaussianBlur",defines:{n:Zi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:qc(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function Pl(){return new Ui({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:qc(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function Dl(){return new Ui({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:qc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function qc(){return`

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
	`}function qm(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){const c=o.mapping,l=c===Xa||c===qa,u=c===zr||c===kr;if(l||u){let h=t.get(o);const f=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new Rl(n)),h=l?e.fromEquirectangular(o,h):e.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),h.texture;if(h!==void 0)return h.texture;{const m=o.image;return l&&m&&m.height>0||u&&m&&r(m)?(e===null&&(e=new Rl(n)),h=l?e.fromEquirectangular(o):e.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),o.addEventListener("dispose",s),h.texture):null}}}return o}function r(o){let c=0;const l=6;for(let u=0;u<l;u++)o[u]!==void 0&&c++;return c===l}function s(o){const c=o.target;c.removeEventListener("dispose",s);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function Ym(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return t[i]=r,r}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const r=e(i);return r===null&&ls("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function $m(n,t,e,i){const r={},s=new WeakMap;function a(h){const f=h.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);for(const g in f.morphAttributes){const _=f.morphAttributes[g];for(let p=0,d=_.length;p<d;p++)t.remove(_[p])}f.removeEventListener("dispose",a),delete r[f.id];const m=s.get(f);m&&(t.remove(m),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(h,f){return r[f.id]===!0||(f.addEventListener("dispose",a),r[f.id]=!0,e.memory.geometries++),f}function c(h){const f=h.attributes;for(const g in f)t.update(f[g],n.ARRAY_BUFFER);const m=h.morphAttributes;for(const g in m){const _=m[g];for(let p=0,d=_.length;p<d;p++)t.update(_[p],n.ARRAY_BUFFER)}}function l(h){const f=[],m=h.index,g=h.attributes.position;let _=0;if(m!==null){const x=m.array;_=m.version;for(let M=0,S=x.length;M<S;M+=3){const P=x[M+0],y=x[M+1],C=x[M+2];f.push(P,y,y,C,C,P)}}else if(g!==void 0){const x=g.array;_=g.version;for(let M=0,S=x.length/3-1;M<S;M+=3){const P=M+0,y=M+1,C=M+2;f.push(P,y,y,C,C,P)}}else return;const p=new(Yu(f)?Qu:Ds)(f,1);p.version=_;const d=s.get(h);d&&t.remove(d),s.set(h,p)}function u(h){const f=s.get(h);if(f){const m=h.index;m!==null&&f.version<m.version&&l(h)}else l(h);return s.get(h)}return{get:o,update:c,getWireframeAttribute:u}}function Km(n,t,e){let i;function r(f){i=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function c(f,m){n.drawElements(i,m,s,f*a),e.update(m,i,1)}function l(f,m,g){g!==0&&(n.drawElementsInstanced(i,m,s,f*a,g),e.update(m,i,g))}function u(f,m,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,s,f,0,g);let p=0;for(let d=0;d<g;d++)p+=m[d];e.update(p,i,1)}function h(f,m,g,_){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<f.length;d++)l(f[d]/a,m[d],_[d]);else{p.multiDrawElementsInstancedWEBGL(i,m,0,s,f,0,_,0,g);let d=0;for(let x=0;x<g;x++)d+=m[x]*_[x];e.update(d,i,1)}}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Zm(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(s/3);break;case n.LINES:e.lines+=o*(s/2);break;case n.LINE_STRIP:e.lines+=o*(s-1);break;case n.LINE_LOOP:e.lines+=o*s;break;case n.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:i}}function jm(n,t,e){const i=new WeakMap,r=new be;function s(a,o,c){const l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let f=i.get(o);if(f===void 0||f.count!==h){let E=function(){C.dispose(),i.delete(o),o.removeEventListener("dispose",E)};f!==void 0&&f.texture.dispose();const m=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let M=0;m===!0&&(M=1),g===!0&&(M=2),_===!0&&(M=3);let S=o.attributes.position.count*M,P=1;S>t.maxTextureSize&&(P=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);const y=new Float32Array(S*P*4*h),C=new Ku(y,S,P,h);C.type=oi,C.needsUpdate=!0;const A=M*4;for(let v=0;v<h;v++){const b=p[v],R=d[v],L=x[v],T=S*P*4*v;for(let D=0;D<b.count;D++){const I=D*A;m===!0&&(r.fromBufferAttribute(b,D),y[T+I+0]=r.x,y[T+I+1]=r.y,y[T+I+2]=r.z,y[T+I+3]=0),g===!0&&(r.fromBufferAttribute(R,D),y[T+I+4]=r.x,y[T+I+5]=r.y,y[T+I+6]=r.z,y[T+I+7]=0),_===!0&&(r.fromBufferAttribute(L,D),y[T+I+8]=r.x,y[T+I+9]=r.y,y[T+I+10]=r.z,y[T+I+11]=L.itemSize===4?r.w:1)}}f={count:h,texture:C,size:new fe(S,P)},i.set(o,f),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let m=0;for(let _=0;_<l.length;_++)m+=l[_];const g=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function Jm(n,t,e,i){let r=new WeakMap;function s(c){const l=i.render.frame,u=c.geometry,h=t.get(c,u);if(r.get(h)!==l&&(t.update(h),r.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==l&&(f.update(),r.set(f,l))}return h}function a(){r=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:a}}class of extends sn{constructor(t,e,i,r,s,a,o,c,l,u=Ir){if(u!==Ir&&u!==Vr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Ir&&(i=er),i===void 0&&u===Vr&&(i=Hr),super(null,r,s,a,o,c,u,i,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Sn,this.minFilter=c!==void 0?c:Sn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const af=new sn,Ll=new of(1,1),cf=new Ku,lf=new Bh,uf=new nf,Il=[],Ul=[],Nl=new Float32Array(16),Fl=new Float32Array(9),Ol=new Float32Array(4);function $r(n,t,e){const i=n[0];if(i<=0||i>0)return n;const r=t*e;let s=Il[r];if(s===void 0&&(s=new Float32Array(r),Il[r]=s),t!==0){i.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(s,o)}return s}function Ue(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ne(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function wo(n,t){let e=Ul[t];e===void 0&&(e=new Int32Array(t),Ul[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Qm(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function t0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;n.uniform2fv(this.addr,t),Ne(e,t)}}function e0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ue(e,t))return;n.uniform3fv(this.addr,t),Ne(e,t)}}function n0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;n.uniform4fv(this.addr,t),Ne(e,t)}}function i0(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ue(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,i))return;Ol.set(i),n.uniformMatrix2fv(this.addr,!1,Ol),Ne(e,i)}}function r0(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ue(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,i))return;Fl.set(i),n.uniformMatrix3fv(this.addr,!1,Fl),Ne(e,i)}}function s0(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ue(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,i))return;Nl.set(i),n.uniformMatrix4fv(this.addr,!1,Nl),Ne(e,i)}}function o0(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function a0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;n.uniform2iv(this.addr,t),Ne(e,t)}}function c0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;n.uniform3iv(this.addr,t),Ne(e,t)}}function l0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;n.uniform4iv(this.addr,t),Ne(e,t)}}function u0(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function f0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;n.uniform2uiv(this.addr,t),Ne(e,t)}}function h0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;n.uniform3uiv(this.addr,t),Ne(e,t)}}function d0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;n.uniform4uiv(this.addr,t),Ne(e,t)}}function p0(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Ll.compareFunction=qu,s=Ll):s=af,e.setTexture2D(t||s,r)}function m0(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture3D(t||lf,r)}function g0(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTextureCube(t||uf,r)}function _0(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture2DArray(t||cf,r)}function v0(n){switch(n){case 5126:return Qm;case 35664:return t0;case 35665:return e0;case 35666:return n0;case 35674:return i0;case 35675:return r0;case 35676:return s0;case 5124:case 35670:return o0;case 35667:case 35671:return a0;case 35668:case 35672:return c0;case 35669:case 35673:return l0;case 5125:return u0;case 36294:return f0;case 36295:return h0;case 36296:return d0;case 35678:case 36198:case 36298:case 36306:case 35682:return p0;case 35679:case 36299:case 36307:return m0;case 35680:case 36300:case 36308:case 36293:return g0;case 36289:case 36303:case 36311:case 36292:return _0}}function x0(n,t){n.uniform1fv(this.addr,t)}function M0(n,t){const e=$r(t,this.size,2);n.uniform2fv(this.addr,e)}function S0(n,t){const e=$r(t,this.size,3);n.uniform3fv(this.addr,e)}function y0(n,t){const e=$r(t,this.size,4);n.uniform4fv(this.addr,e)}function E0(n,t){const e=$r(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function b0(n,t){const e=$r(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function T0(n,t){const e=$r(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function A0(n,t){n.uniform1iv(this.addr,t)}function w0(n,t){n.uniform2iv(this.addr,t)}function R0(n,t){n.uniform3iv(this.addr,t)}function C0(n,t){n.uniform4iv(this.addr,t)}function P0(n,t){n.uniform1uiv(this.addr,t)}function D0(n,t){n.uniform2uiv(this.addr,t)}function L0(n,t){n.uniform3uiv(this.addr,t)}function I0(n,t){n.uniform4uiv(this.addr,t)}function U0(n,t,e){const i=this.cache,r=t.length,s=wo(e,r);Ue(i,s)||(n.uniform1iv(this.addr,s),Ne(i,s));for(let a=0;a!==r;++a)e.setTexture2D(t[a]||af,s[a])}function N0(n,t,e){const i=this.cache,r=t.length,s=wo(e,r);Ue(i,s)||(n.uniform1iv(this.addr,s),Ne(i,s));for(let a=0;a!==r;++a)e.setTexture3D(t[a]||lf,s[a])}function F0(n,t,e){const i=this.cache,r=t.length,s=wo(e,r);Ue(i,s)||(n.uniform1iv(this.addr,s),Ne(i,s));for(let a=0;a!==r;++a)e.setTextureCube(t[a]||uf,s[a])}function O0(n,t,e){const i=this.cache,r=t.length,s=wo(e,r);Ue(i,s)||(n.uniform1iv(this.addr,s),Ne(i,s));for(let a=0;a!==r;++a)e.setTexture2DArray(t[a]||cf,s[a])}function B0(n){switch(n){case 5126:return x0;case 35664:return M0;case 35665:return S0;case 35666:return y0;case 35674:return E0;case 35675:return b0;case 35676:return T0;case 5124:case 35670:return A0;case 35667:case 35671:return w0;case 35668:case 35672:return R0;case 35669:case 35673:return C0;case 5125:return P0;case 36294:return D0;case 36295:return L0;case 36296:return I0;case 35678:case 36198:case 36298:case 36306:case 35682:return U0;case 35679:case 36299:case 36307:return N0;case 35680:case 36300:case 36308:case 36293:return F0;case 36289:case 36303:case 36311:case 36292:return O0}}class z0{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=v0(e.type)}}class k0{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=B0(e.type)}}class H0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(t,e[o.id],i)}}}const ia=/(\w+)(\])?(\[|\.)?/g;function Bl(n,t){n.seq.push(t),n.map[t.id]=t}function V0(n,t,e){const i=n.name,r=i.length;for(ia.lastIndex=0;;){const s=ia.exec(i),a=ia.lastIndex;let o=s[1];const c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===r){Bl(e,l===void 0?new z0(o,n,t):new k0(o,n,t));break}else{let h=e.map[o];h===void 0&&(h=new H0(o),Bl(e,h)),e=h}}}class ho{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=t.getActiveUniform(e,r),a=t.getUniformLocation(e,s.name);V0(s,a,this)}}setValue(t,e,i,r){const s=this.map[e];s!==void 0&&s.setValue(t,i,r)}setOptional(t,e,i){const r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let s=0,a=e.length;s!==a;++s){const o=e[s],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,r)}}static seqWithValue(t,e){const i=[];for(let r=0,s=t.length;r!==s;++r){const a=t[r];a.id in e&&i.push(a)}return i}}function zl(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const G0=37297;let W0=0;function X0(n,t){const e=n.split(`
`),i=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}const kl=new jt;function q0(n){oe._getMatrix(kl,oe.workingColorSpace,n);const t=`mat3( ${kl.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(n)){case To:return[t,"LinearTransferOETF"];case xe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Hl(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=n.getShaderInfoLog(t).trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const a=parseInt(s[1]);return e.toUpperCase()+`

`+r+`

`+X0(n.getShaderSource(t),a)}else return r}function Y0(n,t){const e=q0(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function $0(n,t){let e;switch(t){case fh:e="Linear";break;case hh:e="Reinhard";break;case dh:e="Cineon";break;case ph:e="ACESFilmic";break;case gh:e="AgX";break;case _h:e="Neutral";break;case mh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const to=new mt;function K0(){oe.getLuminanceCoefficients(to);const n=to.x.toFixed(4),t=to.y.toFixed(4),e=to.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Z0(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(us).join(`
`)}function j0(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function J0(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(t,r),a=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function us(n){return n!==""}function Vl(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Gl(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Q0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sc(n){return n.replace(Q0,eg)}const tg=new Map;function eg(n,t){let e=te[t];if(e===void 0){const i=tg.get(t);if(i!==void 0)e=te[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Sc(e)}const ng=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wl(n){return n.replace(ng,ig)}function ig(n,t,e,i){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Xl(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function rg(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Lu?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Wf?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ti&&(t="SHADOWMAP_TYPE_VSM"),t}function sg(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case zr:case kr:t="ENVMAP_TYPE_CUBE";break;case bo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function og(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case kr:t="ENVMAP_MODE_REFRACTION";break}return t}function ag(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Iu:t="ENVMAP_BLENDING_MULTIPLY";break;case lh:t="ENVMAP_BLENDING_MIX";break;case uh:t="ENVMAP_BLENDING_ADD";break}return t}function cg(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function lg(n,t,e,i){const r=n.getContext(),s=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=rg(e),l=sg(e),u=og(e),h=ag(e),f=cg(e),m=Z0(e),g=j0(s),_=r.createProgram();let p,d,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(us).join(`
`),p.length>0&&(p+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(us).join(`
`),d.length>0&&(d+=`
`)):(p=[Xl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(us).join(`
`),d=[Xl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Pi?"#define TONE_MAPPING":"",e.toneMapping!==Pi?te.tonemapping_pars_fragment:"",e.toneMapping!==Pi?$0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,Y0("linearToOutputTexel",e.outputColorSpace),K0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(us).join(`
`)),a=Sc(a),a=Vl(a,e),a=Gl(a,e),o=Sc(o),o=Vl(o,e),o=Gl(o,e),a=Wl(a),o=Wl(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,d=["#define varying in",e.glslVersion===rl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===rl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const M=x+p+a,S=x+d+o,P=zl(r,r.VERTEX_SHADER,M),y=zl(r,r.FRAGMENT_SHADER,S);r.attachShader(_,P),r.attachShader(_,y),e.index0AttributeName!==void 0?r.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function C(b){if(n.debug.checkShaderErrors){const R=r.getProgramInfoLog(_).trim(),L=r.getShaderInfoLog(P).trim(),T=r.getShaderInfoLog(y).trim();let D=!0,I=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(D=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,_,P,y);else{const z=Hl(r,P,"vertex"),U=Hl(r,y,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+R+`
`+z+`
`+U)}else R!==""?console.warn("THREE.WebGLProgram: Program Info Log:",R):(L===""||T==="")&&(I=!1);I&&(b.diagnostics={runnable:D,programLog:R,vertexShader:{log:L,prefix:p},fragmentShader:{log:T,prefix:d}})}r.deleteShader(P),r.deleteShader(y),A=new ho(r,_),E=J0(r,_)}let A;this.getUniforms=function(){return A===void 0&&C(this),A};let E;this.getAttributes=function(){return E===void 0&&C(this),E};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=r.getProgramParameter(_,G0)),v},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=W0++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=P,this.fragmentShader=y,this}let ug=0;class fg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new hg(t),e.set(t,i)),i}}class hg{constructor(t){this.id=ug++,this.code=t,this.usedTimes=0}}function dg(n,t,e,i,r,s,a){const o=new Wc,c=new fg,l=new Set,u=[],h=r.logarithmicDepthBuffer,f=r.vertexTextures;let m=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(E){return l.add(E),E===0?"uv":`uv${E}`}function p(E,v,b,R,L){const T=R.fog,D=L.geometry,I=E.isMeshStandardMaterial?R.environment:null,z=(E.isMeshStandardMaterial?e:t).get(E.envMap||I),U=z&&z.mapping===bo?z.image.height:null,V=g[E.type];E.precision!==null&&(m=r.getMaxPrecision(E.precision),m!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",m,"instead."));const G=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,Z=G!==void 0?G.length:0;let ct=0;D.morphAttributes.position!==void 0&&(ct=1),D.morphAttributes.normal!==void 0&&(ct=2),D.morphAttributes.color!==void 0&&(ct=3);let J,X,q,it;if(V){const Gt=Wn[V];J=Gt.vertexShader,X=Gt.fragmentShader}else J=E.vertexShader,X=E.fragmentShader,c.update(E),q=c.getVertexShaderID(E),it=c.getFragmentShaderID(E);const k=n.getRenderTarget(),H=n.state.buffers.depth.getReversed(),j=L.isInstancedMesh===!0,$=L.isBatchedMesh===!0,Q=!!E.map,ht=!!E.matcap,lt=!!z,B=!!E.aoMap,Rt=!!E.lightMap,Pt=!!E.bumpMap,Lt=!!E.normalMap,vt=!!E.displacementMap,yt=!!E.emissiveMap,St=!!E.metalnessMap,F=!!E.roughnessMap,w=E.anisotropy>0,Y=E.clearcoat>0,W=E.dispersion>0,ot=E.iridescence>0,K=E.sheen>0,dt=E.transmission>0,at=w&&!!E.anisotropyMap,xt=Y&&!!E.clearcoatMap,gt=Y&&!!E.clearcoatNormalMap,st=Y&&!!E.clearcoatRoughnessMap,_t=ot&&!!E.iridescenceMap,Mt=ot&&!!E.iridescenceThicknessMap,Et=K&&!!E.sheenColorMap,bt=K&&!!E.sheenRoughnessMap,At=!!E.specularMap,Dt=!!E.specularColorMap,Ut=!!E.specularIntensityMap,O=dt&&!!E.transmissionMap,tt=dt&&!!E.thicknessMap,rt=!!E.gradientMap,ut=!!E.alphaMap,Tt=E.alphaTest>0,wt=!!E.alphaHash,It=!!E.extensions;let Xt=Pi;E.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Xt=n.toneMapping);const he={shaderID:V,shaderType:E.type,shaderName:E.name,vertexShader:J,fragmentShader:X,defines:E.defines,customVertexShaderID:q,customFragmentShaderID:it,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:m,batching:$,batchingColor:$&&L._colorsTexture!==null,instancing:j,instancingColor:j&&L.instanceColor!==null,instancingMorph:j&&L.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:k===null?n.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:qr,alphaToCoverage:!!E.alphaToCoverage,map:Q,matcap:ht,envMap:lt,envMapMode:lt&&z.mapping,envMapCubeUVHeight:U,aoMap:B,lightMap:Rt,bumpMap:Pt,normalMap:Lt,displacementMap:f&&vt,emissiveMap:yt,normalMapObjectSpace:Lt&&E.normalMapType===Sh,normalMapTangentSpace:Lt&&E.normalMapType===Xu,metalnessMap:St,roughnessMap:F,anisotropy:w,anisotropyMap:at,clearcoat:Y,clearcoatMap:xt,clearcoatNormalMap:gt,clearcoatRoughnessMap:st,dispersion:W,iridescence:ot,iridescenceMap:_t,iridescenceThicknessMap:Mt,sheen:K,sheenColorMap:Et,sheenRoughnessMap:bt,specularMap:At,specularColorMap:Dt,specularIntensityMap:Ut,transmission:dt,transmissionMap:O,thicknessMap:tt,gradientMap:rt,opaque:E.transparent===!1&&E.blending===Lr&&E.alphaToCoverage===!1,alphaMap:ut,alphaTest:Tt,alphaHash:wt,combine:E.combine,mapUv:Q&&_(E.map.channel),aoMapUv:B&&_(E.aoMap.channel),lightMapUv:Rt&&_(E.lightMap.channel),bumpMapUv:Pt&&_(E.bumpMap.channel),normalMapUv:Lt&&_(E.normalMap.channel),displacementMapUv:vt&&_(E.displacementMap.channel),emissiveMapUv:yt&&_(E.emissiveMap.channel),metalnessMapUv:St&&_(E.metalnessMap.channel),roughnessMapUv:F&&_(E.roughnessMap.channel),anisotropyMapUv:at&&_(E.anisotropyMap.channel),clearcoatMapUv:xt&&_(E.clearcoatMap.channel),clearcoatNormalMapUv:gt&&_(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:st&&_(E.clearcoatRoughnessMap.channel),iridescenceMapUv:_t&&_(E.iridescenceMap.channel),iridescenceThicknessMapUv:Mt&&_(E.iridescenceThicknessMap.channel),sheenColorMapUv:Et&&_(E.sheenColorMap.channel),sheenRoughnessMapUv:bt&&_(E.sheenRoughnessMap.channel),specularMapUv:At&&_(E.specularMap.channel),specularColorMapUv:Dt&&_(E.specularColorMap.channel),specularIntensityMapUv:Ut&&_(E.specularIntensityMap.channel),transmissionMapUv:O&&_(E.transmissionMap.channel),thicknessMapUv:tt&&_(E.thicknessMap.channel),alphaMapUv:ut&&_(E.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Lt||w),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!D.attributes.uv&&(Q||ut),fog:!!T,useFog:E.fog===!0,fogExp2:!!T&&T.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:H,skinning:L.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:ct,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&b.length>0,shadowMapType:n.shadowMap.type,toneMapping:Xt,decodeVideoTexture:Q&&E.map.isVideoTexture===!0&&oe.getTransfer(E.map.colorSpace)===xe,decodeVideoTextureEmissive:yt&&E.emissiveMap.isVideoTexture===!0&&oe.getTransfer(E.emissiveMap.colorSpace)===xe,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===xn,flipSided:E.side===un,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:It&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(It&&E.extensions.multiDraw===!0||$)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return he.vertexUv1s=l.has(1),he.vertexUv2s=l.has(2),he.vertexUv3s=l.has(3),l.clear(),he}function d(E){const v=[];if(E.shaderID?v.push(E.shaderID):(v.push(E.customVertexShaderID),v.push(E.customFragmentShaderID)),E.defines!==void 0)for(const b in E.defines)v.push(b),v.push(E.defines[b]);return E.isRawShaderMaterial===!1&&(x(v,E),M(v,E),v.push(n.outputColorSpace)),v.push(E.customProgramCacheKey),v.join()}function x(E,v){E.push(v.precision),E.push(v.outputColorSpace),E.push(v.envMapMode),E.push(v.envMapCubeUVHeight),E.push(v.mapUv),E.push(v.alphaMapUv),E.push(v.lightMapUv),E.push(v.aoMapUv),E.push(v.bumpMapUv),E.push(v.normalMapUv),E.push(v.displacementMapUv),E.push(v.emissiveMapUv),E.push(v.metalnessMapUv),E.push(v.roughnessMapUv),E.push(v.anisotropyMapUv),E.push(v.clearcoatMapUv),E.push(v.clearcoatNormalMapUv),E.push(v.clearcoatRoughnessMapUv),E.push(v.iridescenceMapUv),E.push(v.iridescenceThicknessMapUv),E.push(v.sheenColorMapUv),E.push(v.sheenRoughnessMapUv),E.push(v.specularMapUv),E.push(v.specularColorMapUv),E.push(v.specularIntensityMapUv),E.push(v.transmissionMapUv),E.push(v.thicknessMapUv),E.push(v.combine),E.push(v.fogExp2),E.push(v.sizeAttenuation),E.push(v.morphTargetsCount),E.push(v.morphAttributeCount),E.push(v.numDirLights),E.push(v.numPointLights),E.push(v.numSpotLights),E.push(v.numSpotLightMaps),E.push(v.numHemiLights),E.push(v.numRectAreaLights),E.push(v.numDirLightShadows),E.push(v.numPointLightShadows),E.push(v.numSpotLightShadows),E.push(v.numSpotLightShadowsWithMaps),E.push(v.numLightProbes),E.push(v.shadowMapType),E.push(v.toneMapping),E.push(v.numClippingPlanes),E.push(v.numClipIntersection),E.push(v.depthPacking)}function M(E,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),E.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reverseDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),E.push(o.mask)}function S(E){const v=g[E.type];let b;if(v){const R=Wn[v];b=Zh.clone(R.uniforms)}else b=E.uniforms;return b}function P(E,v){let b;for(let R=0,L=u.length;R<L;R++){const T=u[R];if(T.cacheKey===v){b=T,++b.usedTimes;break}}return b===void 0&&(b=new lg(n,v,E,s),u.push(b)),b}function y(E){if(--E.usedTimes===0){const v=u.indexOf(E);u[v]=u[u.length-1],u.pop(),E.destroy()}}function C(E){c.remove(E)}function A(){c.dispose()}return{getParameters:p,getProgramCacheKey:d,getUniforms:S,acquireProgram:P,releaseProgram:y,releaseShaderCache:C,programs:u,dispose:A}}function pg(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,c){n.get(a)[o]=c}function s(){n=new WeakMap}return{has:t,get:e,remove:i,update:r,dispose:s}}function mg(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function ql(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Yl(){const n=[];let t=0;const e=[],i=[],r=[];function s(){t=0,e.length=0,i.length=0,r.length=0}function a(h,f,m,g,_,p){let d=n[t];return d===void 0?(d={id:h.id,object:h,geometry:f,material:m,groupOrder:g,renderOrder:h.renderOrder,z:_,group:p},n[t]=d):(d.id=h.id,d.object=h,d.geometry=f,d.material=m,d.groupOrder=g,d.renderOrder=h.renderOrder,d.z=_,d.group=p),t++,d}function o(h,f,m,g,_,p){const d=a(h,f,m,g,_,p);m.transmission>0?i.push(d):m.transparent===!0?r.push(d):e.push(d)}function c(h,f,m,g,_,p){const d=a(h,f,m,g,_,p);m.transmission>0?i.unshift(d):m.transparent===!0?r.unshift(d):e.unshift(d)}function l(h,f){e.length>1&&e.sort(h||mg),i.length>1&&i.sort(f||ql),r.length>1&&r.sort(f||ql)}function u(){for(let h=t,f=n.length;h<f;h++){const m=n[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:r,init:s,push:o,unshift:c,finish:u,sort:l}}function gg(){let n=new WeakMap;function t(i,r){const s=n.get(i);let a;return s===void 0?(a=new Yl,n.set(i,[a])):r>=s.length?(a=new Yl,s.push(a)):a=s[r],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function _g(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new mt,color:new ae};break;case"SpotLight":e={position:new mt,direction:new mt,color:new ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new mt,color:new ae,distance:0,decay:0};break;case"HemisphereLight":e={direction:new mt,skyColor:new ae,groundColor:new ae};break;case"RectAreaLight":e={color:new ae,position:new mt,halfWidth:new mt,halfHeight:new mt};break}return n[t.id]=e,e}}}function vg(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let xg=0;function Mg(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Sg(n){const t=new _g,e=vg(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new mt);const r=new mt,s=new ge,a=new ge;function o(l){let u=0,h=0,f=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let m=0,g=0,_=0,p=0,d=0,x=0,M=0,S=0,P=0,y=0,C=0;l.sort(Mg);for(let E=0,v=l.length;E<v;E++){const b=l[E],R=b.color,L=b.intensity,T=b.distance,D=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)u+=R.r*L,h+=R.g*L,f+=R.b*L;else if(b.isLightProbe){for(let I=0;I<9;I++)i.probe[I].addScaledVector(b.sh.coefficients[I],L);C++}else if(b.isDirectionalLight){const I=t.get(b);if(I.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){const z=b.shadow,U=e.get(b);U.shadowIntensity=z.intensity,U.shadowBias=z.bias,U.shadowNormalBias=z.normalBias,U.shadowRadius=z.radius,U.shadowMapSize=z.mapSize,i.directionalShadow[m]=U,i.directionalShadowMap[m]=D,i.directionalShadowMatrix[m]=b.shadow.matrix,x++}i.directional[m]=I,m++}else if(b.isSpotLight){const I=t.get(b);I.position.setFromMatrixPosition(b.matrixWorld),I.color.copy(R).multiplyScalar(L),I.distance=T,I.coneCos=Math.cos(b.angle),I.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),I.decay=b.decay,i.spot[_]=I;const z=b.shadow;if(b.map&&(i.spotLightMap[P]=b.map,P++,z.updateMatrices(b),b.castShadow&&y++),i.spotLightMatrix[_]=z.matrix,b.castShadow){const U=e.get(b);U.shadowIntensity=z.intensity,U.shadowBias=z.bias,U.shadowNormalBias=z.normalBias,U.shadowRadius=z.radius,U.shadowMapSize=z.mapSize,i.spotShadow[_]=U,i.spotShadowMap[_]=D,S++}_++}else if(b.isRectAreaLight){const I=t.get(b);I.color.copy(R).multiplyScalar(L),I.halfWidth.set(b.width*.5,0,0),I.halfHeight.set(0,b.height*.5,0),i.rectArea[p]=I,p++}else if(b.isPointLight){const I=t.get(b);if(I.color.copy(b.color).multiplyScalar(b.intensity),I.distance=b.distance,I.decay=b.decay,b.castShadow){const z=b.shadow,U=e.get(b);U.shadowIntensity=z.intensity,U.shadowBias=z.bias,U.shadowNormalBias=z.normalBias,U.shadowRadius=z.radius,U.shadowMapSize=z.mapSize,U.shadowCameraNear=z.camera.near,U.shadowCameraFar=z.camera.far,i.pointShadow[g]=U,i.pointShadowMap[g]=D,i.pointShadowMatrix[g]=b.shadow.matrix,M++}i.point[g]=I,g++}else if(b.isHemisphereLight){const I=t.get(b);I.skyColor.copy(b.color).multiplyScalar(L),I.groundColor.copy(b.groundColor).multiplyScalar(L),i.hemi[d]=I,d++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ft.LTC_FLOAT_1,i.rectAreaLTC2=Ft.LTC_FLOAT_2):(i.rectAreaLTC1=Ft.LTC_HALF_1,i.rectAreaLTC2=Ft.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;const A=i.hash;(A.directionalLength!==m||A.pointLength!==g||A.spotLength!==_||A.rectAreaLength!==p||A.hemiLength!==d||A.numDirectionalShadows!==x||A.numPointShadows!==M||A.numSpotShadows!==S||A.numSpotMaps!==P||A.numLightProbes!==C)&&(i.directional.length=m,i.spot.length=_,i.rectArea.length=p,i.point.length=g,i.hemi.length=d,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=S,i.spotShadowMap.length=S,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=S+P-y,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=y,i.numLightProbes=C,A.directionalLength=m,A.pointLength=g,A.spotLength=_,A.rectAreaLength=p,A.hemiLength=d,A.numDirectionalShadows=x,A.numPointShadows=M,A.numSpotShadows=S,A.numSpotMaps=P,A.numLightProbes=C,i.version=xg++)}function c(l,u){let h=0,f=0,m=0,g=0,_=0;const p=u.matrixWorldInverse;for(let d=0,x=l.length;d<x;d++){const M=l[d];if(M.isDirectionalLight){const S=i.directional[h];S.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(p),h++}else if(M.isSpotLight){const S=i.spot[m];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(p),S.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(p),m++}else if(M.isRectAreaLight){const S=i.rectArea[g];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(p),a.identity(),s.copy(M.matrixWorld),s.premultiply(p),a.extractRotation(s),S.halfWidth.set(M.width*.5,0,0),S.halfHeight.set(0,M.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),g++}else if(M.isPointLight){const S=i.point[f];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(p),f++}else if(M.isHemisphereLight){const S=i.hemi[_];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(p),_++}}}return{setup:o,setupView:c,state:i}}function $l(n){const t=new Sg(n),e=[],i=[];function r(u){l.camera=u,e.length=0,i.length=0}function s(u){e.push(u)}function a(u){i.push(u)}function o(){t.setup(e)}function c(u){t.setupView(e,u)}const l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:o,setupLightsView:c,pushLight:s,pushShadow:a}}function yg(n){let t=new WeakMap;function e(r,s=0){const a=t.get(r);let o;return a===void 0?(o=new $l(n),t.set(r,[o])):s>=a.length?(o=new $l(n),a.push(o)):o=a[s],o}function i(){t=new WeakMap}return{get:e,dispose:i}}class Eg extends Ps{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=xh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class bg extends Ps{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Tg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ag=`uniform sampler2D shadow_pass;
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
}`;function wg(n,t,e){let i=new Xc;const r=new fe,s=new fe,a=new be,o=new Eg({depthPacking:Mh}),c=new bg,l={},u=e.maxTextureSize,h={[Ii]:un,[un]:Ii,[xn]:xn},f=new Ui({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new fe},radius:{value:4}},vertexShader:Tg,fragmentShader:Ag}),m=f.clone();m.defines.HORIZONTAL_PASS=1;const g=new Vn;g.setAttribute("position",new Ce(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Rn(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Lu;let d=this.type;this.render=function(y,C,A){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||y.length===0)return;const E=n.getRenderTarget(),v=n.getActiveCubeFace(),b=n.getActiveMipmapLevel(),R=n.state;R.setBlending(Ci),R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);const L=d!==ti&&this.type===ti,T=d===ti&&this.type!==ti;for(let D=0,I=y.length;D<I;D++){const z=y[D],U=z.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;r.copy(U.mapSize);const V=U.getFrameExtents();if(r.multiply(V),s.copy(U.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/V.x),r.x=s.x*V.x,U.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/V.y),r.y=s.y*V.y,U.mapSize.y=s.y)),U.map===null||L===!0||T===!0){const Z=this.type!==ti?{minFilter:Sn,magFilter:Sn}:{};U.map!==null&&U.map.dispose(),U.map=new nr(r.x,r.y,Z),U.map.texture.name=z.name+".shadowMap",U.camera.updateProjectionMatrix()}n.setRenderTarget(U.map),n.clear();const G=U.getViewportCount();for(let Z=0;Z<G;Z++){const ct=U.getViewport(Z);a.set(s.x*ct.x,s.y*ct.y,s.x*ct.z,s.y*ct.w),R.viewport(a),U.updateMatrices(z,Z),i=U.getFrustum(),S(C,A,U.camera,z,this.type)}U.isPointLightShadow!==!0&&this.type===ti&&x(U,A),U.needsUpdate=!1}d=this.type,p.needsUpdate=!1,n.setRenderTarget(E,v,b)};function x(y,C){const A=t.update(_);f.defines.VSM_SAMPLES!==y.blurSamples&&(f.defines.VSM_SAMPLES=y.blurSamples,m.defines.VSM_SAMPLES=y.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),y.mapPass===null&&(y.mapPass=new nr(r.x,r.y)),f.uniforms.shadow_pass.value=y.map.texture,f.uniforms.resolution.value=y.mapSize,f.uniforms.radius.value=y.radius,n.setRenderTarget(y.mapPass),n.clear(),n.renderBufferDirect(C,null,A,f,_,null),m.uniforms.shadow_pass.value=y.mapPass.texture,m.uniforms.resolution.value=y.mapSize,m.uniforms.radius.value=y.radius,n.setRenderTarget(y.map),n.clear(),n.renderBufferDirect(C,null,A,m,_,null)}function M(y,C,A,E){let v=null;const b=A.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(b!==void 0)v=b;else if(v=A.isPointLight===!0?c:o,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const R=v.uuid,L=C.uuid;let T=l[R];T===void 0&&(T={},l[R]=T);let D=T[L];D===void 0&&(D=v.clone(),T[L]=D,C.addEventListener("dispose",P)),v=D}if(v.visible=C.visible,v.wireframe=C.wireframe,E===ti?v.side=C.shadowSide!==null?C.shadowSide:C.side:v.side=C.shadowSide!==null?C.shadowSide:h[C.side],v.alphaMap=C.alphaMap,v.alphaTest=C.alphaTest,v.map=C.map,v.clipShadows=C.clipShadows,v.clippingPlanes=C.clippingPlanes,v.clipIntersection=C.clipIntersection,v.displacementMap=C.displacementMap,v.displacementScale=C.displacementScale,v.displacementBias=C.displacementBias,v.wireframeLinewidth=C.wireframeLinewidth,v.linewidth=C.linewidth,A.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const R=n.properties.get(v);R.light=A}return v}function S(y,C,A,E,v){if(y.visible===!1)return;if(y.layers.test(C.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&v===ti)&&(!y.frustumCulled||i.intersectsObject(y))){y.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,y.matrixWorld);const L=t.update(y),T=y.material;if(Array.isArray(T)){const D=L.groups;for(let I=0,z=D.length;I<z;I++){const U=D[I],V=T[U.materialIndex];if(V&&V.visible){const G=M(y,V,E,v);y.onBeforeShadow(n,y,C,A,L,G,U),n.renderBufferDirect(A,null,L,G,y,U),y.onAfterShadow(n,y,C,A,L,G,U)}}}else if(T.visible){const D=M(y,T,E,v);y.onBeforeShadow(n,y,C,A,L,D,null),n.renderBufferDirect(A,null,L,D,y,null),y.onAfterShadow(n,y,C,A,L,D,null)}}const R=y.children;for(let L=0,T=R.length;L<T;L++)S(R[L],C,A,E,v)}function P(y){y.target.removeEventListener("dispose",P);for(const A in l){const E=l[A],v=y.target.uuid;v in E&&(E[v].dispose(),delete E[v])}}}const Rg={[Ba]:za,[ka]:Ga,[Ha]:Wa,[Br]:Va,[za]:Ba,[Ga]:ka,[Wa]:Ha,[Va]:Br};function Cg(n,t){function e(){let O=!1;const tt=new be;let rt=null;const ut=new be(0,0,0,0);return{setMask:function(Tt){rt!==Tt&&!O&&(n.colorMask(Tt,Tt,Tt,Tt),rt=Tt)},setLocked:function(Tt){O=Tt},setClear:function(Tt,wt,It,Xt,he){he===!0&&(Tt*=Xt,wt*=Xt,It*=Xt),tt.set(Tt,wt,It,Xt),ut.equals(tt)===!1&&(n.clearColor(Tt,wt,It,Xt),ut.copy(tt))},reset:function(){O=!1,rt=null,ut.set(-1,0,0,0)}}}function i(){let O=!1,tt=!1,rt=null,ut=null,Tt=null;return{setReversed:function(wt){if(tt!==wt){const It=t.get("EXT_clip_control");tt?It.clipControlEXT(It.LOWER_LEFT_EXT,It.ZERO_TO_ONE_EXT):It.clipControlEXT(It.LOWER_LEFT_EXT,It.NEGATIVE_ONE_TO_ONE_EXT);const Xt=Tt;Tt=null,this.setClear(Xt)}tt=wt},getReversed:function(){return tt},setTest:function(wt){wt?k(n.DEPTH_TEST):H(n.DEPTH_TEST)},setMask:function(wt){rt!==wt&&!O&&(n.depthMask(wt),rt=wt)},setFunc:function(wt){if(tt&&(wt=Rg[wt]),ut!==wt){switch(wt){case Ba:n.depthFunc(n.NEVER);break;case za:n.depthFunc(n.ALWAYS);break;case ka:n.depthFunc(n.LESS);break;case Br:n.depthFunc(n.LEQUAL);break;case Ha:n.depthFunc(n.EQUAL);break;case Va:n.depthFunc(n.GEQUAL);break;case Ga:n.depthFunc(n.GREATER);break;case Wa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ut=wt}},setLocked:function(wt){O=wt},setClear:function(wt){Tt!==wt&&(tt&&(wt=1-wt),n.clearDepth(wt),Tt=wt)},reset:function(){O=!1,rt=null,ut=null,Tt=null,tt=!1}}}function r(){let O=!1,tt=null,rt=null,ut=null,Tt=null,wt=null,It=null,Xt=null,he=null;return{setTest:function(Gt){O||(Gt?k(n.STENCIL_TEST):H(n.STENCIL_TEST))},setMask:function(Gt){tt!==Gt&&!O&&(n.stencilMask(Gt),tt=Gt)},setFunc:function(Gt,le,re){(rt!==Gt||ut!==le||Tt!==re)&&(n.stencilFunc(Gt,le,re),rt=Gt,ut=le,Tt=re)},setOp:function(Gt,le,re){(wt!==Gt||It!==le||Xt!==re)&&(n.stencilOp(Gt,le,re),wt=Gt,It=le,Xt=re)},setLocked:function(Gt){O=Gt},setClear:function(Gt){he!==Gt&&(n.clearStencil(Gt),he=Gt)},reset:function(){O=!1,tt=null,rt=null,ut=null,Tt=null,wt=null,It=null,Xt=null,he=null}}}const s=new e,a=new i,o=new r,c=new WeakMap,l=new WeakMap;let u={},h={},f=new WeakMap,m=[],g=null,_=!1,p=null,d=null,x=null,M=null,S=null,P=null,y=null,C=new ae(0,0,0),A=0,E=!1,v=null,b=null,R=null,L=null,T=null;const D=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let I=!1,z=0;const U=n.getParameter(n.VERSION);U.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(U)[1]),I=z>=1):U.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),I=z>=2);let V=null,G={};const Z=n.getParameter(n.SCISSOR_BOX),ct=n.getParameter(n.VIEWPORT),J=new be().fromArray(Z),X=new be().fromArray(ct);function q(O,tt,rt,ut){const Tt=new Uint8Array(4),wt=n.createTexture();n.bindTexture(O,wt),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let It=0;It<rt;It++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(tt,0,n.RGBA,1,1,ut,0,n.RGBA,n.UNSIGNED_BYTE,Tt):n.texImage2D(tt+It,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Tt);return wt}const it={};it[n.TEXTURE_2D]=q(n.TEXTURE_2D,n.TEXTURE_2D,1),it[n.TEXTURE_CUBE_MAP]=q(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),it[n.TEXTURE_2D_ARRAY]=q(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),it[n.TEXTURE_3D]=q(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),k(n.DEPTH_TEST),a.setFunc(Br),Pt(!1),Lt(Jc),k(n.CULL_FACE),B(Ci);function k(O){u[O]!==!0&&(n.enable(O),u[O]=!0)}function H(O){u[O]!==!1&&(n.disable(O),u[O]=!1)}function j(O,tt){return h[O]!==tt?(n.bindFramebuffer(O,tt),h[O]=tt,O===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=tt),O===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=tt),!0):!1}function $(O,tt){let rt=m,ut=!1;if(O){rt=f.get(tt),rt===void 0&&(rt=[],f.set(tt,rt));const Tt=O.textures;if(rt.length!==Tt.length||rt[0]!==n.COLOR_ATTACHMENT0){for(let wt=0,It=Tt.length;wt<It;wt++)rt[wt]=n.COLOR_ATTACHMENT0+wt;rt.length=Tt.length,ut=!0}}else rt[0]!==n.BACK&&(rt[0]=n.BACK,ut=!0);ut&&n.drawBuffers(rt)}function Q(O){return g!==O?(n.useProgram(O),g=O,!0):!1}const ht={[Ki]:n.FUNC_ADD,[qf]:n.FUNC_SUBTRACT,[Yf]:n.FUNC_REVERSE_SUBTRACT};ht[$f]=n.MIN,ht[Kf]=n.MAX;const lt={[Zf]:n.ZERO,[jf]:n.ONE,[Jf]:n.SRC_COLOR,[Fa]:n.SRC_ALPHA,[rh]:n.SRC_ALPHA_SATURATE,[nh]:n.DST_COLOR,[th]:n.DST_ALPHA,[Qf]:n.ONE_MINUS_SRC_COLOR,[Oa]:n.ONE_MINUS_SRC_ALPHA,[ih]:n.ONE_MINUS_DST_COLOR,[eh]:n.ONE_MINUS_DST_ALPHA,[sh]:n.CONSTANT_COLOR,[oh]:n.ONE_MINUS_CONSTANT_COLOR,[ah]:n.CONSTANT_ALPHA,[ch]:n.ONE_MINUS_CONSTANT_ALPHA};function B(O,tt,rt,ut,Tt,wt,It,Xt,he,Gt){if(O===Ci){_===!0&&(H(n.BLEND),_=!1);return}if(_===!1&&(k(n.BLEND),_=!0),O!==Xf){if(O!==p||Gt!==E){if((d!==Ki||S!==Ki)&&(n.blendEquation(n.FUNC_ADD),d=Ki,S=Ki),Gt)switch(O){case Lr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Qc:n.blendFunc(n.ONE,n.ONE);break;case tl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case el:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Lr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Qc:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case tl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case el:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}x=null,M=null,P=null,y=null,C.set(0,0,0),A=0,p=O,E=Gt}return}Tt=Tt||tt,wt=wt||rt,It=It||ut,(tt!==d||Tt!==S)&&(n.blendEquationSeparate(ht[tt],ht[Tt]),d=tt,S=Tt),(rt!==x||ut!==M||wt!==P||It!==y)&&(n.blendFuncSeparate(lt[rt],lt[ut],lt[wt],lt[It]),x=rt,M=ut,P=wt,y=It),(Xt.equals(C)===!1||he!==A)&&(n.blendColor(Xt.r,Xt.g,Xt.b,he),C.copy(Xt),A=he),p=O,E=!1}function Rt(O,tt){O.side===xn?H(n.CULL_FACE):k(n.CULL_FACE);let rt=O.side===un;tt&&(rt=!rt),Pt(rt),O.blending===Lr&&O.transparent===!1?B(Ci):B(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),s.setMask(O.colorWrite);const ut=O.stencilWrite;o.setTest(ut),ut&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),yt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?k(n.SAMPLE_ALPHA_TO_COVERAGE):H(n.SAMPLE_ALPHA_TO_COVERAGE)}function Pt(O){v!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),v=O)}function Lt(O){O!==Vf?(k(n.CULL_FACE),O!==b&&(O===Jc?n.cullFace(n.BACK):O===Gf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):H(n.CULL_FACE),b=O}function vt(O){O!==R&&(I&&n.lineWidth(O),R=O)}function yt(O,tt,rt){O?(k(n.POLYGON_OFFSET_FILL),(L!==tt||T!==rt)&&(n.polygonOffset(tt,rt),L=tt,T=rt)):H(n.POLYGON_OFFSET_FILL)}function St(O){O?k(n.SCISSOR_TEST):H(n.SCISSOR_TEST)}function F(O){O===void 0&&(O=n.TEXTURE0+D-1),V!==O&&(n.activeTexture(O),V=O)}function w(O,tt,rt){rt===void 0&&(V===null?rt=n.TEXTURE0+D-1:rt=V);let ut=G[rt];ut===void 0&&(ut={type:void 0,texture:void 0},G[rt]=ut),(ut.type!==O||ut.texture!==tt)&&(V!==rt&&(n.activeTexture(rt),V=rt),n.bindTexture(O,tt||it[O]),ut.type=O,ut.texture=tt)}function Y(){const O=G[V];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function W(){try{n.compressedTexImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ot(){try{n.compressedTexImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function K(){try{n.texSubImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function dt(){try{n.texSubImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function at(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function xt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function gt(){try{n.texStorage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function st(){try{n.texStorage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function _t(){try{n.texImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Mt(){try{n.texImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Et(O){J.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),J.copy(O))}function bt(O){X.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),X.copy(O))}function At(O,tt){let rt=l.get(tt);rt===void 0&&(rt=new WeakMap,l.set(tt,rt));let ut=rt.get(O);ut===void 0&&(ut=n.getUniformBlockIndex(tt,O.name),rt.set(O,ut))}function Dt(O,tt){const ut=l.get(tt).get(O);c.get(tt)!==ut&&(n.uniformBlockBinding(tt,ut,O.__bindingPointIndex),c.set(tt,ut))}function Ut(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},V=null,G={},h={},f=new WeakMap,m=[],g=null,_=!1,p=null,d=null,x=null,M=null,S=null,P=null,y=null,C=new ae(0,0,0),A=0,E=!1,v=null,b=null,R=null,L=null,T=null,J.set(0,0,n.canvas.width,n.canvas.height),X.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:k,disable:H,bindFramebuffer:j,drawBuffers:$,useProgram:Q,setBlending:B,setMaterial:Rt,setFlipSided:Pt,setCullFace:Lt,setLineWidth:vt,setPolygonOffset:yt,setScissorTest:St,activeTexture:F,bindTexture:w,unbindTexture:Y,compressedTexImage2D:W,compressedTexImage3D:ot,texImage2D:_t,texImage3D:Mt,updateUBOMapping:At,uniformBlockBinding:Dt,texStorage2D:gt,texStorage3D:st,texSubImage2D:K,texSubImage3D:dt,compressedTexSubImage2D:at,compressedTexSubImage3D:xt,scissor:Et,viewport:bt,reset:Ut}}function Kl(n,t,e,i){const r=Pg(i);switch(e){case Bu:return n*t;case ku:return n*t;case Hu:return n*t*2;case Vu:return n*t/r.components*r.byteLength;case zc:return n*t/r.components*r.byteLength;case Gu:return n*t*2/r.components*r.byteLength;case kc:return n*t*2/r.components*r.byteLength;case zu:return n*t*3/r.components*r.byteLength;case kn:return n*t*4/r.components*r.byteLength;case Hc:return n*t*4/r.components*r.byteLength;case ao:case co:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case lo:case uo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ka:case ja:return Math.max(n,16)*Math.max(t,8)/4;case $a:case Za:return Math.max(n,8)*Math.max(t,8)/2;case Ja:case Qa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case tc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ec:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case nc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case ic:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case rc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case sc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case oc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case ac:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case cc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case lc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case uc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case fc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case hc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case dc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case pc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case fo:case mc:case gc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Wu:case _c:return Math.ceil(n/4)*Math.ceil(t/4)*8;case vc:case xc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Pg(n){switch(n){case ui:case Nu:return{byteLength:1,components:1};case xs:case Fu:case As:return{byteLength:2,components:1};case Oc:case Bc:return{byteLength:2,components:4};case er:case Fc:case oi:return{byteLength:4,components:1};case Ou:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function Dg(n,t,e,i,r,s,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new fe,u=new WeakMap;let h;const f=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(F,w){return m?new OffscreenCanvas(F,w):xo("canvas")}function _(F,w,Y){let W=1;const ot=St(F);if((ot.width>Y||ot.height>Y)&&(W=Y/Math.max(ot.width,ot.height)),W<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){const K=Math.floor(W*ot.width),dt=Math.floor(W*ot.height);h===void 0&&(h=g(K,dt));const at=w?g(K,dt):h;return at.width=K,at.height=dt,at.getContext("2d").drawImage(F,0,0,K,dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+K+"x"+dt+")."),at}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),F;return F}function p(F){return F.generateMipmaps}function d(F){n.generateMipmap(F)}function x(F){return F.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?n.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(F,w,Y,W,ot=!1){if(F!==null){if(n[F]!==void 0)return n[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let K=w;if(w===n.RED&&(Y===n.FLOAT&&(K=n.R32F),Y===n.HALF_FLOAT&&(K=n.R16F),Y===n.UNSIGNED_BYTE&&(K=n.R8)),w===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(K=n.R8UI),Y===n.UNSIGNED_SHORT&&(K=n.R16UI),Y===n.UNSIGNED_INT&&(K=n.R32UI),Y===n.BYTE&&(K=n.R8I),Y===n.SHORT&&(K=n.R16I),Y===n.INT&&(K=n.R32I)),w===n.RG&&(Y===n.FLOAT&&(K=n.RG32F),Y===n.HALF_FLOAT&&(K=n.RG16F),Y===n.UNSIGNED_BYTE&&(K=n.RG8)),w===n.RG_INTEGER&&(Y===n.UNSIGNED_BYTE&&(K=n.RG8UI),Y===n.UNSIGNED_SHORT&&(K=n.RG16UI),Y===n.UNSIGNED_INT&&(K=n.RG32UI),Y===n.BYTE&&(K=n.RG8I),Y===n.SHORT&&(K=n.RG16I),Y===n.INT&&(K=n.RG32I)),w===n.RGB_INTEGER&&(Y===n.UNSIGNED_BYTE&&(K=n.RGB8UI),Y===n.UNSIGNED_SHORT&&(K=n.RGB16UI),Y===n.UNSIGNED_INT&&(K=n.RGB32UI),Y===n.BYTE&&(K=n.RGB8I),Y===n.SHORT&&(K=n.RGB16I),Y===n.INT&&(K=n.RGB32I)),w===n.RGBA_INTEGER&&(Y===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),Y===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),Y===n.UNSIGNED_INT&&(K=n.RGBA32UI),Y===n.BYTE&&(K=n.RGBA8I),Y===n.SHORT&&(K=n.RGBA16I),Y===n.INT&&(K=n.RGBA32I)),w===n.RGB&&Y===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),w===n.RGBA){const dt=ot?To:oe.getTransfer(W);Y===n.FLOAT&&(K=n.RGBA32F),Y===n.HALF_FLOAT&&(K=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(K=dt===xe?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function S(F,w){let Y;return F?w===null||w===er||w===Hr?Y=n.DEPTH24_STENCIL8:w===oi?Y=n.DEPTH32F_STENCIL8:w===xs&&(Y=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===er||w===Hr?Y=n.DEPTH_COMPONENT24:w===oi?Y=n.DEPTH_COMPONENT32F:w===xs&&(Y=n.DEPTH_COMPONENT16),Y}function P(F,w){return p(F)===!0||F.isFramebufferTexture&&F.minFilter!==Sn&&F.minFilter!==zn?Math.log2(Math.max(w.width,w.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?w.mipmaps.length:1}function y(F){const w=F.target;w.removeEventListener("dispose",y),A(w),w.isVideoTexture&&u.delete(w)}function C(F){const w=F.target;w.removeEventListener("dispose",C),v(w)}function A(F){const w=i.get(F);if(w.__webglInit===void 0)return;const Y=F.source,W=f.get(Y);if(W){const ot=W[w.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&E(F),Object.keys(W).length===0&&f.delete(Y)}i.remove(F)}function E(F){const w=i.get(F);n.deleteTexture(w.__webglTexture);const Y=F.source,W=f.get(Y);delete W[w.__cacheKey],a.memory.textures--}function v(F){const w=i.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),i.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(w.__webglFramebuffer[W]))for(let ot=0;ot<w.__webglFramebuffer[W].length;ot++)n.deleteFramebuffer(w.__webglFramebuffer[W][ot]);else n.deleteFramebuffer(w.__webglFramebuffer[W]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[W])}else{if(Array.isArray(w.__webglFramebuffer))for(let W=0;W<w.__webglFramebuffer.length;W++)n.deleteFramebuffer(w.__webglFramebuffer[W]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let W=0;W<w.__webglColorRenderbuffer.length;W++)w.__webglColorRenderbuffer[W]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[W]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const Y=F.textures;for(let W=0,ot=Y.length;W<ot;W++){const K=i.get(Y[W]);K.__webglTexture&&(n.deleteTexture(K.__webglTexture),a.memory.textures--),i.remove(Y[W])}i.remove(F)}let b=0;function R(){b=0}function L(){const F=b;return F>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+r.maxTextures),b+=1,F}function T(F){const w=[];return w.push(F.wrapS),w.push(F.wrapT),w.push(F.wrapR||0),w.push(F.magFilter),w.push(F.minFilter),w.push(F.anisotropy),w.push(F.internalFormat),w.push(F.format),w.push(F.type),w.push(F.generateMipmaps),w.push(F.premultiplyAlpha),w.push(F.flipY),w.push(F.unpackAlignment),w.push(F.colorSpace),w.join()}function D(F,w){const Y=i.get(F);if(F.isVideoTexture&&vt(F),F.isRenderTargetTexture===!1&&F.version>0&&Y.__version!==F.version){const W=F.image;if(W===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(Y,F,w);return}}e.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+w)}function I(F,w){const Y=i.get(F);if(F.version>0&&Y.__version!==F.version){X(Y,F,w);return}e.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+w)}function z(F,w){const Y=i.get(F);if(F.version>0&&Y.__version!==F.version){X(Y,F,w);return}e.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+w)}function U(F,w){const Y=i.get(F);if(F.version>0&&Y.__version!==F.version){q(Y,F,w);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+w)}const V={[_o]:n.REPEAT,[Ji]:n.CLAMP_TO_EDGE,[Ya]:n.MIRRORED_REPEAT},G={[Sn]:n.NEAREST,[vh]:n.NEAREST_MIPMAP_NEAREST,[Us]:n.NEAREST_MIPMAP_LINEAR,[zn]:n.LINEAR,[Co]:n.LINEAR_MIPMAP_NEAREST,[Ai]:n.LINEAR_MIPMAP_LINEAR},Z={[yh]:n.NEVER,[Rh]:n.ALWAYS,[Eh]:n.LESS,[qu]:n.LEQUAL,[bh]:n.EQUAL,[wh]:n.GEQUAL,[Th]:n.GREATER,[Ah]:n.NOTEQUAL};function ct(F,w){if(w.type===oi&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===zn||w.magFilter===Co||w.magFilter===Us||w.magFilter===Ai||w.minFilter===zn||w.minFilter===Co||w.minFilter===Us||w.minFilter===Ai)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(F,n.TEXTURE_WRAP_S,V[w.wrapS]),n.texParameteri(F,n.TEXTURE_WRAP_T,V[w.wrapT]),(F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY)&&n.texParameteri(F,n.TEXTURE_WRAP_R,V[w.wrapR]),n.texParameteri(F,n.TEXTURE_MAG_FILTER,G[w.magFilter]),n.texParameteri(F,n.TEXTURE_MIN_FILTER,G[w.minFilter]),w.compareFunction&&(n.texParameteri(F,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(F,n.TEXTURE_COMPARE_FUNC,Z[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Sn||w.minFilter!==Us&&w.minFilter!==Ai||w.type===oi&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){const Y=t.get("EXT_texture_filter_anisotropic");n.texParameterf(F,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function J(F,w){let Y=!1;F.__webglInit===void 0&&(F.__webglInit=!0,w.addEventListener("dispose",y));const W=w.source;let ot=f.get(W);ot===void 0&&(ot={},f.set(W,ot));const K=T(w);if(K!==F.__cacheKey){ot[K]===void 0&&(ot[K]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),ot[K].usedTimes++;const dt=ot[F.__cacheKey];dt!==void 0&&(ot[F.__cacheKey].usedTimes--,dt.usedTimes===0&&E(w)),F.__cacheKey=K,F.__webglTexture=ot[K].texture}return Y}function X(F,w,Y){let W=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(W=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(W=n.TEXTURE_3D);const ot=J(F,w),K=w.source;e.bindTexture(W,F.__webglTexture,n.TEXTURE0+Y);const dt=i.get(K);if(K.version!==dt.__version||ot===!0){e.activeTexture(n.TEXTURE0+Y);const at=oe.getPrimaries(oe.workingColorSpace),xt=w.colorSpace===Ti?null:oe.getPrimaries(w.colorSpace),gt=w.colorSpace===Ti||at===xt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let st=_(w.image,!1,r.maxTextureSize);st=yt(w,st);const _t=s.convert(w.format,w.colorSpace),Mt=s.convert(w.type);let Et=M(w.internalFormat,_t,Mt,w.colorSpace,w.isVideoTexture);ct(W,w);let bt;const At=w.mipmaps,Dt=w.isVideoTexture!==!0,Ut=dt.__version===void 0||ot===!0,O=K.dataReady,tt=P(w,st);if(w.isDepthTexture)Et=S(w.format===Vr,w.type),Ut&&(Dt?e.texStorage2D(n.TEXTURE_2D,1,Et,st.width,st.height):e.texImage2D(n.TEXTURE_2D,0,Et,st.width,st.height,0,_t,Mt,null));else if(w.isDataTexture)if(At.length>0){Dt&&Ut&&e.texStorage2D(n.TEXTURE_2D,tt,Et,At[0].width,At[0].height);for(let rt=0,ut=At.length;rt<ut;rt++)bt=At[rt],Dt?O&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,bt.width,bt.height,_t,Mt,bt.data):e.texImage2D(n.TEXTURE_2D,rt,Et,bt.width,bt.height,0,_t,Mt,bt.data);w.generateMipmaps=!1}else Dt?(Ut&&e.texStorage2D(n.TEXTURE_2D,tt,Et,st.width,st.height),O&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,st.width,st.height,_t,Mt,st.data)):e.texImage2D(n.TEXTURE_2D,0,Et,st.width,st.height,0,_t,Mt,st.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Dt&&Ut&&e.texStorage3D(n.TEXTURE_2D_ARRAY,tt,Et,At[0].width,At[0].height,st.depth);for(let rt=0,ut=At.length;rt<ut;rt++)if(bt=At[rt],w.format!==kn)if(_t!==null)if(Dt){if(O)if(w.layerUpdates.size>0){const Tt=Kl(bt.width,bt.height,w.format,w.type);for(const wt of w.layerUpdates){const It=bt.data.subarray(wt*Tt/bt.data.BYTES_PER_ELEMENT,(wt+1)*Tt/bt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,wt,bt.width,bt.height,1,_t,It)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,0,bt.width,bt.height,st.depth,_t,bt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,rt,Et,bt.width,bt.height,st.depth,0,bt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Dt?O&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,0,bt.width,bt.height,st.depth,_t,Mt,bt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,rt,Et,bt.width,bt.height,st.depth,0,_t,Mt,bt.data)}else{Dt&&Ut&&e.texStorage2D(n.TEXTURE_2D,tt,Et,At[0].width,At[0].height);for(let rt=0,ut=At.length;rt<ut;rt++)bt=At[rt],w.format!==kn?_t!==null?Dt?O&&e.compressedTexSubImage2D(n.TEXTURE_2D,rt,0,0,bt.width,bt.height,_t,bt.data):e.compressedTexImage2D(n.TEXTURE_2D,rt,Et,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Dt?O&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,bt.width,bt.height,_t,Mt,bt.data):e.texImage2D(n.TEXTURE_2D,rt,Et,bt.width,bt.height,0,_t,Mt,bt.data)}else if(w.isDataArrayTexture)if(Dt){if(Ut&&e.texStorage3D(n.TEXTURE_2D_ARRAY,tt,Et,st.width,st.height,st.depth),O)if(w.layerUpdates.size>0){const rt=Kl(st.width,st.height,w.format,w.type);for(const ut of w.layerUpdates){const Tt=st.data.subarray(ut*rt/st.data.BYTES_PER_ELEMENT,(ut+1)*rt/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ut,st.width,st.height,1,_t,Mt,Tt)}w.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,_t,Mt,st.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Et,st.width,st.height,st.depth,0,_t,Mt,st.data);else if(w.isData3DTexture)Dt?(Ut&&e.texStorage3D(n.TEXTURE_3D,tt,Et,st.width,st.height,st.depth),O&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,_t,Mt,st.data)):e.texImage3D(n.TEXTURE_3D,0,Et,st.width,st.height,st.depth,0,_t,Mt,st.data);else if(w.isFramebufferTexture){if(Ut)if(Dt)e.texStorage2D(n.TEXTURE_2D,tt,Et,st.width,st.height);else{let rt=st.width,ut=st.height;for(let Tt=0;Tt<tt;Tt++)e.texImage2D(n.TEXTURE_2D,Tt,Et,rt,ut,0,_t,Mt,null),rt>>=1,ut>>=1}}else if(At.length>0){if(Dt&&Ut){const rt=St(At[0]);e.texStorage2D(n.TEXTURE_2D,tt,Et,rt.width,rt.height)}for(let rt=0,ut=At.length;rt<ut;rt++)bt=At[rt],Dt?O&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,_t,Mt,bt):e.texImage2D(n.TEXTURE_2D,rt,Et,_t,Mt,bt);w.generateMipmaps=!1}else if(Dt){if(Ut){const rt=St(st);e.texStorage2D(n.TEXTURE_2D,tt,Et,rt.width,rt.height)}O&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,_t,Mt,st)}else e.texImage2D(n.TEXTURE_2D,0,Et,_t,Mt,st);p(w)&&d(W),dt.__version=K.version,w.onUpdate&&w.onUpdate(w)}F.__version=w.version}function q(F,w,Y){if(w.image.length!==6)return;const W=J(F,w),ot=w.source;e.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+Y);const K=i.get(ot);if(ot.version!==K.__version||W===!0){e.activeTexture(n.TEXTURE0+Y);const dt=oe.getPrimaries(oe.workingColorSpace),at=w.colorSpace===Ti?null:oe.getPrimaries(w.colorSpace),xt=w.colorSpace===Ti||dt===at?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);const gt=w.isCompressedTexture||w.image[0].isCompressedTexture,st=w.image[0]&&w.image[0].isDataTexture,_t=[];for(let ut=0;ut<6;ut++)!gt&&!st?_t[ut]=_(w.image[ut],!0,r.maxCubemapSize):_t[ut]=st?w.image[ut].image:w.image[ut],_t[ut]=yt(w,_t[ut]);const Mt=_t[0],Et=s.convert(w.format,w.colorSpace),bt=s.convert(w.type),At=M(w.internalFormat,Et,bt,w.colorSpace),Dt=w.isVideoTexture!==!0,Ut=K.__version===void 0||W===!0,O=ot.dataReady;let tt=P(w,Mt);ct(n.TEXTURE_CUBE_MAP,w);let rt;if(gt){Dt&&Ut&&e.texStorage2D(n.TEXTURE_CUBE_MAP,tt,At,Mt.width,Mt.height);for(let ut=0;ut<6;ut++){rt=_t[ut].mipmaps;for(let Tt=0;Tt<rt.length;Tt++){const wt=rt[Tt];w.format!==kn?Et!==null?Dt?O&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Tt,0,0,wt.width,wt.height,Et,wt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Tt,At,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Dt?O&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Tt,0,0,wt.width,wt.height,Et,bt,wt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Tt,At,wt.width,wt.height,0,Et,bt,wt.data)}}}else{if(rt=w.mipmaps,Dt&&Ut){rt.length>0&&tt++;const ut=St(_t[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,tt,At,ut.width,ut.height)}for(let ut=0;ut<6;ut++)if(st){Dt?O&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,_t[ut].width,_t[ut].height,Et,bt,_t[ut].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,At,_t[ut].width,_t[ut].height,0,Et,bt,_t[ut].data);for(let Tt=0;Tt<rt.length;Tt++){const It=rt[Tt].image[ut].image;Dt?O&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Tt+1,0,0,It.width,It.height,Et,bt,It.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Tt+1,At,It.width,It.height,0,Et,bt,It.data)}}else{Dt?O&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,Et,bt,_t[ut]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,At,Et,bt,_t[ut]);for(let Tt=0;Tt<rt.length;Tt++){const wt=rt[Tt];Dt?O&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Tt+1,0,0,Et,bt,wt.image[ut]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Tt+1,At,Et,bt,wt.image[ut])}}}p(w)&&d(n.TEXTURE_CUBE_MAP),K.__version=ot.version,w.onUpdate&&w.onUpdate(w)}F.__version=w.version}function it(F,w,Y,W,ot,K){const dt=s.convert(Y.format,Y.colorSpace),at=s.convert(Y.type),xt=M(Y.internalFormat,dt,at,Y.colorSpace),gt=i.get(w),st=i.get(Y);if(st.__renderTarget=w,!gt.__hasExternalTextures){const _t=Math.max(1,w.width>>K),Mt=Math.max(1,w.height>>K);ot===n.TEXTURE_3D||ot===n.TEXTURE_2D_ARRAY?e.texImage3D(ot,K,xt,_t,Mt,w.depth,0,dt,at,null):e.texImage2D(ot,K,xt,_t,Mt,0,dt,at,null)}e.bindFramebuffer(n.FRAMEBUFFER,F),Lt(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,W,ot,st.__webglTexture,0,Pt(w)):(ot===n.TEXTURE_2D||ot>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,W,ot,st.__webglTexture,K),e.bindFramebuffer(n.FRAMEBUFFER,null)}function k(F,w,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,F),w.depthBuffer){const W=w.depthTexture,ot=W&&W.isDepthTexture?W.type:null,K=S(w.stencilBuffer,ot),dt=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,at=Pt(w);Lt(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,at,K,w.width,w.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,at,K,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,K,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,dt,n.RENDERBUFFER,F)}else{const W=w.textures;for(let ot=0;ot<W.length;ot++){const K=W[ot],dt=s.convert(K.format,K.colorSpace),at=s.convert(K.type),xt=M(K.internalFormat,dt,at,K.colorSpace),gt=Pt(w);Y&&Lt(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,gt,xt,w.width,w.height):Lt(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,gt,xt,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,xt,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function H(F,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,F),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const W=i.get(w.depthTexture);W.__renderTarget=w,(!W.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),D(w.depthTexture,0);const ot=W.__webglTexture,K=Pt(w);if(w.depthTexture.format===Ir)Lt(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ot,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ot,0);else if(w.depthTexture.format===Vr)Lt(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ot,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ot,0);else throw new Error("Unknown depthTexture format")}function j(F){const w=i.get(F),Y=F.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==F.depthTexture){const W=F.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),W){const ot=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,W.removeEventListener("dispose",ot)};W.addEventListener("dispose",ot),w.__depthDisposeCallback=ot}w.__boundDepthTexture=W}if(F.depthTexture&&!w.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");H(w.__webglFramebuffer,F)}else if(Y){w.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[W]),w.__webglDepthbuffer[W]===void 0)w.__webglDepthbuffer[W]=n.createRenderbuffer(),k(w.__webglDepthbuffer[W],F,!1);else{const ot=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=w.__webglDepthbuffer[W];n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,ot,n.RENDERBUFFER,K)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),k(w.__webglDepthbuffer,F,!1);else{const W=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ot=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ot),n.framebufferRenderbuffer(n.FRAMEBUFFER,W,n.RENDERBUFFER,ot)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function $(F,w,Y){const W=i.get(F);w!==void 0&&it(W.__webglFramebuffer,F,F.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&j(F)}function Q(F){const w=F.texture,Y=i.get(F),W=i.get(w);F.addEventListener("dispose",C);const ot=F.textures,K=F.isWebGLCubeRenderTarget===!0,dt=ot.length>1;if(dt||(W.__webglTexture===void 0&&(W.__webglTexture=n.createTexture()),W.__version=w.version,a.memory.textures++),K){Y.__webglFramebuffer=[];for(let at=0;at<6;at++)if(w.mipmaps&&w.mipmaps.length>0){Y.__webglFramebuffer[at]=[];for(let xt=0;xt<w.mipmaps.length;xt++)Y.__webglFramebuffer[at][xt]=n.createFramebuffer()}else Y.__webglFramebuffer[at]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){Y.__webglFramebuffer=[];for(let at=0;at<w.mipmaps.length;at++)Y.__webglFramebuffer[at]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(dt)for(let at=0,xt=ot.length;at<xt;at++){const gt=i.get(ot[at]);gt.__webglTexture===void 0&&(gt.__webglTexture=n.createTexture(),a.memory.textures++)}if(F.samples>0&&Lt(F)===!1){Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let at=0;at<ot.length;at++){const xt=ot[at];Y.__webglColorRenderbuffer[at]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[at]);const gt=s.convert(xt.format,xt.colorSpace),st=s.convert(xt.type),_t=M(xt.internalFormat,gt,st,xt.colorSpace,F.isXRRenderTarget===!0),Mt=Pt(F);n.renderbufferStorageMultisample(n.RENDERBUFFER,Mt,_t,F.width,F.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+at,n.RENDERBUFFER,Y.__webglColorRenderbuffer[at])}n.bindRenderbuffer(n.RENDERBUFFER,null),F.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),k(Y.__webglDepthRenderbuffer,F,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(K){e.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture),ct(n.TEXTURE_CUBE_MAP,w);for(let at=0;at<6;at++)if(w.mipmaps&&w.mipmaps.length>0)for(let xt=0;xt<w.mipmaps.length;xt++)it(Y.__webglFramebuffer[at][xt],F,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+at,xt);else it(Y.__webglFramebuffer[at],F,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);p(w)&&d(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(dt){for(let at=0,xt=ot.length;at<xt;at++){const gt=ot[at],st=i.get(gt);e.bindTexture(n.TEXTURE_2D,st.__webglTexture),ct(n.TEXTURE_2D,gt),it(Y.__webglFramebuffer,F,gt,n.COLOR_ATTACHMENT0+at,n.TEXTURE_2D,0),p(gt)&&d(n.TEXTURE_2D)}e.unbindTexture()}else{let at=n.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(at=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(at,W.__webglTexture),ct(at,w),w.mipmaps&&w.mipmaps.length>0)for(let xt=0;xt<w.mipmaps.length;xt++)it(Y.__webglFramebuffer[xt],F,w,n.COLOR_ATTACHMENT0,at,xt);else it(Y.__webglFramebuffer,F,w,n.COLOR_ATTACHMENT0,at,0);p(w)&&d(at),e.unbindTexture()}F.depthBuffer&&j(F)}function ht(F){const w=F.textures;for(let Y=0,W=w.length;Y<W;Y++){const ot=w[Y];if(p(ot)){const K=x(F),dt=i.get(ot).__webglTexture;e.bindTexture(K,dt),d(K),e.unbindTexture()}}}const lt=[],B=[];function Rt(F){if(F.samples>0){if(Lt(F)===!1){const w=F.textures,Y=F.width,W=F.height;let ot=n.COLOR_BUFFER_BIT;const K=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=i.get(F),at=w.length>1;if(at)for(let xt=0;xt<w.length;xt++)e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let xt=0;xt<w.length;xt++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(ot|=n.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(ot|=n.STENCIL_BUFFER_BIT)),at){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,dt.__webglColorRenderbuffer[xt]);const gt=i.get(w[xt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,gt,0)}n.blitFramebuffer(0,0,Y,W,0,0,Y,W,ot,n.NEAREST),c===!0&&(lt.length=0,B.length=0,lt.push(n.COLOR_ATTACHMENT0+xt),F.depthBuffer&&F.resolveDepthBuffer===!1&&(lt.push(K),B.push(K),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,B)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,lt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),at)for(let xt=0;xt<w.length;xt++){e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.RENDERBUFFER,dt.__webglColorRenderbuffer[xt]);const gt=i.get(w[xt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.TEXTURE_2D,gt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&c){const w=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function Pt(F){return Math.min(r.maxSamples,F.samples)}function Lt(F){const w=i.get(F);return F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function vt(F){const w=a.render.frame;u.get(F)!==w&&(u.set(F,w),F.update())}function yt(F,w){const Y=F.colorSpace,W=F.format,ot=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||Y!==qr&&Y!==Ti&&(oe.getTransfer(Y)===xe?(W!==kn||ot!==ui)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),w}function St(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(l.width=F.naturalWidth||F.width,l.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(l.width=F.displayWidth,l.height=F.displayHeight):(l.width=F.width,l.height=F.height),l}this.allocateTextureUnit=L,this.resetTextureUnits=R,this.setTexture2D=D,this.setTexture2DArray=I,this.setTexture3D=z,this.setTextureCube=U,this.rebindTextures=$,this.setupRenderTarget=Q,this.updateRenderTargetMipmap=ht,this.updateMultisampleRenderTarget=Rt,this.setupDepthRenderbuffer=j,this.setupFrameBufferTexture=it,this.useMultisampledRTT=Lt}function Lg(n,t){function e(i,r=Ti){let s;const a=oe.getTransfer(r);if(i===ui)return n.UNSIGNED_BYTE;if(i===Oc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Bc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ou)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Nu)return n.BYTE;if(i===Fu)return n.SHORT;if(i===xs)return n.UNSIGNED_SHORT;if(i===Fc)return n.INT;if(i===er)return n.UNSIGNED_INT;if(i===oi)return n.FLOAT;if(i===As)return n.HALF_FLOAT;if(i===Bu)return n.ALPHA;if(i===zu)return n.RGB;if(i===kn)return n.RGBA;if(i===ku)return n.LUMINANCE;if(i===Hu)return n.LUMINANCE_ALPHA;if(i===Ir)return n.DEPTH_COMPONENT;if(i===Vr)return n.DEPTH_STENCIL;if(i===Vu)return n.RED;if(i===zc)return n.RED_INTEGER;if(i===Gu)return n.RG;if(i===kc)return n.RG_INTEGER;if(i===Hc)return n.RGBA_INTEGER;if(i===ao||i===co||i===lo||i===uo)if(a===xe)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===ao)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===co)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===lo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===uo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===ao)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===co)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===lo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===uo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===$a||i===Ka||i===Za||i===ja)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===$a)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ka)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Za)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ja)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ja||i===Qa||i===tc)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Ja||i===Qa)return a===xe?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===tc)return a===xe?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ec||i===nc||i===ic||i===rc||i===sc||i===oc||i===ac||i===cc||i===lc||i===uc||i===fc||i===hc||i===dc||i===pc)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===ec)return a===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===nc)return a===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ic)return a===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===rc)return a===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===sc)return a===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===oc)return a===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ac)return a===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===cc)return a===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===lc)return a===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===uc)return a===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===fc)return a===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===hc)return a===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===dc)return a===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===pc)return a===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===fo||i===mc||i===gc)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===fo)return a===xe?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===mc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===gc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Wu||i===_c||i===vc||i===xc)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===fo)return s.COMPRESSED_RED_RGTC1_EXT;if(i===_c)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===vc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===xc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Hr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}class Ig extends Fn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Cr extends Ge{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Ug={type:"move"};class ra{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Cr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Cr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new mt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new mt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Cr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new mt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new mt),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,s=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const _ of t.hand.values()){const p=e.getJointPose(_,i),d=this._getHandJoint(l,_);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),m=.02,g=.005;l.inputState.pinching&&f>m+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=m-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ug)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Cr;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const Ng=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Fg=`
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

}`;class Og{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const r=new sn,s=t.properties.get(r);s.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Ui({vertexShader:Ng,fragmentShader:Fg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Rn(new Ao(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Bg extends Yr{constructor(t,e){super();const i=this;let r=null,s=1,a=null,o="local-floor",c=1,l=null,u=null,h=null,f=null,m=null,g=null;const _=new Og,p=e.getContextAttributes();let d=null,x=null;const M=[],S=[],P=new fe;let y=null;const C=new Fn;C.viewport=new be;const A=new Fn;A.viewport=new be;const E=[C,A],v=new Ig;let b=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let q=M[X];return q===void 0&&(q=new ra,M[X]=q),q.getTargetRaySpace()},this.getControllerGrip=function(X){let q=M[X];return q===void 0&&(q=new ra,M[X]=q),q.getGripSpace()},this.getHand=function(X){let q=M[X];return q===void 0&&(q=new ra,M[X]=q),q.getHandSpace()};function L(X){const q=S.indexOf(X.inputSource);if(q===-1)return;const it=M[q];it!==void 0&&(it.update(X.inputSource,X.frame,l||a),it.dispatchEvent({type:X.type,data:X.inputSource}))}function T(){r.removeEventListener("select",L),r.removeEventListener("selectstart",L),r.removeEventListener("selectend",L),r.removeEventListener("squeeze",L),r.removeEventListener("squeezestart",L),r.removeEventListener("squeezeend",L),r.removeEventListener("end",T),r.removeEventListener("inputsourceschange",D);for(let X=0;X<M.length;X++){const q=S[X];q!==null&&(S[X]=null,M[X].disconnect(q))}b=null,R=null,_.reset(),t.setRenderTarget(d),m=null,f=null,h=null,r=null,x=null,J.stop(),i.isPresenting=!1,t.setPixelRatio(y),t.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(X){if(r=X,r!==null){if(d=t.getRenderTarget(),r.addEventListener("select",L),r.addEventListener("selectstart",L),r.addEventListener("selectend",L),r.addEventListener("squeeze",L),r.addEventListener("squeezestart",L),r.addEventListener("squeezeend",L),r.addEventListener("end",T),r.addEventListener("inputsourceschange",D),p.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(P),r.renderState.layers===void 0){const q={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,e,q),r.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),x=new nr(m.framebufferWidth,m.framebufferHeight,{format:kn,type:ui,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let q=null,it=null,k=null;p.depth&&(k=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,q=p.stencil?Vr:Ir,it=p.stencil?Hr:er);const H={colorFormat:e.RGBA8,depthFormat:k,scaleFactor:s};h=new XRWebGLBinding(r,e),f=h.createProjectionLayer(H),r.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new nr(f.textureWidth,f.textureHeight,{format:kn,type:ui,depthTexture:new of(f.textureWidth,f.textureHeight,it,void 0,void 0,void 0,void 0,void 0,void 0,q),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(o),J.setContext(r),J.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function D(X){for(let q=0;q<X.removed.length;q++){const it=X.removed[q],k=S.indexOf(it);k>=0&&(S[k]=null,M[k].disconnect(it))}for(let q=0;q<X.added.length;q++){const it=X.added[q];let k=S.indexOf(it);if(k===-1){for(let j=0;j<M.length;j++)if(j>=S.length){S.push(it),k=j;break}else if(S[j]===null){S[j]=it,k=j;break}if(k===-1)break}const H=M[k];H&&H.connect(it)}}const I=new mt,z=new mt;function U(X,q,it){I.setFromMatrixPosition(q.matrixWorld),z.setFromMatrixPosition(it.matrixWorld);const k=I.distanceTo(z),H=q.projectionMatrix.elements,j=it.projectionMatrix.elements,$=H[14]/(H[10]-1),Q=H[14]/(H[10]+1),ht=(H[9]+1)/H[5],lt=(H[9]-1)/H[5],B=(H[8]-1)/H[0],Rt=(j[8]+1)/j[0],Pt=$*B,Lt=$*Rt,vt=k/(-B+Rt),yt=vt*-B;if(q.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(yt),X.translateZ(vt),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),H[10]===-1)X.projectionMatrix.copy(q.projectionMatrix),X.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{const St=$+vt,F=Q+vt,w=Pt-yt,Y=Lt+(k-yt),W=ht*Q/F*St,ot=lt*Q/F*St;X.projectionMatrix.makePerspective(w,Y,W,ot,St,F),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function V(X,q){q===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(q.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(r===null)return;let q=X.near,it=X.far;_.texture!==null&&(_.depthNear>0&&(q=_.depthNear),_.depthFar>0&&(it=_.depthFar)),v.near=A.near=C.near=q,v.far=A.far=C.far=it,(b!==v.near||R!==v.far)&&(r.updateRenderState({depthNear:v.near,depthFar:v.far}),b=v.near,R=v.far),C.layers.mask=X.layers.mask|2,A.layers.mask=X.layers.mask|4,v.layers.mask=C.layers.mask|A.layers.mask;const k=X.parent,H=v.cameras;V(v,k);for(let j=0;j<H.length;j++)V(H[j],k);H.length===2?U(v,C,A):v.projectionMatrix.copy(C.projectionMatrix),G(X,v,k)};function G(X,q,it){it===null?X.matrix.copy(q.matrixWorld):(X.matrix.copy(it.matrixWorld),X.matrix.invert(),X.matrix.multiply(q.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(q.projectionMatrix),X.projectionMatrixInverse.copy(q.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Mc*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(f===null&&m===null))return c},this.setFoveation=function(X){c=X,f!==null&&(f.fixedFoveation=X),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=X)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(v)};let Z=null;function ct(X,q){if(u=q.getViewerPose(l||a),g=q,u!==null){const it=u.views;m!==null&&(t.setRenderTargetFramebuffer(x,m.framebuffer),t.setRenderTarget(x));let k=!1;it.length!==v.cameras.length&&(v.cameras.length=0,k=!0);for(let j=0;j<it.length;j++){const $=it[j];let Q=null;if(m!==null)Q=m.getViewport($);else{const lt=h.getViewSubImage(f,$);Q=lt.viewport,j===0&&(t.setRenderTargetTextures(x,lt.colorTexture,f.ignoreDepthValues?void 0:lt.depthStencilTexture),t.setRenderTarget(x))}let ht=E[j];ht===void 0&&(ht=new Fn,ht.layers.enable(j),ht.viewport=new be,E[j]=ht),ht.matrix.fromArray($.transform.matrix),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.projectionMatrix.fromArray($.projectionMatrix),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert(),ht.viewport.set(Q.x,Q.y,Q.width,Q.height),j===0&&(v.matrix.copy(ht.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),k===!0&&v.cameras.push(ht)}const H=r.enabledFeatures;if(H&&H.includes("depth-sensing")){const j=h.getDepthInformation(it[0]);j&&j.isValid&&j.texture&&_.init(t,j,r.renderState)}}for(let it=0;it<M.length;it++){const k=S[it],H=M[it];k!==null&&H!==void 0&&H.update(k,q,l||a)}Z&&Z(X,q),q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:q}),g=null}const J=new rf;J.setAnimationLoop(ct),this.setAnimationLoop=function(X){Z=X},this.dispose=function(){}}}const Hi=new Yn,zg=new ge;function kg(n,t){function e(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function i(p,d){d.color.getRGB(p.fogColor.value,tf(n)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function r(p,d,x,M,S){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(p,d):d.isMeshToonMaterial?(s(p,d),h(p,d)):d.isMeshPhongMaterial?(s(p,d),u(p,d)):d.isMeshStandardMaterial?(s(p,d),f(p,d),d.isMeshPhysicalMaterial&&m(p,d,S)):d.isMeshMatcapMaterial?(s(p,d),g(p,d)):d.isMeshDepthMaterial?s(p,d):d.isMeshDistanceMaterial?(s(p,d),_(p,d)):d.isMeshNormalMaterial?s(p,d):d.isLineBasicMaterial?(a(p,d),d.isLineDashedMaterial&&o(p,d)):d.isPointsMaterial?c(p,d,x,M):d.isSpriteMaterial?l(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,e(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===un&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,e(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===un&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,e(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,e(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);const x=t.get(d),M=x.envMap,S=x.envMapRotation;M&&(p.envMap.value=M,Hi.copy(S),Hi.x*=-1,Hi.y*=-1,Hi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Hi.y*=-1,Hi.z*=-1),p.envMapRotation.value.setFromMatrix4(zg.makeRotationFromEuler(Hi)),p.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,p.aoMapTransform))}function a(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform))}function o(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function c(p,d,x,M){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*x,p.scale.value=M*.5,d.map&&(p.map.value=d.map,e(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function l(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function u(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function h(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function f(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function m(p,d,x){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===un&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,d){d.matcap&&(p.matcap.value=d.matcap)}function _(p,d){const x=t.get(d).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Hg(n,t,e,i){let r={},s={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,M){const S=M.program;i.uniformBlockBinding(x,S)}function l(x,M){let S=r[x.id];S===void 0&&(g(x),S=u(x),r[x.id]=S,x.addEventListener("dispose",p));const P=M.program;i.updateUBOMapping(x,P);const y=t.render.frame;s[x.id]!==y&&(f(x),s[x.id]=y)}function u(x){const M=h();x.__bindingPointIndex=M;const S=n.createBuffer(),P=x.__size,y=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,P,y),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,S),S}function h(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){const M=r[x.id],S=x.uniforms,P=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let y=0,C=S.length;y<C;y++){const A=Array.isArray(S[y])?S[y]:[S[y]];for(let E=0,v=A.length;E<v;E++){const b=A[E];if(m(b,y,E,P)===!0){const R=b.__offset,L=Array.isArray(b.value)?b.value:[b.value];let T=0;for(let D=0;D<L.length;D++){const I=L[D],z=_(I);typeof I=="number"||typeof I=="boolean"?(b.__data[0]=I,n.bufferSubData(n.UNIFORM_BUFFER,R+T,b.__data)):I.isMatrix3?(b.__data[0]=I.elements[0],b.__data[1]=I.elements[1],b.__data[2]=I.elements[2],b.__data[3]=0,b.__data[4]=I.elements[3],b.__data[5]=I.elements[4],b.__data[6]=I.elements[5],b.__data[7]=0,b.__data[8]=I.elements[6],b.__data[9]=I.elements[7],b.__data[10]=I.elements[8],b.__data[11]=0):(I.toArray(b.__data,T),T+=z.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,R,b.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(x,M,S,P){const y=x.value,C=M+"_"+S;if(P[C]===void 0)return typeof y=="number"||typeof y=="boolean"?P[C]=y:P[C]=y.clone(),!0;{const A=P[C];if(typeof y=="number"||typeof y=="boolean"){if(A!==y)return P[C]=y,!0}else if(A.equals(y)===!1)return A.copy(y),!0}return!1}function g(x){const M=x.uniforms;let S=0;const P=16;for(let C=0,A=M.length;C<A;C++){const E=Array.isArray(M[C])?M[C]:[M[C]];for(let v=0,b=E.length;v<b;v++){const R=E[v],L=Array.isArray(R.value)?R.value:[R.value];for(let T=0,D=L.length;T<D;T++){const I=L[T],z=_(I),U=S%P,V=U%z.boundary,G=U+V;S+=V,G!==0&&P-G<z.storage&&(S+=P-G),R.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=S,S+=z.storage}}}const y=S%P;return y>0&&(S+=P-y),x.__size=S,x.__cache={},this}function _(x){const M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=48,M.storage=48):x.isMatrix4?(M.boundary=64,M.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),M}function p(x){const M=x.target;M.removeEventListener("dispose",p);const S=a.indexOf(M.__bindingPointIndex);a.splice(S,1),n.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function d(){for(const x in r)n.deleteBuffer(r[x]);a=[],r={},s={}}return{bind:c,update:l,dispose:d}}class C1{constructor(t={}){const{canvas:e=Ph(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;const g=new Uint32Array(4),_=new Int32Array(4);let p=null,d=null;const x=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=An,this.toneMapping=Pi,this.toneMappingExposure=1;const S=this;let P=!1,y=0,C=0,A=null,E=-1,v=null;const b=new be,R=new be;let L=null;const T=new ae(0);let D=0,I=e.width,z=e.height,U=1,V=null,G=null;const Z=new be(0,0,I,z),ct=new be(0,0,I,z);let J=!1;const X=new Xc;let q=!1,it=!1;const k=new ge,H=new ge,j=new mt,$=new be,Q={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ht=!1;function lt(){return A===null?U:1}let B=i;function Rt(N,nt){return e.getContext(N,nt)}try{const N={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Nc}`),e.addEventListener("webglcontextlost",ut,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",wt,!1),B===null){const nt="webgl2";if(B=Rt(nt,N),B===null)throw Rt(nt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(N){throw console.error("THREE.WebGLRenderer: "+N.message),N}let Pt,Lt,vt,yt,St,F,w,Y,W,ot,K,dt,at,xt,gt,st,_t,Mt,Et,bt,At,Dt,Ut,O;function tt(){Pt=new Ym(B),Pt.init(),Dt=new Lg(B,Pt),Lt=new Hm(B,Pt,t,Dt),vt=new Cg(B,Pt),Lt.reverseDepthBuffer&&f&&vt.buffers.depth.setReversed(!0),yt=new Zm(B),St=new pg,F=new Dg(B,Pt,vt,St,Lt,Dt,yt),w=new Gm(S),Y=new qm(S),W=new id(B),Ut=new zm(B,W),ot=new $m(B,W,yt,Ut),K=new Jm(B,ot,W,yt),Et=new jm(B,Lt,F),st=new Vm(St),dt=new dg(S,w,Y,Pt,Lt,Ut,st),at=new kg(S,St),xt=new gg,gt=new yg(Pt),Mt=new Bm(S,w,Y,vt,K,m,c),_t=new wg(S,K,Lt),O=new Hg(B,yt,Lt,vt),bt=new km(B,Pt,yt),At=new Km(B,Pt,yt),yt.programs=dt.programs,S.capabilities=Lt,S.extensions=Pt,S.properties=St,S.renderLists=xt,S.shadowMap=_t,S.state=vt,S.info=yt}tt();const rt=new Bg(S,B);this.xr=rt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const N=Pt.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){const N=Pt.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(N){N!==void 0&&(U=N,this.setSize(I,z,!1))},this.getSize=function(N){return N.set(I,z)},this.setSize=function(N,nt,ft=!0){if(rt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}I=N,z=nt,e.width=Math.floor(N*U),e.height=Math.floor(nt*U),ft===!0&&(e.style.width=N+"px",e.style.height=nt+"px"),this.setViewport(0,0,N,nt)},this.getDrawingBufferSize=function(N){return N.set(I*U,z*U).floor()},this.setDrawingBufferSize=function(N,nt,ft){I=N,z=nt,U=ft,e.width=Math.floor(N*ft),e.height=Math.floor(nt*ft),this.setViewport(0,0,N,nt)},this.getCurrentViewport=function(N){return N.copy(b)},this.getViewport=function(N){return N.copy(Z)},this.setViewport=function(N,nt,ft,pt){N.isVector4?Z.set(N.x,N.y,N.z,N.w):Z.set(N,nt,ft,pt),vt.viewport(b.copy(Z).multiplyScalar(U).round())},this.getScissor=function(N){return N.copy(ct)},this.setScissor=function(N,nt,ft,pt){N.isVector4?ct.set(N.x,N.y,N.z,N.w):ct.set(N,nt,ft,pt),vt.scissor(R.copy(ct).multiplyScalar(U).round())},this.getScissorTest=function(){return J},this.setScissorTest=function(N){vt.setScissorTest(J=N)},this.setOpaqueSort=function(N){V=N},this.setTransparentSort=function(N){G=N},this.getClearColor=function(N){return N.copy(Mt.getClearColor())},this.setClearColor=function(){Mt.setClearColor.apply(Mt,arguments)},this.getClearAlpha=function(){return Mt.getClearAlpha()},this.setClearAlpha=function(){Mt.setClearAlpha.apply(Mt,arguments)},this.clear=function(N=!0,nt=!0,ft=!0){let pt=0;if(N){let et=!1;if(A!==null){const Ct=A.texture.format;et=Ct===Hc||Ct===kc||Ct===zc}if(et){const Ct=A.texture.type,Nt=Ct===ui||Ct===er||Ct===xs||Ct===Hr||Ct===Oc||Ct===Bc,Bt=Mt.getClearColor(),Ot=Mt.getClearAlpha(),Wt=Bt.r,qt=Bt.g,zt=Bt.b;Nt?(g[0]=Wt,g[1]=qt,g[2]=zt,g[3]=Ot,B.clearBufferuiv(B.COLOR,0,g)):(_[0]=Wt,_[1]=qt,_[2]=zt,_[3]=Ot,B.clearBufferiv(B.COLOR,0,_))}else pt|=B.COLOR_BUFFER_BIT}nt&&(pt|=B.DEPTH_BUFFER_BIT),ft&&(pt|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(pt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ut,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),xt.dispose(),gt.dispose(),St.dispose(),w.dispose(),Y.dispose(),K.dispose(),Ut.dispose(),O.dispose(),dt.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",$t),rt.removeEventListener("sessionend",ce),_e.stop()};function ut(N){N.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function Tt(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const N=yt.autoReset,nt=_t.enabled,ft=_t.autoUpdate,pt=_t.needsUpdate,et=_t.type;tt(),yt.autoReset=N,_t.enabled=nt,_t.autoUpdate=ft,_t.needsUpdate=pt,_t.type=et}function wt(N){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function It(N){const nt=N.target;nt.removeEventListener("dispose",It),Xt(nt)}function Xt(N){he(N),St.remove(N)}function he(N){const nt=St.get(N).programs;nt!==void 0&&(nt.forEach(function(ft){dt.releaseProgram(ft)}),N.isShaderMaterial&&dt.releaseShaderCache(N))}this.renderBufferDirect=function(N,nt,ft,pt,et,Ct){nt===null&&(nt=Q);const Nt=et.isMesh&&et.matrixWorld.determinant()<0,Bt=fn(N,nt,ft,pt,et);vt.setMaterial(pt,Nt);let Ot=ft.index,Wt=1;if(pt.wireframe===!0){if(Ot=ot.getWireframeAttribute(ft),Ot===void 0)return;Wt=2}const qt=ft.drawRange,zt=ft.attributes.position;let Jt=qt.start*Wt,de=(qt.start+qt.count)*Wt;Ct!==null&&(Jt=Math.max(Jt,Ct.start*Wt),de=Math.min(de,(Ct.start+Ct.count)*Wt)),Ot!==null?(Jt=Math.max(Jt,0),de=Math.min(de,Ot.count)):zt!=null&&(Jt=Math.max(Jt,0),de=Math.min(de,zt.count));const ue=de-Jt;if(ue<0||ue===1/0)return;Ut.setup(et,pt,Bt,ft,Ot);let De,ne=bt;if(Ot!==null&&(De=W.get(Ot),ne=At,ne.setIndex(De)),et.isMesh)pt.wireframe===!0?(vt.setLineWidth(pt.wireframeLinewidth*lt()),ne.setMode(B.LINES)):ne.setMode(B.TRIANGLES);else if(et.isLine){let Ht=pt.linewidth;Ht===void 0&&(Ht=1),vt.setLineWidth(Ht*lt()),et.isLineSegments?ne.setMode(B.LINES):et.isLineLoop?ne.setMode(B.LINE_LOOP):ne.setMode(B.LINE_STRIP)}else et.isPoints?ne.setMode(B.POINTS):et.isSprite&&ne.setMode(B.TRIANGLES);if(et.isBatchedMesh)if(et._multiDrawInstances!==null)ne.renderMultiDrawInstances(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount,et._multiDrawInstances);else if(Pt.get("WEBGL_multi_draw"))ne.renderMultiDraw(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount);else{const Ht=et._multiDrawStarts,dn=et._multiDrawCounts,ee=et._multiDrawCount,He=Ot?W.get(Ot).bytesPerElement:1,pn=St.get(pt).currentProgram.getUniforms();for(let we=0;we<ee;we++)pn.setValue(B,"_gl_DrawID",we),ne.render(Ht[we]/He,dn[we])}else if(et.isInstancedMesh)ne.renderInstances(Jt,ue,et.count);else if(ft.isInstancedBufferGeometry){const Ht=ft._maxInstanceCount!==void 0?ft._maxInstanceCount:1/0,dn=Math.min(ft.instanceCount,Ht);ne.renderInstances(Jt,ue,dn)}else ne.render(Jt,ue)};function Gt(N,nt,ft){N.transparent===!0&&N.side===xn&&N.forceSinglePass===!1?(N.side=un,N.needsUpdate=!0,ke(N,nt,ft),N.side=Ii,N.needsUpdate=!0,ke(N,nt,ft),N.side=xn):ke(N,nt,ft)}this.compile=function(N,nt,ft=null){ft===null&&(ft=N),d=gt.get(ft),d.init(nt),M.push(d),ft.traverseVisible(function(et){et.isLight&&et.layers.test(nt.layers)&&(d.pushLight(et),et.castShadow&&d.pushShadow(et))}),N!==ft&&N.traverseVisible(function(et){et.isLight&&et.layers.test(nt.layers)&&(d.pushLight(et),et.castShadow&&d.pushShadow(et))}),d.setupLights();const pt=new Set;return N.traverse(function(et){if(!(et.isMesh||et.isPoints||et.isLine||et.isSprite))return;const Ct=et.material;if(Ct)if(Array.isArray(Ct))for(let Nt=0;Nt<Ct.length;Nt++){const Bt=Ct[Nt];Gt(Bt,ft,et),pt.add(Bt)}else Gt(Ct,ft,et),pt.add(Ct)}),M.pop(),d=null,pt},this.compileAsync=function(N,nt,ft=null){const pt=this.compile(N,nt,ft);return new Promise(et=>{function Ct(){if(pt.forEach(function(Nt){St.get(Nt).currentProgram.isReady()&&pt.delete(Nt)}),pt.size===0){et(N);return}setTimeout(Ct,10)}Pt.get("KHR_parallel_shader_compile")!==null?Ct():setTimeout(Ct,10)})};let le=null;function re(N){le&&le(N)}function $t(){_e.stop()}function ce(){_e.start()}const _e=new rf;_e.setAnimationLoop(re),typeof self<"u"&&_e.setContext(self),this.setAnimationLoop=function(N){le=N,rt.setAnimationLoop(N),N===null?_e.stop():_e.start()},rt.addEventListener("sessionstart",$t),rt.addEventListener("sessionend",ce),this.render=function(N,nt){if(nt!==void 0&&nt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),nt.parent===null&&nt.matrixWorldAutoUpdate===!0&&nt.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(nt),nt=rt.getCamera()),N.isScene===!0&&N.onBeforeRender(S,N,nt,A),d=gt.get(N,M.length),d.init(nt),M.push(d),H.multiplyMatrices(nt.projectionMatrix,nt.matrixWorldInverse),X.setFromProjectionMatrix(H),it=this.localClippingEnabled,q=st.init(this.clippingPlanes,it),p=xt.get(N,x.length),p.init(),x.push(p),rt.enabled===!0&&rt.isPresenting===!0){const Ct=S.xr.getDepthSensingMesh();Ct!==null&&Ae(Ct,nt,-1/0,S.sortObjects)}Ae(N,nt,0,S.sortObjects),p.finish(),S.sortObjects===!0&&p.sort(V,G),ht=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,ht&&Mt.addToRenderList(p,N),this.info.render.frame++,q===!0&&st.beginShadows();const ft=d.state.shadowsArray;_t.render(ft,N,nt),q===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset();const pt=p.opaque,et=p.transmissive;if(d.setupLights(),nt.isArrayCamera){const Ct=nt.cameras;if(et.length>0)for(let Nt=0,Bt=Ct.length;Nt<Bt;Nt++){const Ot=Ct[Nt];Pe(pt,et,N,Ot)}ht&&Mt.render(N);for(let Nt=0,Bt=Ct.length;Nt<Bt;Nt++){const Ot=Ct[Nt];on(p,N,Ot,Ot.viewport)}}else et.length>0&&Pe(pt,et,N,nt),ht&&Mt.render(N),on(p,N,nt);A!==null&&(F.updateMultisampleRenderTarget(A),F.updateRenderTargetMipmap(A)),N.isScene===!0&&N.onAfterRender(S,N,nt),Ut.resetDefaultState(),E=-1,v=null,M.pop(),M.length>0?(d=M[M.length-1],q===!0&&st.setGlobalState(S.clippingPlanes,d.state.camera)):d=null,x.pop(),x.length>0?p=x[x.length-1]:p=null};function Ae(N,nt,ft,pt){if(N.visible===!1)return;if(N.layers.test(nt.layers)){if(N.isGroup)ft=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(nt);else if(N.isLight)d.pushLight(N),N.castShadow&&d.pushShadow(N);else if(N.isSprite){if(!N.frustumCulled||X.intersectsSprite(N)){pt&&$.setFromMatrixPosition(N.matrixWorld).applyMatrix4(H);const Nt=K.update(N),Bt=N.material;Bt.visible&&p.push(N,Nt,Bt,ft,$.z,null)}}else if((N.isMesh||N.isLine||N.isPoints)&&(!N.frustumCulled||X.intersectsObject(N))){const Nt=K.update(N),Bt=N.material;if(pt&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),$.copy(N.boundingSphere.center)):(Nt.boundingSphere===null&&Nt.computeBoundingSphere(),$.copy(Nt.boundingSphere.center)),$.applyMatrix4(N.matrixWorld).applyMatrix4(H)),Array.isArray(Bt)){const Ot=Nt.groups;for(let Wt=0,qt=Ot.length;Wt<qt;Wt++){const zt=Ot[Wt],Jt=Bt[zt.materialIndex];Jt&&Jt.visible&&p.push(N,Nt,Jt,ft,$.z,zt)}}else Bt.visible&&p.push(N,Nt,Bt,ft,$.z,null)}}const Ct=N.children;for(let Nt=0,Bt=Ct.length;Nt<Bt;Nt++)Ae(Ct[Nt],nt,ft,pt)}function on(N,nt,ft,pt){const et=N.opaque,Ct=N.transmissive,Nt=N.transparent;d.setupLightsView(ft),q===!0&&st.setGlobalState(S.clippingPlanes,ft),pt&&vt.viewport(b.copy(pt)),et.length>0&&Fe(et,nt,ft),Ct.length>0&&Fe(Ct,nt,ft),Nt.length>0&&Fe(Nt,nt,ft),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function Pe(N,nt,ft,pt){if((ft.isScene===!0?ft.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[pt.id]===void 0&&(d.state.transmissionRenderTarget[pt.id]=new nr(1,1,{generateMipmaps:!0,type:Pt.has("EXT_color_buffer_half_float")||Pt.has("EXT_color_buffer_float")?As:ui,minFilter:Ai,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:oe.workingColorSpace}));const Ct=d.state.transmissionRenderTarget[pt.id],Nt=pt.viewport||b;Ct.setSize(Nt.z,Nt.w);const Bt=S.getRenderTarget();S.setRenderTarget(Ct),S.getClearColor(T),D=S.getClearAlpha(),D<1&&S.setClearColor(16777215,.5),S.clear(),ht&&Mt.render(ft);const Ot=S.toneMapping;S.toneMapping=Pi;const Wt=pt.viewport;if(pt.viewport!==void 0&&(pt.viewport=void 0),d.setupLightsView(pt),q===!0&&st.setGlobalState(S.clippingPlanes,pt),Fe(N,ft,pt),F.updateMultisampleRenderTarget(Ct),F.updateRenderTargetMipmap(Ct),Pt.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let zt=0,Jt=nt.length;zt<Jt;zt++){const de=nt[zt],ue=de.object,De=de.geometry,ne=de.material,Ht=de.group;if(ne.side===xn&&ue.layers.test(pt.layers)){const dn=ne.side;ne.side=un,ne.needsUpdate=!0,ze(ue,ft,pt,De,ne,Ht),ne.side=dn,ne.needsUpdate=!0,qt=!0}}qt===!0&&(F.updateMultisampleRenderTarget(Ct),F.updateRenderTargetMipmap(Ct))}S.setRenderTarget(Bt),S.setClearColor(T,D),Wt!==void 0&&(pt.viewport=Wt),S.toneMapping=Ot}function Fe(N,nt,ft){const pt=nt.isScene===!0?nt.overrideMaterial:null;for(let et=0,Ct=N.length;et<Ct;et++){const Nt=N[et],Bt=Nt.object,Ot=Nt.geometry,Wt=pt===null?Nt.material:pt,qt=Nt.group;Bt.layers.test(ft.layers)&&ze(Bt,nt,ft,Ot,Wt,qt)}}function ze(N,nt,ft,pt,et,Ct){N.onBeforeRender(S,nt,ft,pt,et,Ct),N.modelViewMatrix.multiplyMatrices(ft.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),et.onBeforeRender(S,nt,ft,pt,N,Ct),et.transparent===!0&&et.side===xn&&et.forceSinglePass===!1?(et.side=un,et.needsUpdate=!0,S.renderBufferDirect(ft,nt,pt,et,N,Ct),et.side=Ii,et.needsUpdate=!0,S.renderBufferDirect(ft,nt,pt,et,N,Ct),et.side=xn):S.renderBufferDirect(ft,nt,pt,et,N,Ct),N.onAfterRender(S,nt,ft,pt,et,Ct)}function ke(N,nt,ft){nt.isScene!==!0&&(nt=Q);const pt=St.get(N),et=d.state.lights,Ct=d.state.shadowsArray,Nt=et.state.version,Bt=dt.getParameters(N,et.state,Ct,nt,ft),Ot=dt.getProgramCacheKey(Bt);let Wt=pt.programs;pt.environment=N.isMeshStandardMaterial?nt.environment:null,pt.fog=nt.fog,pt.envMap=(N.isMeshStandardMaterial?Y:w).get(N.envMap||pt.environment),pt.envMapRotation=pt.environment!==null&&N.envMap===null?nt.environmentRotation:N.envMapRotation,Wt===void 0&&(N.addEventListener("dispose",It),Wt=new Map,pt.programs=Wt);let qt=Wt.get(Ot);if(qt!==void 0){if(pt.currentProgram===qt&&pt.lightsStateVersion===Nt)return Ke(N,Bt),qt}else Bt.uniforms=dt.getUniforms(N),N.onBeforeCompile(Bt,S),qt=dt.acquireProgram(Bt,Ot),Wt.set(Ot,qt),pt.uniforms=Bt.uniforms;const zt=pt.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(zt.clippingPlanes=st.uniform),Ke(N,Bt),pt.needsLights=hn(N),pt.lightsStateVersion=Nt,pt.needsLights&&(zt.ambientLightColor.value=et.state.ambient,zt.lightProbe.value=et.state.probe,zt.directionalLights.value=et.state.directional,zt.directionalLightShadows.value=et.state.directionalShadow,zt.spotLights.value=et.state.spot,zt.spotLightShadows.value=et.state.spotShadow,zt.rectAreaLights.value=et.state.rectArea,zt.ltc_1.value=et.state.rectAreaLTC1,zt.ltc_2.value=et.state.rectAreaLTC2,zt.pointLights.value=et.state.point,zt.pointLightShadows.value=et.state.pointShadow,zt.hemisphereLights.value=et.state.hemi,zt.directionalShadowMap.value=et.state.directionalShadowMap,zt.directionalShadowMatrix.value=et.state.directionalShadowMatrix,zt.spotShadowMap.value=et.state.spotShadowMap,zt.spotLightMatrix.value=et.state.spotLightMatrix,zt.spotLightMap.value=et.state.spotLightMap,zt.pointShadowMap.value=et.state.pointShadowMap,zt.pointShadowMatrix.value=et.state.pointShadowMatrix),pt.currentProgram=qt,pt.uniformsList=null,qt}function $e(N){if(N.uniformsList===null){const nt=N.currentProgram.getUniforms();N.uniformsList=ho.seqWithValue(nt.seq,N.uniforms)}return N.uniformsList}function Ke(N,nt){const ft=St.get(N);ft.outputColorSpace=nt.outputColorSpace,ft.batching=nt.batching,ft.batchingColor=nt.batchingColor,ft.instancing=nt.instancing,ft.instancingColor=nt.instancingColor,ft.instancingMorph=nt.instancingMorph,ft.skinning=nt.skinning,ft.morphTargets=nt.morphTargets,ft.morphNormals=nt.morphNormals,ft.morphColors=nt.morphColors,ft.morphTargetsCount=nt.morphTargetsCount,ft.numClippingPlanes=nt.numClippingPlanes,ft.numIntersection=nt.numClipIntersection,ft.vertexAlphas=nt.vertexAlphas,ft.vertexTangents=nt.vertexTangents,ft.toneMapping=nt.toneMapping}function fn(N,nt,ft,pt,et){nt.isScene!==!0&&(nt=Q),F.resetTextureUnits();const Ct=nt.fog,Nt=pt.isMeshStandardMaterial?nt.environment:null,Bt=A===null?S.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:qr,Ot=(pt.isMeshStandardMaterial?Y:w).get(pt.envMap||Nt),Wt=pt.vertexColors===!0&&!!ft.attributes.color&&ft.attributes.color.itemSize===4,qt=!!ft.attributes.tangent&&(!!pt.normalMap||pt.anisotropy>0),zt=!!ft.morphAttributes.position,Jt=!!ft.morphAttributes.normal,de=!!ft.morphAttributes.color;let ue=Pi;pt.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(ue=S.toneMapping);const De=ft.morphAttributes.position||ft.morphAttributes.normal||ft.morphAttributes.color,ne=De!==void 0?De.length:0,Ht=St.get(pt),dn=d.state.lights;if(q===!0&&(it===!0||N!==v)){const We=N===v&&pt.id===E;st.setState(pt,N,We)}let ee=!1;pt.version===Ht.__version?(Ht.needsLights&&Ht.lightsStateVersion!==dn.state.version||Ht.outputColorSpace!==Bt||et.isBatchedMesh&&Ht.batching===!1||!et.isBatchedMesh&&Ht.batching===!0||et.isBatchedMesh&&Ht.batchingColor===!0&&et.colorTexture===null||et.isBatchedMesh&&Ht.batchingColor===!1&&et.colorTexture!==null||et.isInstancedMesh&&Ht.instancing===!1||!et.isInstancedMesh&&Ht.instancing===!0||et.isSkinnedMesh&&Ht.skinning===!1||!et.isSkinnedMesh&&Ht.skinning===!0||et.isInstancedMesh&&Ht.instancingColor===!0&&et.instanceColor===null||et.isInstancedMesh&&Ht.instancingColor===!1&&et.instanceColor!==null||et.isInstancedMesh&&Ht.instancingMorph===!0&&et.morphTexture===null||et.isInstancedMesh&&Ht.instancingMorph===!1&&et.morphTexture!==null||Ht.envMap!==Ot||pt.fog===!0&&Ht.fog!==Ct||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==st.numPlanes||Ht.numIntersection!==st.numIntersection)||Ht.vertexAlphas!==Wt||Ht.vertexTangents!==qt||Ht.morphTargets!==zt||Ht.morphNormals!==Jt||Ht.morphColors!==de||Ht.toneMapping!==ue||Ht.morphTargetsCount!==ne)&&(ee=!0):(ee=!0,Ht.__version=pt.version);let He=Ht.currentProgram;ee===!0&&(He=ke(pt,nt,et));let pn=!1,we=!1,Gn=!1;const pe=He.getUniforms(),je=Ht.uniforms;if(vt.useProgram(He.program)&&(pn=!0,we=!0,Gn=!0),pt.id!==E&&(E=pt.id,we=!0),pn||v!==N){vt.buffers.depth.getReversed()?(k.copy(N.projectionMatrix),Lh(k),Ih(k),pe.setValue(B,"projectionMatrix",k)):pe.setValue(B,"projectionMatrix",N.projectionMatrix),pe.setValue(B,"viewMatrix",N.matrixWorldInverse);const fi=pe.map.cameraPosition;fi!==void 0&&fi.setValue(B,j.setFromMatrixPosition(N.matrixWorld)),Lt.logarithmicDepthBuffer&&pe.setValue(B,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(pt.isMeshPhongMaterial||pt.isMeshToonMaterial||pt.isMeshLambertMaterial||pt.isMeshBasicMaterial||pt.isMeshStandardMaterial||pt.isShaderMaterial)&&pe.setValue(B,"isOrthographic",N.isOrthographicCamera===!0),v!==N&&(v=N,we=!0,Gn=!0)}if(et.isSkinnedMesh){pe.setOptional(B,et,"bindMatrix"),pe.setOptional(B,et,"bindMatrixInverse");const We=et.skeleton;We&&(We.boneTexture===null&&We.computeBoneTexture(),pe.setValue(B,"boneTexture",We.boneTexture,F))}et.isBatchedMesh&&(pe.setOptional(B,et,"batchingTexture"),pe.setValue(B,"batchingTexture",et._matricesTexture,F),pe.setOptional(B,et,"batchingIdTexture"),pe.setValue(B,"batchingIdTexture",et._indirectTexture,F),pe.setOptional(B,et,"batchingColorTexture"),et._colorsTexture!==null&&pe.setValue(B,"batchingColorTexture",et._colorsTexture,F));const Pn=ft.morphAttributes;if((Pn.position!==void 0||Pn.normal!==void 0||Pn.color!==void 0)&&Et.update(et,ft,He),(we||Ht.receiveShadow!==et.receiveShadow)&&(Ht.receiveShadow=et.receiveShadow,pe.setValue(B,"receiveShadow",et.receiveShadow)),pt.isMeshGouraudMaterial&&pt.envMap!==null&&(je.envMap.value=Ot,je.flipEnvMap.value=Ot.isCubeTexture&&Ot.isRenderTargetTexture===!1?-1:1),pt.isMeshStandardMaterial&&pt.envMap===null&&nt.environment!==null&&(je.envMapIntensity.value=nt.environmentIntensity),we&&(pe.setValue(B,"toneMappingExposure",S.toneMappingExposure),Ht.needsLights&&Ze(je,Gn),Ct&&pt.fog===!0&&at.refreshFogUniforms(je,Ct),at.refreshMaterialUniforms(je,pt,U,z,d.state.transmissionRenderTarget[N.id]),ho.upload(B,$e(Ht),je,F)),pt.isShaderMaterial&&pt.uniformsNeedUpdate===!0&&(ho.upload(B,$e(Ht),je,F),pt.uniformsNeedUpdate=!1),pt.isSpriteMaterial&&pe.setValue(B,"center",et.center),pe.setValue(B,"modelViewMatrix",et.modelViewMatrix),pe.setValue(B,"normalMatrix",et.normalMatrix),pe.setValue(B,"modelMatrix",et.matrixWorld),pt.isShaderMaterial||pt.isRawShaderMaterial){const We=pt.uniformsGroups;for(let fi=0,hi=We.length;fi<hi;fi++){const Kc=We[fi];O.update(Kc,He),O.bind(Kc,He)}}return He}function Ze(N,nt){N.ambientLightColor.needsUpdate=nt,N.lightProbe.needsUpdate=nt,N.directionalLights.needsUpdate=nt,N.directionalLightShadows.needsUpdate=nt,N.pointLights.needsUpdate=nt,N.pointLightShadows.needsUpdate=nt,N.spotLights.needsUpdate=nt,N.spotLightShadows.needsUpdate=nt,N.rectAreaLights.needsUpdate=nt,N.hemisphereLights.needsUpdate=nt}function hn(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return y},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(N,nt,ft){St.get(N.texture).__webglTexture=nt,St.get(N.depthTexture).__webglTexture=ft;const pt=St.get(N);pt.__hasExternalTextures=!0,pt.__autoAllocateDepthBuffer=ft===void 0,pt.__autoAllocateDepthBuffer||Pt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),pt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(N,nt){const ft=St.get(N);ft.__webglFramebuffer=nt,ft.__useDefaultFramebuffer=nt===void 0},this.setRenderTarget=function(N,nt=0,ft=0){A=N,y=nt,C=ft;let pt=!0,et=null,Ct=!1,Nt=!1;if(N){const Ot=St.get(N);if(Ot.__useDefaultFramebuffer!==void 0)vt.bindFramebuffer(B.FRAMEBUFFER,null),pt=!1;else if(Ot.__webglFramebuffer===void 0)F.setupRenderTarget(N);else if(Ot.__hasExternalTextures)F.rebindTextures(N,St.get(N.texture).__webglTexture,St.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){const zt=N.depthTexture;if(Ot.__boundDepthTexture!==zt){if(zt!==null&&St.has(zt)&&(N.width!==zt.image.width||N.height!==zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");F.setupDepthRenderbuffer(N)}}const Wt=N.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(Nt=!0);const qt=St.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(qt[nt])?et=qt[nt][ft]:et=qt[nt],Ct=!0):N.samples>0&&F.useMultisampledRTT(N)===!1?et=St.get(N).__webglMultisampledFramebuffer:Array.isArray(qt)?et=qt[ft]:et=qt,b.copy(N.viewport),R.copy(N.scissor),L=N.scissorTest}else b.copy(Z).multiplyScalar(U).floor(),R.copy(ct).multiplyScalar(U).floor(),L=J;if(vt.bindFramebuffer(B.FRAMEBUFFER,et)&&pt&&vt.drawBuffers(N,et),vt.viewport(b),vt.scissor(R),vt.setScissorTest(L),Ct){const Ot=St.get(N.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ot.__webglTexture,ft)}else if(Nt){const Ot=St.get(N.texture),Wt=nt||0;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ot.__webglTexture,ft||0,Wt)}E=-1},this.readRenderTargetPixels=function(N,nt,ft,pt,et,Ct,Nt){if(!(N&&N.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Bt=St.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Nt!==void 0&&(Bt=Bt[Nt]),Bt){vt.bindFramebuffer(B.FRAMEBUFFER,Bt);try{const Ot=N.texture,Wt=Ot.format,qt=Ot.type;if(!Lt.textureFormatReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Lt.textureTypeReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}nt>=0&&nt<=N.width-pt&&ft>=0&&ft<=N.height-et&&B.readPixels(nt,ft,pt,et,Dt.convert(Wt),Dt.convert(qt),Ct)}finally{const Ot=A!==null?St.get(A).__webglFramebuffer:null;vt.bindFramebuffer(B.FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(N,nt,ft,pt,et,Ct,Nt){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Bt=St.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Nt!==void 0&&(Bt=Bt[Nt]),Bt){const Ot=N.texture,Wt=Ot.format,qt=Ot.type;if(!Lt.textureFormatReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Lt.textureTypeReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(nt>=0&&nt<=N.width-pt&&ft>=0&&ft<=N.height-et){vt.bindFramebuffer(B.FRAMEBUFFER,Bt);const zt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,zt),B.bufferData(B.PIXEL_PACK_BUFFER,Ct.byteLength,B.STREAM_READ),B.readPixels(nt,ft,pt,et,Dt.convert(Wt),Dt.convert(qt),0);const Jt=A!==null?St.get(A).__webglFramebuffer:null;vt.bindFramebuffer(B.FRAMEBUFFER,Jt);const de=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Dh(B,de,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,zt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Ct),B.deleteBuffer(zt),B.deleteSync(de),Ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(N,nt=null,ft=0){N.isTexture!==!0&&(ls("WebGLRenderer: copyFramebufferToTexture function signature has changed."),nt=arguments[0]||null,N=arguments[1]);const pt=Math.pow(2,-ft),et=Math.floor(N.image.width*pt),Ct=Math.floor(N.image.height*pt),Nt=nt!==null?nt.x:0,Bt=nt!==null?nt.y:0;F.setTexture2D(N,0),B.copyTexSubImage2D(B.TEXTURE_2D,ft,0,0,Nt,Bt,et,Ct),vt.unbindTexture()},this.copyTextureToTexture=function(N,nt,ft=null,pt=null,et=0){N.isTexture!==!0&&(ls("WebGLRenderer: copyTextureToTexture function signature has changed."),pt=arguments[0]||null,N=arguments[1],nt=arguments[2],et=arguments[3]||0,ft=null);let Ct,Nt,Bt,Ot,Wt,qt,zt,Jt,de;const ue=N.isCompressedTexture?N.mipmaps[et]:N.image;ft!==null?(Ct=ft.max.x-ft.min.x,Nt=ft.max.y-ft.min.y,Bt=ft.isBox3?ft.max.z-ft.min.z:1,Ot=ft.min.x,Wt=ft.min.y,qt=ft.isBox3?ft.min.z:0):(Ct=ue.width,Nt=ue.height,Bt=ue.depth||1,Ot=0,Wt=0,qt=0),pt!==null?(zt=pt.x,Jt=pt.y,de=pt.z):(zt=0,Jt=0,de=0);const De=Dt.convert(nt.format),ne=Dt.convert(nt.type);let Ht;nt.isData3DTexture?(F.setTexture3D(nt,0),Ht=B.TEXTURE_3D):nt.isDataArrayTexture||nt.isCompressedArrayTexture?(F.setTexture2DArray(nt,0),Ht=B.TEXTURE_2D_ARRAY):(F.setTexture2D(nt,0),Ht=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,nt.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,nt.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,nt.unpackAlignment);const dn=B.getParameter(B.UNPACK_ROW_LENGTH),ee=B.getParameter(B.UNPACK_IMAGE_HEIGHT),He=B.getParameter(B.UNPACK_SKIP_PIXELS),pn=B.getParameter(B.UNPACK_SKIP_ROWS),we=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,ue.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ue.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Ot),B.pixelStorei(B.UNPACK_SKIP_ROWS,Wt),B.pixelStorei(B.UNPACK_SKIP_IMAGES,qt);const Gn=N.isDataArrayTexture||N.isData3DTexture,pe=nt.isDataArrayTexture||nt.isData3DTexture;if(N.isRenderTargetTexture||N.isDepthTexture){const je=St.get(N),Pn=St.get(nt),We=St.get(je.__renderTarget),fi=St.get(Pn.__renderTarget);vt.bindFramebuffer(B.READ_FRAMEBUFFER,We.__webglFramebuffer),vt.bindFramebuffer(B.DRAW_FRAMEBUFFER,fi.__webglFramebuffer);for(let hi=0;hi<Bt;hi++)Gn&&B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,St.get(N).__webglTexture,et,qt+hi),N.isDepthTexture?(pe&&B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,St.get(nt).__webglTexture,et,de+hi),B.blitFramebuffer(Ot,Wt,Ct,Nt,zt,Jt,Ct,Nt,B.DEPTH_BUFFER_BIT,B.NEAREST)):pe?B.copyTexSubImage3D(Ht,et,zt,Jt,de+hi,Ot,Wt,Ct,Nt):B.copyTexSubImage2D(Ht,et,zt,Jt,de+hi,Ot,Wt,Ct,Nt);vt.bindFramebuffer(B.READ_FRAMEBUFFER,null),vt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else pe?N.isDataTexture||N.isData3DTexture?B.texSubImage3D(Ht,et,zt,Jt,de,Ct,Nt,Bt,De,ne,ue.data):nt.isCompressedArrayTexture?B.compressedTexSubImage3D(Ht,et,zt,Jt,de,Ct,Nt,Bt,De,ue.data):B.texSubImage3D(Ht,et,zt,Jt,de,Ct,Nt,Bt,De,ne,ue):N.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,et,zt,Jt,Ct,Nt,De,ne,ue.data):N.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,et,zt,Jt,ue.width,ue.height,De,ue.data):B.texSubImage2D(B.TEXTURE_2D,et,zt,Jt,Ct,Nt,De,ne,ue);B.pixelStorei(B.UNPACK_ROW_LENGTH,dn),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ee),B.pixelStorei(B.UNPACK_SKIP_PIXELS,He),B.pixelStorei(B.UNPACK_SKIP_ROWS,pn),B.pixelStorei(B.UNPACK_SKIP_IMAGES,we),et===0&&nt.generateMipmaps&&B.generateMipmap(Ht),vt.unbindTexture()},this.copyTextureToTexture3D=function(N,nt,ft=null,pt=null,et=0){return N.isTexture!==!0&&(ls("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ft=arguments[0]||null,pt=arguments[1]||null,N=arguments[2],nt=arguments[3],et=arguments[4]||0),ls('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(N,nt,ft,pt,et)},this.initRenderTarget=function(N){St.get(N).__webglFramebuffer===void 0&&F.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?F.setTextureCube(N,0):N.isData3DTexture?F.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?F.setTexture2DArray(N,0):F.setTexture2D(N,0),vt.unbindTexture()},this.resetState=function(){y=0,C=0,A=null,vt.reset(),Ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}}class P1 extends Ge{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yn,this.environmentIntensity=1,this.environmentRotation=new Yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Vg extends sn{constructor(t=null,e=1,i=1,r,s,a,o,c,l=Sn,u=Sn,h,f){super(null,a,o,c,l,u,r,s,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ms extends Ps{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xu,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ff extends Ge{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ae(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class D1 extends ff{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ae(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const sa=new ge,Zl=new mt,jl=new mt;class Gg{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new fe(512,512),this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xc,this._frameExtents=new fe(1,1),this._viewportCount=1,this._viewports=[new be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Zl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Zl),jl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(jl),e.updateMatrixWorld(),sa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sa),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(sa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Wg extends Gg{constructor(){super(new sf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class L1 extends ff{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.target=new Ge,this.shadow=new Wg}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Jl=new ge;class I1{constructor(t,e,i=0,r=1/0){this.ray=new Zu(t,e),this.near=i,this.far=r,this.camera=null,this.layers=new Wc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Jl.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Jl),this}intersectObject(t,e=!0,i=[]){return yc(t,this,i,e),i.sort(Ql),i}intersectObjects(t,e=!0,i=[]){for(let r=0,s=t.length;r<s;r++)yc(t[r],this,i,e);return i.sort(Ql),i}}function Ql(n,t){return n.distance-t.distance}function yc(n,t,e,i){let r=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(r=!1),r===!0&&i===!0){const s=n.children;for(let a=0,o=s.length;a<o;a++)yc(s[a],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Nc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Nc);const{min:oa,max:_r,abs:Xg,sqrt:Ec,acos:qg,cos:Yg,sin:$g,PI:Kg,floor:tu}=Math,aa=n=>n<0?0:n>1?1:n*n*(3-2*n),ca=(n,t,e)=>n+(t-n)*e,Ms=54,vr=Ms,la=4,eo=154,ts=4;function Mo(n,t){const e=((1-t)/(1+t))**2,i=n/(Kg*(1+t)*(1+3*e/(10+Ec(4-3*e))));return[i,i*t]}function Zg(n,t,e){const i=_r(.67,oa(1.63,n/18)),r=1+(i-1)*.52,s=9.2*r,a=11.5*r,o=[[54,0,-.9,n,t],[56,n*.07,-1.01,n*.945,t*.995],[59,n*.21,-.86,n*.815,t*.968],[62,n*.345,-.63,n*.671,t*.91],[64,n*.429,-.31,n*.562,t*.828],[66,n*.515,.02,n*.46,t*.755],[69,n*.551,.31,n*.452,t*.717],[75,n*.546,.57,n*.43,t*.677],[84,ca(s,n*.515,.55),.92,7.05*(i*.78+.22),8.14*(i*.79+.21)],[94,s+.33,1.53,5.59*r,6.27*r],[101,s,1.98,5.27*r,5.78*r],[105,s+.04,1.56,5.06*r,5.67*r],[112,s+.21,-.03,5.39*r,6.19*r],[117,s+.52,-.86,5.35*r,6.05*r],[124,s+1.2,-.96,4.41*r,5.05*r],[131,a-.41,-.88,3.37*r,3.96*r],[136,a,-.69,3.13*r,3.84*r],[139,a+.06,-.56,3.55*r,4.07*r],[142,a+.07,-.26,3.38*r,4.45*r],[144,a+.34,.66,3.63*r,5.52*r],[146,a+.71,2.08,4.14*r,7.33*r],[148,a+1.3,5.74,4.48*r,11.12*r],[149.4,a+1.51,7.09,4.69*r,12.41*r],[151.2,a+1.57,7.21,4.66*r,12.54*r],[152.5,a+1.56,7.22,4.41*r,12.03*r],[153.1,a+1.47,7.08,3.78*r,11.22*r],[154,a+1.47,7.08,3.72*r,11.19*r]],c=new Float32Array((1+(eo-vr)*la)*ts);e(c,o,0,ts,vr,eo);const l=(m,g)=>ca(c[m],c[m+ts],g);function u(m){const g=(_r(vr,oa(m,eo-.001))-vr)*la,_=tu(g),p=g-_,d=_*ts;return[l(d,p),l(d+1,p),l(d+2,p),l(d+3,p)]}function h(m,g,_,p){const d=-m[g+1];if(d>=eo||d<vr)return!1;const x=(d-vr)*la,M=tu(x),S=x-M,P=M*ts,y=l(P,S),C=l(P+1,S),A=Xg(m[g]),E=m[g]<0?-1:1,v=l(P+2,S)+p,b=l(P+3,S)+p;if(A>y+v)return!1;const R=(A-y)/v,L=(m[g+2]-C)/b,T=R*R+L*L;if(T>=.99999)return!1;const D=1/Ec(_r(T,1e-12));if(T<1e-10)m[g+2]=C+b;else if(y+R*v*D<0){const I=b*Ec(_r(0,1-((A-y)/v)**2));m[g+2]=C+(L<0?-1:1)*I}else m[g]=E*(y+R*v*D),m[g+2]=C+L*b*D;return!0}function f(m){const g=[];for(let _=0;_<o.length-1;_++){const p=o[_][0],d=o[_+1][0],x=Math.ceil((d-p)/(p<71?.75:2.1));for(let M=0;M<x;M++)g.push(ca(p,d,M/x))}g.push(153.1);for(const _ of[-1,1])m.loft(g,32,(p,d)=>{const[x,M,S,P]=u(p),y=qg(-oa(1,x/S)),C=(d*2-1)*y,A=Yg(C),E=$g(C),v=1-.08*_r(0,-A)*aa((p-143)/4),b=_r(0,x+S*A*v),R=(1-.27*(1-aa(b/7)))*(1-.11*aa((p-149)/4));return[b,-p,M-P*E,R]},_,!1)}return{leg:u,project:h,build:f}}const{abs:gs,min:hf,max:Mn,cos:Bn,sin:Xn,PI:Di,sqrt:wi}=Math,ri=(n,t,e)=>hf(e,Mn(t,n)),ni=(n,t,e)=>n+(t-n)*e,Me=n=>{const t=ri(n,0,1);return t*t*(3-2*t)},ii=4,qi=-32,ua=155,yi=8,Be=(n,t,e)=>n[t]+e*(n[t+yi]-n[t]);function fa(n,t,e,i=8,r=-32,s=155){for(let a=1;a<t[0].length;a++){const o=t.slice(1).map((u,h)=>(u[a]-t[h][a])/(u[0]-t[h][0])),c=t.map((u,h)=>{if(h===0)return o[0];if(h===t.length-1)return o[h-1];const f=o[h-1],m=o[h];return f*m<=0?0:2*f*m/(f+m)});let l=0;for(let u=0;u<=(s-r)*ii;u++){const h=u/ii+r;for(;l<t.length-2&&t[l+1][0]<h;)l++;const f=t[l],m=t[l+1],g=m[0]-f[0],_=ri((h-f[0])/g,0,1),p=1-_;n[u*i+e+a-1]=f[a]*(1+2*_)*p*p+m[a]*(1+2*p)*_*_+g*_*p*(p*c[l]-_*c[l+1])}}}function jg(n){const t=.687+(n-100)*.00135,e=((1-t)/(1+t))**2,i=n/(Di*(1+t)*(1+3*e/(10+wi(4-3*e))));return[i,i*t]}function df(n){return(1+Me((n-65)/14))*Di*.5}function pf(n){return 1.8*Me((n-79)/30)}function Nr(n,t){return .29*Me((n-61)/8)*(t-6.25)}function mf(n,t,e,i){const r=Number.isFinite(n)?ri(n,66,165):100,[s,a]=jg(r),o=r/100,c=20.5+(r-100)*.175,l=1+.065*(o-1),u=1+.32*(o-1),h=1+.49*(o-1),f=1+.23*(o-1),m=i==="pants",g=ri(t||r*.825,48,182),_=ri(e||r+1,60,200),[p,d]=m?Mo(_,.763):[18.35+(o-1)*13.1,13.66+(o-1)*11.3],[x,M]=m?Mo(g,.727):[15.4+(o-1)*(o>1?18.75:11.9),10.9+(o-1)*(o>1?15.3:8.9)],S=m?Zg(p,d,fa):null,P=new Float32Array((1+(ua-qi)*ii)*yi),C=[...[[-31,.035,.04,0],[-30.75,1.94,2.36,0],[-30,3.95,4.78,.08],[-28.5,5.82,7.16,.13],[-26.4,7.02,8.78,.12],[-24.1,7.65,9.6,.12],[-21.2,7.85,9.92,.19],[-18.6,7.74,9.92,.41],[-16.4,7.44,9.77,.7],[-14.2,7.03,9.26,1.03],[-12,6.45,8.78,1.41],[-10.6,6.02,8.39,1.65],[-9.65,5.78,8.03,1.74],[-8.95,5.64,7.59,1.61],[-8.2,5.55,6.98,1.12]].map(([I,z,U,V])=>[I,z*l,U*l,V]),[-7,5.51*u,6.23*u,.26],[-5.35,5.49*u,5.77*u,-.36],[-2.5,5.7*u,5.86*u,-.48],[-.6,6.18*u,6.17*u,-.22],[0,6.7*u,6.46*u,-.2],[.75,9.56*u,6.88*u,-.25],[2.2,c*.79,7.75*u,-.51],[3.8,c*.94,7.93*u+.098*a,-.65],[6,c*.975,6.3*u+.31*a,-.68],[11,ni(c*.93,s,.42),a*.93,-.31],[19,s,a,.54],[23,s*.995,a*.99,.71],[31,ni(s,x,.47),ni(a,M,.63),.44],[38,ni(s,x,.87),ni(a,M,.94),.21],[42,x,M,.02],[44.5,x+.26,M+.35,-.1],[45,x+.58,M+.67,-.14],[48,x+.87,M+.91,-.32],[52,ni(x+.8,p,.46),ni(M+.85,d,.43),-.52],[61,p,d,-.9],[66,p+.47,d-.05,-.94],[72,p+.9,d*.945,-.7],[79,p+1.15,d*.827,-.03],[88,p+1.38,d*.76,.59],[102,p+1.07,d*.687,1.47],[113,p+.48,d*.633,1.65],[120,p+.56,d*.644,1.04],[130,p+.71,d*.642,-.03],[140,p+.59,d*.617,-.63],[148,p+.62,d*.62,-.64],[155,p+.68,d*.65,-.25]];if(m)for(const I of C)I[0]===52?I[0]=50.8:I[0]>=61&&(I[0]-=61-Ms);fa(P,C,0);for(let I=(65-qi)*ii;I<P.length/yi;I++){const z=I/ii+qi,U=I*yi;P[U+7]=P[U]-(P[U]-pf(z))/(1-Bn(df(z)))}const A=c+8.5*h,E=A+6*f,v=m?Mn(0,p+7.2-E):0,b=E+v,R=[[1.75,.778*c,-.21,0,0],[2.5,.855*c,-.2,2.75*h,3.6*h],[3.75,.946*c,-.12,4.97*h,5.18*h],[5,c,0,5.68*h,5.96*h],[9.5,c+1.31*h,.12,5.96*h,6.12*h],[14,c+2.64*h,.23,5.72*h,5.91*h],[19,c+3.92*h,.11,5.39*h,5.63*h],[24,c+5.3*h,-.5,5.23*h,5.53*h],[30,c+6.96*h,-.87,4.76*h,4.91*h],[36,A,-1,4.34*h,4.5*h],[40,A+1.17*f,-.73,4.47*h,4.72*h],[44,A+2.28*f,.03,4.35*h,4.53*h],[50,A+3.7*f,1.67,3.81*h,3.96*h],[57,b-1*f,3.68,3.01*f,3.38*f],[62,b,5,2.66*f,3.24*f],[64,b+.19,5.47,2.48*f,3.62*f],[68,b+.25,6.14,2.24*f,4.13*f],[71,b,6.4,1.96*f,4*f],[73,b-.42,6.47,1.68*f,3.53*f],[76,b-1.71*f,6.68,1.88*f,3.92*f],[77,b-2.27*f,6.72,1.78*f,3.86*f],[79,b-2.81*f,7.19,1.17*f,3.06*f],[79.75,b-2.95*f,7.46,.97*f,2.53*f],[80.75,b-3*f,7.46,0,0]];if(v)for(const I of R)I[0]<57&&(I[1]+=v*Me((I[0]-12)/45));fa(P,R,3);function L(I){const z=ri(-I,-31,ua-.01),U=(z-qi)*ii,V=Math.floor(U)*yi,G=U-Math.floor(U);return[Be(P,V,G),Be(P,V+1,G),Be(P,V+2,G)]}function T(I,z=1){const U=5+ri(I,0,1)*57,V=(U-qi)*ii,G=Math.floor(V)*yi+3,Z=V-Math.floor(V);return[z*Be(P,G,Z),-U,Be(P,G+1,Z),Be(P,G+3,Z)]}function D(I,z,U=0,V=.35){const G=-I[z+1],Z=S&&G>=Ms,ct=Z&&S.project(I,z,U,V);if(Z&&G>=80.75)return ct;if(G<-31||G>=ua||!Number.isFinite(G))return!1;const J=(G-qi)*ii,X=Math.floor(J),q=J-X,it=X*yi;let k=I[z],H=I[z+2];const j=k<0?-1:k>0?1:U===-1?-1:1,$=Be(P,it+7,q),Q=m?0:Me((G-42)/1.5)*(.36+.12*Me((49.5-G)/1.5)),ht=Be(P,it,q)+V+Q-$,lt=Be(P,it+2,q),B=Be(P,it+1,q)+V+Q,Rt=Mn(0,gs(k)-$)/ht,Pt=(H-lt)/B;let Lt=!!ct;if(!Z&&Rt*Rt+Pt*Pt<.99998){const vt=wi(Rt*Rt+Pt*Pt);vt<1e-6?H=lt+B:(Rt>0&&(k=j*($+Rt*ht/vt)),H=lt+(H-lt)/vt),Lt=!0}if(G>1.75&&G<80.75){const vt=Me((G-63)/5)*Me((75.5-G)/2)*f,yt=j*(Be(P,it+3,q)-vt*1.01),St=Be(P,it+4,q)+vt*.94;if(gs(k-yt)<8.5*h+V){const F=Me((G-72)/3)*Me((80.75-G)/1.75)*f,w=Be(P,it+5,q)+V+vt*1.47+F*.28,Y=Be(P,it+6,q)+V+vt*1.86+F*.54,W=(k+j*Nr(G,H)-yt)/w,ot=(H-St)/Y,K=W*W+ot*ot;if(K<.99998){if(K<1e-12)H=St+Y,k=yt-j*Nr(G,H);else{const at=1/wi(K);H=St+ot*Y*at,k=yt+W*w*at-j*Nr(G,H)}Lt=!0;const dt=(Mn(0,gs(k)-$)/ht)**2;if(!Z&&dt<1&&dt+((H-lt)/B)**2<.99998){const at=Y*wi(Mn(0,1-((k-yt)/w)**2)),xt=B*wi(1-dt),gt=Mn(St+at,lt+xt),st=hf(St-at,lt-xt);H=gt-H<H-st?gt:st}}}}return Lt?(I[z]=k,I[z+2]=H,!0):!1}return{profile:{chest:r,shoulder:c,arm:T,section:L,project:D,waist:g,hip:_,leg:S==null?void 0:S.leg},body:C,arms:R,data:P,wrist:b,wristSize:f,lower:S}}function Jg(n=100,t,e,i){return mf(n,t,e,i).profile}function gf(){const n=[],t=[],e=[];function i(a,o,c,l){n.push(a,o,c),t.push(l,l,l)}function r(a,o,c,l=1,u=!0){const h=n.length/3,f=u?o:o+1,m=l>0?(g,_,p)=>e.push(g,_,p):(g,_,p)=>e.push(g,p,_);for(let g=0;g<a.length;g++){const _=h+g*f;for(let p=0;p<f;p++){const[d,x,M,S=1]=c(a[g],p/o);if(i(l*d,x,M,S),!g||p>=o)continue;const P=_+p,y=_+(p+1)%f;m(P-f,P,y-f),m(y-f,P,y)}}for(const g of[!0,!1]){const _=g?h:h+f*(a.length-1);let p=0,d=0,x=0;for(let S=0;S<f;S++){const P=(_+S)*3;p+=n[P],d+=n[P+1],x+=n[P+2]}const M=n.length/3;i(p/f,d/f,x/f,t[_*3]);for(let S=0;S<o;S++){const P=_+S,y=_+(S+1)%f;g?m(M,P,y):m(M,y,P)}}}function s(a,o,c){const l=new Vn;l.setAttribute("position",new qn(n,3)),l.setAttribute("color",new qn(t,3)),l.setIndex(e),l.computeVertexNormals(),l.computeBoundingSphere();const u=new ms({color:o,roughness:c,metalness:0,vertexColors:!0}),h=new Rn(l,u);return h.name=a,h.castShadow=!0,h.receiveShadow=!0,h}return{loft:r,mesh:s}}function ha(n,t=2){const e=[];for(let i=0;i<n.length-1;i++){const r=n[i][0],s=n[i+1][0],a=Math.max(1,Math.ceil((s-r)/t));for(let o=0;o<a;o++)e.push(ni(r,s,o/a))}return e.push(n.at(-1)[0]),e}function Qg(n,t,e,i){const r=[[-2.59,76.92,.72,.33],[-.95,79.12,.82,.16],[.79,79.94,.85,-.02],[2.51,79.34,.81,-.28]],s=[0,.09,.18,.34,.48,.63,.8,.91,.955,.98,.995,1];for(const[a,o,c,l]of r)n.loft(s,12,(u,h)=>{const f=h*2*Di,m=ni(70.68,o,u),g=c*i*(1.21-.36*u+.037*Bn(u*Di*4))*wi(Mn(.003,1-ri((u-.887)/.113,0,1)**2)),_=.07-.56*u-(2.49+l)*u**1.75,d=6.37+i*a*(.92+.095*u)+.63*u-.22*u*u+Bn(f)*g;return[e+_*i+Xn(f)*g*1.17-Nr(m,d),-m,d,.79+.21*Me(u/.53)]},t);n.loft(s,14,(a,o)=>{const c=o*2*Di,l=i*(1.48-.64*a)*(.55+.45*Me(a/.26))*wi(Mn(.003,1-ri((a-.878)/.122,0,1)**2)),u=e-i*(.18+2.28*Xn(a*1.39)+.25*a),f=6.25+i*(1.35+3.42*Xn(a*1.79))+l*Bn(c)*1.25,m=65.07+a*8.26;return[u+l*Xn(c)-Nr(m,f),-m,f,.77+.23*Me(a/.68)]},t)}function t_({profile:n,body:t,arms:e,data:i,wrist:r,wristSize:s,lower:a}){const o=gf(),c=t.filter(([h])=>h<=(a?Ms:48)),l=[...ha(c.filter(([h])=>h<=0),.56).slice(0,-1),...ha(c.filter(([h])=>h>=0),1.46)];o.loft(l,48,(h,f)=>{const[m,g,_]=n.section(-h),p=f*Di*2,d=Bn(p),x=Xn(p),M=Me((h+18)/9)*Me((-h-6)/2),S=Me((h+27)/6)*Me((-h-10)/6),P=m*x*(1-.245*M*d*d*Mn(0,d)),y=M*Mn(0,d)*x*x,C=_+g*d*(1+.048*S*x*x*Mn(0,d))-3.25*y,E=1-Me((h+8.2)/2.6)*Me((2.5-h)/3)*(.12+.16*Mn(0,d))-.08*Me((h+2)/5);return[P,-h,C,E]});const u=ha(e.filter(([h])=>h<=73),2.08);u[0]=2,u.splice(-1,0,71.75,72.4,72.8);for(const h of[-1,1])o.loft(u,24,(f,m)=>{const g=(f-qi)*ii,_=Math.floor(g)*yi+3,p=g-Math.floor(g),d=Be(i,_,p),x=Be(i,_+1,p),M=Be(i,_+2,p),S=Be(i,_+3,p),P=m*2*Di,y=Bn(P),C=Xn(P),A=f>71?wi(Mn(.04,1-((f-71)/2.08)**2)):1,E=x+S*y*A;return[d+M*C*A-Nr(f,E),-f,E,.86+.14*Me((f-62)/6)]},h),Qg(o,h,r,s);return a?(a.build(o),o.mesh("Full dress form",11315620,.68)):o.mesh("Ivory dress form",14802132,.64)}function e_(n){const t=gf(),e=[44,44.23,44.55,45,46.5,47,47.21,47.46,48,50,52,54,56,59,61,63,65,67,68.5,70,72,74,76,77.5,78.5,79,79.5,80.5,82,84,87,91,95,99,102,106,110,114,117,120,123,127,132,137,141,143,145,147,148,148.45];for(const i of[-1,1])t.loft(e,48,(r,s)=>{const[a,o,c]=n.section(-r),l=Me((r-65)/14),u=df(r),h=pf(r),f=(a-h)/(1-Bn(u)),m=(2*s-1)*u,g=Bn(m),_=Xn(m),p=Me((r-47)/4)*Me((148-r)/3),d=r<47.46?.31-.09*Bn((r-44)*1.89):0,x=(.137*Xn(7*m+i*.19*Xn(s*Di)+r*.022)+.088*Bn(12*m-r*.065)+.068*Bn(16*m+Xn(r*.16)))*p,M=Math.exp(-m*m*24),S=x*Me((1-gs(2*s-1))/.2),P=a+f*(g-1)+g*(d+S),y=c-(o+d+S)*_,C=1-Me((gs(P)-.2)/5),A=(1-.12*M-.27*C*l-.24*(r===47.46?1:0))*(.87+.13*Me((r-59)/16));return[P,-r,y,A]},i,!1);return t.mesh("Charcoal trousers",4276552,.9)}function U1(n=100,t,e,i){const r=mf(n,t,e,i),s=new Cr;return s.name="Formline dress form",s.add(t_(r)),r.lower||s.add(e_(r.profile)),{group:s,profile:r.profile}}const bc={gsm:400,widthStretch:30,lengthStretch:25,source:"https://naturesfabrics.com/products/black-heavy-organic-cotton-french-terry-fabric"},So=n=>n.kind==="hoodie"&&n.mat===0&&n.weight===bc.gsm,n_=bc.widthStretch/bc.lengthStretch,i_={source:"https://lynka.eu/media/fitsize/en/sa_stsu797.pdf",measures:{XXS:[56.5,61,56.5],XS:[59,63,57.5],S:[61.5,68,61.5],M:[64,72,63],L:[67,74,64.5],XL:[70,76,66],XXL:[73,78,67.5],XXXL:[76,80,67.5]}},N1={source:"https://www.theiconic.co.nz/unit-central-mens-hooded-pullover-hoodie-2602555.html",wearer:{size:"L",height:185,chest:107}};function F1(n){if(!So(n))return null;const t=i_.measures[n.size];if(!t)return null;const[e,i,r]=t,s={chest:e*2,length:i,sleeve:r};return Object.keys(s).map(a=>({field:a,reference:s[a],delta:n.dims[a]-s[a]}))}const r_=.6*(1.67+1.73)/2;function eu(n,t,e,i){const{max:r,min:s}=Math,a=[];for(let o=0;o<t.length;o+=3){const c=t[o]*3,l=t[o+1]*3,u=t[o+2]*3;if(r(n[c+1],n[l+1],n[u+1])<-45)continue;const h=e*n[c+2],f=e*n[l+2],m=e*n[u+2];if(r(h,f,m)<2)continue;const g=n[c],_=n[l],p=n[u],d=n[c+1]-i*h,x=n[l+1]-i*f,M=n[u+1]-i*m,S=_-g,P=x-d,y=p-g,C=M-d,A=S*C-P*y;Math.abs(A)<1e-6||a.push({ax:g,ay:d,az:h,dz:f-h,ez:m-h,u:S/A,v:P/A,w:y/A,h:C/A,left:s(g,_,p),right:r(g,_,p),lo:s(d,x,M),hi:r(d,x,M)})}return(o,c,l)=>{const u=c-e*l*i;let h=0;for(const f of a){if(o<f.left||o>f.right||u<f.lo||u>f.hi)continue;const m=o-f.ax,g=u-f.ay,_=m*f.h-g*f.w,p=g*f.u-m*f.v;_>=-1e-6&&p>=-1e-6&&_+p<=1.000001&&(h=r(h,f.az+_*f.dz+p*f.ez))}return h?r(0,e*l-h):0}}function s_({d:n,m:t,profile:e,xyz:i,pins:r,tri:s,xyzAt:a,paths:o,torso:c,point:l,grid:u,neckX:h,neckZ:f,chestZ:m}){const{min:g,max:_,PI:p,sin:d,cos:x}=Math,M=c[0].length,S=[],P=Q=>g(1,_(0,Q)),y=Q=>(Q=P(Q),Q*Q*(3-2*Q)),C=t.chest-e.chest,A=1-y((C-70)/20),E=y((C-24)/9)*A*y((t.hood-32)/5)*(1-y((t.hood-41)/9)),v=A*(.35+.65*y((t.chest-106)/10))*y((t.hood-27)/8)*(1-y((t.hood-44)/10)),b=Q=>y((Q-.982)/.018)*v;for(let Q=0;Q<M;Q++){const ht=b(x(Q*2*p/M));if(!ht)continue;const lt=3*c[0][Q],B=c[1][Q],Rt=c[2][Q];i[lt+1]+=.98*ht,i[lt+2]+=2*ht,i[3*B+2]+=1.24*ht,i[3*Rt+2]+=(1.03+.36*y((124-t.chest)/8))*ht,r[B]+=(.9-r[B])*ht*.98,r[Rt]+=(.84-r[Rt])*ht*.98}if(E)for(let Q=3;Q<=12;Q++)for(let ht=-3;ht<=3;ht++){const lt=c[Q][M/2+ht],B=E*y((Q-2)/4)*y((13-Q)/4)*y((4-Math.abs(ht))/3);r[lt]+=(.55-r[lt])*B}const R=[.46,.55,.72,1,.98,.92,.81,.96,1,.91,.8,.67,.51,.48],L=Q=>Math.exp(-Q*Q),T=2.95,D=.29,I=eu(i,s,1,T),z=eu(i,s,-1,D),U=Xr(n),V=g(1.11,_(.85,1+(U.softness-1)*.62)),G=[0,0,0,0,.12,1.32,2.58,3.95,4.18,3.1,3.1,3.55,3.11,0],ct=1-y((t.hood-40)/10)*y((t.chest-e.chest-38)/26),J=1-y((t.chest-e.chest-38)/26),X=y((t.hood*.628-.46*t.length)/13)*y((t.hem-t.chest-28)/45),q=y((33-t.hood)/11),it=J*y((C-13)/10)*(1-y((e.chest-109)/18)),k=J*(1-.42*y((4-C)/21))*(1-.55*q)*(1-.4*y((e.chest-119)/25)),H=y((t.hood-24)/10)*(1-y((t.hood-41)/9))*A,j=_(m,e.section(-19)[1]+1),$=(1-q)*(1-y((e.chest-114)/25));for(let Q=0;Q<M;Q++){const ht=Q*2*p/M-p,lt=d(ht),B=x(ht),Rt=c[0][(M-Q)%M],[Pt,Lt,vt]=a(Rt),yt=b(-B),St=Lt-.98*yt,F=vt-2*yt,w=y((.93-Math.abs(B))/.64),Y=_(0,-B),W=y((B-.48)/.52),ot=y((B-.27)/.53),K=y((.36-B)/.78),dt=Y**2,at=y((.76-Math.abs(B))/.56),xt=_(4.3,5.65+(-.4+1.2*K)*w+.08*(t.hood-38)-1.65*Y**6+.23*d(3*ht)),gt=ct*V*y((B+.5)/1.09),st=1+ct*(.054*lt-.53*lt*lt),_t=t.hood*.628*W*st*(1-.36*X),Mt=5.4+.045*(t.hood-38)+q*.82+Y*1.15+(j-f+2.8)*ot,bt=2.32*(W*W),At=d(6*ht+.5)*.22,Dt=[[0,0],[.34,xt*.58],[.74,xt*.88],[1.42,xt],[2.36,xt-.28],[Mt*.57,xt*.78+At-.12*_t],[Mt*.79,xt*.59+At-.24*_t],[Mt*.94,xt*.33-.43*_t+At],[Mt-.38*bt,xt*.07-.74*_t],[Mt-.35-bt,-.55-_t],[Mt-1.65-bt,-.74-_t],[Mt-2.58-.61*bt,-.4-_t*.56],[g(Mt-3.1,Mt*.68),.84-.19*_t],[g(Mt-3.45,1.46+1.23*Y),.82]];S.push(Dt.map(([Ut,O],tt)=>{if(tt===0)return Rt;const rt=(1.1+(.6+1.3*K)*w)*y((tt-3)/5)*y((14-tt)/2),Tt=y((tt-1)/3)*y((14-tt)/3)*gt*(.65+(1.23*W+1.18*w)*y((8-tt)/3)),wt=ct*W*g(.97,V)*G[tt],It=y((-O-8)/11),Xt=ct*W*V*y((tt-3)/3)*y((13-tt)/4)*(1-.77*It),he=9*ht-.126*O-.36,Gt=1.01*x(he)+.38*x(14*ht+.071*O-.82),le=.126*ot*y((tt-3)/3)+.19*W*y((tt-6)/3),re=y((tt-1)/7)*y((14-tt)/5),$t=dt*(lt+.18-.32*re),ce=dt*Math.exp(-2.8*Math.abs($t)),_e=y(tt/2.6)*y((14-tt)/2.2),Ae=$*y((11-tt)/3),on=Y**6*Ae*y((tt-2)/2),Pe=on*L(11.2*$t),Fe=on*L(7*($t+.15)),ze=Ae*dt*y(tt/3)*y((9-tt)/3),ke=L((tt-3.5)/2.52)*(1.35*L((lt+.38)/.36)+1.81*L((lt-.52)/.41)),$e=L((tt-5.8+.93*lt)/1),Ke=L((Math.abs(lt)-.259)/.14)*L((tt-7)/1.15),fn=Ut+Ae*_e*(2.35*ce+1.1*Y**5)*y((10-tt)/6)+.37*Fe-.37*Pe+ze*(.54*ke-.31*$e-.18*Ke),Ze=Pt+lt*fn*(1-ct*le*y((13-tt)/2)),hn=4*_(0,U.skin)*Y*y((tt-9)/3),N=y((14-tt)/3)*(1-y(Y/.55)+y((Y-.88)/.09)),nt=$*_(N,y((11-tt)/3)),ft=.42*g(1,e.chest/90)*$*$*y((Y-.46)/.21)*y((.88-Y)/.13)*y((tt-9)/2)*y((13-tt)/2),pt=nt*((O+rt+.45*y((tt-1)/2))*(.47*ce+.21*at)+.1*ce*Ut+.66*_e*y((.2-Math.abs(B))/.21)),et=St+O+rt+hn+.45*y((tt-1)/2)-.2*d(tt*.45)*W-Tt+.86*q*Y*y((tt-3)/4)*y((14-tt)/2)-pt+ft+.28*Fe-.27*Pe+ze*(ke-.23*$e),Ct=F-B*fn+wt+Xt*Gt,Nt=J*y((Y-.84)/.12)*Y**2*$*y((tt-2)/5)*y((13-tt)/3)*.84,Bt=Nt?Nt*(1-.26*y((123-t.chest)/8))*g(1,_(0,I(Ze,et,Ct)-.17))*(1+.07*it*L((tt-9.1)/1.74)):0,Ot=k*y((B-.61)/.34)*y((6-et)/10),Wt=L((tt-6.7+2.1*lt)/1.07)*L((lt-.3)/.42)+.87*L((tt-7.1-3.1*lt)/1.2)*L((lt+.46)/.35),qt=.39-.53*it*y((B-.91)/.08)*L((tt-10)/1.6)+.69*y((tt-10)/2)+.48*y((19-t.chest+e.chest)/13)+.41*y((10-tt)/3)+.59*Wt,zt=Ot?Ot*(.66+.29*y((B-.876)/.106))*ct*(1-.51*y((t.hood-39)/12))*_(0,z(Ze,et,Ct)-qt):0,Jt=R[tt]*(1-.48*Pe-.22*ze*Ke+.08*Wt),de=.63*y((e.chest-100)/7)*Y*y((tt-9)/2)*y((13-tt)/2),ue=Ze,De=et+de-T*Bt-D*zt,ne=Ct-Bt+zt,Ht=(y((B-.579)/.17)+.12*L((B-.606)/.028))*y((1.03-B)/.135)*H,dn=.56+.32*y((t.shoulder-64)/14)+.28*L((tt-11.5)/1.13)+.69*y((128-t.chest)/24),ee=Ht&&tt>8&&tt<13?Ht*y((tt-8)/2)*y((13-tt)/2)*g(1.77+.6*L((B-.605)/.061),_(0,z(ue,De,ne)-dn)):0,He=y((Y-.6)/.23)*y((1-Y)/.1)*H*$,pn=He*y((tt-4)/5)*y((13-tt)/3),we=E*y((B-.82)/.12)*L((tt-9.92)/1.82),Gn=ue+Math.sign(lt)*pn*1.14,pe=De+pn*.21,je=ne+pn*.19,Pn=He&&tt>6&&tt<12?He*(1-.39*y(tt-10))*y((tt-6)/2)*y((12-tt)/2)*_(0,I(Gn,pe,je)-.27):0;return l(Gn,pe-D*ee-T*Pn,je+ee-Pn,tt===1||tt>=12?.91:tt<4?.54:.27-.26*we,2,Jt)}))}S.push(S[0]),u(S,2,()=>"hood"),o.push({ids:S.slice(0,-1).map(Q=>Q[3]),type:"edge",closed:!0},{ids:S[M/2],type:"edge",closed:!0}),o.push({ids:S.slice(0,-1).map(Q=>Q[10]),type:"edge",closed:!0});for(const Q of[M/2-2,M/2+2])o.push({ids:S[Q].slice(10),type:"edge",closed:!1});return S}const{PI:ei,cos:En,sin:se,abs:Je,max:Qt,min:Re,hypot:nu,pow:es}=Math,xr=ei*2,ve=(n,t,e)=>n+(t-n)*e,Yi=n=>Re(1,Qt(n,0)),kt=n=>(n=Yi(n),n*n*(3-2*n)),Mr=(n,t)=>Array.from({length:n},(e,i)=>t(i)),no=48,Sr=32,Ve=n=>(1-n*n)*Math.exp(-.5*n*n),_f=n=>n.kind==="hoodie"&&n.mat===0?kt(((n.weight||360)-280)/115):0,iu=[[2.69,-.31],[1.96,-2.02],[2.26,.76],[1.43,0],[1.1,0],[.84,0],[.65,0]];function o_(n,t){const e=n.dims,i=n.kind==="tee",r=i||n.kind==="sweater",s=i?2:e.band,a=[],o=[],c=[],l=[],u=[],h=[],f=[],m=[],g=[];function _(W,ot,K,dt,at,xt=1,gt=0){const st=o.length;return a.push(W,ot,K),o.push(dt),c.push(at),f.push(xt),m.push(gt),st}const p=W=>a.slice(W*3,W*3+3),d=(W,ot,K)=>{var at,xt,gt;const dt=W[0].length;for(let st=0;st<W.length;st++)for(let _t=0;_t<dt;_t++){const Mt=W[st][_t],Et=(_t+1)%dt,bt=(_t+2)%dt;if(Mt<0)continue;const At=W[st][Et],Dt=(at=W[st+1])==null?void 0:at[_t],Ut=(xt=W[st+1])==null?void 0:xt[Et];if(At>=0&&!(ot===2?st===W.length-1:st===0&&ot)&&l.push([Mt,At,"stretch"]),Dt>=0&&l.push([Mt,Dt,"stretch"]),At>=0&&Dt>=0&&Ut>=0){l.push([Mt,Ut,"shear"],[At,Dt,"shear"]),ot===-1?u.push(Mt,At,Dt,At,Ut,Dt):!ot&&st===H-1&&_t%24>=8&&_t%24<12?u.push(Mt,Dt,Ut,Mt,Ut,At):u.push(Mt,Dt,At,At,Dt,Ut);const O=K(st,_t);h.push(O,O)}At>=0&&W[st][bt]>=0&&l.push([Mt,W[st][bt],"bend"]),Dt>=0&&((gt=W[st+2])==null?void 0:gt[_t])>=0&&l.push([Mt,W[st+2][_t],"bend"])}};function x(W,ot,K,dt,at=!1){if(dt)for(let xt=0;xt<W[0].length;xt++){const gt=at?dt*En((xt-5)*xr/Sr)**4:dt;let st=3*W[ot][xt],_t=3*W[ot+1][xt],Mt=a[st],Et=a[st+2];for(let bt=ot+2;bt<=K;bt++){const At=3*W[bt][xt],Dt=Yi((a[st+1]-a[_t+1])/Qt(.01,a[st+1]-a[At+1])),Ut=a[_t],O=a[_t+2];a[_t]=ve(Ut,ve(Mt,a[At],Dt),gt),at||(a[_t+2]=ve(O,ve(Et,a[At+2],Dt),gt)),st=_t,_t=At,Mt=Ut,Et=O}}}const M=e.chest-t.chest,S=Yi((M+4)/31),P=i?Re(e.chest,e.hem)-t.chest:M,y=S*(1-kt((P-(i?35:28))/22)),C=Xr(n),A=C.softness,E=_f(n),v=kt((P+3)/23)*kt((e.length-s-42)/18)*(1-kt((Je(e.chest-e.hem)-15)/57)),b=E*v,R=b*kt((e.hem-t.chest)/19),L=A*v,T=i?0:A*(.33+.67*v)*kt((e.length-e.band-32)/27),D=Qt(13.9,e.chest*.133,t.section(-19)[1]+1.68),I=Qt(t.shoulder+2.6,Re(e.shoulder*.5,t.shoulder+10)),z=Qt(0,e.shoulder*.5-I),U=3.9+Qt(-1.5,(e.shoulder*.5-t.shoulder-4)*.38)+.22*z,V=Qt(U+8,24.4,Re(e.length*.43,24+(e.chest-120)*.106,i?U+e.sleeve*.82:1/0)),G=Qt(t.arm(.17,1)[3]+.7,Re(D*.72,14.2)),Z=t.arm(Yi((V-5)/57),1),ct=Z[0]-Z[3]-.88,J=W=>{const ot=t.arm(Yi((-W-5)/57),1);return ot[0]-ot[3]-.95-1.6*kt((-W-25)/12)},X=i?e.band:2.45,q=r?Qt(7.2,.5*e.neck)+X*.72:Qt(8.75,t.section(0)[0]+1.25),it=r?Qt(8,.43*e.neck)+X*.57:Qt(8.4,t.section(0)[1]+1.1);function k(W){const[ot,K,dt]=t.section(W[1]-.38),at=nu(W[0]/(ot+.61),(W[2]-dt)/(K+.61));return at<1&&(W[0]/=at,W[2]=dt+(W[2]-dt)/at),W}const H=4,j=10,$=26,Q=29;function ht(W,ot){const K=En(W),dt=se(W),at=ve(ct,I,(K+1)*.5)-dt*dt*2.35;return[ot*at,ve(-V,-U,(K+1)*.5),-G*dt+.15]}const lt=i?kt((M-7)/5):0,B=kt((M+7)/13)*(1-kt((M-25)/23)),Rt=i?ve(.68,.16,lt):.77,Pt=i?ve(1.39,1.06,lt):2.25,Lt=9*2.54,yt=kt((e.length-s-V-14)/21)*B*(i?.62:r?1.68:2.05+1.36*kt(M/Lt)+b*r_),St=Mr(Q+1,W=>Mr(no,ot=>{const K=xr*ot/no,dt=se(K),at=En(K),xt=ot<=24?ot-12:36-ot,gt=Je(xt),st=ot<=24?1:-1;if(W>H&&W<j&&gt<5)return-1;const _t=r?.37-5.95*Qt(0,at)**1.5-1.7*Re(0,at)**2:1.15-Qt(0,at)*6.1+Re(at,0)*.22,Mt=[dt*q,_t,at*it-.15];r&&k(Mt);let Et,bt=.01,At=1,Dt=0;function Ut(O){const tt=(O-H)/(j-H);if(gt<=5){const Xt=gt===5?Math.sign(xt)*(5+O-H):O===H?xt:xt>=0?16-xt:-16-xt;return ht(Xt*xr/Sr,st)}const[rt,ut,Tt]=ht(Math.sign(xt)*(5+O-H)*xr/Sr,st),wt=(12-gt)/7,It=D*(.84+.16*kt(tt))+.4;return[rt*se(wt*1.11)/se(1.11),ve(ve(-10.4,-V,tt),ut,wt*wt),ve(at>0?It:-It+.9,Tt,wt*wt)]}if(W<=H){const O=W/H,tt=Ut(H);if(Et=Mt.map((rt,ut)=>ve(rt,tt[ut],O)),Et[1]+=se(O*ei)*(r?.79+.23*Je(dt):1.25+Je(dt)*.6),Et[2]+=se(O*ei)*at*2,W>0){const rt=ut=>{const Tt=Je(ut[0])/t.shoulder;return .89-1.8*Qt(0,Tt-.48)-.087*ut[2]**2-12*Qt(0,Tt-1.09)};Et[1]=Qt(Et[1],rt(Et)),!r&&W===H-1&&at<0&&gt>=5&&(Et[1]=Qt(Et[1],rt(tt)+1.56))}bt=W===0?1:W===1?.58:W===2?.24:W===3?.14:.07,At=.76+.24*O}else if(W<=j)Et=Ut(W),bt=.035,At=1-.21*es(Je(dt),5);else{const O=Re(1,(W-j)/($-j)),tt=Qt(0,(W-$)/(Q-$)),rt=ve(e.chest,e.hem,kt((O-.1)/.86)),ut=1-.026*se(O*ei)+.007*se(O*ei*3),Tt=.027*dt+.017*se(3*K+.58),wt=ve(kt((O-.77+tt*.13)/.31),kt((O-.78+tt*.105+Tt)/.258),b),It=i?ut:ut*(1-(.128+.025*R)*wt),Xt=rt*.182*It,he=rt*.133*It,le=(.17+.95*S)*A*(.44*se(5*K+1.2*O)+.31*En(7*K-.5+2.5*O)+.14*se(9*K+3.3*O)),re=.38*se(K*3+O*10+.76*se(K*3))+.29*se(K*2-O*14),$t=i?.18:.76,ce=(O+.61*Je(dt)-.72+.024*dt)*7.4,_e=y*A*dt*dt*(1-ce*ce)*Math.exp(-.61*ce*ce),Ae=dt+(.044+.14*C.skew)*se(4.4*O+at)+.032*at,on=L*kt((O-.03)/.56)*(.89*Ve((Ae-.58+.13*O)/(.203*C.spacing))+1.07*Ve((Ae+.41+.22*O)/(.218*C.spacing))-.38*Ve((Ae-.05)/.19)),Pe=O-.84+.086*dt+.113*dt*dt+.044*at,Fe=T*(.65+.38*dt*dt)*Ve(Pe/(.113*Qt(1,C.spacing))),ze=1-$t*kt((O-.82+tt*.08)/.23),ke=1-b*(.58*dt**4+.38*at**8*kt((O-.57)/.26)),$e=(O+.94*Je(dt)-.94+.067*dt)/(.151*C.spacing),Ke=dt-.048*se(4*O+.35)-.074*at,fn=b&&b*A*at*at*kt(O/.22)*(-.72*Ve($e)*kt((Je(dt)-.22)/.33)+.58*Ve((Ke-.52+.23*O)/.23)*kt(O/.5)-.64*Ve((Ke+.48-.13*O)/.18)*kt(O/.49)),Ze=O-.82+.087*dt+.055*dt*dt-.035*at,hn=b&&b*(.46+.68*dt*dt)*Ve(Ze/.126),nt=(R&&R*kt((O-.54)/.32)*(1-kt((O-.91)/.09))*(.41*se(9*K-2.9*O+.81*En(3*K))+.15*se(14*K+5.1*O))*(1-.52*dt**4))+(le*(1.05-.25*O-v*(.34-.03*O))+re*(.24+.72*O*O-v*(.07+.17*O*O))*A+(.74+.38*v)*_e+on*(.67+.33*at*at)*(1-.64*b)+Fe*(1-.74*b)+hn+fn)*ze*ke,ft=ve(-V,-e.length+s+yt,O)-tt*s,et=(R&&R*kt((O-.55)/.4)*(.31*se(5*K-.39)+.67*En(3*K+1.8*O)-.33*dt)*(1-.59*tt))-.54*hn-.34*fn+(.15*En(2*K)+.42*se(3*K+.8)+.23*se(6*K+O*4))*(1-.63*tt)+(.51-1.02*at*at+.26*dt)*O*(i?L:.84*T),[Ct,Nt]=t.section(ft),Bt=Re(Qt(Ct+.37,Xt+nt),J(ft)+.13*nt),Ot=Qt(0,Xt+nt-Bt),Wt=[Bt*dt,ft+et,.32+(Qt(Nt+.37,he+nt)+Ot*(.18+.2*se(K*2)**2))*at],qt=Ut(j);Et=Wt.map((zt,Jt)=>ve(qt[Jt],zt,Jt===1?Re(1,O*5):kt(O*4.5))),bt=.009+tt*.026,At=1-.17*es(Je(dt),4)*(1-O)+.02*En(4*K),W>=$&&(At=W===$?i?.87:.7:i?.97:.87,Dt=i?0:1)}if(W>H&&W<22&&B>0){const[O,tt,rt]=t.section(Et[1]),ut=tt*Math.sqrt(Qt(0,1-(Et[0]/(O+.54))**2))+.56,Tt=Qt(0,Math.sign(at)*(Et[2]-rt)-ut),wt=kt((W-H)/5)*kt((gt-5+Qt(0,W-j))/2),It=(at>0?Rt:Pt)*B;Et[2]-=at*wt*kt((22-W)/7)*Re(It,Tt*(i?.72:.83))}return _(...Et,bt,0,At,Dt)}));x(St,$-5,$+1,.69*R),d(St,0,(W,ot)=>W<4?"shoulder":W<13?"chest":W>=$&&!i?"band":W>=$-3?"hem":"length"),g.push({ids:St[$],type:i?"seam":"rib",closed:!0},{ids:St[Q],type:"edge",closed:!0});const F=[];for(const W of[-1,1]){const ot=Mr(Sr,Ut=>{const O=Ut-5;let tt,rt;return O<=5?(tt=H,rt=O):O<=11?(tt=H+(O-5),rt=5):O<=21?(tt=j,rt=16-O):(tt=j-(O-21),rt=-5),St[tt][W===1?12+rt:36-rt]}),K=i?9:18,dt=i?11:21,at=[ot],xt=Qt(0,Re(8,U+e.sleeve-64.7)),gt=U+e.sleeve-(i?1.11:3.2)-.62*xt,st=Qt(i?4.45:.82,V+s+(i?6:12)-gt),_t=Qt(1,Re(2.55,(gt-s-U-12)/Qt(1,V-U-st))),Mt=Qt(6.4,Re(10.8,e.chest*.036+3.7)),Et=E*kt((M-2)/21)*kt((e.sleeve-s-27)/21),bt=Et*A*kt((gt-s-34)/15),At=Et*kt((U+e.sleeve-51)/13)*(1-kt((e.cuff-11)/6)),Dt=kt((U+e.sleeve-50)/14);for(let Ut=1;Ut<=dt;Ut++){const O=Re(1,Ut/K),tt=Qt(0,(Ut-K)/(dt-K)),rt=kt((O-.76)/.24),ut=bt*kt((O-.17)/.19)*(1-kt((O-.72)/.19)),Tt=Et*kt((O+.04)/.22)*(1-kt((O-.825)/.193)),wt=Tt*kt((O-.11)/.27)*(1-kt((O-.59)/.27)),It=Tt*(.79+1.52*se(ei*(O+.08))),Xt=At&&At*(1-kt((O-.85)/.15))*Ve((O-.8+.035*W)/.22),he=ve(kt((Ut-K+2.7)/4.1),kt((Ut-K+1.79)/2.47),At),Gt=At*kt((O-.905)/.095)*(1-.45*tt)*.22;at.push(Mr(Sr,le=>{const re=(le-5)*xr/Sr,$t=En(re),ce=se(re),_e=p(ot[le]),Ae=i?ve(_e[1],-gt+s-(1-$t)*.5*st,O)-s*tt:ve(-U,-gt+s,O)-s*tt-(1-$t)*ve((V-U)/2,st*.5,1-es(1-O,_t)),on=Yi((-Ae-5)/57),[Pe,,Fe,ze]=t.arm(on,W),ke=ve(Mt,i?e.cuff/ei+.37:e.cuff*.54+.8,kt(O*.96)),$e=kt((-Ae-62)/6),Ke=i?Qt(ze+.71,ke):ve(Qt(ze+.85,ke),Qt(ze+.55+$e*1.1,e.cuff/ei+.43)+.06*(e.cuff-10),Yi(he)),fn=(.28+.18*O)*se((i?5:12)*O+2*re+.45*se(2*re))+.13*se((i?7:16)*O+3*re),Ze=(O-.56+.059*$t+.038*ce)*8,hn=.5-.5*ce,N=i?0:.66*hn*Ve((Ze+.34*W)/C.spacing),nt=(.59+.16*W*ce+.035*xt)*Dt*Ve((O-.824+.076*$t-.046*ce-.024*W)/.105),ft=i?.44*v*kt((e.sleeve-13)/9)*ce*ce*Ve(($t-.26+.24*O+.13*W)/.43):0,pt=kt((.41-ce)/1.17),et=(-Ae-36.1+(4.1+1.9*W)*$t+.65*ce+1.54*W)/(4.35*C.spacing),Ct=ut&&ut*pt*kt(($t+.93)/.61)*(.79*Ve(et+1.24)-.41*Ve(et)+(.41-.11*W)*Ve(et-1.56)),Nt=ut&&-ut*ce*ce*Ve(($t-.18+.37*O+.21*W)/.45)*.44,Bt=A*((i?.32-.05*v:.88)*(.32*se(3*re+O*4)+.23*En(5*re-3*O)+fn)+ft+(N*(1-.87*Et)+nt)*kt(($t+1)/.68)),Ot=Ke+Ct+Nt+(Bt*(1-rt*(i?.55:.85))+.24*se(ei*O))*(1-kt(tt)),Wt=kt((O-.41)/.4),qt=kt((.28-$t)/1.22)*(1-Wt),zt=ve(Ot,Re(Ot,ze+.55),qt),Jt=Je(Pe)+.55+.36*(1-Wt)-$e*1.22,de=(O-.905+(.075+.031*W)*$t+.023*ce+.035*W)/.085,ue=At&&At*(1-kt((O-.91)/.09))*kt(($t+.44)/.88)*(.72+.24*A)*Ve(de)*(1-.89*$t*$t),De=At&&At*kt((O-.65)/.22)*(1-kt((O-.912)/.088))*(.27*se(6*re-3*O+.4*W)+.19*se(4*re+8*O+.6*W)),Ht=Xt*(.53+.21*$t)*$t+wt*(.38+.14*W)*$t**4+(De-Gt)*$t+It*(.5+.5*$t)**2+ue*$t,dn=Ot+.5*qt-.38*Tt+ue+De-Gt+wt*(.69+.33*ce),ee=At&&At*kt((O-.71)/.23)*(.34*se(2*re-.5*W)+.18*En(3*re+.76)+.43*ce*W-.53*W)*(1-.64*tt),He=[W*(Jt+zt*$t+Ht-.38*Tt*$t**4*(Ot-Ke)),Ae+ee+.32*Ct+(i?.11:.34)*se(3*re+O*9)*(1-tt),Fe-dn*ce+.16+$e*.95],pn=1-es(1-Re(1,O*2.95),1.8),we=He.map((Pn,We)=>We===1?ve(_e[We],Pn,Re(1,.58+pn)):ve(_e[We],Pn,i?kt(O*1.23):pn)),Gn=J(we[1])+1.28*Re(1,Ut/2)+.75*(1+$t),pe=kt((.22-$t)/.61)*Re(1,Ut/1.4);we[0]=W*ve(Je(we[0]),Qt(Gn,Je(we[0])),pe);const je=1-.17*es(Qt(0,-$t),2)*(1-O*.5);return _(...we,.012+.045*rt,W,je*(Ut===K?i?.9:.69:Ut>K?i?.96:.86:1),Ut>=K&&!i?1:0)}))}for(let Ut=1;Ut<=9;Ut++){const O=W===1?12+Ut-5:36-(Ut-5),tt=[...St.slice(2,4).map(It=>It[O]),...at.slice(0,5).map(It=>It[Ut])],rt=kt((5-Je(Ut-5))/4),ut=tt.map(p);for(let It=0;It<3;It++){const Xt=ut.map(Gt=>Gt.slice()),he=(Gt,le)=>nu(Xt[Gt][0]-Xt[le][0],Xt[Gt][1]-Xt[le][1],Xt[Gt][2]-Xt[le][2]);for(let Gt=1;Gt<tt.length-1;Gt++){const le=he(Gt,Gt-1),re=he(Gt,Gt+1),$t=le/Qt(.001,le+re),ce=rt*(Gt===2?.77:Gt<=3?.59:.31);for(let _e=0;_e<3;_e++)ut[Gt][_e]=ve(Xt[Gt][_e],ve(Xt[Gt-1][_e],Xt[Gt+1][_e],$t),ce)}}const Tt=kt((t.shoulder+8.6-Je(ut[2][0]))/3.5);ut[1][0]+=W*rt*(.19+Tt*1.26),ut[1][1]+=.38*rt,ut[2][0]+=W*rt*Tt*.75,ut[2][1]-=rt*Tt*.5;for(let It=3;It<=5;It++)ut[It][0]+=W*rt*(It===3?1.38:It===4?1.16:.63);const wt=E*rt*kt((I-t.shoulder-4)/4);if(wt)for(let It=0;It<tt.length;It++)ut[It][0]+=iu[It][0]*wt*W,ut[It][1]+=iu[It][1]*wt;for(let It=0;It<tt.length;It++)for(let Xt=0;Xt<3;Xt++)a[3*tt[It]+Xt]=ut[It][Xt]}x(at,1,K-3,.76*Et,!0),x(at,K-5,K+1,.67*At);for(let Ut=0;Ut<2;Ut++)x(at,K-8,K,.76*At,!0);d(at,W,Ut=>Ut>=K?"cuff":"sleeve"),F.push(at);for(const[Ut,O]of[[0,"seam"],[K,i?"seam":"rib"],[dt,"edge"]])g.push({ids:at[Ut],closed:!0,type:O})}const w=[];if(r){const W=Mr(3,ot=>Mr(no,K=>{const dt=1-ot/3,[at,xt,gt]=p(St[0][K]),st=En(K*xr/no),_t=X*(.75-.5*Qt(0,st)),Mt=at*(1-dt*X*.72/q),Et=gt*(1-dt*_t/it),bt=xt+dt*X*(.14+.69*Qt(0,st)**1.25-.15*Re(0,st));return _(...k([Mt,bt,Et]),.81,0,ot===0?.93:ot===1?1:.91,1)}));w.push(...W,St[0]),d(w,2,ot=>i&&ot>0?"band":"neck"),g.push({ids:w[0],type:"edge",closed:!0},{ids:St[0],type:"rib",closed:!0})}const Y=r?[]:s_({d:n,m:e,profile:t,xyz:a,xyzAt:p,pins:o,tri:u,paths:g,torso:St,point:_,grid:d,neckX:q,neckZ:it,chestZ:D});return{rest:new Float32Array(a),pins:new Float32Array(o),regions:new Int8Array(c),links:l,tri:new Uint16Array(u),fields:h,tone:f,rib:m,torso:St,sleeves:F,hood:Y,paths:g,collar:w,kind:n.kind||"hoodie"}}const{sin:xi,cos:ns,min:Tr,max:ye,abs:fs,PI:Vi}=Math,Ie=(n,t,e)=>n+(t-n)*e,Tc=n=>ye(0,Tr(1,n)),me=n=>(n=Tc(n),n*n*(3-2*n)),is=(n,t)=>ye(n,t)+.35*ye(0,1-fs(n-t)/1.4)**2,Gi=n=>(1-n*n)*Math.exp(-.5*n*n),rs=(n,t)=>Array.from({length:n},(e,i)=>t(i));function a_(n,t){const e=t!=null&&t.leg?t:Jg(n.body,n.bodyWaist,n.bodyHip,"pants"),i=n.dims,r=[],s=[],a=[],o=[],c=[],l=[],u=[],h=[],f=[];function m(gt,st,_t,Mt,Et,bt=1,At=0){const Dt=s.length;return r.push(gt,-st,_t),s.push(Mt),a.push(Et),h.push(bt),f.push(At),Dt}function g(gt,st,_t){var Et,bt;const Mt=gt[0].length;for(let At=0;At<gt.length;At++)for(let Dt=0;Dt<Mt;Dt++){const Ut=(Dt+1)%Mt,O=gt[At][Dt],tt=gt[At][Ut],rt=(Et=gt[At+1])==null?void 0:Et[Dt],ut=(bt=gt[At+1])==null?void 0:bt[Ut];if((!st||At>0)&&o.push([O,tt,"stretch"],[O,gt[At][(Dt+2)%Mt],"bend"]),rt!=null){o.push([O,rt,"stretch"],[O,ut,"shear"],[tt,rt,"shear"]),st<0?c.push(O,tt,rt,tt,ut,rt):c.push(O,rt,tt,tt,rt,ut);const Tt=_t(At,Dt);l.push(Tt,Tt)}gt[At+2]&&o.push([O,gt[At+2][Dt],"bend"])}}const _=48,p=36,d=3,x=10,M=16,S=29,P=8.35,y=1.78*Math.tanh(ye(0,e.waist-i.waist)/30),C=1.53*Math.tanh(ye(0,e.hip+5-i.hip)/30),A=ye(40,68.8+P-i.rise-.48*ye(0,28-i.rise))-y,E=68.8+.82*ye(0,i.rise-36.4)-C,v=Tr(E-5.8,ye(Ms+1.5,A+i.band+5.6)),b=E+i.inseam,R=ye(0,b-144),L=b-.82*R,T=1.65*Math.tanh(R/4)*(1-.75*me((i.opening-40)/20)),D=me((i.waist-e.waist+4)/12),I=[.88,.96,.83,.91,1.11,1.16,1][Ts(n.mat)],z=Xr(n),U=ye(.64,Tr(1.36,(1-(n.weight-300)/670)*I*(.45+.55*z.softness))),V=me((i.hip-e.hip+2)/18),G=3.65-.62*V,Z=Math.tanh(R/4.5)*(1-.45*me((i.opening-35)/25)),[ct,J]=Mo(i.waist,.727),[X,q]=Mo(i.hip,.763),[it,k]=e.section(-A),[H,j]=e.section(-v),$=ye(ct,it+.43),Q=ye(J,k+.42),ht=ye(X,H+.74),lt=ye(q,j+.73),B=rs(M+1,gt=>rs(_,st=>{const _t=st<=_/2?1:-1,Et=((st<=_/2?st:_-st)-12)/12,bt=gt<=d?0:me((gt-d)/(x-d)),At=Tc((gt-x)/(M-x)),Dt=me(At),Ut=Et*Vi*(.5+.22*Dt),O=ns(Ut),tt=-xi(Ut),rt=gt<=d?A+i.band*gt/d:gt<=x?Ie(A+i.band,v,(gt-d)/(x-d)):Ie(v,E,At)-(Et<0?G:3.65)*Dt*Et*Et,ut=me((rt-A-.32*i.band)/(v-A-.32*i.band)),Tt=Ie($,ht,ut),wt=Ie(Q,lt,ut),[It,Xt,he]=e.section(-rt),[Gt,le,re,$t]=e.leg(rt),ce=ye(Gt+re+.78,i.thigh*.304),_e=Vi*(.5+.22*Dt),Ae=Ie(is(Tt,It+.64),ce,Dt)*(O-ns(_e))/(1-ns(_e)),on=Ie(is(wt,Xt+.63),ye(i.thigh*.173,$t+1),Dt),Pe=fs(Et),Fe=Et<0,ze=me((gt-d+.5)/3)*(1-me((At-.12)/.88)),ke=Gi((Pe-.61+_t*.026+.074*bt-.025*At)/.126),$e=D*.62*(1-bt)*me((gt-1)/3)*xi(8*Ut+.28*_t),Ke=ze*(.4+.77*V)*(Fe?1:.52)*ke,fn=Gi((At+.66*Pe-.91+.046*_t)/.24)*xi(Vi*Pe)*bt,Ze=U*($e+Ke+fn*(Fe?.47:.37)*(.38+.62*V)),hn=Fe?Et*Et*(Dt*(1.5+.7*V)-.75*bt*(1-Dt)):0,N=1-(gt===d?.21:0)-.06*(1-bt)-.12*Dt*Et**4;return m(_t*ye(0,Ae+Ze*O*(1-Et*Et)),rt+.06*bt*xi(Ut*4),Ie(he,le,Dt)+(on+Ze+hn)*tt,gt===0?1:gt<=d?.54:gt<6?.11:.028,3,N,gt<=d?1:0)}));g(B,0,(gt,st)=>gt<d?"band":gt<d+3?"waist":gt>M-4||st===0||st===_-1?"rise":"hip");const Rt=(gt,st="seam",_t=!1)=>u.push({ids:gt,type:st,closed:_t});Rt(B[0],"edge",!0),Rt(B[d],"rib",!0);for(const gt of[0,24])Rt(B.slice(d).map(st=>st[gt]));const Pt=B[M][24],Lt=B[M][0],vt=[Pt,...rs(p-25,gt=>{const st=(gt+1)/(p-24),_t=Ie(r[Pt*3+2],r[Lt*3+2],st);return m(0,E-(st>.5?G:3.65)*(1-2*st)**2,_t,.085,3,.74)}),Lt];for(let gt=1;gt<vt.length;gt++)o.push([vt[gt-1],vt[gt],"seam"]),gt>1&&o.push([vt[gt-2],vt[gt],"bend"]);const[yt]=e.leg(101),[St]=e.leg(136),F=gt=>{const[,,st,_t]=e.leg(gt);return Vi*(3*(st+_t)-Math.sqrt((3*st+_t)*(st+3*_t)))},w=i.thigh-F(74),W=Ie(i.knee,i.opening,.25)-F(114),ot=.25*me((w-3)/3)+.09*me((w-6)/4),K=.57*me((W-3.5)/4)+1.28*me((W-7.5)/5),dt=gt=>-ot*me((gt-69)/10)*me((102-gt)/10)+K*me((gt-102)/12)*me((144-gt)/13)*me((L-gt)/9),at=[];for(const gt of[-1,1]){const st=[...rs(25,Mt=>B[M][(_+gt*Mt)%_]),...vt.slice(1,-1)],_t=[st];for(let Mt=1;Mt<=S;Mt++){const Et=Mt/S,bt=me((Et-.05)/.37),At=Mt<=13?Ie(i.thigh,i.knee,me(Mt/13)+.107*xi(Vi*Mt/13)**2):Ie(i.knee,i.opening,(Mt-13)/(S-13));_t.push(rs(p,ut=>{const Tt=(ut-12)*Vi*2/p,wt=ns(Tt),It=-xi(Tt),Xt=gt*.34,he=Tr(104,Ie(E,L,.55)),Gt=Mt<=13?Ie(E,he,Mt/13):Mt<S?Ie(he,L-1.95,(Mt-13)/(S-14)):L,le=st[ut]*3,re=me(Mt/5),$t=Gt+(-r[le+1]-E)*(1-re)+(.11*xi(3*Tt+gt)+.04*ns(7*Tt))*Et-T*me((Et-.8)/.2)*ye(0,It)**2,[ce,_e,Ae,on]=e.leg($t),Pe=Tc((At-2*Vi*(Ae+on)*.5+2)/18),Fe=is(Ae+.72,At*.151),ze=is(on+.74,At*.166),ke=bt*Pe*.72,$e=Ie(ce,Ie(yt,St,me(($t-92)/52)),ke),Ke=Ie(_e,.62-.86*me(($t-93)/42),ke*(1-me(($t-136)/10))),fn=is($e,Fe+.86+.32*bt),Ze=wt+.11*xi(5*Et+Xt)+gt*.055,hn=me((Et-.02)/.27)*fs(It)**20,N=Gi((Ze-.49)/.29)-.64*Gi((Ze+.48)/.32),nt=(.35+.77*Pe)*N*(.54+.46*fs(It))*(1-.42*bt*(1-Pe)),ft=($t-104+wt*4.6+gt*1.8)/4.85,pt=(.33+.54*(1-Pe))*(.56+.44*ye(0,-It))*Gi(ft),et=Gi((Et-.14-.045*wt+gt*.021)/.071)*(.34+.45*Pe)*fs(It),Ct=ye(0,It),Nt=Gi((L-$t-8.7+3.95*wt-gt*1.3)/3.65),Bt=Z*(.73+.9*Ct)*Nt*me((Et-.62)/.17),Ot=U*(.33*hn+nt+et+pt+Bt),Wt=ye(.68,fn+(Fe+Ot)*wt),qt=Ke+dt($t)+(ze+Ot)*It,zt=1-(1-Tr(1,Mt/6))**2,Jt=(1-.2*ye(0,-wt)**3)*(1-(Mt===S-1?.14:0))*(1+.047*hn);return m(Ie(r[le],gt*Wt,zt),$t,Ie(r[le+2],qt,zt),.009+.046*(1-re),4*gt,Jt)}));const Dt=_t[Mt];let Ut=0,O=0,tt=0;for(let ut=0;ut<p;ut++){const Tt=Dt[ut]*3,wt=Dt[(ut+1)%p]*3;O+=r[Tt],tt+=r[Tt+2],Ut+=Math.hypot(r[Tt]-r[wt],r[Tt+2]-r[wt+2])}const rt=me(Mt/3)*me((S-Mt)/3)*Tr(.084,ye(0,1-At/Ut));for(const ut of Dt){const Tt=3*ut;r[Tt]+=rt*(O/p-r[Tt]),r[Tt+2]+=rt*(tt/p-r[Tt+2])}}g(_t,gt,Mt=>Mt<6?"thigh":Mt===6||Mt===7?"inseam":Mt<17?"knee":Mt<S-4?"inseam":"opening"),Rt(_t[S-1],"seam",!0),Rt(_t[S],"edge",!0),Rt([...B.slice(d).map(Mt=>Mt[gt>0?12:36]),..._t.slice(1).map(Mt=>Mt[12])]),Rt(_t.map(Mt=>Mt[30])),at.push(_t)}const xt={band:B[2][0],waist:B[0][3],hip:B[10][5],rise:B[14][0],thigh:at[1][4][3],knee:at[1][13][3],inseam:at[1][20][34],opening:at[1][S][3]};return{kind:"pants",rest:new Float32Array(r),pins:new Float32Array(s),regions:new Int8Array(a),links:o,tri:new Uint16Array(c),fields:l,tone:h,rib:f,seat:B,legs:at,paths:u,anchors:xt,sleeves:[],torso:B,hood:[]}}function O1(n,t){return n.kind==="pants"?a_(n,t):o_(n,t)}const Ac=n=>+n.toFixed(3),vf=(n,t,e)=>Math.max(t,Math.min(e,n)),Hn=(n,t)=>[n[0]+t[0],n[1]+t[1]],Is=(n,t)=>[n[0]-t[0],n[1]-t[1]],ci=(n,t)=>[n[0]*t,n[1]*t],Ss=(n,t=[0,0])=>Math.hypot(...Is(n,t)),xf=n=>ci(n,1/(Ss(n)||1)),Mf=(n,t,e)=>Hn(n,ci(Is(t,n),e)),da=n=>n.map(Ac).join(","),io=(n,t)=>Array.isArray(t)&&t.length===2&&t.every(Number.isFinite)?Hn(n,t):n,wc=n=>n.slice(1).reduce((t,e,i)=>t+Ss(e,n[i]),0);function ru(n,t,e){if(!e)return[n,t];const[i,r]=e;return Array.from({length:41},(s,a)=>{const o=a/40,c=1-o;return Hn(Hn(ci(n,c*c*c),ci(i,3*c*c*o)),Hn(ci(r,3*c*o*o),ci(t,o*o*o)))})}function c_(n,t){let e=vf(t,0,1)*wc(n);for(let i=1;i<n.length;i++){const r=n[i-1],s=n[i],a=Ss(r,s);if(e<=a||i===n.length-1){const o=xf(Is(s,r));return{p:Mf(r,s,e/(a||1)),n:[o[1],-o[0]]}}e-=a}}function Sf(n,t){const e=n.map((a,o)=>{const[c,l]=xf(Is(n[(o+1)%n.length],a));return[l,-c]}),i=n.map((a,o)=>{const c=e[(o+n.length-1)%n.length],l=e[o],u=Math.max(.35,1+c[0]*l[0]+c[1]*l[1]);return Hn(a,ci(Hn(l,c),t/u))}),r=Math.abs(t)*5;let s=0;for(let a=0;a<i.length&&s<128;a++){const o=i.length,c=i[a],l=i[(a+1)%o],u=l[0]-c[0],h=l[1]-c[1];let f=0;for(let m=2;m<=Math.min(96,o-2);m++){const g=(a+m)%o,_=i[g],p=i[(g+1)%o];if(f+=Ss(_,i[(g+o-1)%o]),f>r)break;const d=p[0]-_[0],x=p[1]-_[1],M=u*x-h*d;if(Math.abs(M)<1e-10)continue;const S=_[0]-c[0],P=_[1]-c[1],y=(S*x-P*d)/M,C=(S*h-P*u)/M;if(y<0||C<0||y>1||C>1)continue;const A=Mf(c,l,y);g>a?i.splice(a+1,m,A):(i.splice(a+1),i.splice(0,g+1,A)),s++,a=-1;break}}return i.filter((a,o)=>Ss(a,i[(o+1)%i.length])>1e-5)}function su(n){const{chest:t,length:e,sleeve:i,shoulder:r,neck:s,depth:a,armhole:o,hem:c}=n,l=s/2,u=t/4,h=r/2,f=c/4,m=n.allowance===!1?0:vf(+n.seam||0,0,10),g={};function _(G,Z,ct,J,X,q,it){var Rt,Pt,Lt;const k=((Pt=(Rt=n.edits)==null?void 0:Rt.pieces)==null?void 0:Pt[G])||{},H=io(X,k.offset),j=Z.map((vt,yt)=>{var St;return io(vt,(St=k.nodes)==null?void 0:St[yt])}),$=j.map((vt,yt)=>{var W;const St=(yt+1)%Z.length,F=j[St],w=(W=ct[yt])==null?void 0:W.map((ot,K)=>{var dt,at;return io(io(ot,(dt=k.nodes)==null?void 0:dt[K?St:yt]),(at=k.handles)==null?void 0:at[yt+"."+K])}),Y=ru(vt,F,w);return{a:vt,b:F,ctrl:w,pts:Y,length:wc(Y),d:"M"+da(vt)+(w?" C"+w.map(da).join(" "):" L")+" "+da(F)}}),Q=$.flatMap(vt=>vt.pts.slice(0,-1)),ht=m?Sf(Q,m):Q,lt=$.map((vt,yt)=>yt?vt.d.slice(vt.d.indexOf(" ")):vt.d).join("")+"Z";for(const vt of((Lt=n.edits)==null?void 0:Lt.notches)||[])vt.id===G&&$[vt.i]&&J.push([vt.i,vt.f]);const B=J.map(([vt,yt])=>{const{p:St,n:F}=c_($[vt].pts,yt);return[Hn(St,ci(F,m+.12)),Is(St,ci(F,.65))]});return g[G]={id:G,xy:H,grain:q,center:it,coords:j,edges:$,outline:Q,cut:ht,d:lt,marks:B,seam:m},g[G]}const p=Math.max(f,u,h),d=13;function x(G){const Z=G?a:2.5,ct=G?3.5:2.1,J=n.style==="boxy"?0:1.2,X=[[-l,0],[0,Z],[l,0],[h,3.5],[u,o],[f,e],[-f,e],[-u,o],[-h,3.5]],q={0:[[-l,Z*.5523],[-l*.5523,Z]],1:[[l*.5523,Z],[l,Z*.5523]],3:[[h-.7,3.5+(o-3.5)*.37],[Math.min(u,h)-ct,o-2.8]],4:[[u-J*.55,o+(e-o)*.44],[f-J,e-(e-o)*.29]],6:[[-f+J,e-(e-o)*.29],[-u+J*.55,o+(e-o)*.44]],7:[[-Math.min(u,h)+ct,o-2.8],[-h+.7,3.5+(o-3.5)*.37]]},it=[[3,.65],[7,.35],[4,.56],[6,.44]];return G||it.push([3,.7],[7,.3]),_(G?"front":"back",X,q,it,[(G?-1:1)*(p+d/2),0],[[0,Z+6],[0,e-6]],[0,(Z+e)/2])}const M=x(!0),S=x(!1),P=Math.min(o*.51,i*.64);function y(G,Z){const ct=q=>[[0,0],[Z*q*.52,0],[Z*q*.6,P*.89],[Z*q,P]];let J=2,X=G+1;for(let q=0;q<23;q++){const it=(J+X)/2,[k,H,j,$]=ct(it);wc(ru(k,$,[H,j]))>G?X=it:J=it}return ct((J+X)/2)}const[,C,A,E]=y(M.edges[3].length,-1),[,v,b,R]=y(S.edges[3].length,1),L=n.style==="long"?.49:.88,T=(R[0]-E[0])*(1-L)*.5,D=.89*(M.edges[0].length+M.edges[1].length+S.edges[0].length+S.edges[1].length),I=e+18,z=Math.max(p+d/2,(R[0]+D/2+10)/2);_("sleeve",[[0,0],R,[R[0]-T,i],[E[0]+T,i],E],{0:[v,b],4:[A,C]},[[0,.65],[0,.7],[4,.35],[2,.5]],[-z,I],[[0,3],[0,i-2]],[0,i*.55]);const U=D/2,V=5;return _("collar",[[-U,0],[U,0],[U,V],[-U,V]],{},[[0,.25],[0,.5],[0,.75],[2,.5]],[z,I+Math.min(10,i*.4)-2.5],[[-U+2,V/2],[U-2,V/2]],[0,V+6]),g}function l_(n){const t=Object.values(n).flatMap(r=>r.cut.map(s=>Hn(s,r.xy))),e=t.map(r=>r[0]),i=t.map(r=>r[1]);return[Math.min(...e),Math.min(...i),Math.max(...e),Math.max(...i)]}function yf(n,t){var e;return(((e=n.edits)==null?void 0:e.lines)||[]).map(i=>{var s;const r=((s=t[i.id])==null?void 0:s.xy)||[0,0];return[Hn(i.a,r),Hn(i.b,r)]})}function u_(n,t){const e=l_(n);for(const[i,r]of yf(t,n).flat())e[0]=Math.min(e[0],i),e[1]=Math.min(e[1],r),e[2]=Math.max(e[2],i),e[3]=Math.max(e[3],r);return e}function f_(n,t){var a;const[e,,,i]=u_(t,n),r=[999,"Formline - units: mm - scale 1:1",0,"SECTION",2,"HEADER",9,"$ACADVER",1,"AC1009",9,"$MEASUREMENT",70,1,0,"ENDSEC",0,"SECTION",2,"ENTITIES"];function s(o,c,l=[0,0],u=!1){r.push(0,"POLYLINE",8,o,66,1,10,0,20,0,30,0,70,+u);for(const[h,f]of c)r.push(0,"VERTEX",8,o,10,Ac(10*(l[0]+h-e)),20,Ac(10*(i-l[1]-f)),30,0);r.push(0,"SEQEND",8,o)}for(const o of Object.values(t)){const c=o.id.toUpperCase();s(c+"_CUT",o.cut,o.xy,!0),o.seam&&s(c+"_STITCH",o.outline,o.xy,!0),s(c+"_GRAIN",o.grain,o.xy);for(const l of o.marks)s(c+"_NOTCH",l,o.xy)}for(const o of yf(n,t))s("CONSTRUCTION",o);for(const[o,c]of(((a=n.edits)==null?void 0:a.seams)||[]).entries())for(const l of c){const u=t[l.id];s("SEAM_PAIR_"+(o+1),u.edges[l.i].pts,u.xy)}return r.push(0,"ENDSEC",0,"EOF",""),r.join(`\r
`)}const{max:ou,min:h_,hypot:d_,sqrt:p_}=Math;function yr(n,t,e,i){return Array.from({length:33},(r,s)=>{const a=s/32,o=1-a;return[0,1].map(c=>n[c]*o*o*o+3*t[c]*a*o*o+3*e[c]*o*a*a+i[c]*a*a*a)})}function au(n){let t=0;for(let e=1;e<n.length;e++)t+=d_(n[e][0]-n[e-1][0],n[e][1]-n[e-1][1]);return t}function cu(n,t,e,i){for(let r=0;r<32;r++){const s=(n+t)/2;i(s)>e?t=s:n=s}return(n+t)/2}const pa=(...n)=>n.flatMap((t,e)=>e?t.slice(1):t);function m_(n,t){const e=n.hip/4,i=n.thigh/2,r=n.knee/2,s=n.opening/2,a=Math.max(n.waist,n.hip)/4,o=18-n.band,c=n.rise-n.band,l=h_(ou(3.4,e*.15),.7*(c-o)),u=1.6,h=i-u-l,f=h-e,m=h-a-.75,g=[h,o],_=[m+a,0],p=3.1,d=[m+p_(a**2-p**2),-p],x=(G,Z,ct)=>pa(yr(G,[G[0],.32*o],[h,.62*o],g),yr(g,[h,o+(ct-o)*.5523],[h+Z*.4477,ct],[h+Z,ct])),M=cu(o+.1,c,c,G=>au(x(_,l,G))),S=x(_,l,M),P=x(d,l+2*u,M),y=(i-r)/2,C=(i-s)/2;function A(G,Z,ct=0){const J=M+.48*G,X=M+G,q=[Z?0:i+ct,M],it=[Z?y:y+r+ct,J],k=[Z?C:C+s+ct,X];return pa(yr(q,[q[0]+.36*(it[0]-q[0]),M+.13*G],[it[0],J-.11*G],it),yr(it,[it[0],J+.12*G],[k[0],X-.15*G],k))}const E=cu(n.inseam*.1,n.inseam,n.inseam,G=>au(A(G,!1))),v=M+.48*E,b=M+E,R=pa(yr([m,0],[m,.39*o],[f,.71*o],[f,o]),yr([f,o],[f,o+.34*(M-o)],[0,M-.28*(M-o)],[0,M]),A(E,!0)),L={};for(const G of[!0,!1]){const Z=G?"pantFront":"pantBack",ct=G?-u:u,J=A(E,!1,ct),X=G?S:P,q=[[m,0],...X,...J.slice(1),...R.slice(1).reverse()],it=[[m,0],X[0],g,J[0],J[32],J[64],R[128],R[96],R[64],R[32]],k=[],H=(lt,B,Rt)=>k.push([[lt-Rt*(t+.12),B],[lt+Rt*.65,B]]);H(f,o,1),H(y,v,1),H(J[32][0],v,-1),G||(H(y,v+1.1,1),H(J[32][0],v+1.1,-1));const j=i/2+ct*.5,$=M+E*.27,Q=J.findIndex(([,lt])=>lt>=$),ht=J[Q][0]-R[R.length-J.length+Q][0];L[Z]={id:Z,coords:it,outline:q,marks:k,labelWidth:ht,center:[j,$],grain:[[j,M+1.8],[j,b-3]],centerSeam:X,inner:J,outer:R,guides:[[[f,o],g],[J[32],R[96]]]}}const T=2*a,D=2*n.band,I=[[0,0],[T,0],[T,D],[0,D]];L.waistband={id:"waistband",coords:I,outline:I,marks:[[[T/2,-t],[T/2,.65]],[[T/2,D+t],[T/2,D-.65]]],grain:[[T*.05,D/2],[T*.95,D/2]],center:[T/2,D/2],guides:[[[0,D/2],[T,D/2]]]};const z=n.waist,U=ou(1,n.band-.5),V=[[0,0],[z,0],[z,U],[0,U]];return L.elastic={id:"elastic",coords:V,outline:V,marks:[],cut:[[-t,0],[z+t,0],[z+t,U],[-t,U]],grain:[[z*.06,U/2],[z*.94,U/2]],center:[z/2,U/2]},L}const Ri=(n,t,e)=>Math.max(t,Math.min(n,e)),ma=n=>n.slice(1).reduce((t,[e,i],r)=>t+Math.hypot(e-n[r][0],i-n[r][1]),0);function Pr(n,t,e,i){return Array.from({length:33},(r,s)=>{const a=s/32,o=1-a;return[0,1].map(c=>o*o*o*n[c]+3*a*o*o*t[c]+3*a*a*o*e[c]+a*a*a*i[c])})}function g_(n){const t=n.map(o=>o[0]),e=n.map(o=>o[1]),i=Math.min(...t),r=Math.min(...e),s=Math.max(...t),a=Math.max(...e);return{l:i,t:r,r:s,b:a,w:s-i,h:a-r}}function __(n,t,e){const i=n+t,r=p=>Pr([p,.91*e],[p*.79,e*.84],[p*.44,e*.96],[0,e]);let s=0,a=i;for(let p=0;p<25;p++){const d=(s+a)/2;ma(r(d))>i?a=d:s=d}const o=(s+a)/2,c=r(o),l=[[0,e],[.5*o,0],[1.06*o,e*.11],[o,.91*e]],u=[...Pr(l[0],[-.03*o,e*.61],[-.19*o,0],l[1]).slice(0,-1),...Pr(l[1],[.72*o,0],[.9*o,.02*e],l[2]).slice(0,-1),...Pr(l[2],[o*.93,e*.46],[o*.92,e*.62],l[3]).slice(0,-1),...c.slice(0,-1)];let h=0,f=n;for(;h<c.length-2;){const p=ma([c[h],c[h+1]]);if(f<=p)break;f-=p,h++}const m=c[h],g=c[h+1],_=m.map((p,d)=>p+f*(g[d]-p)/ma([m,g]));return{id:"hood",coords:l,outline:u,grain:[[o*.5,e*.14],[o*.5,e*.78]],center:[o*.5,e*.46],notch:_}}function v_(n){const t=.57*n,e=[[n*.21,0],[n*.79,0],[n,t*.68],[n,t],[0,t],[0,t*.68]],i=[e[0],...Pr(e[1],[.82*n,.24*t],[.87*n,.52*t],e[2]),e[3],e[4],...Pr(e[5],[.13*n,.52*t],[.18*n,.24*t],e[0]).slice(0,-1)];return{id:"pocket",coords:e,outline:i,grain:[[n/2,.14*t],[n/2,.86*t]],center:[n/2,t*.53]}}function ga(n,t,e){const i=[[0,0],[t,0],[t,e],[0,e]];return{id:n,coords:i,outline:i,grain:[[t*.07,e*.5],[t*.93,e*.5]],center:[t/2,e/2],marks:[[[t/2,0],[t/2,1]],[[t/2,e],[t/2,e-1]]]}}function B1(n){if(n.kind==="pants")return["pantFront","pantBack","waistband"];const t=["front","back","sleeve"];return n.kind==="tee"?[...t,"neckband"]:n.kind==="sweater"?[...t,"neckband","band"]:[...t,"hood",...n.pocket?["pocket"]:[],"band"]}function x_(n){return{front:Zt("Front","前片"),back:Zt("Back","后片"),sleeve:Zt("Sleeve × 2","袖片 × 2"),hood:Zt("Hood × 4","帽片 × 4"),pocket:Zt("Pocket","袋鼠兜"),hem:Zt("Hem rib","下摆罗纹"),cuff:Zt("Cuff × 2","袖口 × 2"),band:Zt("Ribbing","罗纹"),neckband:Zt("Neckband","领罗纹"),pantFront:Zt("Front leg × 2","前裤片 × 2"),pantBack:Zt("Back leg × 2","后裤片 × 2"),waistband:Zt("Waistband × 2","腰头 × 2"),elastic:Zt("Waist elastic","腰松紧带")}[n]||""}const lu={front:"length",back:"shoulder",sleeve:"sleeve",hood:"hood",pocket:"pocket",hem:"band",cuff:"cuff",band:"band",neckband:"neck",pantFront:"hip",pantBack:"inseam",waistband:"band",elastic:"waist"},Rc=n=>["hem","cuff","neckband","waistband","elastic"].includes(n);function uu(n,t){for(const e of Object.values(n))e.marks??(e.marks=[]),e.seam=t,e.cut??(e.cut=t?Sf(e.outline,t):e.outline),e.key=["cuff","hem"].includes(e.id)?"band":e.id==="elastic"?"waistband":e.id,e.box=g_(e.cut)}function fu(n,t,e=11){const i=(o,c)=>o.reduce((l,u)=>l+c(u),e*(o.length-1)),r=t.map(o=>o.map(c=>{const l=c.map(u=>n[u]);return{items:l,w:Math.max(...l.map(u=>u.box.w)),h:i(l,u=>u.box.h)}})),s=Math.max(...r.map(o=>i(o,c=>c.w)));let a=0;for(const o of r){let c=(s-i(o,u=>u.w))/2;const l=Math.max(...o.map(u=>u.h));for(const u of o){let h=a+(l-u.h)/2;for(const f of u.items)f.xy=[c+(u.w-f.box.w)/2-f.box.l,h-f.box.t],h+=f.box.h+e;c+=u.w+e}a+=l+e}return{pieces:n,width:s,height:a-e}}function Yc(n){var H;const t=Number(n.seam??1);if(n.kind==="pants"){const j=m_(n.dims,t);return uu(j,t),fu(j,[[["pantFront"],["pantBack"]],[["waistband","elastic"]]])}const{length:e,chest:i,hem:r=i,shoulder:s,sleeve:a,cuff:o,hood:c,pocket:l,band:u,neck:h}=n.dims,f=n.kind==="tee",m=f||n.kind==="sweater",g=f?e:e-u,_=f?a:a-u,p={style:"boxy",length:g,chest:i,hem:r,shoulder:s,sleeve:_,neck:m?h:Ri(i*.185,18,27),depth:m?Ri(h*.43,6,11):Ri(i*.08,8,12),armhole:Math.min(g*.68,Ri(i*(f?.211:.235),f?17:21,36))},d=su(p).sleeve.coords,x=(2*o*(f?1:1.28)-(d[2][0]-d[3][0]))/2,M={pieces:{sleeve:{nodes:{2:[x,0],3:[-x,0]}}}},{front:S,back:P,sleeve:y,collar:C}=su({...p,seam:t,edits:M}),A={front:S,back:P,sleeve:y};if(m){const j=f?u:2,$=C.edges[0].length;A.neckband=ga("neckband",$,2*j);for(const Q of[.25,.75])A.neckband.marks.push([[$*Q,-t],[$*Q,.65]])}else{const j=__(S.edges[0].length,P.edges[0].length,c),[$,Q]=j.notch;j.marks=[[[$,Q+t+.12],[$,Q-.8]]],A.hood=j,n.pocket&&(A.pocket=v_(l))}if(f||(A.cuff=ga("cuff",2*o,2*u),A.hem=ga("hem",r*.86,2*u)),uu(A,t),m){const j=[[["front"],["back"]],[["sleeve"],f?["neckband"]:["neckband","cuff"]]];return f||j.push([["hem"]]),fu(A,j)}const E=A.hood,v=11,b=S.box,R=P.box,L=y.box,T=E.box,D=(H=A.pocket)==null?void 0:H.box,I=A.cuff.box,z=A.hem.box,U=b.w+v+R.w,V=Math.max(I.w,(D==null?void 0:D.w)??0),G=L.w+v+T.w+v+V,Z=Math.max(U,G,z.w),ct=Math.max(b.h,R.h)+v,J=Math.max(L.h,T.h,I.h+(D?v+D.h:0));function X(j,$,Q){j.xy=[$-j.box.l,Q-j.box.t]}X(S,(Z-U)/2,0),X(P,(Z-U)/2+b.w+v,0);const q=(Z-G)/4;X(y,q,ct+(J-L.h)*.5),X(E,L.w+v+q*2,ct+(J-T.h)*.5);const it=Z-q-V/2,k=ct+(J-I.h-(D?v+D.h:0))*.5;return D&&X(A.pocket,it-D.w/2,k),X(A.cuff,it-I.w/2,k+(D?v+D.h:0)),X(A.hem,(Z-z.w)/2,ct+J+v),{pieces:A,width:Z,height:ct+J+v+z.h}}function z1(n){const{pieces:t,height:e}=Yc(n),i={front:Zt("FRONT X1","前片 X1"),back:Zt("BACK X1","后片 X1"),sleeve:Zt("SLEEVE X2 MIRROR","袖片 X2 镜像"),hood:Zt("HOOD X4 (2 PAIRS)","帽片 X4 两对"),pocket:Zt("KANGAROO POCKET X1","袋鼠兜 X1"),cuff:Zt("CUFF X2 FOLD","袖口 X2 对折"),hem:Zt("HEM RIB X1 FOLD","下摆罗纹 X1 对折"),neckband:Zt("NECKBAND X1 FOLD","领罗纹 X1 对折"),pantFront:Zt("FRONT LEG X2 MIRROR","前裤片 X2 镜像"),pantBack:Zt("BACK LEG X2 MIRROR","后裤片 X2 镜像"),waistband:Zt("WAISTBAND X2 FOLD","腰头 X2 对折"),elastic:Zt("ELASTIC X1 VERIFY TENSION","腰松紧带 X1 复核回弹")},r=[],s=n.size||"M";function a(c,l,u,h){const f=c.replace(/[^\x20-\x7E]/g,m=>"\\U+"+m.charCodeAt(0).toString(16).toUpperCase().padStart(4,"0"));r.push(0,"TEXT",8,"DRAFT_NOTES",10,Number(l.toFixed(3)),20,Number(u.toFixed(3)),30,0,40,h,1,f)}a("FORMLINE     US "+s+"     "+Zt("DRAFT / NOT FOR CUTTING","参考纸样 / 不可直接裁剪")+"     1:1 mm",0,-30,13);for(const c of Object.values(t)){const l=i[c.id],[u,h]=c.center,f=Math.min(10,(c.box.w-2*c.seam)*8/l.length,c.box.h*4);a(l,10*(u+c.xy[0])-f*.34*l.length,10*(e-h-c.xy[1])-f*.5,f)}const o=[];for(const c of Object.values(t))for(const[l,u]of c.guides||[])o.push({id:c.id,a:l,b:u});return f_({edits:{lines:o}},t).replace("Formline - units:","Formline DRAFT / NOT FOR CUTTING - size "+s+" - units:").replace(`9\r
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
EOF`)}const Fr="#ea562c",_a="#303338",yo=(n,t=500)=>t+" "+n+'px "Inter","PingFang SC","Microsoft YaHei",sans-serif';function M_(n,t,e,i,r,s,a){const o=s*(s/a<2?5:2);n.lineWidth=.68*a;const c=(l,u)=>(l%u+u)%u;for(const[l,u]of[[o,"#f0f1f2"],[o*5,"#e5e8eb"]]){n.beginPath(),n.strokeStyle=u;for(let h=c(i,l);h<t;h+=l)n.moveTo(h,0),n.lineTo(h,e);for(let h=c(r,l);h<e;h+=l)n.moveTo(0,h),n.lineTo(t,h);n.stroke()}}function S_(n,t,e){const{length:i,chest:r,hem:s=r,shoulder:a,sleeve:o,cuff:c,hood:l,pocket:u,band:h,neck:f,waist:m,rise:g,inseam:_}=t.dims,p=Zt("Panel","净片"),d=t.kind==="tee";if(t.kind==="pants"){const x=(S,P,y)=>["level",e.coords[S][0],e.coords[P][0],y,[S,P],e.coords[S][1]],M=e.id==="pantFront";switch(n){case"hip":return x(9,2,Zt("¼ hip","¼ 臀围"));case"thigh":return x(8,3,M?Zt("Front thigh","前片横裆"):Zt("Back thigh","后片横裆"));case"knee":return x(7,4,M?Zt("Front knee","前片膝宽"):Zt("Back knee","后片膝宽"));case"opening":return x(6,5,M?Zt("Front hem","前裤脚宽"):Zt("Back hem","后裤脚宽"));case"rise":return["seam",0,g-h,Zt("Front rise excl. band","净前浪不含腰头"),[1,2,3],e.centerSeam];case"inseam":return["seam",0,_,Zt("Inseam","内长"),[3,4,5],e.inner];case"waist":return["below",0,m,Zt("Relaxed","松量"),[0,1]];case"band":return["left",0,2*h,Zt("2× band","双倍腰头高"),[0,3]]}return}switch(n){case"length":return["left",0,d?i:i-h,p,[0,2,5,6]];case"neck":return["above",-f/2,f/2,Zt("Neck","领宽"),[0,2]];case"shoulder":return["above",-a/2,a/2,Zt("Shoulder","肩宽"),[3,8]];case"chest":return["above",-r/4,r/4,Zt("½ chest","半胸围"),[4,7]];case"hem":return["below",-s/4,s/4,Zt("½ hem","半下摆围"),[5,6]];case"sleeve":return["left",0,d?o:o-h,p,[0,2,3]];case"hood":return["left",0,l,Zt("Height","帽高"),[0,1]];case"pocket":return["below",0,u,"",[3,4]];case"cuff":return d?["below",e.coords[3][0],e.coords[2][0],Zt("2× cuff","双倍口宽"),[2,3]]:["below",0,2*c,Zt("2× cuff","双倍口宽"),[0,1,2,3]];case"band":return["left",0,2*h,Zt("2× rib","双倍罗纹高"),[0,3]]}}function y_(n,t,e,i,r){const[s,a,o,c]=r,l=t.box;if(s==="seam"){const S=r[5];n.save(),n.lineWidth=2.8*i,n.strokeStyle=Fr,n.beginPath(),S.forEach(([C,A],E)=>E?n.lineTo(C*e,A*e):n.moveTo(C*e,A*e)),n.stroke();const P=(S.at(-1)[1]+S[0][1])*.5;n.translate(l.r*e+11*i,Math.max(80*i,P*e)),n.rotate(-Math.PI/2),n.font=yo(11*i,600),n.textAlign="center",n.textBaseline="middle",n.fillStyle=Fr,n.strokeStyle="#fff",n.lineWidth=3*i;const y=c+" "+Zc(o-a)+" "+jc();n.strokeText(y,0,0),n.fillText(y,0,0),n.restore();return}const u=s!=="left",h=s==="below"?1:-1,f=u?(a+o)*e/2:l.l*e-12*i,m=s==="level"?r[5]*e:u?(s==="above"?l.t:l.b)*e+h*12*i:(a+o)*e/2,g=(o-a)*e/2;n.save(),n.translate(f,m),u||n.rotate(-Math.PI/2),n.strokeStyle=n.fillStyle=Fr,n.lineWidth=.95*i,n.font=yo(12*i,600),n.textAlign="center",n.textBaseline="middle";const _=(c?c+" ":"")+Zc(o-a)+" "+jc(),p=n.measureText(_).width/2+4*i,d=p<g-6*i;n.beginPath();for(const S of[-1,1])n.moveTo(S*g,-h*8*i),n.lineTo(S*g,h*3*i),g>5*i&&(n.moveTo(S*(g-4*i),-2*i),n.lineTo(S*g,0),n.lineTo(S*(g-4*i),2*i)),n.moveTo(S*g,0),n.lineTo(S*(d?p:0),0);n.stroke();let x=0,M=d?0:h*8*i;!d&&!u&&Rc(t.id)&&(n.rotate(Math.PI/2),x=(l.l+l.r)*.5*e-f,M=l.t*e-m-10*i),n.strokeStyle="#fff",n.lineWidth=3*i,n.strokeText(_,x,M),n.fillText(_,x,M),n.restore()}function E_(n,t,e,i,r,s){var M;n.save(),n.translate(t.xy[0]*e,t.xy[1]*e),n.lineJoin="round",n.lineCap="round";const a=(S,P=!1)=>{n.beginPath(),S.forEach(([y,C],A)=>A?n.lineTo(y*e,C*e):n.moveTo(y*e,C*e)),P&&n.closePath()},o=r?Fr:_a;if(n.strokeStyle=o,n.fillStyle=r?"#fff2e9":"#fff",n.lineWidth=(r?1.75:1.1)*i,a(t.cut,!0),n.fill(),n.stroke(),t.seam&&(n.lineWidth=.82*i,n.setLineDash([3*i,2.7*i]),a(t.outline,!0),n.stroke(),n.setLineDash([])),(M=t.guides)!=null&&M.length){n.save(),n.globalAlpha=.5,n.strokeStyle=o,n.setLineDash([4*i,4*i]);for(const S of t.guides)a(S),n.stroke();n.restore()}n.lineWidth=1.22*i;for(const S of t.marks)a(S),n.stroke();const[c,l]=t.center.map(S=>S*e),u=x_(t.id),h=!Rc(t.id),[f,m]=t.grain.map(S=>S.map(P=>P*e)),g=Math.min(13.5*i,Math.max(9.5*i,(t.box.h-2*t.seam)*e*.65));n.font=yo(g,550);const _=t.labelWidth??t.box.w-2*t.seam,p=g*Math.min(1,_*e*.85/n.measureText(u).width);n.font=yo(p,550),n.textAlign="center",n.textBaseline="middle",n.fillStyle=_a;const d=h?p*.5+7*i:n.measureText(u).width/2+7*i;if((h?Math.min(l-f[1],m[1]-l):Math.min(c-f[0],m[0]-c))>d+7*i){n.lineWidth=.9*i,n.strokeStyle=_a,n.beginPath();for(const[S,[P,y]]of[f,m].entries()){const C=S?-1:1;n.moveTo(h?c:c-C*d,h?l-C*d:l),n.lineTo(P,y);for(const A of[-1,1])n.moveTo(P,y),n.lineTo(P+(h?A*2:C*4)*i,y+(h?C*4:A*2)*i)}n.stroke()}if(Rc(t.id)&&(n.lineWidth=3*i,n.strokeStyle=r?"#fff2e9":"#fff",n.strokeText(u,c,l)),n.fillText(u,c,l),r){n.lineWidth=1.45*i,n.fillStyle="#fff",n.strokeStyle=Fr;for(const[S,[P,y]]of t.coords.entries())n.fillStyle=s!=null&&s[4].includes(S)?Fr:"#fff",n.beginPath(),n.arc(P*e,y*e,2.55*i,0,Math.PI*2),n.fill(),n.stroke();s&&y_(n,t,e,i,s)}n.restore()}function b_(n,t,e){let i=!1;for(let r=0,s=n.length-1;r<n.length;s=r++){const a=n[r],o=n[s];a[1]>e!=o[1]>e&&t<(o[0]-a[0])*(e-a[1])/(o[1]-a[1])+a[0]&&(i=!i)}return i}function k1(n,t,e="none",i=1,r=!0,s=!0,a={},o){const c=n.getContext("2d"),l=n.width,u=n.height;if(!l||!u||!c)return null;const{pieces:h,width:f,height:m}=Yc(t),g=Math.min(l/450,u/510),_=30*g;i=Ri(Number(i)||1,.25,10);const p=Math.min((l-2*_)/f,(u-2*_)/m)*i,d=Math.max(l*.2,(p*f+2*_-l)/2),x=Math.max(u*.2,(p*m+2*_-u)/2),M={x:Ri(a.x||0,-d,d),y:Ri(a.y||0,-x,x)},S=(l-f*p)/2+M.x,P=(u-m*p)/2+M.y;c.save(),c.setTransform(1,0,0,1,0,0),c.fillStyle="#fff",c.fillRect(0,0,l,u),s&&M_(c,l,u,S,P,p,g),c.translate(S,P);const y=Object.values(h),C=["front","back"].includes(e)?e:"front",A=e==="pantBack"?"pantBack":"pantFront",E=t.kind==="pants"?{waist:"elastic",hip:A,thigh:A,knee:A,opening:A,rise:"pantFront",inseam:A,band:"waistband"}:{length:C,shoulder:C,chest:C,hem:C,sleeve:"sleeve",hood:"hood",neck:C,pocket:"pocket",cuff:t.kind==="tee"?"sleeve":"cuff",band:t.kind==="tee"?"neckband":"hem"},v=h[E[o]];for(const L of y){const T=e===L.key||L===v,D=v?L===v?o:null:lu[L.id],I=r&&T&&D?S_(D,t,L):null;E_(c,L,p,g*Ri(i,.55,1.22),T,I)}c.restore();const b=(L,T)=>y.find(D=>b_(D.cut,(L-S)/p-D.xy[0],(T-P)/p-D.xy[1]));function R(L,T){const D=b(L,T);if(!D)return;const I=(L-S)/p-D.xy[0],z=(T-P)/p-D.xy[1];if(D===h.pantFront||D===h.pantBack){const[,,,U,V,G]=D.coords;if(z>G[1]-7)return"opening";if(Math.abs(z-V[1])<6)return"knee";if(Math.abs(z-U[1])<3)return"thigh";if(Math.abs(z-D.coords[2][1])<3)return"hip";if(z<U[1]&&I>D.coords[2][0]-5&&D===h.pantFront)return"rise";if(z>U[1]+5&&I>D.center[0])return"inseam";if(z<5)return"waist"}if(D===h.neckband&&t.kind==="tee")return"band";if(D===h.sleeve&&t.kind==="tee"&&z>=t.dims.sleeve-4)return"cuff";if(D===h.front||D===h.back){const U=Math.abs(I);if(t.dims.neck&&U<t.dims.neck/2+1&&z<D.coords[1][1]+4)return"neck";const[V,G,Z]=D.coords.slice(3,6);if(z<=V[1]+6&&U>=V[0]*.45)return"shoulder";if(z>=Z[1]-Math.min(6,(Z[1]-G[1])*.45))return"hem";if(Math.abs(z-G[1])<=6&&U>=G[0]*.5)return"chest"}return lu[D.id]}return{shift:M,pick:(L,T)=>{var D;return(D=b(L,T))==null?void 0:D.key},field:R}}const{abs:T_,min:$c,max:Ef,sqrt:A_,sin:w_,PI:R_}=Math,cn=(n,t,e)=>n+(t-n)*e,Eo=n=>$c(1,Ef(0,n)),bf=n=>n-.023*w_(2*R_*n);function hs(n,t){let e=1;for(;e<n.length-1&&n[e][1]<t;)e++;const i=n[e-1],r=n[e];return cn(i[0],r[0],Eo((t-i[1])/(r[1]-i[1]||1)))}function hu({pts:n,length:t},e){let i=e*t;for(let r=1;r<n.length;r++){const s=n[r-1],a=n[r],o=Math.hypot(a[0]-s[0],a[1]-s[1]);if(i<=o&&o>0)return[cn(s[0],a[0],i/o),cn(s[1],a[1],i/o)];i-=o}return n.at(-1)}function C_(n,t,e,i){const r=t.torso.length-4;for(const[o,c]of[[e.front,36],[e.back,12]]){const l=o.coords[4][1],u=o.coords[5][1],h=i?2:0,f=n();for(let m=10;m<=(i?r+3:r);m++){const g=m<=r?cn(l,u-h,(m-10)/(r-10)):u-h+h*(m-r)/3,_=hs(o.edges[4].pts,g);for(let p=0;p<=24;p++){const d=bf(p/24);f(t.torso[m][(c+p)%48],p,_*(2*d-1),g,p===0||p===24,m===r,Eo((m-10)/3))}}}i||va(n,t.torso,r,36,e.hem),t.collar.length&&va(n,t.collar.slice().reverse(),0,24,e.neckband);const{edges:s,coords:a}=e.sleeve;for(const o of t.sleeves){const c=n(),l=o.length-(i?3:4),u=i?2:0;for(let h=0;h<=32;h++){const[f,m]=h<16?hu(s[4],h/16):hu(s[0],(h-16)/16),g=cn(a[3][0],a[2][0],h/32),_=a[2][1];for(let p=0;p<=(i?l+2:l);p++){const d=$c(1,p/l),x=cn(m,_-u,d)+u*Ef(0,p-l)/2;c(o[p][(h+21)%32],h,cn(f,g,d),x,h===0||h===32,p===l||p===0,.47*Eo((p-1)/4))}}i||va(n,o,l,21,e.cuff)}}function va(n,t,e,i,r){const s=t[0].length,a=n(!0);for(let o=e;o<t.length;o++){const c=.5*r.coords[2][1]*(o-e)/(t.length-1-e);for(let l=0;l<=s;l++)a(t[o][(i+l)%s],l,c,r.coords[1][0]*l/s,l===0||l===s,o===e,.55)}}function P_(n,t,e){const i=n(!0);for(let r=0;r<=3;r++)for(let s=0;s<=48;s++)i(t.seat[r][(s+12)%48],s,e.waistband.coords[2][1]*r/6,e.elastic.coords[1][0]*s/48,s%24===0,r===3,.55);for(const[r,s]of t.legs.entries())for(const[a,o]of[[e.pantFront,-1],[e.pantBack,1]]){const c=a.coords,l=n(),u=n();for(let f=3;f<=10;f++){const m=(f-3)/7,g=cn(c[0][1],c[9][1],m),_=cn(c[1][1],c[2][1],m),p=hs(a.outer,g),d=hs(a.centerSeam,_);for(let x=0;x<=12;x++){const M=2*bf(x/24),S=(12+o*x)*(r?1:-1);l(t.seat[f][(48+S)%48],x,cn(p,d,M),cn(g,_,M),x===0||x===12,f===3,.72)}}const h=s.length-1;for(let f=0;f<=h;f++){const m=f<=13?cn(c[3][1],c[4][1],f/13):cn(c[4][1],c[5][1],(f-13)/(h-13)),g=hs(a.outer,m),_=hs(a.inner,m);for(let p=0;p<=18;p++)u(s[f][(12+o*p+36)%36],p,cn(g,_,p/18),m,p===0||p===18,f===h-1,Eo(f/5))}}}function D_(n,t){if(!t.dims||!n.torso||!n.kind||n.kind!==t.kind)return null;const{pieces:e}=Yc({kind:t.kind,dims:t.dims,seam:0}),i=So(t),r=new Array(n.rest.length/3);function s(a=!1){function o(c,l,u,h,f,m,g){r[c]={piece:o,column:l,u,v:h,side:f,band:m,weight:g,folded:a,next:r[c]}}return o}return t.kind==="pants"?P_(s,n,e):C_(s,n,e,t.kind==="tee"),function(o,c,l){for(let u=r[o];u;u=u.next)for(let h=r[c];h;h=h.next){if(u.piece!==h.piece||T_(u.column-h.column)>2)continue;const f=u.u-h.u,m=u.v-h.v,g=f*f+m*m;if(g>1e-10&&Number.isFinite(g))return l.length=A_(g),l.warp=m*m/g,l.weight=$c(u.weight,h.weight),l.seam=u.side&&h.side&&u.column===h.column||u.band&&h.band&&u.column!==h.column,l.folded=u.folded,l.terry=i&&!u.folded&&!l.seam,!0}return!1}}const L_=[1.43,1.57,1.38,1.48,1.73,1.82,1.32],I_=[1.14,1.18,1.12,1.18,1.26,1,1.24];function U_(n,t,e,i,r){const s=4*n.warp*(1-n.warp),a=Ts(i),c=(t==="bend"?I_[a]*r:t==="stretch"&&n.terry?n_:L_[a])**(.5-n.warp);n.compliance=(t==="shear"?c*(.81+.34*s):c)*(n.seam?.72:1)*(n.folded?.85:1);const l=(n.length>e?.009:.038)*(t==="bend"?.63:1);return e*(1+n.weight*l*Math.tanh(.37*(n.length/e-1)/l))}function N_(n,t){const e=Uint32Array.from({length:t},(g,_)=>_),i=Math.max(0,2*t-1),r=new Float64Array(6*i),s=new Int32Array(i),a=new Int32Array(i),o=new Int32Array(i);let c=0;const l=(g,_)=>n[g*6+_]+n[g*6+_+3];function u(g,_,p,d){let x=g,M=_-1;for(;x<M;){const S=l(e[x+M>>>1],d);let P=x,y=M;for(;P<=y;){for(;l(e[P],d)<S;)P++;for(;l(e[y],d)>S;)y--;if(P<=y){const C=e[P];e[P++]=e[y],e[y--]=C}}if(p<=y)M=y;else if(p>=P)x=P;else break}}function h(g,_){const p=c++;if(_-g===1)o[p]=a[p]=e[g];else{a[p]=-1;let d=0,x=-1;for(let S=0;S<3;S++){let P=1/0,y=-1/0;for(let C=g;C<_;C++){const A=l(e[C],S);P=Math.min(P,A),y=Math.max(y,A)}y-P>x&&(d=S,x=y-P)}const M=g+_>>>1;u(g,_,M,d),h(g,M),h(M,_),o[p]=Math.min(o[p+1],o[s[p+1]])}s[p]=c}function f(){!c&&t&&h(0,t);for(let g=c-1;g>=0;g--){const _=g*6,p=a[g];if(p>=0)for(let d=0;d<6;d++)r[_+d]=n[p*6+d];else{const d=_+6,x=s[g+1]*6;for(let M=0;M<3;M++)r[_+M]=Math.min(r[d+M],r[x+M]),r[_+3+M]=Math.max(r[d+3+M],r[x+3+M])}}}function m(g,_,p,d,x=t,M=0){const S=g[_],P=g[_+1],y=g[_+2],C=g[_+3]+M,A=g[_+4]+M,E=g[_+5]+M;for(let v=0;v<c;){const b=6*v;if(o[v]>=x||r[b]>C||r[b+1]>A||r[b+2]>E||r[b+3]+M<S||r[b+4]+M<P||r[b+5]+M<y){v=s[v];continue}const R=a[v++];if(R>=0&&d(p,R)===!1)return!1}return!0}return{refit:f,visit:m}}const{abs:Yt,min:Dr,max:Qn,sqrt:F_}=Math;function Si(n,t,e,i,r,s=!1){const a=3*e,o=3*i,c=3*r,l=t[a]-t[o],u=t[a+1]-t[o+1],h=t[a+2]-t[o+2],f=t[c]-t[o],m=t[c+1]-t[o+1],g=t[c+2]-t[o+2],_=n[a]-n[o]-l,p=n[a+1]-n[o+1]-u,d=n[a+2]-n[o+2]-h,x=n[c]-n[o]-f,M=n[c+1]-n[o+1]-m,S=n[c+2]-n[o+2]-g,P=u*g-h*m,y=h*f-l*g,C=l*m-u*f,A=p*g-d*m+u*S-h*M,E=d*f-_*g+h*x-l*S,v=_*m-p*f+l*M-u*x,b=p*S-d*M,R=d*x-_*S,L=_*M-p*x,T=Qn(Yt(P),Yt(A),Yt(b)),D=Qn(Yt(y),Yt(E),Yt(R)),I=Qn(Yt(C),Yt(v),Yt(L)),z=Qn(T,D,I);function U(H){if(!(H>0&&H<=1.000000001))return 2;const j=l+_*H,$=u+p*H,Q=h+d*H,ht=f+x*H,lt=m+M*H,B=g+S*H,Rt=ht*ht+lt*lt+B*B,Pt=128*Number.EPSILON*Qn(1,Yt(t[a]),Yt(t[a+1]),Yt(t[a+2]),Yt(l),Yt(u),Yt(h),Yt(f),Yt(m),Yt(g),H*Yt(_),H*Yt(p),H*Yt(d),H*Yt(x),H*Yt(M),H*Yt(S));if(Rt<=Pt*Pt)return s||j*j+$*$+Q*Q<=Pt*Pt?Dr(1,H):2;const Lt=(j*ht+$*lt+Q*B)/Rt;return!s&&(Lt<-1e-8||Lt>1.00000001)?2:(j-Lt*ht)**2+($-Lt*lt)**2+(Q-Lt*B)**2<=(Pt*(1+Yt(Lt)))**2?Dr(1,H):2}const V=Qn(Yt(l),Yt(u),Yt(h),Yt(f),Yt(m),Yt(g),Yt(_),Yt(p),Yt(d),Yt(x),Yt(M),Yt(S)),G=64*Number.EPSILON*V*Qn(V,Yt(t[a]),Yt(t[a+1]),Yt(t[a+2]),Yt(n[a]),Yt(n[a+1]),Yt(n[a+2]));if(z===0||!s&&z<=G){let H=function($,Q,ht,lt,B,Rt){const Pt=lt*lt+B*B+Rt*Rt;return Pt?U(-($*lt+Q*B+ht*Rt)/Pt):2};if(s)return 2;const j=Dr(H(l,u,h,_,p,d),H(l-f,u-m,h-g,_-x,p-M,d-S));if(z===0||j<=1)return j}const Z=z===T?b:z===D?R:L,ct=z===T?A:z===D?E:v,J=z===T?P:z===D?y:C;if(Yt(J)>Yt(Z)+Yt(ct)+z*1e-10)return 2;if(Yt(Z)<1e-13*z)return Yt(ct)<1e-13*z?2:U(-J/ct);const X=ct*ct-4*Z*J,q=Yt(X)<=Qn(1e-13*z,8*G)*z;if(X<0&&!q)return 2;const it=-.5*(ct+(ct<0?-1:1)*F_(Qn(0,X))),k=Dr(U(it/Z),U(J/it));return q&&k>1?U(-ct/(2*Z)):k}function du(n,t,e,i,r,s,a){return a?Dr(Si(n,t,e,r,s),Si(n,t,i,r,s),Si(n,t,r,e,i),Si(n,t,s,e,i)):Dr(Si(n,t,e,i,r),Si(n,t,e,r,s),Si(n,t,e,s,i))}const{abs:Vt,min:ss,max:Un,sqrt:os}=Math;function Mi(n,t,e,i,r,s,a,o,c){return n*(r*c-s*o)-t*(i*c-s*a)+e*(i*o-r*a)}function pu(n,t,e,i,r,s,a,o,c,l,u,h,f,m){let g,_;if(Vt(l)>=Vt(u)&&Vt(l)>=Vt(h)){if(l===0)return!1;g=(t*c-e*o)/l,_=(r*e-s*t)/l}else Vt(u)>=Vt(h)?(g=(e*a-n*c)/u,_=(s*n-i*e)/u):(g=(n*o-t*a)/h,_=(i*t-r*n)/h);if(!(_>=-1e-7&&_<=1.0000001))return!1;if(f){if(!(g<=1e-7&&g>=-1.0000001))return!1;m[0]=1+g,m[1]=-g,m[2]=_-1,m[3]=-_}else{if(!(g>=-1e-7&&g+_<=1.0000001))return!1;m[0]=1,m[1]=g+_-1,m[2]=-g,m[3]=-_}return!0}function O_(n){const t=new Int32Array(4),e=new Float64Array(4),i=new Float64Array(4);function r(a,o,c,l,u,h,f,m,g,_,p){t[0]=c,t[1]=l,t[2]=u,t[3]=h;const d=p/os(m*m+g*g+_*_);m*=d,g*=d,_*=d;let x=0,M=0;for(let P=0;P<4;P++){const y=t[P],C=3*y,A=e[P];x+=A*A*o[y],M+=A*(a[C]*m+a[C+1]*g+a[C+2]*_)}if(x<1e-10||M>=f)return!1;let S=0;for(let P=0;P<4;P++)S=Un(S,Vt(e[P])*o[t[P]]);S>4*x&&(x=S/4);for(let P=0;P<4;P++){const y=t[P],C=3*y,A=o[y]*e[P]*(f-M)/x;a[C]+=m*A,a[C+1]+=g*A,a[C+2]+=_*A}return!0}function s(a,o,c,l,u,h,f,m,g,_=!1){s.initial=!1;const p=3*l,d=3*u,x=3*h,M=3*f,S=m?x:d,P=m?d:x,y=m?p:d,C=o[p]-o[S],A=o[p+1]-o[S+1],E=o[p+2]-o[S+2],v=o[P]-o[y],b=o[P+1]-o[y+1],R=o[P+2]-o[y+2],L=o[M]-o[S],T=o[M+1]-o[S+1],D=o[M+2]-o[S+2],I=a[p]-a[S]-C,z=a[p+1]-a[S+1]-A,U=a[p+2]-a[S+2]-E,V=a[P]-a[y]-v,G=a[P+1]-a[y+1]-b,Z=a[P+2]-a[y+2]-R,ct=a[M]-a[S]-L,J=a[M+1]-a[S+1]-T,X=a[M+2]-a[S+2]-D,q=Mi(C,A,E,v,b,R,L,T,D),it=Mi(I,z,U,v,b,R,L,T,D)+Mi(C,A,E,V,G,Z,L,T,D)+Mi(C,A,E,v,b,R,ct,J,X),k=Mi(I,z,U,V,G,Z,L,T,D)+Mi(I,z,U,v,b,R,ct,J,X)+Mi(C,A,E,V,G,Z,ct,J,X),H=Mi(I,z,U,V,G,Z,ct,J,X),j=Un(Vt(C),Vt(A),Vt(E),Vt(v),Vt(b),Vt(R),Vt(L),Vt(T),Vt(D),Vt(I),Vt(z),Vt(U),Vt(V),Vt(G),Vt(Z),Vt(ct),Vt(J),Vt(X),1e-8),$=Un(j,Vt(o[p]),Vt(o[p+1]),Vt(o[p+2]),Vt(a[p]),Vt(a[p+1]),Vt(a[p+2])),Q=Un(1e-17,96*Number.EPSILON*$*j*j);if(Vt(q)>Vt(it)+Vt(k)+Vt(H)+Q)return!1;if((_||n)&&Vt(q)<=Q){const vt=b*D-R*T,yt=R*L-v*D,St=v*T-b*L;if(Vt(q)<=Un(Vt(vt),Vt(yt),Vt(St))*32*Number.EPSILON*$&&(s.initial=pu(C,A,E,v,b,R,L,T,D,vt,yt,St,m,e)),s.initial&&n){const F=n(o,l,u,h,f,vt,yt,St,m),w=Vt(it)>Q?it:Vt(k)>Q?k:H;if(F*w<0){if(_)return 0;if(r(a,c,l,u,h,f,g,vt,yt,St,F))return!0}}}let ht=2;if(Un(Vt(q),Vt(it),Vt(k),Vt(H))<=Q&&(ht=du(a,o,l,u,h,f,m),!(q||it||k||H)&&ht>1))return!1;let lt=1;i[0]=0;const B=k*k-3*H*it;if(H===0){if(k!==0){const vt=-it/(2*k);vt>0&&vt<1&&(i[lt++]=vt)}}else if(B>0){const vt=-k-(k<0?-1:1)*os(B),yt=vt/(3*H),St=it/vt;ss(yt,St)>0&&ss(yt,St)<1&&(i[lt++]=ss(yt,St)),Un(yt,St)>0&&Un(yt,St)<1&&(i[lt++]=Un(yt,St))}i[lt++]=1;let Rt=q;for(let vt=1;vt<lt;vt++){let yt=i[vt-1],St=i[vt];const F=Rt;if(Rt=((H*St+k)*St+it)*St+q,Vt(Rt)<=16*Number.EPSILON*(((Vt(H)*St+Vt(k))*St+Vt(it))*St+Vt(q))&&(Rt=0),F===0)continue;const w=F>0&&Rt>0||F<0&&Rt<0;if(w&&(vt===lt-1||Vt(Rt)>Q||Un(Vt(q),Vt(it),Vt(k),Vt(H))<=Q))continue;let Y=F,W=w?0:Rt;for(let O=0;W!==0&&O<(_?36:25);O++){const tt=(yt+St)*.5,rt=((H*tt+k)*tt+it)*tt+q;if(rt===0){yt=St=tt;break}rt>0==F>0?(yt=tt,Y=rt):(St=tt,W=rt)}const ot=yt+(St-yt)*(Y/(Y-W));if(!(ot>0&&ot<=1))continue;if(ot>=ht)break;const K=C+ot*I,dt=A+ot*z,at=E+ot*U,xt=v+ot*V,gt=b+ot*G,st=R+ot*Z,_t=L+ot*ct,Mt=T+ot*J,Et=D+ot*X;let bt=gt*Et-st*Mt,At=st*_t-xt*Et,Dt=xt*Mt-gt*_t;const Ut=bt*bt+At*At+Dt*Dt;if(!Ut){m&&(ht=ss(ht,du(a,o,l,u,h,f,!0)));continue}if(!(w&&Vt(K*bt+dt*At+at*Dt)>ss(1e-8,32*Number.EPSILON*$)*os(Ut))&&pu(K,dt,at,xt,gt,st,_t,Mt,Et,bt,At,Dt,m,e)&&!(m&&Ut<1e-18*(xt*xt+gt*gt+st*st)*(_t*_t+Mt*Mt+Et*Et)&&Un(Vt(dt*st-at*gt),Vt(at*xt-K*st),Vt(K*gt-dt*xt))>1.000001*os(Ut)+128*Number.EPSILON*$*os(xt*xt+gt*gt+st*st))){if(_)return ot;if(r(a,c,l,u,h,f,g,bt,At,Dt,F<0?-1:1))return!0}}if(ht>1)return!1;if(_)return ht;const Pt=ht*.975;let Lt=!1;for(const vt of[l,u,h,f])if(c[vt])for(let yt=3*vt;yt<3*vt+3;yt++)a[yt]!==o[yt]&&(Lt=!0),a[yt]=o[yt]+(a[yt]-o[yt])*Pt;return Lt}return s}const{min:Tf,max:mu,abs:xa}=Math;function B_(n,t){const e=new Int32Array(t).fill(-1),i=new Int32Array(n.length);for(let r=0;r<n.length;r++){const s=n[r];i[r]=e[s],e[s]=r}return function(s,a,o,c,l,u,h,f,m){let g=0,_=0;const p=1e-9*mu(xa(u),xa(h),xa(f));for(let d=0;d<=+m;d++){const x=d?c:a,M=d?l:o,S=3*x;for(let P=e[x];P!==-1;P=i[P]){const y=P%3,C=n[P+(y===2?-2:1)],A=n[P+(y===0?2:-1)];if(!(m&&C!==M&&A!==M))for(let E=0;E<(m?1:2);E++){const v=3*(E||m&&C===M?A:C),b=((s[v]-s[S])*u+(s[v+1]-s[S+1])*h+(s[v+2]-s[S+2])*f)*(d?-1:1);g=Tf(g,b),_=mu(_,b)}}}return+(_>p)-+(g<-p)}}function z_(n,t,e,i,r){const s=3*e,a=3*i,o=3*r,c=t[a]-t[s],l=t[a+1]-t[s+1],u=t[a+2]-t[s+2],h=t[o]-t[s],f=t[o+1]-t[s+1],m=t[o+2]-t[s+2],g=l*m-u*f,_=u*h-c*m,p=c*f-l*h,d=n[a]-n[s],x=n[a+1]-n[s+1],M=n[a+2]-n[s+2],S=n[o]-n[s],P=n[o+1]-n[s+1],y=n[o+2]-n[s+2],C=g*(l*y-u*P+x*m-M*f)+_*(u*S-c*y+M*h-d*m)+p*(c*P-l*S+d*f-x*h),A=g*(x*y-M*P)+_*(M*S-d*y)+p*(d*P-x*S);return C>0&&A>0?2:Si(n,t,e,i,r,!0)}function k_(n){const t=n.length,e=new Int32Array(t),i=new Float64Array(t),r=new Float64Array(4*t);function s(u){for(;e[u]!==u;)e[u]=e[e[u]],u=e[u];return u}function a(){e.fill(-1)}function o(u){return e[u]<0&&(e[u]=u,i[u]=1),s(u)}function c(u,h,f,m,g){const _=o(u),p=o(h),d=o(f),x=o(m);e[p]=e[d]=e[x]=_,i[_]=Tf(g,i[_],i[p],i[d],i[x])}function l(u,h,f){r.fill(0);for(let m=0;m<t;m++)if(e[m]>=0){const g=s(m)*4,_=3*m;if(n[m]){if(r[g+3]>=0){const p=1/n[m];for(let d=0;d<3;d++)r[g+d]+=(u[_+d]-h[_+d])*p;r[g+3]+=p}}else{for(let p=0;p<3;p++)r[g+p]=u[_+p]-h[_+p];r[g+3]=-1}}for(let m=0;m<t;m++)if(e[m]>=0&&n[m]){const g=s(m),_=4*g,p=3*m,d=f>=5?0:i[g]*.93,x=r[_+3]<0?1:f>=7?0:1/r[_+3];for(let M=0;M<3;M++){const S=u[p+M]-h[p+M];u[p+M]=h[p+M]+d*S+(1-d)*r[_+M]*x}}}return{clear:a,limit:c,apply:l}}const{min:en,max:Te,sqrt:Ma,abs:ro}=Math;function Cc(n,t){if(n[2]!=="seam")return!1;const e=3*n[0],i=3*n[1];return(n[3]??(t?Math.hypot(t[e]-t[i],t[e+1]-t[i+1],t[e+2]-t[i+2]):1/0))<1e-5}function H_(n,t){var e,i,r;if(((e=n.tri)==null?void 0:e.length)!==((i=t.tri)==null?void 0:i.length))return!1;if(!((r=n.tri)!=null&&r.length))return!0;if(n.tri!==t.tri){for(let s=0;s<n.tri.length;s++)if(n.tri[s]!==t.tri[s])return!1}if(n.links.length!==t.links.length)return!1;for(let s=0;s<n.links.length;s++){const a=n.links[s],o=t.links[s];if(!(a[2]!=="seam"&&o[2]!=="seam")&&(Cc(a,n.rest)!==Cc(o,t.rest)||a[0]!==o[0]||a[1]!==o[1]))return!1}return!0}function V_(n,t){const e=n.tri;if(e.length%3)throw new RangeError("Incomplete triangle");const i=[],r=[],s=[],a=new Set,o=Int32Array.from({length:t},(h,f)=>f);function c(h){for(;o[h]!==h;)o[h]=o[o[h]],h=o[h];return h}for(const h of n.links)Cc(h,n.rest)&&(o[c(h[0])]=c(h[1]));for(let h=0;h<t;h++)o[h]=c(h);const l=new Uint8Array(t),u=[];for(let h=0;h<e.length;){const f=h;if(h+5<e.length){let _=0;for(let p=3;p<6;p++)_+=+(e[h+p]===e[h]||e[h+p]===e[h+1]||e[h+p]===e[h+2]);_===2&&(h+=3)}h+=3;const m=r.length,g=s.length;for(let _=f;_<h;_+=3)for(let p=0;p<3;p++){const d=e[_+p],x=e[_+(p+1)%3];if(!(Number.isInteger(d)&&d>=0&&d<t))throw new RangeError("Invalid triangle index");l[d]||(l[d]=1,r.push(d));const M=en(d,x)*t+Te(d,x);a.has(M)||(a.add(M),s.push(d,x)),i.push(d)}u.push(f,h,m,r.length,g,s.length)}for(let h=0;h<t;h++)l[h]||(u.push(e.length,e.length,r.length,r.length+1,s.length,s.length),r.push(h));return{faces:Int32Array.from(i),points:Int32Array.from(r),edges:Int32Array.from(s),tiles:Int32Array.from(u),group:o}}function so(n){let t=new Int32Array(n),e=0;return{clear(){e=0},add(i,r,s,a){if(e+4>t.length){const o=new Int32Array(t.length*2);o.set(t),t=o}t[e++]=i,t[e++]=r,t[e++]=s,t[e++]=a},get size(){return e},get ids(){return t}}}function G_(n,t){const{tiles:e,points:i,edges:r,faces:s,group:a}=V_(n,t),o=new Float64Array(6*t),c=new Float64Array(3*r.length),l=new Float64Array(2*s.length),u=new Float64Array(e.length),h=N_(u,e.length/6),f=[so(4*t),so(16*t)],m=[so(2*t),so(8*t)],g=new Uint8Array(t),_=new Uint8Array(e.length/6),p=o.slice();let d,x,M=!1,S=!1,P=0;function y(E,v){for(let b=e[E+2];b<e[E+3];b++){const R=i[b],L=6*R,T=a[R],D=o[L]-P,I=o[L+1]-P,z=o[L+2]-P,U=o[L+3]+P,V=o[L+4]+P,G=o[L+5]+P;for(let Z=e[v],ct=e[v+1];Z<ct;Z+=3){const J=2*Z;if(U<l[J]||D>l[J+3]||V<l[J+1]||I>l[J+4]||G<l[J+2]||z>l[J+5])continue;const X=s[Z],q=s[Z+1],it=s[Z+2];T===a[X]||T===a[q]||T===a[it]||d.add(R,X,q,it)}}}function C(E,v){if(M&&E<v&&_[v])return;const b=E*6,R=v*6;y(b,R),b!==R&&y(R,b);for(let L=e[b+4];L<e[b+5];L+=2){const T=r[L],D=r[L+1],I=3*L,z=a[T],U=a[D],V=c[I]-P,G=c[I+1]-P,Z=c[I+2]-P,ct=c[I+3]+P,J=c[I+4]+P,X=c[I+5]+P;for(let q=e[R+4],it=b===R?L:e[R+5];q<it;q+=2){const k=3*q;if(c[k]>ct||c[k+3]<V||c[k+1]>J||c[k+4]<G||c[k+2]>X||c[k+5]<Z)continue;const H=r[q],j=r[q+1];z===a[H]||z===a[j]||U===a[H]||U===a[j]||x.add(T,D,H,j)}}}function A(E,v,b){const R=(P-b)*.5;if(M){let T=0;for(;T<E.length;T++){const D=T+T-T%3,I=en(E[T],v[T]),z=Te(E[T],v[T]);if(I<o[D]-R||z>o[D+3]+R||!g[T/3|0]&&(I<p[D]-R||z>p[D+3]+R))break}if(T===E.length)return!1}if(M=!1,S){let T=0;for(let D=0;D<t;D++){const I=D*3,z=I*2;let U=0;for(;U<3&&!(Te(E[I+U],v[I+U])>p[z+U+3]+R||en(E[I+U],v[I+U])<p[z+U]-R);U++);if(g[D]=+(U<3),T+=g[D],T>.21*t)break}if(!T)return!1;M=T<=.21*t}S=!0,M||(P=b+.26);const L=M?m:f;d=L[0],x=L[1],d.clear(),x.clear();for(let T=0;T<E.length;T++){const D=T+T-T%3;o[D]=en(E[T],v[T]),o[D+3]=Te(E[T],v[T])}M||p.set(o);for(let T=0;T<s.length;T+=3){const D=6*s[T],I=6*s[T+1],z=6*s[T+2],U=2*T;for(let V=0;V<3;V++)l[U+V]=en(o[D+V],o[I+V],o[z+V]),l[U+V+3]=Te(o[D+V+3],o[I+V+3],o[z+V+3])}for(let T=0;T<r.length;T+=2){const D=6*r[T],I=6*r[T+1],z=3*T;for(let U=0;U<3;U++)c[z+U]=en(o[D+U],o[I+U]),c[z+U+3]=Te(o[D+3+U],o[I+3+U])}for(let T=0;T<e.length;T+=6){const D=e[T],I=e[T+1];if(M){let z=D===I?g[i[e[T+2]]]:0;for(let U=D;U<I;U++)z|=g[s[U]];_[T/6]=z}for(let z=0;z<3;z++){let U=1/0,V=-1/0;for(let G=D;G<I;G+=3){const Z=2*G+z;U=en(U,l[Z]),V=Te(V,l[Z+3])}if(D===I){const G=6*i[e[T+2]]+z;U=o[G],V=o[G+3]}u[T+z]=U,u[T+3+z]=V}}h.refit();for(let T=0;T<e.length;T+=6)(!M||_[T/6])&&h.visit(u,T,T/6,C,M?_.length:T/6+1,P);return!0}return{update:A,base:f,extra:m,moved:g,get partial(){return M}}}function Af(){return{candidatePairs:0,faceContacts:0,edgeContacts:0,swept:0,refits:0,limited:0,rejected:0}}function gu(n,t){const e=G_(n,t.length),i=O_(B_(n.tri,t.length)),r=Af(),s=[new Uint8Array(t.length),new Uint8Array(t.length)],a=k_(t);let o=s[0];function c(){r.candidatePairs=r.faceContacts=r.edgeContacts=r.swept=r.refits=r.limited=r.rejected=0}let l=0;function u(f,m,g,_,p,d,x,M,S,P){const y=p*3,C=d*3,A=x*3,E=M*3,v=S?y:A;let b=!0;for(let R=0;R<3;R++){const L=S?en(f[y+R],f[C+R],m[y+R],m[C+R]):en(f[y+R],m[y+R]),T=S?Te(f[y+R],f[C+R],m[y+R],m[C+R]):Te(f[y+R],m[y+R]),D=S?en(f[A+R],f[E+R],m[A+R],m[E+R]):en(f[C+R],f[A+R],f[E+R],m[C+R],m[A+R],m[E+R]),I=S?Te(f[A+R],f[E+R],m[A+R],m[E+R]):Te(f[C+R],f[A+R],f[E+R],m[C+R],m[A+R],m[E+R]);if(L>I+_||D>T+_)return;(L>I||D>T)&&(b=!1)}if(P){if(!b)return;const R=i(f,m,t,p,d,x,M,S,_,!0);if(R===!1||!(t[p]||t[d]||t[x]||t[M]))return;a.limit(p,d,x,M,R),l=Te(l,_),r.limited++}else if(b&&i(f,m,t,p,d,x,M,S,_))r.swept++,l=Te(l,_);else{const R=f[C]-f[v],L=f[C+1]-f[v+1],T=f[C+2]-f[v+2],D=f[E]-f[A],I=f[E+1]-f[A+1],z=f[E+2]-f[A+2],U=f[y]-f[A],V=f[y+1]-f[A+1],G=f[y+2]-f[A+2],Z=R*R+L*L+T*T,ct=D*D+I*I+z*z,J=R*D+L*I+T*z,X=U*R+V*L+G*T,q=U*D+V*I+G*z,it=Z*ct-J*J;let k,H,j,$;if(S){if(en(Z,ct)<1e-12)return;let Y=it>1e-12?en(1,Te(0,(J*q-ct*X)/it)):0;const W=en(1,Te(0,(q+Y*J)/ct));Y=en(1,Te(0,(J*W-X)/Z)),k=1-Y,H=Y,j=W-1,$=-W}else if(it<1e-12||(H=(q*J-ct*X)/it,$=(X*J-Z*q)/it,k=1,j=-1-H-$,Te(H,j,$)>1e-6))return;let Q=f[y]*k+f[C]*H+f[A]*j+f[E]*$,ht=f[y+1]*k+f[C+1]*H+f[A+1]*j+f[E+1]*$,lt=f[y+2]*k+f[C+2]*H+f[A+2]*j+f[E+2]*$;const B=Q*Q+ht*ht+lt*lt;if(B>=_*_)return;const Rt=Ma(B);if(Rt<1e-8){Q=m[y]*k+m[C]*H+m[A]*j+m[E]*$,ht=m[y+1]*k+m[C+1]*H+m[A+1]*j+m[E+1]*$,lt=m[y+2]*k+m[C+2]*H+m[A+2]*j+m[E+2]*$;let Y=Ma(Q*Q+ht*ht+lt*lt);if(Y<1e-8&&(Q=L*z-T*I,ht=T*D-R*z,lt=R*I-L*D,Y=Ma(Q*Q+ht*ht+lt*lt),Y<1e-8))return;Q/=Y,ht/=Y,lt/=Y}else Q/=Rt,ht/=Rt,lt/=Rt;const Pt=k*k*t[p]+H*H*t[d]+j*j*t[x]+$*$*t[M];if(Pt<1e-9)return;const Lt=Te(Pt,.25*Te(ro(k)*t[p],ro(H)*t[d],ro(j)*t[x],ro($)*t[M])),vt=(_-Rt)/Lt,yt=vt*k*t[p],St=vt*H*t[d],F=vt*j*t[x],w=vt*$*t[M];f[y]+=Q*yt,f[y+1]+=ht*yt,f[y+2]+=lt*yt,f[C]+=Q*St,f[C+1]+=ht*St,f[C+2]+=lt*St,f[A]+=Q*F,f[A+1]+=ht*F,f[A+2]+=lt*F,f[E]+=Q*w,f[E+1]+=ht*w,f[E+2]+=lt*w,l=Te(l,_-Rt)}o[p]=o[d]=o[x]=o[M]=1,g[p]=g[d]=g[x]=g[M]=1,S?r.edgeContacts++:r.faceContacts++}function h(f,m,g,_,p){let d=0;for(let x=0;x<18;x++){e.update(f,m,_)&&r.refits++;const{base:M,extra:S,moved:P,partial:y}=e;r.candidatePairs=(M[0].size+M[1].size+(y?S[0].size+S[1].size:0))/4;const C=x>=2?x:0,A=s[1-x%2];o=s[x%2],o.fill(0),a.clear(),l=0;for(let b=0;b<2;b++)for(let R=0;R<=+y;R++){const L=(R?S:M)[b],T=L.ids,D=L.size;for(let I=0;I<D;I+=4){const z=T[I],U=T[I+1],V=T[I+2],G=T[I+3];x&&!(A[z]|A[U]|A[V]|A[G])||y&&R!==(P[z]|P[U]|P[V]|P[G])||u(f,m,g,_,z,U,V,G,!!b,C)}}const E=n.tri;let v=!1;for(let b=0;b<E.length;b+=3){const R=E[b],L=E[b+1],T=E[b+2];if(x&&!(A[R]|A[L]|A[T]|o[R]|o[L]|o[T])||!(t[R]||t[L]||t[T]))continue;const D=z_(f,m,R,L,T);D>1||(a.limit(R,L,T,T,D),o[R]=o[L]=o[T]=1,g[R]=g[L]=g[T]=1,r.limited++,v=!0,l=Te(l,_))}if(!l)return d;(C||v)&&a.apply(f,m,x),p&&p(o),d=Te(d,l)}return r.rejected++,f.set(m),!1}return{solve:h,stats:r,reset:c}}const{min:Ei,max:ji,sqrt:wn,exp:Sa,imul:ya,floor:$i}=Math,po=(n,t,e)=>Ei(e,ji(t,n)),W_=981,Ea={stretch:0,shear:1,bend:2,seam:3},wf=[[.036,.49,3.7,545,10,.27,.54],[.112,1.3,12.9,434,8.1,.18,.43],[.057,.69,6.1,471,12,.38,.64],[.083,1.02,8.7,402,9.2,.31,.55],[.165,1.49,15.6,368,8.5,.24,.32],[.195,1.63,12.5,337,10.6,.34,.52],[.041,.73,6.4,490,9.7,.3,.41]];function _u(n,t){if(!Number.isInteger(t)||t<1||n.rest.length!==3*t||n.pins&&n.pins.length!==t||n.regions&&n.regions.length!==t)throw new RangeError("Cloth vertex layout changed. Rebuild the solver.");for(let e=0;e<3*t;e++)if(!Number.isFinite(n.rest[e]))throw new RangeError("Invalid fit coordinate")}function vu(n){return{start:new Uint32Array(n),end:new Uint32Array(n),compliance:new Float32Array(n),lambda:new Float32Array(n),current:new Float32Array(n),goal:new Float32Array(n)}}function Pc(n,t,e){const i=n[t]-n[e],r=n[t+1]-n[e+1],s=n[t+2]-n[e+2];return wn(i*i+r*r+s*s)}function ba(n,t,e,i,r){const{start:s,end:a,current:o,compliance:c,lambda:l}=e,u=r?-1:1,h=r?-1:s.length;for(let f=r?s.length-1:0;f!==h;f+=u){const m=s[f],g=a[f],_=n[g]-n[m],p=n[g+1]-n[m+1],d=n[g+2]-n[m+2],x=wn(_*_+p*p+d*d);if(x<1e-7)continue;const M=t[m/3],S=t[g/3],P=c[f]*i,y=(x-o[f]-P*l[f])/(M+S+P);l[f]+=y;const C=M*y/x,A=S*y/x;n[m]+=C*_,n[m+1]+=C*p,n[m+2]+=C*d,n[g]-=A*_,n[g+1]-=A*p,n[g+2]-=A*d}}function X_(n){const t=1<<Math.ceil(Math.log2(ji(128,4*n))),e=t-1,i=new Int32Array(t),r=new Int32Array(n),s=(a,o,c)=>(ya(a,73856093)^ya(o,19349663)^ya(c,83492791))&e;return function(o,c,l,u,h){i.fill(-1);const f=.5/h,m=h*h;for(let g=0,_=0;g<n;g++,_+=3){const p=o[_],d=o[_+1],x=o[_+2],M=l[g],S=$i(p*f-.5),P=$i(d*f-.5),y=$i(x*f-.5);for(let A=0;A<8;A++){const E=s(S+(A&1),P+(A>>1&1),y+(A>>2));for(let v=i[E];v!==-1;v=r[v]){if(l[v]===M)continue;const b=3*v,R=c[g]+c[v];if(R<1e-7)continue;let L=o[b]-o[_],T=o[b+1]-o[_+1],D=o[b+2]-o[_+2];const I=L*L+T*T+D*D;if(I>=m)continue;const z=u[b]-u[_],U=u[b+1]-u[_+1],V=u[b+2]-u[_+2],G=z*z+U*U+V*V;if(G<=m*4)continue;let Z=wn(I);Z<1e-5&&(L=z,T=U,D=V,Z=wn(G));const ct=.86*(h-wn(I))/(R*Z),J=c[g]*ct,X=c[v]*ct;o[_]-=J*L,o[_+1]-=J*T,o[_+2]-=J*D,o[b]+=X*L,o[b+1]+=X*T,o[b+2]+=X*D}}const C=s($i(o[_]*f),$i(o[_+1]*f),$i(o[_+2]*f));r[g]=i[C],i[C]=g}}}function Rf(n,t,e,i,r,s){const a=e.length/3,[o,c,l]=wf[Ts(t.mat)],u=[o*r,c*r,l*r*s.compliance,.0018],h=D_(n,t),f={};for(let m=0;m<n.links.length;m++){const g=n.links[m],_=g[0],p=g[1],d=Ea[g[2]];if(!(_>=0&&_<a&&p>=0&&p<a&&Number.isInteger(_)&&Number.isInteger(p)&&Number.isInteger(d)))throw new RangeError("Invalid cloth link");const x=_*3,M=p*3;let S=g[3]??Pc(e,x,M);if(!Number.isFinite(S)||S<0)throw new RangeError("Invalid rest length");let P=u[d];if(h&&g[3]==null&&d!==Ea.seam&&S>1e-5&&h(_,p,f))S=U_(f,g[2],S,t.mat,s.grain),P*=f.compliance;else if(d===Ea.bend&&s.grain!==1&&S>1e-5){const y=Ei(1,((e[x+1]-e[M+1])/S)**2);P*=s.grain**(.5-y)}i.goal[m]=S,i.compliance[m]=P}}const Cf=n=>JSON.stringify([n.kind,n.mat,n.weight,n.dims]);function H1(n,t){const{links:e,rest:i}=n,r={links:e,rest:i,key:Cf(t),goal:new Float32Array(e.length),compliance:new Float32Array(e.length)},s=po(Number(t.weight)||360,125,600)/360,a=i instanceof Float32Array?i:new Float32Array(i);return Rf(n,t,a,r,s,Xr(t)),r}function V1(n,t,e={}){var it;const i=n.rest.length/3;_u(n,i);const r=new Float32Array(n.rest),s=new Float32Array(3*i),a=new Float32Array(3*i),o=new Float32Array(3*i),c=r.slice(),l=r.slice(),u=new Float32Array(i),h=new Float32Array(i),f=new Int8Array(i),m=new Uint8Array(i),g=X_(i),_=r.slice(),p=Af();let d=(it=n.tri)!=null&&it.length?gu(n,u):null,x=vu(n.links.length),M=!1;const S=c.slice();let P=x.current.slice(),y=0,C=0,A=0,E=0,v=!1,b=-1,R=[],L=[0,0,0];function T(k,H){var yt,St;const j=wf[Ts(e.mat)],$=po(Number(e.weight)||360,125,600)/360,[,,,Q,ht,lt,B]=j,Rt=Xr(e);A=B+.14*($-1)+Rt.skin,y=ht/wn($),C=lt,E=Q/wn($),l.set(k.rest),M=!1;for(let F=0;F<i;F++){const w=po(((yt=k.pins)==null?void 0:yt[F])||0,0,1);u[F]=1-w,h[F]=3100*w/ji(1e-4,1-w),f[F]=((St=k.regions)==null?void 0:St[F])??0,f[F]!==f[0]&&(M=!0)}const Pt=x.start.length!==k.links.length;Pt&&(x=vu(k.links.length),P=x.current.slice());const Lt=k.fitMetric,vt=Lt&&Lt.rest===k.rest&&Lt.links===k.links&&Lt.key===Cf(e);if(vt?(x.goal.set(Lt.goal),x.compliance.set(Lt.compliance)):Rf(k,e,l,x,$,Rt),H||!vt||Pt||n.links!==k.links)for(let F=0;F<k.links.length;F++){const w=k.links[F],Y=3*w[0],W=3*w[1];H?x.current[F]=x.goal[F]:(Pt||x.start[F]!==Y||x.end[F]!==W)&&(x.current[F]=Pc(c,Y,W)),x.start[F]=Y,x.end[F]=W}v=!H}function D(k,H=t,j=e){var Q;_u(k,i);let $=0;for(const ht of["chest","waist","hip"]){const lt=(H==null?void 0:H[ht])-(t==null?void 0:t[ht]);Number.isFinite(lt)&&($=ji($,Math.abs(lt)))}if(t=H,e=j,T(k,!1),H_(n,k)||(d=(Q=k.tri)!=null&&Q.length?gu(k,u):null),n=k,$>3){const ht=Ei(.65,3/$);for(let lt=0;lt<r.length;lt++)r[lt]=l[lt]+(r[lt]-c[lt])*ht,s[lt]*=ht;c.set(l),x.current.set(x.goal),v=!1,Z(),d&&(d.reset(),d.solve(r,l,m,A*.3,Z)===!1&&(s.fill(0),Z()))}b>=0&&(R=I(b))}function I(k){const H=[];for(let j=0;j<i;j++){if(!u[j]||f[j]!==f[k])continue;const $=Pc(l,3*j,3*k)/10;$<1&&H.push(3*j,u[j]*(1-$*$)**2)}return H}function z(k,H){if(H==null){b=-1,R=[];return}if(!(Number.isInteger(k)&&k>=0&&k<i))throw new RangeError("Invalid grab point");!Number.isFinite(H[0])||!Number.isFinite(H[1])||!Number.isFinite(H[2])||(k!==b&&(R=I(k)),b=k,L[0]=H[0],L[1]=H[1],L[2]=H[2])}function U(k){const H=3*b;let j=L[0]-c[H],$=L[1]-c[H+1],Q=L[2]-c[H+2];const ht=Ei(1,15/(wn(j*j+$*$+Q*Q)||1));j=c[H]+ht*j-r[H],$=c[H+1]+ht*$-r[H+1],Q=c[H+2]+ht*Q-r[H+2];const lt=Ei(1-Sa(-47*k),130*k/(wn(j*j+$*$+Q*Q)||1));for(let B=0;B<R.length;B+=2){const Rt=R[B],Pt=R[B+1]*lt;r[Rt]+=Pt*j,r[Rt+1]+=Pt*$,r[Rt+2]+=Pt*Q}}const V=new Float32Array(3);function G(k,H,j,$,Q){return V[0]=k,V[1]=H,V[2]=j,t.project(V,0,$,Q)}function Z(k){if(t!=null&&t.project)for(let H=0,j=0;H<i;H++,j+=3){if(k&&!k[H])continue;const $=r[j],Q=r[j+1],ht=r[j+2],lt=f[H],B=t.shoulder?po((Q+11)*.25,0,1):0;if(!B){t.project(r,j,lt,A)&&(m[H]=1);continue}const Rt=B*(lt===2?.9:.74),Pt=A+B*(lt===2?.83:.75);r[j+1]=Q-Rt;const Lt=t.project(r,j,lt,Pt);if(r[j+1]=Q,!Lt||(m[H]=1,Q>3))continue;const vt=r[j]-$,yt=r[j+2]-ht,St=Q-Rt;let F=0,w=Ei(3.5-St,wn(vt*vt+yt*yt)),Y=vt*vt+yt*yt,W=r[j],ot=Q,K=r[j+2];const dt=.61803398875;let at=w*(1-dt),xt=w*dt;G($,St+at,ht,lt,Pt);let gt=(V[0]-$)**2+at*at+(V[2]-ht)**2;gt<Y&&(Y=gt,W=V[0],ot=Q+at,K=V[2]),G($,St+xt,ht,lt,Pt);let st=(V[0]-$)**2+xt*xt+(V[2]-ht)**2;st<Y&&(Y=st,W=V[0],ot=Q+xt,K=V[2]);for(let _t=0;_t<22&&w-F>14e-5;_t++){const Mt=gt<st;Mt?(w=xt,xt=at,st=gt,at=w-dt*(w-F)):(F=at,at=xt,gt=st,xt=F+dt*(w-F));const Et=Mt?at:xt;G($,St+Et,ht,lt,Pt);const bt=(V[0]-$)**2+Et*Et+(V[2]-ht)**2;bt<Y&&(Y=bt,W=V[0],ot=Q+Et,K=V[2]),Mt?gt=bt:st=bt}r[j]=W,r[j+1]=ot,r[j+2]=K}}function ct(k){const H=1-Sa(-26*k);let j=0;for(let $=0,Q=0;$<i;$++,Q+=3){const ht=l[Q]-c[Q],lt=l[Q+1]-c[Q+1],B=l[Q+2]-c[Q+2],Rt=ht*ht+lt*lt+B*B;j=ji(j,Rt);const Pt=1-.31*u[$]/(1+Rt/80),Lt=Rt<1e-7?1:H;r[Q]+=Pt*Lt*ht,r[Q+1]+=Pt*Lt*lt,r[Q+2]+=Pt*Lt*B,c[Q]+=Lt*ht,c[Q+1]+=Lt*lt,c[Q+2]+=Lt*B}for(let $=0;$<x.current.length;$++){const Q=x.goal[$]-x.current[$];j=ji(j,Q*Q),x.current[$]+=Q*H}j<1e-6&&(c.set(l),x.current.set(x.goal),v=!1)}function J(k,H=!1){d&&_.set(r);const j=v&&d;j&&(S.set(c),P.set(x.current)),v&&ct(k),o.set(r);const $=k*k,Q=Sa(-y*k),ht=1/(3600*$);for(let lt=0,B=0;lt<i;lt++,B+=3){if(!u[lt]){r[B]=c[B],r[B+1]=c[B+1],r[B+2]=c[B+2];continue}const Rt=1/(1+$*(h[lt]+E)),Pt=1/(1+$*(h[lt]+.38*E));r[B]=c[B]+(r[B]-c[B]+s[B]*k*Q)*Pt,r[B+1]=c[B+1]+(r[B+1]-c[B+1]+s[B+1]*k*Q-W_*$)*Rt,r[B+2]=c[B+2]+(r[B+2]-c[B+2]+s[B+2]*k*Q)*Pt}if(m.fill(0),x.lambda.fill(0),b>=0&&U(k),ba(r,u,x,ht,!1),ba(r,u,x,ht,!0),Z(),M&&g(r,u,f,c,2*A),ba(r,u,x,ht,!1),Z(),d&&d.solve(r,_,m,A*.3,Z)===!1){if(j&&(c.set(S),x.current.set(P),v=!0),!H)J(k*.5,!0),J(k*.5,!0);else for(let lt=0;lt<s.length;lt++)m[lt/3|0]&&(s[lt]*=.25);return}for(let lt=0,B=0;lt<i;lt++,B+=3){const Rt=r[B]-o[B],Pt=r[B+1]-o[B+1],Lt=r[B+2]-o[B+2],vt=wn(Rt*Rt+Pt*Pt+Lt*Lt),yt=u[lt]?(m[lt]?1-C:1)*Ei(1/k,175/(vt||1)):0;s[B]=Rt*yt,s[B+1]=Pt*yt,s[B+2]=Lt*yt}}let X=.5;function q(k=1/60){if(!Number.isFinite(k)||k<=0)return 0;d==null||d.reset(),X+=Ei(2,k*60);const H=$i(X);if(X-=H,!H)return 0;a.set(r);for(let $=0;$<H;$++)J(1/60);let j=0;for(let $=0;$<r.length;$+=3){const Q=r[$]-a[$],ht=r[$+1]-a[$+1],lt=r[$+2]-a[$+2];j=ji(j,Q*Q+ht*ht+lt*lt)}return wn(j)}return T(n,!0),Z(),{positions:r,step:q,retarget:D,grab:z,get contactStats(){return(d==null?void 0:d.stats)??p}}}const{ceil:q_,cos:xu,floor:Y_,hypot:Pf,max:si,min:Ar,PI:Ta,sin:Er}=Math,Ye=10,Qi=.38,wr=65,Mu=[22,20],br=[[.55,-.08,.48],[.55,.08,.51],[.5,.145,1.32],[.39,.145,.85],[.35,.095,.47],[.34,.015,.13],[.23,.015,.045]],Aa=[[0,.31,.48],[.06,.335,1.3],[.17,.33,.75],[.24,.31,.42],[.32,.336,.9],[1.37,.328,.62],[1.45,.326,1.33],[1.5,.275,.48],[1.5,.03,.28]];function $_(n,t,e,i,r){if(n.visible===!1)return;const s=n.geometry||n,a=s.attributes.position.array,o=s.index.array,c=Ar(...t),l=si(...t);for(let u=0;u<o.length;u+=3){const h=o[u]*3,f=o[u+1]*3,m=o[u+2]*3,g=r*a[h],_=r*a[f],p=r*a[m],d=Ar(g,_,p),x=si(g,_,p);if(d>l||x<c)continue;const M=a[h+1],S=a[f+1],P=a[m+1],y=si(1,q_((e-si(M,S,P))/Qi)),C=Ar(wr-1,Y_((e-Ar(M,S,P))/Qi));if(y>C)continue;const A=_-g,E=S-M,v=p-g,b=P-M,R=A*b-E*v;if(Math.abs(R)<1e-7)continue;const L=a[f+2]-a[h+2],T=a[m+2]-a[h+2],D=Ar(.85,.39*Pf(1,(b*L-E*T)/R,(A*T-v*L)/R));for(let I=y;I<=C;I++){if(t[I]<d||t[I]>x)continue;const z=t[I]-g,U=e-I*Qi-M,V=(z*b-U*v)/R,G=(U*A-z*E)/R;if(V<-1e-4||G<-1e-4||V+G>1.0001)continue;const Z=r*((1-V-G)*a[h+2]+V*a[f+2]+G*a[m+2]);i[I]=si(i[I],Z+D)}}}function K_(n,t,e=!1){const i=new Vn,r=[],s=44,a=br.length+s+Aa.length,o=2*a*Ye,c=new Float32Array(o*3),l=new Float32Array(o*3),u=new Ce(c,3).setUsage(Vc),h=new Ce(l,3);for(let T=0;T<2;T++)for(let D=0;D<a-1;D++)if(D!==br.length-1)for(let I=0;I<Ye;I++){const z=(T*a+D)*Ye,U=z+I,V=z+(I+1)%Ye;r.push(U,V,U+Ye,U+Ye,V,V+Ye)}i.setAttribute("position",u),i.setAttribute("color",h),i.setIndex(new Ds(r,1));const f=new Rn(i,new ms({side:xn,vertexColors:!0,roughness:.65}));f.name="Hood drawcords",f.castShadow=f.receiveShadow=!0,f.frustumCulled=!1;function m(T){const D=new ae(7895162),I=T.clone().multiplyScalar(T.g>.45?.82:1.7);for(let z=0;z<2;z++)for(let U=0;U<a;U++){const V=U<br.length?br[U]:Aa[U-br.length-s],G=V?D:I;for(let Z=0;Z<Ye;Z++){const ct=V?V[2]:.95+.14*Er(Z*Ta*4/Ye-U*2.1);h.setXYZ((z*a+U)*Ye+Z,G.r*ct,G.g*ct,G.b*ct)}}h.needsUpdate=!0}const g=new mt,_=new mt,p=new mt,d=new mt,x=new mt,M=new mt,S=new mt,P=Array.from({length:Ye},(T,D)=>xu(2*Ta*D/Ye)),y=Array.from({length:Ye},(T,D)=>Er(2*Ta*D/Ye)),C=new Float32Array(wr),A=C.slice(),E=C.slice(),v=C.slice(),b=Array.from({length:s+1},()=>new mt);function R(T,D,I,z){x.set(1,0,0).addScaledVector(I,-I.x).normalize(),M.crossVectors(I,x);for(let U=0;U<Ye;U++){const V=(T*Ye+U)*3,G=P[U]*z,Z=y[U]*z;c[V]=D.x+G*x.x+Z*M.x,c[V+1]=D.y+G*x.y+Z*M.y,c[V+2]=D.z+G*x.z+Z*M.z}}function L(){const T=n[1][0].attributes.position.getX(n[1][1])>=n[0][0].attributes.position.getX(n[0][1])?1:-1;for(let D=0;D<2;D++){const[I,z]=n[D],U=D?1:-1;g.fromBufferAttribute(I.attributes.position,z),_.fromBufferAttribute(I.attributes.normal,z),_.z*T<0&&_.negate(),_.z=T*si(.41,T*_.z),_.normalize();let V=D*a;for(const[k,H]of br)S.copy(g).addScaledVector(_,H),R(V++,S,_,k);const G=e?1.78:.13;d.set(0,-1,-T*G).normalize();const Z=si(-1,Ar(1,d.dot(_))),ct=Math.acos(Z),J=.71;d.addScaledVector(_,-Z).normalize(),b[0].copy(g);for(let k=1;k<=5;k++){const H=ct*(k-1)/4;b[k].copy(g).addScaledVector(_,.38+J*Er(H)).addScaledVector(d,J*(1-xu(H)))}S.copy(b[5]);const X=T*S.x,q=S.y,it=T*S.z;for(let k=0;k<wr;k++){const H=k*Qi/Mu[D];C[k]=X+U*H*((e?2.25:1.35)+.64*Er(H*4.8+U*.54))+.38*Er(3.1*H),E[k]=it-G*k*Qi}for(const k of t)$_(k,C,q,E,T);A.set(E);for(let k=0;k<13;k++)for(let H=1;H<wr-1;H++)A[H]=si(E[H],.5*(A[H-1]+A[H+1]));v[0]=.38+8*J*Er(ct/8);for(let k=1;k<wr;k++)v[k]=v[k-1]+Pf(C[k]-C[k-1],Qi,A[k]-A[k-1]);for(let k=6,H=1;k<=s;k++){const j=v[0]+(Mu[D]-1.5-v[0])*(k-5)/(s-5);for(;H<wr-1&&v[H]<j;)H++;const $=(j-v[H-1])/(v[H]-v[H-1]);b[k].set(T*(C[H-1]+$*(C[H]-C[H-1])),q-Qi*(H-1+$),T*(A[H-1]+$*(A[H]-A[H-1])))}p.copy(b[s]);for(let k=0;k<s;k++)d.subVectors(b[k+1],b[si(0,k-1)]).normalize(),R(V++,b[k],d,.3);d.subVectors(p,b[s-2]).normalize();for(const[k,H]of Aa)S.copy(p).addScaledVector(d,k),R(V++,S,d,H)}u.needsUpdate=!0,i.computeVertexNormals()}return{mesh:f,update:L,style:m}}const{min:_n,max:Nn,sin:wa,cos:Su,PI:oo,floor:Z_,sqrt:Ra,abs:Ca}=Math;function j_(){const i=new Float32Array(1395),r=new Uint8Array(1395),s=new Int32Array(3*1395).fill(-1),a=v=>Math.exp(-v*v),o=[],c=[];let l=1395;function u(v,b,R){s[R]=l++,o.push(v),c.push(b)}for(let v=0;v<31;v++)for(let b=0;b<45;b++){const R=v*45+b;b+1<45&&u(R,R+1,R*3),v+1<31&&u(R,R+45,R*3+1),b+1<45&&v+1<31&&u(R+1,R+45,R*3+2)}const h=new Float32Array(l-1395),f=new Float32Array(1395*2),m=new Float32Array(1395),g=new Float32Array(l*3),_=new Float32Array(l*3),p=new Float32Array(l),d=[],x=[];for(let v=0;v<1395;v++)f[2*v]=v%45/2-11,f[2*v+1]=10+Z_(v/45)/2;function M(v,b,R,L,T,D){const I=r[v],z=r[b],U=r[R];if(I+z+U===3){x.push(v,b,R);return}!I&&!z&&!U||(d.length=0,I&&d.push(v),I!==z&&d.push(s[L]),z&&d.push(b),z!==U&&d.push(s[T]),U&&d.push(R),U!==I&&d.push(s[D]),x.push(d[0],d[1],d[2]),d.length===4&&x.push(d[0],d[2],d[3]))}let S,P,y,C;function A(v,b,R=35,L=!1){if(v===S&&b===P&&R===y&&L===C)return!1;S=v,P=b,y=R,C=L,x.length=0;for(let T=0;T<1395;T++){const D=f[2*T+1],I=f[2*T],z=Nn(0,_n(1,1-(24.94-D)/b)),U=_n(1,z/.69),V=v*(.58+.42*U*(.42+.58*U)),G=_n(D-(24.94-b),24.94-D,V-Ca(I));_[3*T]=I*R/(2*v),_[3*T+1]=z*R*.57,p[T]=Nn(0,_n(_n(z,1-z)*R*.57,(V-Ca(I))*R/(2*v))),i[T]=G,r[T]=+(G>0);const Z=I/V;m[T]=.33+wa(oo*z)*(.53+.096*Su(Z*oo)+.1*Su(Z*7));const ct=.79+.21*_n(1,Nn(0,G/.38));if(!L){g.fill(ct,3*T,3*T+3);continue}const J=Nn(0,(V-Ca(I))*R/(2*v)),X=wa(oo*U),q=a((J-.66)/.91)*X,it=a((J-2.1)/1.18)*X,k=a((z-.65+.047*J-.023*Z)/.084)*a((J-2)/3.6),H=wa(oo*z)*(.45+.21*_n(1,J/5));m[T]=Nn(.31,.33+H+.41*q-.21*it+.17*k);const j=a(J/1.8)*(a((z-.69)/.046)+a(z/.052));g.fill(.62+.39*_n(1,Nn(0,G/.49))+.15*q-.16*it-.18*j,3*T,3*T+3)}for(let T=0;T<o.length;T++){const D=o[T],I=c[T],z=i[D],U=i[I];h[T]=r[D]===r[I]?.5:Nn(.003,_n(.997,z/(z-U)));for(let V=0;V<2;V++)_[(1395+T)*3+V]=_[3*D+V]*(1-h[T])+_[3*I+V]*h[T];g.fill(L?.62:.79,(1395+T)*3,(1395+T+1)*3)}for(let T=0;T+1<31;T++)for(let D=0;D+1<45;D++){const I=T*45+D,z=I+1,U=I+45;M(I,U,z,3*I+1,3*I+2,3*I),M(z,U,U+1,3*I+2,3*U,3*z+1)}return!0}function E(v,b){for(let R=0;R<1395;R++)b(v,3*R,f[R*2+1],f[R*2],m[R]);for(let R=0;R<h.length;R++){const L=3*o[R],T=3*c[R],D=3*(1395+R),I=h[R];v[D]=v[L]+I*(v[T]-v[L]),v[D+1]=v[L+1]+I*(v[T+1]-v[L+1]),v[D+2]=v[L+2]+I*(v[T+2]-v[L+2])}}return{ids:x,count:l,colors:g,render:E,resize:A,flat:_,sewing:p}}function J_(){const n=[],t=[],e=new Map;function i(s,a){const o=[];for(let c=0;c<s.length;c++){const[l,u]=s[c],[h,f]=s[(c+1)%s.length],m=a(l,u),g=a(h,f);m>=0&&o.push([l,u]),m*g<0&&o.push([l+(h-l)*m/(m-g),u+(f-u)*m/(m-g)])}return o}for(let s=0;s<3;s++){const a=7.9+.4*s;for(let o=7;o<=8;o++)for(let c=2;c<=3;c++)for(const l of[1,-1]){let u=[[2.68,a],[2.68,a+.24],[3.75-s*.33,a+.24],[4-s*.33,a]];for(const f of[m=>m-c,m=>c+1-m,(m,g)=>g-o,(m,g)=>o+1-g,(m,g)=>l*(o+c+1-g-m)])u=i(u,f);if(u.length<3)continue;const h=u.map(([f,m])=>{const g=Math.round(f*1e6)+"/"+Math.round(m*1e6);return e.has(g)||(e.set(g,n.length/2),n.push(f,m)),e.get(g)});for(let f=2;f<u.length;f++){const m=h[0],g=h[f-1],_=h[f];m!==g&&m!==_&&g!==_&&t.push(m,g,_)}}}function r(s,a){for(let o=0;o<n.length;o+=2)a(s,3*o/2,n[o+1],n[o],.11)}return{ids:t,count:n.length/2,render:r}}function Q_({torso:n,tri:t}){var f,m,g;const e=new Uint8Array(n.length*48);for(let _=7;_<=25;_++)for(let p=-11;p<=11;p++){const d=n[_][(p+48)%48];d>=0&&(e[d]=1)}const i=[],r=Array.from(e,()=>[]);for(let _=0;_<t.length;_+=3){const p=t[_],d=t[_+1],x=t[_+2];if(!e[p]&&!e[d]&&!e[x])continue;const M=i.length;i.push(3*p,3*d,3*x),(f=r[p])==null||f.push(M),(m=r[d])==null||m.push(M),(g=r[x])==null||g.push(M)}const s=r.map((_,p)=>e[p]?{id:p*3,ring:_}:null).filter(Boolean),a=new Float32Array(i.length),o=new Float32Array(i.length),c=new Float32Array(e.length*3),l=new Float32Array(e.length*3),u=l.slice();function h(_,p){for(const{id:d,ring:x}of s){let M=_[d];for(const S of x)for(let P=S;P<S+3;P++)e[i[P]/3]&&(M=_n(M,_[i[P]]*1.6+.02));p[d]=M}}return function(p,d){for(let x=0;x<i.length;x+=3){const M=i[x],S=i[x+1],P=i[x+2],y=p[S]-p[M],C=p[S+1]-p[M+1],A=p[S+2]-p[M+2],E=p[P]-p[M],v=p[P+1]-p[M+1],b=p[P+2]-p[M+2],R=C*b-A*v,L=A*E-y*b,T=y*v-C*E,D=Ra(R*R+L*L+T*T),I=1/Nn(1e-12,D);a[x]=R*I,a[x+1]=L*I,a[x+2]=T*I,o[x]=D/Ra(Nn(1e-12,y*y+C*C+A*A,E*E+v*v+b*b,(y-E)**2+(C-v)**2+(A-b)**2))}for(const{id:x,ring:M}of s){let E=function(v,b,R){const L=1/Nn(1e-12,Ra(v*v+b*b+R*R));v*=L,b*=L,R*=L;let T=1;for(let D=0;D<M.length;D++){const I=M[D];if(T=_n(T,a[I]*v+a[I+1]*b+a[I+2]*R),T<=C)return}S=v,P=b,y=R,C=T},S=0,P=0,y=0,C=-1/0,A=1/0;for(const v of M)A=_n(A,o[v]);if(E(d[x],d[x+1],d[x+2]),C<.42)for(let v=0;v<M.length;v++){const b=M[v],R=a[b],L=a[b+1],T=a[b+2];for(let D=0;D<v;D++){const I=M[D],z=a[I],U=a[I+1],V=a[I+2];E(R+z,L+U,T+V);for(let G=0;G<D;G++){const Z=M[G],ct=a[Z]-R,J=a[Z+1]-L,X=a[Z+2]-T,q=(U-L)*X-(V-T)*J,it=(V-T)*ct-(z-R)*X,k=(z-R)*J-(U-L)*ct,H=q*R+it*L+k*T<0?-1:1;E(q*H,it*H,k*H)}}}c[x]=S,c[x+1]=P,c[x+2]=y,l[x]=C<.015?0:_n(1,.65*A*C*Nn(.12,C))}h(l,u),h(u,l);for(const{id:x}of s){const M=l[x];c[x]*=M,c[x+1]*=M,c[x+2]*=M}return c}}const{abs:ys,min:_s,max:bi,sqrt:Pa,cos:Ro,sin:tr,PI:Es,exp:t1}=Math,ie=n=>t1(-n*n),Se=n=>(n=bi(0,_s(1,n)),n*n*(3-2*n)),Kt=n=>.54*ie(n+1.24)-ie(n);function e1(n,t,e,i){const r=n==="tee",s=n==="sweater",a=t*Es/24,o=tr(a),c=Ro(a),l=Math.asin(o)*24/Es,u=ys(l),h=Kt((e-15.6+.93*u+.16*l*c-.05*(u-5)**2)/1.12)*ie((u-5.8)/2.42),f=Kt((e-19.2+.92*u-.88*o)/1.16)*ie((u-6.7)/3),{spacing:m,skew:g}=i,_=(.32+g)*tr(.31*e+c)+.44*c,p=Kt((l-3.44-_-.103*(e-17))/(.86*m))*ie((e-20.5)/7.4)+.91*Kt((l+4.65+.17*(e-19)-.74*c)/(1.04*m))*ie((e-19.6)/6.8),d=r?.65*Kt((l+1.1-.24*(e-21))/.85)*ie((e-25)/5):Kt((e-23.7+.3*l+.053*l*l-.67*c)/(s?1.08:1.38))*ie((l-2.6)/4.8)+.87*Kt((e-23.8-.17*l-.66*c)/.96)*ie((l+5.7)/3.7),x=r?.36*Kt((l-1.03+.14*(e-18)+.3*c)/.77)*ie((e-20.3)/5.7):.4*Kt((e-21.6-.38*l+.09*l*l+g*c)/(.86*m))*ie((l+2)/3.35),M=.27*Kt((e-10.35+.6*u-.77*o)/(m*.92))*ie((u-4.7)/2.2),S=Kt((e-19.6+1.26*c+.64*o)/1.34)*ie((u-9)/3),P=i.terry&&i.terry*(.49*Kt((e-18.7+1.04*u-.047*(u-5)**2+.81*o)*1.23)*ie((u-5.6)/2.58)+.59*Kt((u-6.8+.164*(e-17)+.7*o+.4*c)/(.78*m))*ie((e-18.1)/5.5)+.42*Kt((l+2.38+.22*(e-16)-.19*c)/(.8*m))*ie((e-16)/3.65)+.58*Kt((e-23.4+.29*l+.021*l*l+.57*c)/(.91*m))*ie((l+4.65)/3.67)+.56*Kt((u-6.75-.34*(e-23)+.47*o)/.64)*ie((e-23)/2.65)+.73*Kt((e-23.8-.6*o+.37*l+.054*l*l-.27*c)/.78)*ie((l+6.8)/2.5)+.79*Kt((e-24.7+.83*o+.03*(l-5)**2-.41*c)/.69)*ie((l-6)/2.6)+.61*Kt((e-19.1-.52*l-.63*o+.53*c)/.74)*ie((l-6.65)/2.2)+.31*Kt((l-.98-.195*e-.011*(e-15)**2+.41*c)/.96)*ie((e-12.4)/4.82)+.31*Kt((e-16.2-.73*l-.018*l*l+.35*c)/.79)*ie((l+4.22)/3.2)+.45*Kt((e-24.3-.08*l+.39*c+.24*tr(.71*l))/.72)*ie((l-3.8)/4.2));return Se((e-5)/3)*Se(((r?29:26)-e)/2.6)*((M+(.38+.078*o)*h+(.39-.098*o)*f+(r?.7:.64)*p+.62*d+x+P)*Se((12-u)/4.8)+.35*S)}function n1(n,t,e,i,r){const s=(t-5)*Es/16,a=Ro(s),o=-tr(s);if(n==="tee"){const g=Kt((e-4.65+2.64*a+.36*i+.4*o)/1.12),_=Kt((a-.41+.079*e+.13*i)/.28)*ie((e-5.3)/3.5);return(.29*g+.21*_)*o*o*Se(e/3)*Se((9-e)/2.5)}const c=r.spacing,l=Kt((e-9.85+1.84*a-.52*o+.48*i)/(1.01*c))+.69*Kt((e-11.9-.92*a+.55*o+.27*i)/(.93*c)),u=Kt((e-15.42-1.15*a+.61*o-.49*i)/(.93*c)),h=Kt((e-13.6+1.49*a-.38*i)/(.87*c))*ie((a-.16)/.8),f=Kt((a+.15-.074*e+.11*i)/.39)*ie((e-5.8)/3.5),m=r.terry&&r.terry*(.44*Kt((e-10.4+1.35*a-.25*o+.6*i)/(.76*c))*Se((o+.51)/1.39)+.46*Kt((a+.24-.046*e+.15*i)/.23)*ie((e-5.1)/3.2)*o*o+.39*Kt((e-4.6+1.1*a-.37*i+.82*o)/.73)*Se((.67-a)/1.31)+.47*Kt((a-.27+.16*i+.06*(e-6))/.19)*ie((e-5)/2.6)*o*o+.57*Kt((e-7.7+.25*i+(2.4+.92*i)*a+.8*o)/.82)*ie((a+.32)/.54)*o*o+.74*Kt((e-13.7-(1.73-.35*i)*a+.36*o+.74*i)/(.72*c))*Se((.95-a)/1.03)+.47*Kt((e-15+1.47*a+.3*o-.54*i)/.74)*Se((a+.4)/.67)*o*o+.85*Kt((e-16.8+2.08*a+.67*o-.42*i)/(.67*c))*Se((a+.7)/.97)+.61*Kt((a-.34+.11*(e-16)-.11*i)/.21)*ie((e-16.6)/1.42)*o*o+.87*Kt((a+.43-.09*(e-15)+.08*i)/.22)*ie((e-16.6)/1.8)*o*o);return Se((e-1)/3)*Se((18-e)/1.9)*((.31+.15*o)*l+.51*u+.24*h+.32*f*o*o+m)}function i1(n,t){const e=n*Es/24,i=Ro(e),r=tr(e),s=Kt((ys(r)-.57+.037*(t-7)+.05*r)/.134),a=Kt((t-13.4+3.8*ys(r)-.47*r)/1.12);return Se((t-3)/2.3)*Se((16-t)/3)*(.26*s*ie((t-6.4)/3.6)+.27*a*i*i)}function r1(n,t,e){const i=(n-12)*Es/18,r=Ro(i),s=-tr(i),a=Kt((t-3.2+1.48*r-.36*e)/1.03)*s*s,o=Kt((r-.35+.12*tr(t*.39+e))/.26)*ie((t-15)/10)*s*s,c=Kt((t-13.75-2.06*r+.41*e)/1.18)+.6*Kt((t-11.7+.83*r-.43*s+.52*e)/1.08),l=Kt((t-25.7+1.89*r-.31*e)/1.13)+.68*Kt((t-23.4-1.54*r-.53*s)/1.34);return Se(t/2.7)*Se((29-t)/2.6)*(.36*a+.47*o+(.41-.18*s)*c+(.56+.15*s)*l)}function s1(n,t){const e=n.attributes.position.count,i=n.index.array,r=new Vn,s=new Map,a=[],o=[],c=[],l=new Uint8Array(e),u=(_,p,d)=>{for(let x=p;x<d;x++)for(const M of _[x])M>=0&&(l[M]=1)};if(t.kind==="pants"){u(t.seat,4,16);for(const _ of t.legs)u(_,1,29)}else{u(t.torso,6,t.kind==="tee"?29:26);for(const _ of t.sleeves)u(_,1,t.kind==="tee"?9:18)}function h(_,p){if(!l[_]&&!l[p])return-1;const d=_s(_,p)*e+bi(_,p);if(s.has(d))return s.get(d);const x=e+a.length/2;return s.set(d,x),a.push(_,p),x}for(let _=0;_<i.length;_+=3){const p=i[_],d=i[_+1],x=i[_+2],M=h(p,d),S=h(d,x),P=h(p,x);for(M<0&&S<0&&P<0?o.push(p,d,x):M<0?o.push(x,P,S,P,p,d,P,d,S):S<0?o.push(p,M,P,M,d,x,M,x,P):P<0?o.push(d,S,M,S,x,p,S,p,M):o.push(p,M,P,M,d,S,P,S,x,M,S,P);c.length<o.length/3;)c.push(_/3)}const f=e+a.length/2;r.setIndex(o),r.userData.sourceFaces=new Uint32Array(c);for(const[_,p]of Object.entries(n.attributes)){const d=new Ce(new Float32Array(f*p.itemSize),p.itemSize);r.setAttribute(_,d.setUsage(Vc))}const m=new Uint32Array(a);function g(_){const p=r.attributes[_],d=p.itemSize,x=p.array,M=n.attributes[_].array;x.set(M);for(let S=0,P=M.length;S<m.length;S+=2){const y=m[S]*d,C=m[S+1]*d;for(let A=0;A<d;A++)x[P++]=.5*(M[y+A]+M[C+A])}p.needsUpdate=!0}return{g:r,edges:m,interpolate:g,size:e,count:f}}function o1(n,t){const{g:e,edges:i,interpolate:r,size:s,count:a}=s1(t,n),{kind:o}=n,c=o==="pants",l=[],u=[],h=new Float32Array(3*a),f=new Int32Array(s*4),m=new Float32Array(6*s),g=new Float32Array(a),_=new Float32Array(a),p=o==="hoodie"?new Float32Array(s):null;function d(v,b,R=0){var D,I;const L=v[0].length,T=l.length;l.push({shape:b,n:L});for(let z=R;z<v.length;z++)for(let U=0;U<L;U++){const V=v[z][U];if(V<0)continue;u[V]={u:U,v:z,panel:T};const G=(Z,ct)=>f[V*4+Z]=3*(ct>=0?ct:V);G(0,v[z][(U+L-1)%L]),G(1,v[z][(U+1)%L]),G(2,(D=v[z-1])==null?void 0:D[U]),G(3,(I=v[z+1])==null?void 0:I[U])}}let x;c?d(n.seat,i1):d(n.torso,(v,b)=>e1(o,v,b,x));for(const[v,b]of(c?n.legs:n.sleeves).entries()){const R=v*2-1;d(b,(L,T)=>c?r1(L,T,R):n1(o,L,T,R,x),1)}function M(v){if(!((x==null?void 0:x.spacing)===v.spacing&&(x==null?void 0:x.skew)===v.skew&&(x==null?void 0:x.terry)===v.terry)){x=v;for(let b=0;b<a;b++){const R=2*(b-s),L=u[R<0?b:i[R]],T=u[R<0?b:i[R+1]];if(!L||!T||L.panel!==T.panel)continue;const{shape:D,n:I}=l[L.panel],z=(L.u+T.u+(ys(L.u-T.u)>I/2?I:0))/2,U=(L.v+T.v)/2,V=3*b,G=.18;h[V]=(D(z+G,U)-D(z-G,U))/(2*G),h[V+1]=(D(z,U+G)-D(z,U-G))/(2*G),h[V+2]=_s(0,D(z,U)),_[b]=c&&L.panel&&U>20?Se((U-20)/3):v.terry*(L.panel?Se((U-11)/4):-Se((U-17)/6))}}}r("ribs");const S=new Float32Array(3*a);r("color"),S.set(e.attributes.color.array);const P=new Float32Array(2*s),y=new Float32Array(s);function C(v,b,R){const L=v[R]-v[b],T=v[R+1]-v[b+1],D=v[R+2]-v[b+2];return Pa(L*L+T*T+D*D)}function A(v,b){if(b){r("flatPos"),e.attributes.sewing&&r("sewing");for(let V=0;V<P.length;V++)P[V]=C(b.rest,f[V*2],f[V*2+1])}const R=v.dims,L=Xr(v);L.terry=p?_f(v):0,M(L);const T=c?R.hip-v.bodyHip:R.chest-v.body,I=(.42+.68*Se((T+4)/(c?16:25)))*L.depth,z=c?Se((R.inseam-73)/6):L.terry?.39+.94*Se((R.sleeve-43)/16)*(1-Se((R.cuff-10)/7)):0,U=L.terry?.44+.56*Se((R.hem-v.body+2)/25)*Se((R.length-R.band-41)/22):1;for(let V=0;V<a;V++){const G=_[V];g[V]=I*(1-ys(G)*(1-(G<0?U:z)))}}function E(){r("position"),r("normal");const v=t.attributes.position.array,b=e.attributes.normal.array,R=e.attributes.color.array,L=x.terry,T=t.attributes.normal.array;for(let D=0;D<P.length;D++){const I=f[D*2],z=f[D*2+1],U=C(v,I,z);if(L){const ct=3*(D>>1),J=T[ct]*(v[I]+v[z]-2*v[ct])+T[ct+1]*(v[I+1]+v[z+1]-2*v[ct+1])+T[ct+2]*(v[I+2]+v[z+2]-2*v[ct+2]),X=I===z||I===ct||z===ct?0:J/bi(1,U);D%2===0?p[D>>1]=X:p[D>>1]=L*_s(.15,bi(-.038,.62*(p[D>>1]+X)))}const V=U/bi(.001,P[D]),G=Se((V-.28)/.5)*bi(.08,_s(1.55,1+4*(1-V)));D%2===0?y[D/2]=.5*G:y[(D-1)/2]+=.5*G;const Z=2*G/bi(1,U*U);for(let ct=0;ct<3;ct++)m[D*3+ct]=(v[z+ct]-v[I+ct])*Z}for(let D=0;D<a;D++){const I=D*3,z=2*(D-s),U=z<0?D:i[z],V=z<0?D:i[z+1],G=6*U,Z=6*V,ct=.5*g[D]*h[I],J=.5*g[D]*h[I+1];let X=b[I],q=b[I+1],it=b[I+2];const k=ct*(m[G]+m[Z])+J*(m[G+3]+m[Z+3]),H=ct*(m[G+1]+m[Z+1])+J*(m[G+4]+m[Z+4]),j=ct*(m[G+2]+m[Z+2])+J*(m[G+5]+m[Z+5]),$=X*k+q*H+it*j,Q=1/Pa(1+2.6*(k*k+H*H+j*j));X-=(k-X*$)*Q,q-=(H-q*$)*Q,it-=(j-it*$)*Q;const ht=1/Pa(X*X+q*q+it*it+1e-16);b[I]=X*ht,b[I+1]=q*ht,b[I+2]=it*ht;const lt=(.19+.04*L)*(y[U]+y[V])*g[D]*h[I+2]*Q,B=L?.5*(p[U]+p[V]):0;R[I]=R[I+1]=R[I+2]=S[I]*bi(.56,1+lt-B)}e.attributes.color.needsUpdate=!0,e.boundingSphere=t.boundingSphere}return{g:e,style:A,update:E}}function a1(){const t=new Uint8Array(65536);let e=1709;for(let a=0;a<t.length;a+=4)e=Math.imul(e,1664525)+1013904223>>>0,t[a+2]=e>>>24;const i=a=>Math.round(127.5*(1+Math.max(-1,Math.min(1,a)))),r=Math.PI*2;for(let a=0;a<128;a++)for(let o=0;o<128;o++){const c=4*(a*128+o),l=(o+.5)/128,u=(a+.5)/128,h=16*l%1-.5,f=20*u,m=Math.cos(r*(f-1.22*Math.abs(h)));t[c]=i(.6*m-.24*Math.cos(2*r*h)+.16*Math.cos(r*h)),t[c+1]=i(.78*Math.cos(r*32*(l+u))+.22*Math.cos(r*32*(l-u)));let g=0;for(let _=-3;_<=3;_++)g+=t[4*(a*128+(o+_+128)%128)+2]-127.5;t[c+3]=i(g/340)}const s=new Vg(t,128,128);return s.wrapS=s.wrapT=_o,s.magFilter=zn,s.minFilter=Ai,s.generateMipmaps=!0,s.needsUpdate=!0,s}const yu=[[6.4,.016,.135,0,.217,.066],[5.1,.011,.08,0,.08,.012],[7.2,.021,.046,0,.132,.034],[9,.019,.035,0,.15,.134],[4.8,.01,.088,0,.085,.023],[11.6,.026,.217,0,.119,.056],[8.6,.009,0,.119,.075,.016]],c1=`
 // Project the relaxed cloth in centimetres. Blend smoothly across the
 // side and shoulder turns rather than switching axes at triangle edges.
 vec3 fibreP = yarn / fibreParams.x;
 vec3 fibreN = inverseTransformDirection(nonPerturbedNormal, viewMatrix);
 vec3 fibreW = fibreN*fibreN;
 vec4 threads = texture2D(fibreMap,fibreP.zy)*fibreW.x
              + texture2D(fibreMap,fibreP.xz)*fibreW.y
              + texture2D(fibreMap,fibreP.xy)*fibreW.z;
 float yarnTone = dot(threads*2.0-1.0, fibreContrast);
 // Extra plain weave, corduroy wales and ripstop reinforcement. Suppress
 // unresolved yarns before the pattern can shimmer at a distance.
 if (dot(weaveDetail,weaveDetail)>0.0) {
   vec2 uv = vec2(mix(fibreP.x,fibreP.z,fibreW.x),fibreP.y);
   vec2 rate = fwidth(uv);
   vec3 freq = vec3(24.,20.,8.)*6.283185;
   vec3 warp = cos(freq*uv.x);
   vec3 weft = cos(freq*uv.y);
   vec3 footprintUV = vec3(max(rate.x,rate.y)*24.,rate.x*20.,max(rate.x,rate.y)*8.);
   vec3 visible = 1.0 - smoothstep(vec3(.23),vec3(.48),footprintUV);
   yarnTone += dot(weaveDetail*visible,vec3(warp.x*weft.x,warp.y,warp.z+weft.z));
 }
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
   // Two face wales and one recessed return. Suppress the narrower
   // pair first so the rib cannot shimmer when zooming or grading.
   float doubleRib = .225*ribTone*(1.-smoothstep(.23,.54,ribSpan))
     -.154*(2.*ribTone*ribTone-1.)*(1.-smoothstep(.12,.27,ribSpan));
   ribDetail = mix(ribDetail,doubleRib,terryTrim);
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
 float twin = 1.-smoothstep(.0,footprint+.052,abs(seamDistance-.77));
 float indent = 1.-smoothstep(.0,footprint+.115,abs(seamDistance-.88));
 diffuseColor.rgb *= 1.0 + min(1.,.092/footprint)*(.51*purl-.36*groove-.41*cord+terryTrim*(.41*twin-.27*indent));
`,l1=`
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
`;function u1(n,t){const e=new fe,i=new be,r=new mt,s={value:0};t==="hoodie"&&(n.defines={...n.defines,HOODIE_FACE:1});const a={tee:4,sweater:5,pants:6}[t]??0;n.userData.setTextile=(c,l=!1)=>{s.value=l?1:0;const u=Of(c)||yu[c]||yu[a],{plain:h=0,ridge:f=0,grid:m=0}=Pu(c);r.set(h,f,m),e.fromArray(u),i.fromArray(u,2)},n.userData.setTextile(a),n.customProgramCacheKey=()=>t;let o;return n.addEventListener("dispose",()=>{o==null||o.dispose(),o=null}),n.onBeforeCompile=c=>{o??(o=a1()),c.uniforms.fibreMap={value:o},c.uniforms.terryTrim=s,c.uniforms.fibreParams={value:e},c.uniforms.fibreContrast={value:i},c.uniforms.weaveDetail={value:r};const l=`varying vec3 yarn; varying vec4 ribData; varying float seamDistance;
`;c.vertexShader="attribute vec3 flatPos; attribute vec4 ribs; attribute float sewing; "+l+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 yarn=flatPos;ribData=ribs;seamDistance=sewing;`),c.fragmentShader="uniform float terryTrim; uniform sampler2D fibreMap; uniform vec2 fibreParams; uniform vec4 fibreContrast; uniform vec3 weaveDetail; "+l+c.fragmentShader.replace("#include <lights_physical_fragment>",c1+`
#include <lights_physical_fragment>`).replace("#include <opaque_fragment>",l1+`
#include <opaque_fragment>`)},n}const{floor:Da,sin:Df,cos:Lf,PI:f1,min:ds,max:vs,hypot:If}=Math,Dc=f1*2,h1=(n,t)=>Array.from({length:n},(e,i)=>t(i)),as=(n,t,e)=>{const i=new Rn(n,t);return i.name=e,i.frustumCulled=!1,i.castShadow=i.receiveShadow=!0,i};function mo(n,t,e){const i=new Vn,r=new Ce(new Float32Array(n*3),3);return r.setUsage(Vc),i.setAttribute("position",r),e&&i.setAttribute("color",new qn(e,3)),i.setIndex(new Ds(t,1)),i}function go(n){n.attributes.position.needsUpdate=!0,n.computeVertexNormals(),n.computeBoundingSphere()}function d1(n){const t=[],e=[];let r=0;const s=n.paths.map(l=>{const u=r,h=l.ids.length;r+=h*5;for(let f=0;f<h;f++)for(let m=0;m<5;m++){const g=m===0?1.18:m===1||m===4?.91:.72;if(e.push(g,g,g),!l.closed&&f===h-1)continue;const _=u+f*5,p=u+(f+1)%h*5,d=(m+1)%5;t.push(_+m,p+m,_+d,_+d,p+m,p+d)}return{...l,start:u,n:h,r:l.type==="seam"?.115:l.type==="rib"?.16:.19}}),a=mo(r,t,e),o=a.attributes.position.array;function c(l,u){for(const{start:h,ids:f,n:m,r:g,closed:_}of s)for(let p=0;p<m;p++){const d=f[_?(p+m-1)%m:vs(0,p-1)]*3,x=f[_?(p+1)%m:ds(m-1,p+1)]*3,M=f[p]*3,S=u[M],P=u[M+1],y=u[M+2],C=l[x]-l[d],A=l[x+1]-l[d+1],E=l[x+2]-l[d+2],v=P*E-y*A,b=y*C-S*E,R=S*A-P*C,L=1/vs(.001,If(v,b,R));for(let T=0;T<5;T++){const D=(h+p*5+T)*3,I=T*Dc/5,z=g*(Lf(I)+.18),U=g*Df(I)*L;o[D]=l[M]+z*S+U*v,o[D+1]=l[M+1]+z*P+U*b,o[D+2]=l[M+2]+z*y+U*R}}go(a)}return{g:a,update:c}}function G1(n,t){const e=new Cr,i=t.kind||"hoodie",r=i==="pants",s=n.tone.flatMap(J=>[J,J,J]),a=u1(new ms({side:xn,vertexColors:!0,roughness:.94}),i),o=new ms({side:xn,vertexColors:!0,roughness:.94}),c=new ms({side:xn,roughness:.65}),l=mo(n.pins.length,n.tri,s);l.setAttribute("flatPos",new Ce(n.rest.slice(),3));const u=new Float32Array(n.pins.length);l.setAttribute("sewing",new Ce(u,1));const h=new Float32Array(n.pins.length*4),f=(J,X)=>{for(let q=0;q<J.length;q++){const it=J[q],k=Dc*q/J.length;h[it*4]=n.rib[it],h[it*4+1]=Lf(k),h[it*4+2]=Df(k),h[it*4+3]=X}};if(r)for(const J of n.seat.slice(0,5))f(J,168);else{for(const J of n.torso.slice(24))f(J,190);for(const J of n.sleeves)for(const X of J.slice(16))f(X,44);for(const J of n.collar||[])f(J,84)}l.setAttribute("ribs",new Ce(h,4));const m=as(l,a,{tee:"T-shirt",hoodie:"Hoodie",sweater:"Sweater",pants:"Pants"}[i]);l.setAttribute("normal",new Ce(new Float32Array(n.rest.length),3));const g=o1(n,l),_=as(g.g,a,m.name);m.visible=!1,m.name+=" hit surface";const p=d1(n),d=as(p.g,o,"Stitching"),x=i==="hoodie"?j_():null,M=J_(),S=i==="hoodie"?Q_(n):null;let P;const y=as(mo((x==null?void 0:x.count)||0,[],x==null?void 0:x.colors),a,"Kangaroo pocket");if(x){const J=y.geometry;J.setAttribute("flatPos",new Ce(x.flat,3)),J.setAttribute("sewing",new Ce(x.sewing,1)),J.setAttribute("ribs",new Ce(new Float32Array(x.count*4),4)),J.userData.flatPanel=!0}const C=as(mo(M.count,M.ids),c,"Embroidery");e.add(m,_,d,y,C);const A=i==="hoodie"?K_([2,n.hood.length-3].map(J=>[l,n.hood[J][7]]),[l,y]):null;A&&e.add(A.mesh);let E=t.dims,v=So(t);const b=n.fields,R=l.attributes.position.array,L=h1(n.pins.length,()=>[]);for(let[J,X,q]of n.links)q==="stretch"&&(L[J].push(X*3),L[X].push(J*3));function T(J){Bf(a.color,J),A==null||A.style(a.color),o.color.copy(a.color).multiplyScalar(.88),zf(c.color,a.color)}function D(J,X){if(T(J),v=So(J),g.g.userData.fabricIndex=J.mat,y.geometry.userData.fabricIndex=J.mat,a.userData.setTextile(J.mat,v),g.g.userData.terryTrim=y.geometry.userData.terryTrim=v,y.visible=i==="hoodie"&&!!J.pocket,C.visible=!r&&!!J.embroidery,X){u.fill(5);for(const{ids:q}of X.paths)for(const it of q)u[it]=0;for(let q=0;q<L.length;q++){const it=q*3,k=X.rest;if(u[q])for(const H of L[q])u[H/3]||(u[q]=ds(u[q],If(k[it]-k[H],k[it+1]-k[H+1],k[it+2]-k[H+2])))}E=J.dims,l.attributes.flatPos.array.set(X.rest),l.attributes.flatPos.needsUpdate=!0}g.style(J,X)}D(t,n);function I(J,X,q,it,k){const H=n.torso,j=ds(25,vs(4,q)),$=Da(j),Q=j-$,ht=it+48,lt=Da(ht)%48,B=(lt+1)%48,Rt=ht-Da(ht),Pt=H[$][lt]*3,Lt=H[$][B]*3,vt=H[$+1][lt]*3,yt=H[$+1][B]*3,St=Rt+Q>1,F=St?yt:Pt,w=St?Rt+Q-1:1-Rt-Q,Y=St?1-Q:Rt,W=St?1-Rt:Q,ot=P||l.attributes.normal.array;for(let K=0;K<3;K++){const dt=ot[F+K]*w+ot[Lt+K]*Y+ot[vt+K]*W;J[X+K]=R[F+K]*w+R[Lt+K]*Y+R[vt+K]*W+dt*k}}let z=t.dims.pocket,U=t.dims.length,V=t.dims.hem;const G=new Float32Array(R.length);function Z(){const J=l.attributes.normal.array;G.set(J);for(let X=0;X<L.length;X++){const q=X*3,it=L[X],k=G[q],H=G[q+1],j=G[q+2];let $=k,Q=H,ht=j;for(let B=0;B<it.length;B++){const Rt=it[B],Pt=G[Rt],Lt=G[Rt+1],vt=G[Rt+2],yt=.225*vs(0,k*Pt+H*Lt+j*vt)**2;$+=yt*Pt,Q+=yt*Lt,ht+=yt*vt}const lt=1/Math.sqrt($*$+Q*Q+ht*ht+1e-20);J[q]=$*lt,J[q+1]=Q*lt,J[q+2]=ht*lt}l.attributes.normal.needsUpdate=!0}function ct(J,X,q=!1){R.set(J),go(l),Z(),g.update(),p.update(R,l.attributes.normal.array);const it=E;if(S&&(y.visible||C.visible)&&(P=S(R,l.attributes.normal.array)),y.visible){const k=q?1:.31;z+=(it.pocket-z)*k,U+=(it.length-U)*k,V+=(it.hem-V)*k;const H=ds(1.35,z/(V*.326))*48/Dc,j=ds(14.8,16*.57*z/vs(13,U-it.band-24)),$=y.geometry;x.resize(H,j,z,v)&&($.attributes.flatPos.needsUpdate=$.attributes.sewing.needsUpdate=!0,$.index.count===x.ids.length?($.index.array.set(x.ids),$.index.needsUpdate=!0):($.dispose(),$.setIndex(new Ds(x.ids,1))),$.attributes.color.array.set(x.colors),$.attributes.color.needsUpdate=!0),x.render($.attributes.position.array,I),go($)}C.visible&&(M.render(C.geometry.attributes.position.array,I),go(C.geometry)),A==null||A.update()}return{group:e,main:m,cloth:_,pocket:y,fields:b,recolor:T,style:D,update:ct}}const{abs:Tn,max:Ee,min:Cn,floor:Wr,sqrt:bs,sin:La,cos:bn,atan2:p1}=Math,Qe=2*Math.PI,Ia=[];function m1(n){const[t,e,i,r,s,a]=Du(n),{plain:o=0,ridge:c=0,grid:l=0}=Pu(n),u=[];let h=n+83143;function f(){return h=Math.imul(h,1664525)+1013904223>>>0,h/2147483648-1}const m=256,g=new Float32Array(m*m);for(let x=0;x<g.length;x++)g[x]=f();const _=(x,M)=>g[(x&255)+((M&255)<<8)],p=new Float32Array(g.length);for(let x=0,M=0;x<m;x++)for(let S=0;S<m;S++,M++){const P=S/m,y=x/m,C=P*32+.046*La(9*Qe*y)+.019*bn(27*Qe*y),A=y*40+.06*La(4*Qe*P)+.03*La(14*Qe*P),E=C-Wr(C)-.5,b=.61*bn(Qe*(A-1.23*Tn(E)))+.29*bn(Qe*E)-.25*bn(2*Qe*E),R=.81*bn(Qe*64*(P+y))+.19*bn(Qe*64*(P-y));let L=0;for(let I=-7;I<=7;I++)L+=_(S+I,x);const T=.67*_(S,x)+.27*_(S+1,x)+.25*_(S,x-1);let D=i*b+r*R+s*T+a*L*.26;o&&(D+=o*bn(Qe*48*P)*bn(Qe*48*y)),c&&(D+=c*bn(Qe*40*P)),l&&(D+=l*(bn(Qe*16*P)+bn(Qe*16*y))),p[M]=D}let d=p;for(let x=m;x>=2;x>>=1){u.push({tile:d,mask:x-1,size:x,scale:x/(2*t)});const M=new Float32Array(x*x/4);for(let S=0,P=0;S<x;S+=2)for(let y=0;y<x;y+=2){const C=S*x+y;M[P++]=(d[C]+d[C+1]+d[C+x]+d[C+x+1])*.25}d=M}return{nap:e,sizes:u}}function cs(n,t,e){const{tile:i,size:r,mask:s,scale:a}=n,o=t*a,c=e*a,l=Wr(o),u=Wr(c),h=o-l,f=c-u,m=l&s,g=l+1&s,_=(u&s)*r,p=(u+1&s)*r;return(i[_+m]*(1-h)+i[_+g]*h)*(1-f)+(i[p+m]*(1-h)+i[p+g]*h)*f}function g1(n,t){var d;const{color:e,flatPos:i,position:r,normal:s,ribs:a}=n.attributes,o=n.userData.fabricIndex,c=Number.isInteger(o)&&Du(o)?o:0,{nap:l,sizes:u}=Ia[c]??(Ia[c]=m1(c)),h=t.vertexColors&&(e==null?void 0:e.array),f=(i||r).array,m=s==null?void 0:s.array,g=(i==null?void 0:i.itemSize)||3,_=t.color,p=1+.16*Ee(0,1-Ee(_.r,_.g,_.b)*4);return{sizes:u,nap:l,terry:c===0,trim:n.userData.terryTrim,c:h,sewing:(d=n.attributes.sewing)==null?void 0:d.array,step:(e==null?void 0:e.itemSize)||3,p:f,stride:g,n:m,ribs:a==null?void 0:a.array,flat:g===2||n.userData.flatPanel,red:_.r*p,green:_.g*p,blue:_.b*p,grid:u[0],coarse:u[0],blend:0,ribFilter:0}}function _1(n,t,e,i,r,s,a,o){const{p:c,stride:l,ribs:u,sizes:h}=n;let f=0;for(let E=0;E<(n.flat?2:3);E++){const v=c[l*e+E]-c[l*t+E],b=c[l*i+E]-c[l*t+E],R=v*r+b*s,L=v*a+b*o;f+=R*R+L*L}const m=h[0].scale*bs(.5*f),g=Cn(h.length-1,Ee(0,Math.log2(m)-.18)),_=Wr(g);if(n.grid=h[_],n.coarse=h[Cn(h.length-1,_+1)],n.blend=g-_,n.ribFilter=n.pairFilter=0,!u||(t*=4,e*=4,i*=4,Ee(u[t],u[e],u[i])<.15))return;const d=u[t+1]+u[e+1]+u[i+1],x=u[t+2]+u[e+2]+u[i+2],M=(u[e+2]-u[t+2])*d-(u[e+1]-u[t+1])*x,S=(u[i+2]-u[t+2])*d-(u[i+1]-u[t+1])*x,P=M*r+S*s,y=M*a+S*o,C=Ee(u[t+3],u[e+3],u[i+3]),A=bs(P*P+y*y)*C*3/(Qe*Ee(.01,d*d+x*x));n.ribFilter=Cn(1,Ee(0,(.31-A)*6)),n.pairFilter=Cn(1,Ee(0,(.19-A)*12))}const v1=n=>n<.69?n:1-.0961/(n-.38),Lc=new Float32Array(16385);for(let n=0;n<Lc.length;n++){const t=v1(n/8192);Lc[n]=255*(t<=.0031308?12.92*t:1.055*t**(1/2.4)-.055)}const Ua=n=>Lc[Ee(0,Cn(16384,n*8192+.5|0))];function x1(n,t,e,i,r,s,a,o,c,l,u,h){const{p:f,stride:m,n:g,ribs:_,grid:p,coarse:d,blend:x}=n,M=1-a-o,S=i*m,P=r*m,y=s*m,C=f[S]*M+f[P]*a+f[y]*o,A=f[S+1]*M+f[P+1]*a+f[y+1]*o;let E=cs(p,C,A);if(x>.015&&(E+=(cs(d,C,A)-E)*x),!n.flat&&g){const it=g[S]*M+g[P]*a+g[y]*o,k=g[S+1]*M+g[P+1]*a+g[y+1]*o,H=f[S+2]*M+f[P+2]*a+f[y+2]*o;Tn(it)>.12&&(E+=(cs(p,H,A)-E)*it*it),Tn(k)>.12&&(E+=(cs(p,C,H)-E)*k*k)}if(n.terry&&(E+=.29*cs(n.sizes[1],.287*C+.014*A,.41*A-.002*C)),n.ribFilter>0){const it=4*i,k=4*r,H=4*s,j=_[it]*M+_[k]*a+_[H]*o;if(j>.22){const $=_[it+1]*M+_[k+1]*a+_[H+1]*o,Q=_[it+2]*M+_[k+2]*a+_[H+2]*o,ht=Ee(_[it+3],_[k+3],_[H+3]),lt=bn(p1(Q,$)*ht-.4),B=n.trim?.238*lt-.164*(2*lt*lt-1)*n.pairFilter:.305*lt-.072*(2*lt*lt-1);E+=n.ribFilter*Cn(1,(j-.22)*1.55)*(B-.44*E)}}const v=1/bs(Ee(1e-4,c*c+l*l+u*u));c*=v,l*=v,u*=v;const b=-.607*c+.66*l+.443*u,R=Ee(0,.83*c+.12*l+.544*u),L=Ee(0,Tn(c)*.77+l*.42-u*.46),T=Ee(0,b+.12)/1.12,D=(.188+.076*l+.217*R+.396*L*L)*(1-.31*h)+1.19*T*(1-.89*h),I=1-Cn(1,Tn(u)),z=Ee(0,-.39*c+.412*l+.822*u),U=z*z*z,V=n.terry?.038+1.36*I*I+.47*U*U*(1+.4*E):.06+1.2*I*I+.33*U*U,G=n.nap*V*(.25+.75*D)*(1-.57*h);if(n.sewing){const it=n.sewing,k=M*it[i]+a*it[r]+o*it[s];if(n.trim&&k<1.11&&(E+=.41*Ee(0,1-Tn(k-.77)/.123)-.27*Ee(0,1-Tn(k-.88)/.18)),k<.65){const H=Ee(0,1-Tn(k-.34)/.124),j=Ee(0,1-Tn(k-.42)/.18);E+=.53*H-.37*j-.39*Ee(0,1-k/.2)}}const Z=1+E;let ct=Z*(n.red*D+G),J=Z*(n.green*D+G),X=Z*(n.blue*D+G);const q=n.c;q&&(i*=n.step,r*=n.step,s*=n.step,ct*=q[i]*M+q[r]*a+q[s]*o,J*=q[i+1]*M+q[r+1]*a+q[s+1]*o,X*=q[i+2]*M+q[r+2]*a+q[s+2]*o),t[e]=Ua(ct),t[e+1]=Ua(J),t[e+2]=Ua(X)}function Eu(n,t,e,i){const r=(n-t)*i;return r/bs(r*r+e*e)*Ee(0,1-Tn(r)*.105)}function M1(n,t,e,i,r){const s=[];function a(o,c,l){const u=Math.round(o/r),h=Math.round(c/r);if(!u&&!h)return;const f=bs(u*u+h*h)*r;s.push({dx:Tn(u),dy:Tn(h),offset:h*t+u,r:f,weight:l})}return a(.2,0,.13),a(0,.2,.13),a(.36,.36,.096),a(-.36,.36,.096),a(1.12,.25,.089),a(-.25,1.12,.089),a(1.75,2.12,.081),a(-2.12,1.75,.081),(o,c,l)=>{const u=n[o],h=Cn(c*2,t-1-c*2),f=Cn(l*2,e-1-l*2);let m=0;for(let g=0;g<s.length;g++){const{dx:_,dy:p,offset:d,r:x,weight:M}=s[g];if(h<_||f<p||!Number.isFinite(n[o+d])||!Number.isFinite(n[o-d]))continue;const S=Eu(u,n[o+d],x,i)+Eu(u,n[o-d],x,i);m+=M*Ee(0,S-.095)}return 1-Cn(.48,m)}}function bu(n,t,e,i,r){const s=1/(2*r+1);for(let a=0;a<i;a++){const o=a*e;let c=0;for(let l=0;l<Cn(e,r);l++)c+=n[o+l];for(let l=0;l<e;l++)l+r<e&&(c+=n[o+l+r]),l>r&&(c-=n[o+l-r-1]),t[l*i+a]=c*s}}function Tu(n,t,e,i,r){const s=n.slice();for(let a=0;a<3;a++)bu(s,r,t,e,i),bu(r,s,e,t,i);return s}function Au(n,t,e,i,r){const s=Wr(i),a=Wr(r),o=i-s,c=r-a,l=a*t+s;return s<0||a<0||s>=t-1||a>=e-1?0:(n[l]*(1-o)+n[l+1]*o)*(1-c)+(n[l+t]*(1-o)+n[l+t+1]*o)*c}function S1(n,t,e,i){const r=Math.ceil(t/2),s=Math.ceil(e/2),a=new Float32Array(r*s),o=new Float32Array(r*s);for(let h=0,f=3;h<e;h++)for(let m=0;m<t;m++,f+=4)a[(h>>1)*r+(m>>1)]+=n[f]/1020;const c=Cn(1/(2*i),r/32,s/32),l=Tu(a,r,s,Ee(1,Math.round(.35*c)),o),u=Tu(a,r,s,Ee(1,Math.round(1.31*c)),o);for(let h=0,f=0;h<e;h++)for(let m=0;m<t;m++,f+=4){const g=n[f+3]/255;if(g===1)continue;const _=m*.5-.25,p=h*.5-.25,x=(.265*Au(l,r,s,_-.21*c,p-.28*c)+.178*Au(u,r,s,_-.79*c,p-.94*c))*(1-g);if(x<.00196)continue;const M=g+x;n[f]=(n[f]*g+33*x)/M,n[f+1]=(n[f+1]*g+29*x)/M,n[f+2]=(n[f+2]*g+33*x)/M,n[f+3]=M*255}}const{abs:Uf,ceil:wu,floor:Ru,max:nn,min:vn,round:Li,sqrt:Or}=Math,Ic=new Float32Array(8193);for(let n=0;n<Ic.length;n++){const t=n/8192;Ic[n]=255*(t<=.0031308?12.92*t:1.055*t**(1/2.4)-.055)}const Na=n=>Ic[vn(8192,nn(0,Li(n*8192)))],rn=448,y1=new ge().set(.59,0,.807,0,.532,.752,-.389,0,.607,-.66,-.443,0,0,0,0,1),E1=new ge().set(.864,0,.503,0,.252,.866,-.432,0,.435,-.5,-.748,0,0,0,0,1);function b1(n,t,e){const i=t.array,r=e.elements,s=rn/190,a=rn*.5-.5;for(let o=0,c=0;o<i.length;o+=3,c+=6){const l=i[o],u=i[o+1],h=i[o+2];n[c]=a+s*(r[0]*l+r[4]*u+r[8]*h+r[12]),n[c+1]=a+s*(r[1]*l+r[5]*u+r[9]*h+r[13]),n[c+2]=r[2]*l+r[6]*u+r[10]*h+r[14]}}function T1(n,t,e,i){if(i<.07)return 0;const r=Li(n[t]),s=Li(n[t+1]);if(r<6||s<6||r>=rn-6||s>=rn-6)return 0;const a=r+s*rn,o=n[t+2]-.2,c=o-.58/i,l=o-1.32/i,u=o-3.15/i,h=rn,f=(e[a]<c)*2+(e[a-1]<l)+(e[a+1]<l)+(e[a-h]<l)+(e[a+h]<l),m=(e[a-3-h]<u)+(e[a+3+h]<u)+(e[a+1-3*h]<u)+(e[a-1+3*h]<u),g=(e[a-4+4*h]<u)+(e[a+4-4*h]<u)+(e[a+4+4*h]<u)+(e[a-4-4*h]<u);return(f*.075+m*.075+g*.0625)*vn(1,(i-.07)*4)}const ps=[];let Nf=0;for(let n=-8;n<=8;n++)for(let t=-8;t<=8;t++){const e=Or(t*t+n*n);if(e>8||e>2&&(t+n)%2)continue;const i=1/(1+.13*e*e);ps.push(n*rn+t,(e+.55)*190/rn,i),Nf+=i}function Uc(n,t,e,i){if(i<.07)return 0;const r=Li(n[t]),s=Li(n[t+1]);if(r<8||s<8||r>=rn-8||s>=rn-8)return 0;const a=r+s*rn,o=n[t+2]-.2,c=Or(nn(0,1-i*i))/i;let l=0;for(let u=0;u<ps.length;u+=3){const h=ps[u+1],f=o-e[a+ps[u]]-h*c;f>0&&(l+=vn(1,f/(.47+1.05*h))*ps[u+2])}return l*vn(.76,(i-.07)*4)/Nf}function A1(n,t,e,i,r,s,a,o,c,l,u,h){const{position:f,normal:m,color:g}=t.attributes,_=f.array,p=m==null?void 0:m.array,d=e.vertexColors&&(g==null?void 0:g.array),x=i.elements,M=r.elements,S=e.color,P=S.r,y=S.g,C=S.b,E=.008+.034*(1-(e.roughness??.85)),v=!e.isMeshBasicMaterial,b=e.polygonOffset?e.polygonOffsetUnits*1e-6:0,R=(s-1)*.5,L=(a-1)*.5;for(let T=0,D=0,I=0;T<_.length;T+=3,D+=9,I+=(g==null?void 0:g.itemSize)||3){const z=_[T],U=_[T+1],V=_[T+2];n[D]=R+(x[0]*z+x[4]*U+x[8]*V+x[12])*s*.5,n[D+1]=L-(x[1]*z+x[5]*U+x[9]*V+x[13])*a*.5,n[D+2]=x[2]*z+x[6]*U+x[10]*V+x[14]+b;let G=0,Z=0,ct=1;if(v&&p){const J=p[T],X=p[T+1],q=p[T+2];G=M[0]*J+M[3]*X+M[6]*q,Z=M[1]*J+M[4]*X+M[7]*q,ct=M[2]*J+M[5]*X+M[8]*q;const it=1/(Or(G*G+Z*Z+ct*ct)||1);G*=it,Z*=it,ct*=it}if(l){const J=-(u[2]*G+u[6]*Z+u[10]*ct);n[D+3]=G,n[D+4]=Z,n[D+5]=ct,n[D+6]=o?Uc(o,T*2,c,J):0,n[D+7]=o?Uc(o,T*2,c,-J):0;continue}for(let J=D+3;J<=D+6;J+=3){let X=1,q=0;if(v){const it=nn(0,-.607*G+.66*Z+.443*ct),k=nn(0,.83*G+.12*Z+.544*ct),H=nn(0,Uf(G)*.77+Z*.42-ct*.46),j=o?h(o,T*2,c,it):0;X=(.27+.095*Z+.24*k+.39*H*H)*(1-.19*j)+.84*it*(1-.83*j);const $=nn(0,-.357*G+.389*Z+.849*ct),Q=$*$,ht=Q*Q;q=(E*ht*ht*Q+.017*H*H*H)*(1-.65*j)}n[J]=Na((P*X+q)*(d?d[I]:1)),n[J+1]=Na((y*X+q)*(d?d[I+1]:1)),n[J+2]=Na((C*X+q)*(d?d[I+2]:1)),G=-G,Z=-Z,ct=-ct}}}function Cu(n,t,e,i,r,s,a,o,c,l){const u=s?9:6;for(let h=e;h+2<i;h+=3){let f=(t?t[h]:h)*u,m=(t?t[h+1]:h+1)*u,g=(t?t[h+2]:h+2)*u,_=!1;if(n[f+1]>n[m+1]){const yt=f;f=m,m=yt,_=!_}if(n[m+1]>n[g+1]){const yt=m;m=g,g=yt,_=!_}if(n[f+1]>n[m+1]){const yt=f;f=m,m=yt,_=!_}const p=n[f],d=n[f+1],x=n[m+1],M=n[g+1],S=nn(0,wu(d)),P=vn(o-1,Ru(M));if(S>P)continue;const y=n[m]-p,C=x-d,A=n[g]-p,E=M-d,v=y*E-A*C;if(!(Uf(v)>1e-7))continue;const b=n[f+2],R=n[m+2]-b,L=n[g+2]-b,T=s&&v>0!==_,D=T&&!l?6:3,I=n[f+D],z=n[f+D+1],U=n[f+D+2],V=n[m+D]-I,G=n[m+D+1]-z,Z=n[m+D+2]-U,ct=n[g+D]-I,J=n[g+D+1]-z,X=n[g+D+2]-U,q=A/E,it=C?y/C:0,k=E===C?0:(A-y)/(E-C),H=E/v,j=-C/v,$=-A/v,Q=y/v,ht=R*H+L*j,lt=R*$+L*Q,B=f/9,Rt=m/9,Pt=g/9,Lt=T?-1:1,vt=T?7:6;l&&_1(l,B,Rt,Pt,H,j,$,Q);for(let yt=S;yt<=P;yt++){const St=yt-d,F=p+St*q,w=yt<x||x===M?p+St*it:n[m]+(yt-x)*k,Y=nn(0,wu(vn(F,w)-1e-6)),W=vn(a-1,Ru(nn(F,w)+1e-6));if(Y>W)continue;const ot=Y-p;let K=b+ot*ht+St*lt;if(!s){for(let xt=yt*a+Y,gt=yt*a+W;xt<=gt;xt++,K+=ht)K<r[xt]&&(r[xt]=K);continue}let dt=ot*H+St*$,at=ot*j+St*Q;for(let xt=yt*a+Y,gt=yt*a+W;xt<=gt;xt++,K+=ht,dt+=H,at+=j){if(K>r[xt]||K<-1||K>1)continue;r[xt]=K;const st=xt*4;if(l){const _t=n[f+vt]*(1-dt-at)+n[m+vt]*dt+n[g+vt]*at;x1(l,s,st,B,Rt,Pt,dt,at,Lt*(I+dt*V+at*ct),Lt*(z+dt*G+at*J),Lt*(U+dt*Z+at*X),_t),s[st+3]=c;continue}s[st]=I+dt*V+at*ct,s[st+1]=z+dt*G+at*J,s[st+2]=U+dt*Z+at*X,s[st+3]=c}}}}function w1(n,t,e,i,r){const s=e*8;for(let a=0,o=0;a<i;a++)for(let c=0,l=a*2*s;c<e;c++,l+=8,o+=4){const u=n[l+3],h=n[l+7],f=n[l+s+3],m=n[l+s+7],g=u+h+f+m;if(g===0)continue;const _=r&&g===1020?r(l/4,c,a):1;for(let p=0;p<3;p++){const d=l+p;t[o+p]=_*(u*n[d]+h*n[d+4]+f*n[d+s]+m*n[d+s+4])/g}t[o+3]=g/4}}function W1(n,{antialias:t=!1,backdrop:e=!1}={}){const i=n.getContext("2d",{alpha:!0});if(!i)throw new Error("Canvas 2D unavailable");let r,s,a,o,c,l,u=new Float32Array(0);const h=new ge,f=new ge,m=new jt,g=new ge,_=new ge,p=new ge().makeTranslation(0,25,0),d=e&&t?E1:y1,x=new WeakMap,M=new Float32Array(rn*rn);function S(A,E,v=!1){A=nn(1,A),E=nn(1,E);const b=t?vn(1,Or(145e4/(A*E))):v?vn(1,Or(27e4/(A*E))):vn(nn(1.2,globalThis.devicePixelRatio||1),1.7,Or(59e4/(A*E))),R=nn(1,Li(A*b)),L=nn(1,Li(E*b));r&&n.width===R&&n.height===L||(n.width=R,n.height=L,r=i.createImageData(R,L),o=t?2*R:R,c=t?2*L:L,s=t?new Uint8ClampedArray(o*c*4):r.data,a=new Float32Array(o*c))}function P(A,E,v,b,R){var I;if(!(E!=null&&E.visible)||!E.color||E.isShadowMaterial||E.opacity<=0||b<=v)return;const L=A.attributes.position.count*9;L>u.length&&(u=new Float32Array(L));const T=t&&!E.isMeshBasicMaterial&&(A.attributes.flatPos||Number.isInteger(A.userData.fabricIndex))?g1(A,E):null;T&&(l=!0),A1(u,A,E,f,m,o,c,R,M,T,d.elements,t?Uc:T1);const D=E.transparent?Li(255*E.opacity):255;Cu(u,(I=A.index)==null?void 0:I.array,v,b,a,s,o,c,D,T)}function y(A,E){if(r){if(l=!1,s.fill(0),a.fill(1/0),A.updateMatrixWorld(),E.updateMatrixWorld(),M.fill(1/0),g.copy(E.matrixWorldInverse).setPosition(0,0,0).multiply(p).premultiply(d),A.traverseVisible(v=>{var T,D,I,z;if(!v.isMesh||v.userData.skipSoftware||!v.layers.test(E.layers)||!(v.castShadow||v.receiveShadow))return;const b=v.geometry,R=b.attributes.position;if(!R||((T=v.material)==null?void 0:T.visible)===!1||(D=v.material)!=null&&D.isShadowMaterial)return;let L=x.get(v);if((!L||L.length<R.count*6)&&(L=new Float32Array(R.count*6),x.set(v,L)),b1(L,R,_.multiplyMatrices(g,v.matrixWorld)),v.castShadow){const U=b.drawRange.start,V=vn(U+b.drawRange.count,((I=b.index)==null?void 0:I.count)??R.count);Cu(L,(z=b.index)==null?void 0:z.array,U,V,M,null,rn,rn,255)}}),A.traverseVisible(v=>{var I;if(!v.isMesh||v.userData.skipSoftware||!v.layers.test(E.layers))return;const b=v.geometry,R=v.material;if(!b.attributes.position)return;h.multiplyMatrices(E.matrixWorldInverse,v.matrixWorld),f.multiplyMatrices(E.projectionMatrix,h),m.getNormalMatrix(h);const L=b.drawRange.start,T=vn(L+b.drawRange.count,((I=b.index)==null?void 0:I.count)??b.attributes.position.count),D=v.receiveShadow?x.get(v):null;if(Array.isArray(R))for(const z of b.groups)P(b,R[z.materialIndex],nn(L,z.start),vn(T,z.start+z.count),D);else P(b,R,L,T,D)}),t){r.data.fill(0);const v=E.isOrthographicCamera?(E.top-E.bottom)/E.zoom/c:0,b=l&&v>0?M1(a,o,c,(E.far-E.near)/2,v):null;w1(s,r.data,n.width,n.height,b),e&&b&&S1(r.data,n.width,n.height,2*v)}i.putImageData(r,0,0)}}function C(){s=r=a=null,u=new Float32Array(0),n.width=n.height=1}return{setSize:S,render:y,dispose:C}}export{Cs as B,L1 as D,qn as F,D1 as H,ms as M,sf as O,Wf as P,I1 as R,P1 as S,mt as V,C1 as W,x_ as a,lu as b,z1 as c,k1 as d,H1 as e,V1 as f,O1 as g,U1 as h,G1 as i,So as j,F1 as k,bc as l,i_ as m,N1 as n,Hf as o,B1 as p,Xr as q,Yc as r,W1 as s,n_ as t,xn as u,Rn as v,K_ as w,Vn as x,Ce as y,J_ as z};
