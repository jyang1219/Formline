import{aE as Rs,aF as $f,t as Zt,f as rl,u as sl,aC as Kf,aG as Zf,aH as ku,aA as jf,aB as Jf,aI as Hu}from"./index-CpWmll6h.js";const Qf=[[["K-44",307,1.01,52.61,6.5,24.09,8.74],["K-30",389,1.13,56.66,6.5,19.55,47.79]],[["K-39",298,.95,48.21,8.4,23.94,23.53]],[["K-23",324,1.55,83.33,2,11.09,15.71]],[["K-25",397,1.64,84.61,2,17.08,1.57]],[["K-19",146,.51,40.1,8,24.9,25.54],["K-10",211,.52,40.15,7,26.66,30.95],["K-36",276,.67,52.92,7.29,21.08,30.64]],[["K-43",277,1.12,43.28,9.67,20.28,26.72]],[["W-18",255,.69,67.68,8,11.51,37.21]]],Ni=(n,t,e)=>Math.max(t,Math.min(e,n));function th(n,t){const e=Rs(n),i=Qf[e];let r=i[0],s=r;for(const c of i){if(s=c,c[1]>=t)break;r=c}t===s[1]&&(r=s);const a=r===s?0:(t-r[1])/(s[1]-r[1]),o=c=>r[c]+(s[c]-r[c])*a;return{proxy:e!==n,ids:r===s?[r[0]]:[r[0],s[0]],gsm:o(1),mm:o(2),dc:o(3),folds:o(4),height:o(5),uneven:o(6)}}function Yr(n){const t=Ni(Number(n==null?void 0:n.weight)||360,125,600),e=th(n==null?void 0:n.mat,t),i=$f(n==null?void 0:n.mat),r=Ni(t/e.gsm,.6,1.65),s=Math.sqrt((100-e.dc)/50),a=e.height/22,o=Ni((.72*s+.28*a)*r**-.32*i,.5,1.23),c=Ni((7.5/e.folds)**.6/Math.sqrt(i),.81,1.42),l=(n==null?void 0:n.mat)===5?(3.08/1.44*(1.31/1.09))**.3:1;return{compliance:Ni(s**2*i/Math.sqrt(r),.5,1.35),softness:o,spacing:c,grain:l,depth:Ni((.65*a+.35*s)*r**-.28*i,.49,1.3),skew:Ni(e.uneven/100,.05,.42),skin:(e.mm*r**.5-1)/20}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const kc="170",eh=0,ol=1,nh=2,Vu=1,ih=2,ti=3,Ui=0,hn=1,En=2,Ci=0,Lr=1,al=2,cl=3,ll=4,rh=5,Ki=100,sh=101,oh=102,ah=103,ch=104,lh=200,uh=201,fh=202,hh=203,Ha=204,Va=205,dh=206,ph=207,mh=208,gh=209,_h=210,vh=211,xh=212,Mh=213,Sh=214,Ga=0,Wa=1,Xa=2,Br=3,qa=4,Ya=5,$a=6,Ka=7,Gu=0,yh=1,Eh=2,Pi=0,bh=1,Th=2,Ah=3,wh=4,Rh=5,Ch=6,Ph=7,Wu=300,zr=301,kr=302,Za=303,ja=304,Co=306,yo=1e3,Ji=1001,Ja=1002,Tn=1003,Dh=1004,Os=1005,Cn=1006,Io=1007,oi=1008,fi=1009,Xu=1010,qu=1011,Ss=1012,Hc=1013,er=1014,ai=1015,Cs=1016,Vc=1017,Gc=1018,Hr=1020,Yu=35902,$u=1021,Ku=1022,kn=1023,Zu=1024,ju=1025,Ur=1026,Vr=1027,Ju=1028,Wc=1029,Qu=1030,Xc=1031,qc=1033,uo=33776,fo=33777,ho=33778,po=33779,Qa=35840,tc=35841,ec=35842,nc=35843,ic=36196,rc=37492,sc=37496,oc=37808,ac=37809,cc=37810,lc=37811,uc=37812,fc=37813,hc=37814,dc=37815,pc=37816,mc=37817,gc=37818,_c=37819,vc=37820,xc=37821,mo=36492,Mc=36494,Sc=36495,tf=36283,yc=36284,Ec=36285,bc=36286,Lh=3200,Uh=3201,ef=0,Ih=1,Ai="",Sn="srgb",$r="srgb-linear",Po="linear",Me="srgb",ir=7680,ul=519,Nh=512,Fh=513,Oh=514,nf=515,Bh=516,zh=517,kh=518,Hh=519,fl=35044,Yc=35048,hl="300 es",ci=2e3,Eo=2001;class Kr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const r=this._listeners[t];if(r!==void 0){const s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,t);t.target=null}}}const qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],No=Math.PI/180,Tc=180/Math.PI;function Ps(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(qe[n&255]+qe[n>>8&255]+qe[n>>16&255]+qe[n>>24&255]+"-"+qe[t&255]+qe[t>>8&255]+"-"+qe[t>>16&15|64]+qe[t>>24&255]+"-"+qe[e&63|128]+qe[e>>8&255]+"-"+qe[e>>16&255]+qe[e>>24&255]+qe[i&255]+qe[i>>8&255]+qe[i>>16&255]+qe[i>>24&255]).toLowerCase()}function fn(n,t,e){return Math.max(t,Math.min(e,n))}function Vh(n,t){return(n%t+t)%t}function Fo(n,t,e){return(1-e)*n+e*t}function jr(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function cn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class fe{constructor(t=0,e=0){fe.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(fn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),r=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*i-a*r+t.x,this.y=s*r+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class jt{constructor(t,e,i,r,s,a,o,c,l){jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,a,o,c,l)}set(t,e,i,r,s,a,o,c,l){const u=this.elements;return u[0]=t,u[1]=r,u[2]=o,u[3]=e,u[4]=s,u[5]=c,u[6]=i,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,r=e.elements,s=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],u=i[4],h=i[7],f=i[2],p=i[5],g=i[8],_=r[0],m=r[3],d=r[6],x=r[1],M=r[4],S=r[7],C=r[2],y=r[5],R=r[8];return s[0]=a*_+o*x+c*C,s[3]=a*m+o*M+c*y,s[6]=a*d+o*S+c*R,s[1]=l*_+u*x+h*C,s[4]=l*m+u*M+h*y,s[7]=l*d+u*S+h*R,s[2]=f*_+p*x+g*C,s[5]=f*m+p*M+g*y,s[8]=f*d+p*S+g*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8];return e*a*u-e*o*l-i*s*u+i*o*c+r*s*l-r*a*c}invert(){const t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],h=u*a-o*l,f=o*c-u*s,p=l*s-a*c,g=e*h+i*f+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=h*_,t[1]=(r*l-u*i)*_,t[2]=(o*i-r*a)*_,t[3]=f*_,t[4]=(u*e-r*c)*_,t[5]=(r*s-o*e)*_,t[6]=p*_,t[7]=(i*c-l*e)*_,t[8]=(a*e-i*s)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,s,a,o){const c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-r*l,r*c,-r*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Oo.makeScale(t,e)),this}rotate(t){return this.premultiply(Oo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Oo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Oo=new jt;function rf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function bo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Gh(){const n=bo("canvas");return n.style.display="block",n}const dl={};function fs(n){n in dl||(dl[n]=!0,console.warn(n))}function Wh(n,t,e){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}function Xh(n){const t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function qh(n){const t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ae={enabled:!0,workingColorSpace:$r,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Me&&(n.r=ui(n.r),n.g=ui(n.g),n.b=ui(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Me&&(n.r=Ir(n.r),n.g=Ir(n.g),n.b=Ir(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Ai?Po:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function ui(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ir(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const pl=[.64,.33,.3,.6,.15,.06],ml=[.2126,.7152,.0722],gl=[.3127,.329],_l=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vl=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ae.define({[$r]:{primaries:pl,whitePoint:gl,transfer:Po,toXYZ:_l,fromXYZ:vl,luminanceCoefficients:ml,workingColorSpaceConfig:{unpackColorSpace:Sn},outputColorSpaceConfig:{drawingBufferColorSpace:Sn}},[Sn]:{primaries:pl,whitePoint:gl,transfer:Me,toXYZ:_l,fromXYZ:vl,luminanceCoefficients:ml,outputColorSpaceConfig:{drawingBufferColorSpace:Sn}}});let rr;class Yh{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{rr===void 0&&(rr=bo("canvas")),rr.width=t.width,rr.height=t.height;const i=rr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=rr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=bo("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const r=i.getImageData(0,0,t.width,t.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=ui(s[a]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ui(e[i]/255)*255):e[i]=ui(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let $h=0;class sf{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:$h++}),this.uuid=Ps(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Bo(r[a].image)):s.push(Bo(r[a]))}else s=Bo(r);i.url=s}return e||(t.images[this.uuid]=i),i}}function Bo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Yh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Kh=0;class on extends Kr{constructor(t=on.DEFAULT_IMAGE,e=on.DEFAULT_MAPPING,i=Ji,r=Ji,s=Cn,a=oi,o=kn,c=fi,l=on.DEFAULT_ANISOTROPY,u=Ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kh++}),this.uuid=Ps(),this.name="",this.source=new sf(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Wu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case yo:t.x=t.x-Math.floor(t.x);break;case Ji:t.x=t.x<0?0:1;break;case Ja:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case yo:t.y=t.y-Math.floor(t.y);break;case Ji:t.y=t.y<0?0:1;break;case Ja:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=Wu;on.DEFAULT_ANISOTROPY=1;class Te{constructor(t=0,e=0,i=0,r=1){Te.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,r){return this.x=t,this.y=e,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,r=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*e+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*e+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*e+a[7]*i+a[11]*r+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,r,s;const c=t.elements,l=c[0],u=c[4],h=c[8],f=c[1],p=c[5],g=c[9],_=c[2],m=c[6],d=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(l+1)/2,S=(p+1)/2,C=(d+1)/2,y=(u+f)/4,R=(h+_)/4,T=(g+m)/4;return M>S&&M>C?M<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(M),r=y/i,s=R/i):S>C?S<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),i=y/r,s=T/r):C<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(C),i=R/s,r=T/s),this.set(i,r,s,e),this}let x=Math.sqrt((m-g)*(m-g)+(h-_)*(h-_)+(f-u)*(f-u));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(h-_)/x,this.z=(f-u)/x,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Zh extends Kr{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e);const r={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new on(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,r=t.textures.length;i<r;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new sf(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class nr extends Zh{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class of extends on{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class jh extends on{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ds{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,s,a,o){let c=i[r+0],l=i[r+1],u=i[r+2],h=i[r+3];const f=s[a+0],p=s[a+1],g=s[a+2],_=s[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h;return}if(o===1){t[e+0]=f,t[e+1]=p,t[e+2]=g,t[e+3]=_;return}if(h!==_||c!==f||l!==p||u!==g){let m=1-o;const d=c*f+l*p+u*g+h*_,x=d>=0?1:-1,M=1-d*d;if(M>Number.EPSILON){const C=Math.sqrt(M),y=Math.atan2(C,d*x);m=Math.sin(m*y)/C,o=Math.sin(o*y)/C}const S=o*x;if(c=c*m+f*S,l=l*m+p*S,u=u*m+g*S,h=h*m+_*S,m===1-o){const C=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=C,l*=C,u*=C,h*=C}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,r,s,a){const o=i[r],c=i[r+1],l=i[r+2],u=i[r+3],h=s[a],f=s[a+1],p=s[a+2],g=s[a+3];return t[e]=o*g+u*h+c*p-l*f,t[e+1]=c*g+u*f+l*h-o*p,t[e+2]=l*g+u*p+o*f-c*h,t[e+3]=u*g-o*h-c*f-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,r=t._y,s=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(i/2),u=o(r/2),h=o(s/2),f=c(i/2),p=c(r/2),g=c(s/2);switch(a){case"XYZ":this._x=f*u*h+l*p*g,this._y=l*p*h-f*u*g,this._z=l*u*g+f*p*h,this._w=l*u*h-f*p*g;break;case"YXZ":this._x=f*u*h+l*p*g,this._y=l*p*h-f*u*g,this._z=l*u*g-f*p*h,this._w=l*u*h+f*p*g;break;case"ZXY":this._x=f*u*h-l*p*g,this._y=l*p*h+f*u*g,this._z=l*u*g+f*p*h,this._w=l*u*h-f*p*g;break;case"ZYX":this._x=f*u*h-l*p*g,this._y=l*p*h+f*u*g,this._z=l*u*g-f*p*h,this._w=l*u*h+f*p*g;break;case"YZX":this._x=f*u*h+l*p*g,this._y=l*p*h+f*u*g,this._z=l*u*g-f*p*h,this._w=l*u*h-f*p*g;break;case"XZY":this._x=f*u*h-l*p*g,this._y=l*p*h-f*u*g,this._z=l*u*g+f*p*h,this._w=l*u*h+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],r=e[4],s=e[8],a=e[1],o=e[5],c=e[9],l=e[2],u=e[6],h=e[10],f=i+o+h;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-c)*p,this._y=(s-l)*p,this._z=(a-r)*p}else if(i>o&&i>h){const p=2*Math.sqrt(1+i-o-h);this._w=(u-c)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+l)/p}else if(o>h){const p=2*Math.sqrt(1+o-i-h);this._w=(s-l)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(c+u)/p}else{const p=2*Math.sqrt(1+h-i-o);this._w=(a-r)/p,this._x=(s+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(fn(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,r=t._y,s=t._z,a=t._w,o=e._x,c=e._y,l=e._z,u=e._w;return this._x=i*u+a*o+r*l-s*c,this._y=r*u+a*c+s*o-i*l,this._z=s*u+a*l+i*c-r*o,this._w=a*u-i*o-r*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,r=this._y,s=this._z,a=this._w;let o=a*t._w+i*t._x+r*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;const c=1-o*o;if(c<=Number.EPSILON){const p=1-e;return this._w=p*a+e*this._w,this._x=p*i+e*this._x,this._y=p*r+e*this._y,this._z=p*s+e*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,o),h=Math.sin((1-e)*u)/l,f=Math.sin(e*u)/l;return this._w=a*h+this._w*f,this._x=i*h+this._x*f,this._y=r*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class mt{constructor(t=0,e=0,i=0){mt.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(xl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(xl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*r,this.y=s[1]*e+s[4]*i+s[7]*r,this.z=s[2]*e+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,r=this.z,s=t.elements,a=1/(s[3]*e+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*e+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*e+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(t){const e=this.x,i=this.y,r=this.z,s=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*r-o*i),u=2*(o*e-s*r),h=2*(s*i-a*e);return this.x=e+c*l+a*h-o*u,this.y=i+c*u+o*l-s*h,this.z=r+c*h+s*u-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*r,this.y=s[1]*e+s[5]*i+s[9]*r,this.z=s[2]*e+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,r=t.y,s=t.z,a=e.x,o=e.y,c=e.z;return this.x=r*c-s*o,this.y=s*a-i*c,this.z=i*o-r*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return zo.copy(this).projectOnVector(t),this.sub(zo)}reflect(t){return this.sub(zo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(fn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const zo=new mt,xl=new Ds;class Ls{constructor(t=new mt(1/0,1/0,1/0),e=new mt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ln.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ln.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Ln.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ln):Ln.fromBufferAttribute(s,a),Ln.applyMatrix4(t.matrixWorld),this.expandByPoint(Ln);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Bs.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Bs.copy(i.boundingBox)),Bs.applyMatrix4(t.matrixWorld),this.union(Bs)}const r=t.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ln),Ln.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Jr),zs.subVectors(this.max,Jr),sr.subVectors(t.a,Jr),or.subVectors(t.b,Jr),ar.subVectors(t.c,Jr),pi.subVectors(or,sr),mi.subVectors(ar,or),Fi.subVectors(sr,ar);let e=[0,-pi.z,pi.y,0,-mi.z,mi.y,0,-Fi.z,Fi.y,pi.z,0,-pi.x,mi.z,0,-mi.x,Fi.z,0,-Fi.x,-pi.y,pi.x,0,-mi.y,mi.x,0,-Fi.y,Fi.x,0];return!ko(e,sr,or,ar,zs)||(e=[1,0,0,0,1,0,0,0,1],!ko(e,sr,or,ar,zs))?!1:(ks.crossVectors(pi,mi),e=[ks.x,ks.y,ks.z],ko(e,sr,or,ar,zs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ln).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ln).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:($n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),$n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),$n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),$n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),$n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),$n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),$n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),$n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints($n),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const $n=[new mt,new mt,new mt,new mt,new mt,new mt,new mt,new mt],Ln=new mt,Bs=new Ls,sr=new mt,or=new mt,ar=new mt,pi=new mt,mi=new mt,Fi=new mt,Jr=new mt,zs=new mt,ks=new mt,Oi=new mt;function ko(n,t,e,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){Oi.fromArray(n,s);const o=r.x*Math.abs(Oi.x)+r.y*Math.abs(Oi.y)+r.z*Math.abs(Oi.z),c=t.dot(Oi),l=e.dot(Oi),u=i.dot(Oi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}const Jh=new Ls,Qr=new mt,Ho=new mt;class $c{constructor(t=new mt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Jh.setFromPoints(t).getCenter(i);let r=0;for(let s=0,a=t.length;s<a;s++)r=Math.max(r,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Qr.subVectors(t,this.center);const e=Qr.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(Qr,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ho.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Qr.copy(t.center).add(Ho)),this.expandByPoint(Qr.copy(t.center).sub(Ho))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Kn=new mt,Vo=new mt,Hs=new mt,gi=new mt,Go=new mt,Vs=new mt,Wo=new mt;class af{constructor(t=new mt,e=new mt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Kn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Kn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Kn.copy(this.origin).addScaledVector(this.direction,e),Kn.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){Vo.copy(t).add(e).multiplyScalar(.5),Hs.copy(e).sub(t).normalize(),gi.copy(this.origin).sub(Vo);const s=t.distanceTo(e)*.5,a=-this.direction.dot(Hs),o=gi.dot(this.direction),c=-gi.dot(Hs),l=gi.lengthSq(),u=Math.abs(1-a*a);let h,f,p,g;if(u>0)if(h=a*c-o,f=a*o-c,g=s*u,h>=0)if(f>=-g)if(f<=g){const _=1/u;h*=_,f*=_,p=h*(h+a*f+2*o)+f*(a*h+f+2*c)+l}else f=s,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*c)+l;else f=-s,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*c)+l;else f<=-g?(h=Math.max(0,-(-a*s+o)),f=h>0?-s:Math.min(Math.max(-s,-c),s),p=-h*h+f*(f+2*c)+l):f<=g?(h=0,f=Math.min(Math.max(-s,-c),s),p=f*(f+2*c)+l):(h=Math.max(0,-(a*s+o)),f=h>0?s:Math.min(Math.max(-s,-c),s),p=-h*h+f*(f+2*c)+l);else f=a>0?-s:s,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Vo).addScaledVector(Hs,f),p}intersectSphere(t,e){Kn.subVectors(t.center,this.origin);const i=Kn.dot(this.direction),r=Kn.dot(Kn)-i*i,s=t.radius*t.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,s,a,o,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(i=(t.min.x-f.x)*l,r=(t.max.x-f.x)*l):(i=(t.max.x-f.x)*l,r=(t.min.x-f.x)*l),u>=0?(s=(t.min.y-f.y)*u,a=(t.max.y-f.y)*u):(s=(t.max.y-f.y)*u,a=(t.min.y-f.y)*u),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),h>=0?(o=(t.min.z-f.z)*h,c=(t.max.z-f.z)*h):(o=(t.max.z-f.z)*h,c=(t.min.z-f.z)*h),i>c||o>r)||((o>i||i!==i)&&(i=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,Kn)!==null}intersectTriangle(t,e,i,r,s){Go.subVectors(e,t),Vs.subVectors(i,t),Wo.crossVectors(Go,Vs);let a=this.direction.dot(Wo),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;gi.subVectors(this.origin,t);const c=o*this.direction.dot(Vs.crossVectors(gi,Vs));if(c<0)return null;const l=o*this.direction.dot(Go.cross(gi));if(l<0||c+l>a)return null;const u=-o*gi.dot(Wo);return u<0?null:this.at(u/a,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class _e{constructor(t,e,i,r,s,a,o,c,l,u,h,f,p,g,_,m){_e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,a,o,c,l,u,h,f,p,g,_,m)}set(t,e,i,r,s,a,o,c,l,u,h,f,p,g,_,m){const d=this.elements;return d[0]=t,d[4]=e,d[8]=i,d[12]=r,d[1]=s,d[5]=a,d[9]=o,d[13]=c,d[2]=l,d[6]=u,d[10]=h,d[14]=f,d[3]=p,d[7]=g,d[11]=_,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _e().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,r=1/cr.setFromMatrixColumn(t,0).length(),s=1/cr.setFromMatrixColumn(t,1).length(),a=1/cr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,r=t.y,s=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){const f=a*u,p=a*h,g=o*u,_=o*h;e[0]=c*u,e[4]=-c*h,e[8]=l,e[1]=p+g*l,e[5]=f-_*l,e[9]=-o*c,e[2]=_-f*l,e[6]=g+p*l,e[10]=a*c}else if(t.order==="YXZ"){const f=c*u,p=c*h,g=l*u,_=l*h;e[0]=f+_*o,e[4]=g*o-p,e[8]=a*l,e[1]=a*h,e[5]=a*u,e[9]=-o,e[2]=p*o-g,e[6]=_+f*o,e[10]=a*c}else if(t.order==="ZXY"){const f=c*u,p=c*h,g=l*u,_=l*h;e[0]=f-_*o,e[4]=-a*h,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*u,e[9]=_-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const f=a*u,p=a*h,g=o*u,_=o*h;e[0]=c*u,e[4]=g*l-p,e[8]=f*l+_,e[1]=c*h,e[5]=_*l+f,e[9]=p*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const f=a*c,p=a*l,g=o*c,_=o*l;e[0]=c*u,e[4]=_-f*h,e[8]=g*h+p,e[1]=h,e[5]=a*u,e[9]=-o*u,e[2]=-l*u,e[6]=p*h+g,e[10]=f-_*h}else if(t.order==="XZY"){const f=a*c,p=a*l,g=o*c,_=o*l;e[0]=c*u,e[4]=-h,e[8]=l*u,e[1]=f*h+_,e[5]=a*u,e[9]=p*h-g,e[2]=g*h-p,e[6]=o*u,e[10]=_*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Qh,t,td)}lookAt(t,e,i){const r=this.elements;return _n.subVectors(t,e),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),_i.crossVectors(i,_n),_i.lengthSq()===0&&(Math.abs(i.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),_i.crossVectors(i,_n)),_i.normalize(),Gs.crossVectors(_n,_i),r[0]=_i.x,r[4]=Gs.x,r[8]=_n.x,r[1]=_i.y,r[5]=Gs.y,r[9]=_n.y,r[2]=_i.z,r[6]=Gs.z,r[10]=_n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,r=e.elements,s=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],u=i[1],h=i[5],f=i[9],p=i[13],g=i[2],_=i[6],m=i[10],d=i[14],x=i[3],M=i[7],S=i[11],C=i[15],y=r[0],R=r[4],T=r[8],E=r[12],v=r[1],b=r[5],P=r[9],L=r[13],A=r[2],D=r[6],U=r[10],z=r[14],I=r[3],W=r[7],G=r[11],j=r[15];return s[0]=a*y+o*v+c*A+l*I,s[4]=a*R+o*b+c*D+l*W,s[8]=a*T+o*P+c*U+l*G,s[12]=a*E+o*L+c*z+l*j,s[1]=u*y+h*v+f*A+p*I,s[5]=u*R+h*b+f*D+p*W,s[9]=u*T+h*P+f*U+p*G,s[13]=u*E+h*L+f*z+p*j,s[2]=g*y+_*v+m*A+d*I,s[6]=g*R+_*b+m*D+d*W,s[10]=g*T+_*P+m*U+d*G,s[14]=g*E+_*L+m*z+d*j,s[3]=x*y+M*v+S*A+C*I,s[7]=x*R+M*b+S*D+C*W,s[11]=x*T+M*P+S*U+C*G,s[15]=x*E+M*L+S*z+C*j,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],r=t[8],s=t[12],a=t[1],o=t[5],c=t[9],l=t[13],u=t[2],h=t[6],f=t[10],p=t[14],g=t[3],_=t[7],m=t[11],d=t[15];return g*(+s*c*h-r*l*h-s*o*f+i*l*f+r*o*p-i*c*p)+_*(+e*c*p-e*l*f+s*a*f-r*a*p+r*l*u-s*c*u)+m*(+e*l*h-e*o*p-s*a*h+i*a*p+s*o*u-i*l*u)+d*(-r*o*u-e*c*h+e*o*f+r*a*h-i*a*f+i*c*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],h=t[9],f=t[10],p=t[11],g=t[12],_=t[13],m=t[14],d=t[15],x=h*m*l-_*f*l+_*c*p-o*m*p-h*c*d+o*f*d,M=g*f*l-u*m*l-g*c*p+a*m*p+u*c*d-a*f*d,S=u*_*l-g*h*l+g*o*p-a*_*p-u*o*d+a*h*d,C=g*h*c-u*_*c-g*o*f+a*_*f+u*o*m-a*h*m,y=e*x+i*M+r*S+s*C;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/y;return t[0]=x*R,t[1]=(_*f*s-h*m*s-_*r*p+i*m*p+h*r*d-i*f*d)*R,t[2]=(o*m*s-_*c*s+_*r*l-i*m*l-o*r*d+i*c*d)*R,t[3]=(h*c*s-o*f*s-h*r*l+i*f*l+o*r*p-i*c*p)*R,t[4]=M*R,t[5]=(u*m*s-g*f*s+g*r*p-e*m*p-u*r*d+e*f*d)*R,t[6]=(g*c*s-a*m*s-g*r*l+e*m*l+a*r*d-e*c*d)*R,t[7]=(a*f*s-u*c*s+u*r*l-e*f*l-a*r*p+e*c*p)*R,t[8]=S*R,t[9]=(g*h*s-u*_*s-g*i*p+e*_*p+u*i*d-e*h*d)*R,t[10]=(a*_*s-g*o*s+g*i*l-e*_*l-a*i*d+e*o*d)*R,t[11]=(u*o*s-a*h*s-u*i*l+e*h*l+a*i*p-e*o*p)*R,t[12]=C*R,t[13]=(u*_*r-g*h*r+g*i*f-e*_*f-u*i*m+e*h*m)*R,t[14]=(g*o*r-a*_*r-g*i*c+e*_*c+a*i*m-e*o*m)*R,t[15]=(a*h*r-u*o*r+u*i*c-e*h*c-a*i*f+e*o*f)*R,this}scale(t){const e=this.elements,i=t.x,r=t.y,s=t.z;return e[0]*=i,e[4]*=r,e[8]*=s,e[1]*=i,e[5]*=r,e[9]*=s,e[2]*=i,e[6]*=r,e[10]*=s,e[3]*=i,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),r=Math.sin(e),s=1-i,a=t.x,o=t.y,c=t.z,l=s*a,u=s*o;return this.set(l*a+i,l*o-r*c,l*c+r*o,0,l*o+r*c,u*o+i,u*c-r*a,0,l*c-r*o,u*c+r*a,s*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,s,a){return this.set(1,i,s,0,t,1,a,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){const r=this.elements,s=e._x,a=e._y,o=e._z,c=e._w,l=s+s,u=a+a,h=o+o,f=s*l,p=s*u,g=s*h,_=a*u,m=a*h,d=o*h,x=c*l,M=c*u,S=c*h,C=i.x,y=i.y,R=i.z;return r[0]=(1-(_+d))*C,r[1]=(p+S)*C,r[2]=(g-M)*C,r[3]=0,r[4]=(p-S)*y,r[5]=(1-(f+d))*y,r[6]=(m+x)*y,r[7]=0,r[8]=(g+M)*R,r[9]=(m-x)*R,r[10]=(1-(f+_))*R,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){const r=this.elements;let s=cr.set(r[0],r[1],r[2]).length();const a=cr.set(r[4],r[5],r[6]).length(),o=cr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],Un.copy(this);const l=1/s,u=1/a,h=1/o;return Un.elements[0]*=l,Un.elements[1]*=l,Un.elements[2]*=l,Un.elements[4]*=u,Un.elements[5]*=u,Un.elements[6]*=u,Un.elements[8]*=h,Un.elements[9]*=h,Un.elements[10]*=h,e.setFromRotationMatrix(Un),i.x=s,i.y=a,i.z=o,this}makePerspective(t,e,i,r,s,a,o=ci){const c=this.elements,l=2*s/(e-t),u=2*s/(i-r),h=(e+t)/(e-t),f=(i+r)/(i-r);let p,g;if(o===ci)p=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(o===Eo)p=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,r,s,a,o=ci){const c=this.elements,l=1/(e-t),u=1/(i-r),h=1/(a-s),f=(e+t)*l,p=(i+r)*u;let g,_;if(o===ci)g=(a+s)*h,_=-2*h;else if(o===Eo)g=s*h,_=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const cr=new mt,Un=new _e,Qh=new mt(0,0,0),td=new mt(1,1,1),_i=new mt,Gs=new mt,_n=new mt,Ml=new _e,Sl=new Ds;class Yn{constructor(t=0,e=0,i=0,r=Yn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const r=t.elements,s=r[0],a=r[4],o=r[8],c=r[1],l=r[5],u=r[9],h=r[2],f=r[6],p=r[10];switch(e){case"XYZ":this._y=Math.asin(fn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-fn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(fn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-fn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(fn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-fn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Ml.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ml,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Sl.setFromEuler(this),this.setFromQuaternion(Sl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Yn.DEFAULT_ORDER="XYZ";class Kc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let ed=0;const yl=new mt,lr=new Ds,Zn=new _e,Ws=new mt,ts=new mt,nd=new mt,id=new Ds,El=new mt(1,0,0),bl=new mt(0,1,0),Tl=new mt(0,0,1),Al={type:"added"},rd={type:"removed"},ur={type:"childadded",child:null},Xo={type:"childremoved",child:null};class We extends Kr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ed++}),this.uuid=Ps(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=We.DEFAULT_UP.clone();const t=new mt,e=new Yn,i=new Ds,r=new mt(1,1,1);function s(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new _e},normalMatrix:{value:new jt}}),this.matrix=new _e,this.matrixWorld=new _e,this.matrixAutoUpdate=We.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=We.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Kc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return lr.setFromAxisAngle(t,e),this.quaternion.multiply(lr),this}rotateOnWorldAxis(t,e){return lr.setFromAxisAngle(t,e),this.quaternion.premultiply(lr),this}rotateX(t){return this.rotateOnAxis(El,t)}rotateY(t){return this.rotateOnAxis(bl,t)}rotateZ(t){return this.rotateOnAxis(Tl,t)}translateOnAxis(t,e){return yl.copy(t).applyQuaternion(this.quaternion),this.position.add(yl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(El,t)}translateY(t){return this.translateOnAxis(bl,t)}translateZ(t){return this.translateOnAxis(Tl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Zn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ws.copy(t):Ws.set(t,e,i);const r=this.parent;this.updateWorldMatrix(!0,!1),ts.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zn.lookAt(ts,Ws,this.up):Zn.lookAt(Ws,ts,this.up),this.quaternion.setFromRotationMatrix(Zn),r&&(Zn.extractRotation(r.matrixWorld),lr.setFromRotationMatrix(Zn),this.quaternion.premultiply(lr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Al),ur.child=t,this.dispatchEvent(ur),ur.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(rd),Xo.child=t,this.dispatchEvent(Xo),Xo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Zn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Zn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Zn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Al),ur.child=t,this.dispatchEvent(ur),ur.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ts,t,nd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ts,id,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];s(t.shapes,h)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(t.materials,this.material[c]));r.material=o}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];r.animations.push(s(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),l=a(t.textures),u=a(t.images),h=a(t.shapes),f=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=r,i;function a(o){const c=[];for(const l in o){const u=o[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const r=t.children[i];this.add(r.clone())}return this}}We.DEFAULT_UP=new mt(0,1,0);We.DEFAULT_MATRIX_AUTO_UPDATE=!0;We.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const In=new mt,jn=new mt,qo=new mt,Jn=new mt,fr=new mt,hr=new mt,wl=new mt,Yo=new mt,$o=new mt,Ko=new mt,Zo=new Te,jo=new Te,Jo=new Te;class Bn{constructor(t=new mt,e=new mt,i=new mt){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,r){r.subVectors(i,e),In.subVectors(t,e),r.cross(In);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,i,r,s){In.subVectors(r,e),jn.subVectors(i,e),qo.subVectors(t,e);const a=In.dot(In),o=In.dot(jn),c=In.dot(qo),l=jn.dot(jn),u=jn.dot(qo),h=a*l-o*o;if(h===0)return s.set(0,0,0),null;const f=1/h,p=(l*c-o*u)*f,g=(a*u-o*c)*f;return s.set(1-p-g,g,p)}static containsPoint(t,e,i,r){return this.getBarycoord(t,e,i,r,Jn)===null?!1:Jn.x>=0&&Jn.y>=0&&Jn.x+Jn.y<=1}static getInterpolation(t,e,i,r,s,a,o,c){return this.getBarycoord(t,e,i,r,Jn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Jn.x),c.addScaledVector(a,Jn.y),c.addScaledVector(o,Jn.z),c)}static getInterpolatedAttribute(t,e,i,r,s,a){return Zo.setScalar(0),jo.setScalar(0),Jo.setScalar(0),Zo.fromBufferAttribute(t,e),jo.fromBufferAttribute(t,i),Jo.fromBufferAttribute(t,r),a.setScalar(0),a.addScaledVector(Zo,s.x),a.addScaledVector(jo,s.y),a.addScaledVector(Jo,s.z),a}static isFrontFacing(t,e,i,r){return In.subVectors(i,e),jn.subVectors(t,e),In.cross(jn).dot(r)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,r){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,i,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return In.subVectors(this.c,this.b),jn.subVectors(this.a,this.b),In.cross(jn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Bn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Bn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,r,s){return Bn.getInterpolation(t,this.a,this.b,this.c,e,i,r,s)}containsPoint(t){return Bn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Bn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,r=this.b,s=this.c;let a,o;fr.subVectors(r,i),hr.subVectors(s,i),Yo.subVectors(t,i);const c=fr.dot(Yo),l=hr.dot(Yo);if(c<=0&&l<=0)return e.copy(i);$o.subVectors(t,r);const u=fr.dot($o),h=hr.dot($o);if(u>=0&&h<=u)return e.copy(r);const f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return a=c/(c-u),e.copy(i).addScaledVector(fr,a);Ko.subVectors(t,s);const p=fr.dot(Ko),g=hr.dot(Ko);if(g>=0&&p<=g)return e.copy(s);const _=p*l-c*g;if(_<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(i).addScaledVector(hr,o);const m=u*g-p*h;if(m<=0&&h-u>=0&&p-g>=0)return wl.subVectors(s,r),o=(h-u)/(h-u+(p-g)),e.copy(r).addScaledVector(wl,o);const d=1/(m+_+f);return a=_*d,o=f*d,e.copy(i).addScaledVector(fr,a).addScaledVector(hr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const cf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vi={h:0,s:0,l:0},Xs={h:0,s:0,l:0};function Qo(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class ne{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.toWorkingColorSpace(this,e),this}setRGB(t,e,i,r=ae.workingColorSpace){return this.r=t,this.g=e,this.b=i,ae.toWorkingColorSpace(this,r),this}setHSL(t,e,i,r=ae.workingColorSpace){if(t=Vh(t,1),e=fn(e,0,1),i=fn(i,0,1),e===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+e):i+e-i*e,a=2*i-s;this.r=Qo(a,s,t+1/3),this.g=Qo(a,s,t),this.b=Qo(a,s,t-1/3)}return ae.toWorkingColorSpace(this,r),this}setStyle(t,e=Sn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Sn){const i=cf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ui(t.r),this.g=ui(t.g),this.b=ui(t.b),this}copyLinearToSRGB(t){return this.r=Ir(t.r),this.g=Ir(t.g),this.b=Ir(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Sn){return ae.fromWorkingColorSpace(Ye.copy(this),t),Math.round(fn(Ye.r*255,0,255))*65536+Math.round(fn(Ye.g*255,0,255))*256+Math.round(fn(Ye.b*255,0,255))}getHexString(t=Sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.fromWorkingColorSpace(Ye.copy(this),e);const i=Ye.r,r=Ye.g,s=Ye.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let c,l;const u=(o+a)/2;if(o===a)c=0,l=0;else{const h=a-o;switch(l=u<=.5?h/(a+o):h/(2-a-o),a){case i:c=(r-s)/h+(r<s?6:0);break;case r:c=(s-i)/h+2;break;case s:c=(i-r)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=ae.workingColorSpace){return ae.fromWorkingColorSpace(Ye.copy(this),e),t.r=Ye.r,t.g=Ye.g,t.b=Ye.b,t}getStyle(t=Sn){ae.fromWorkingColorSpace(Ye.copy(this),t);const e=Ye.r,i=Ye.g,r=Ye.b;return t!==Sn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(vi),this.setHSL(vi.h+t,vi.s+e,vi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(vi),t.getHSL(Xs);const i=Fo(vi.h,Xs.h,e),r=Fo(vi.s,Xs.s,e),s=Fo(vi.l,Xs.l,e);return this.setHSL(i,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*r,this.g=s[1]*e+s[4]*i+s[7]*r,this.b=s[2]*e+s[5]*i+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ye=new ne;ne.NAMES=cf;let sd=0;class Us extends Kr{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sd++}),this.uuid=Ps(),this.name="",this.blending=Lr,this.side=Ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ha,this.blendDst=Va,this.blendEquation=Ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ne(0,0,0),this.blendAlpha=0,this.depthFunc=Br,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ul,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ir,this.stencilZFail=ir,this.stencilZPass=ir,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Lr&&(i.blending=this.blending),this.side!==Ui&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ha&&(i.blendSrc=this.blendSrc),this.blendDst!==Va&&(i.blendDst=this.blendDst),this.blendEquation!==Ki&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Br&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ul&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ir&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ir&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ir&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const c=s[o];delete c.metadata,a.push(c)}return a}if(e){const s=r(t.textures),a=r(t.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const r=e.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class lf extends Us{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=Gu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Le=new mt,qs=new fe;class Ee{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=fl,this.updateRanges=[],this.gpuType=ai,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)qs.fromBufferAttribute(this,e),qs.applyMatrix3(t),this.setXY(e,qs.x,qs.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix3(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix4(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.applyNormalMatrix(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.transformDirection(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=jr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=cn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=jr(e,this.array)),e}setX(t,e){return this.normalized&&(e=cn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=jr(e,this.array)),e}setY(t,e){return this.normalized&&(e=cn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=jr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=cn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=jr(e,this.array)),e}setW(t,e){return this.normalized&&(e=cn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=cn(e,this.array),i=cn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=cn(e,this.array),i=cn(i,this.array),r=cn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t*=this.itemSize,this.normalized&&(e=cn(e,this.array),i=cn(i,this.array),r=cn(r,this.array),s=cn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==fl&&(t.usage=this.usage),t}}class Is extends Ee{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class uf extends Ee{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class qn extends Ee{constructor(t,e,i){super(new Float32Array(t),e,i)}}let od=0;const An=new _e,ta=new We,dr=new mt,vn=new Ls,es=new Ls,Be=new mt;class Vn extends Kr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:od++}),this.uuid=Ps(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(rf(t)?uf:Is)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new jt().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return An.makeRotationFromQuaternion(t),this.applyMatrix4(An),this}rotateX(t){return An.makeRotationX(t),this.applyMatrix4(An),this}rotateY(t){return An.makeRotationY(t),this.applyMatrix4(An),this}rotateZ(t){return An.makeRotationZ(t),this.applyMatrix4(An),this}translate(t,e,i){return An.makeTranslation(t,e,i),this.applyMatrix4(An),this}scale(t,e,i){return An.makeScale(t,e,i),this.applyMatrix4(An),this}lookAt(t){return ta.lookAt(t),ta.updateMatrix(),this.applyMatrix4(ta.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(dr).negate(),this.translate(dr.x,dr.y,dr.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let r=0,s=t.length;r<s;r++){const a=t[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new qn(i,3))}else{for(let i=0,r=e.count;i<r;i++){const s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ls);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new mt(-1/0,-1/0,-1/0),new mt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){const s=e[i];vn.setFromBufferAttribute(s),this.morphTargetsRelative?(Be.addVectors(this.boundingBox.min,vn.min),this.boundingBox.expandByPoint(Be),Be.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint(Be)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $c);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new mt,1/0);return}if(t){const i=this.boundingSphere.center;if(vn.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){const o=e[s];es.setFromBufferAttribute(o),this.morphTargetsRelative?(Be.addVectors(vn.min,es.min),vn.expandByPoint(Be),Be.addVectors(vn.max,es.max),vn.expandByPoint(Be)):(vn.expandByPoint(es.min),vn.expandByPoint(es.max))}vn.getCenter(i);let r=0;for(let s=0,a=t.count;s<a;s++)Be.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared(Be));if(e)for(let s=0,a=e.length;s<a;s++){const o=e[s],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Be.fromBufferAttribute(o,l),c&&(dr.fromBufferAttribute(t,l),Be.add(dr)),r=Math.max(r,i.distanceToSquared(Be))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ee(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let T=0;T<i.count;T++)o[T]=new mt,c[T]=new mt;const l=new mt,u=new mt,h=new mt,f=new fe,p=new fe,g=new fe,_=new mt,m=new mt;function d(T,E,v){l.fromBufferAttribute(i,T),u.fromBufferAttribute(i,E),h.fromBufferAttribute(i,v),f.fromBufferAttribute(s,T),p.fromBufferAttribute(s,E),g.fromBufferAttribute(s,v),u.sub(l),h.sub(l),p.sub(f),g.sub(f);const b=1/(p.x*g.y-g.x*p.y);isFinite(b)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(b),m.copy(h).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(b),o[T].add(_),o[E].add(_),o[v].add(_),c[T].add(m),c[E].add(m),c[v].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let T=0,E=x.length;T<E;++T){const v=x[T],b=v.start,P=v.count;for(let L=b,A=b+P;L<A;L+=3)d(t.getX(L+0),t.getX(L+1),t.getX(L+2))}const M=new mt,S=new mt,C=new mt,y=new mt;function R(T){C.fromBufferAttribute(r,T),y.copy(C);const E=o[T];M.copy(E),M.sub(C.multiplyScalar(C.dot(E))).normalize(),S.crossVectors(y,E);const b=S.dot(c[T])<0?-1:1;a.setXYZW(T,M.x,M.y,M.z,b)}for(let T=0,E=x.length;T<E;++T){const v=x[T],b=v.start,P=v.count;for(let L=b,A=b+P;L<A;L+=3)R(t.getX(L+0)),R(t.getX(L+1)),R(t.getX(L+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ee(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);const r=new mt,s=new mt,a=new mt,o=new mt,c=new mt,l=new mt,u=new mt,h=new mt;if(t)for(let f=0,p=t.count;f<p;f+=3){const g=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);r.fromBufferAttribute(e,g),s.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,m),o.add(u),c.add(u),l.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,p=e.count;f<p;f+=3)r.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Be.fromBufferAttribute(t,e),Be.normalize(),t.setXYZ(e,Be.x,Be.y,Be.z)}toNonIndexed(){function t(o,c){const l=o.array,u=o.itemSize,h=o.normalized,f=new l.constructor(c.length*u);let p=0,g=0;for(let _=0,m=c.length;_<m;_++){o.isInterleavedBufferAttribute?p=c[_]*o.data.stride+o.offset:p=c[_]*u;for(let d=0;d<u;d++)f[g++]=l[p++]}return new Ee(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Vn,i=this.index.array,r=this.attributes;for(const o in r){const c=r[o],l=t(c,i);e.setAttribute(o,l)}const s=this.morphAttributes;for(const o in s){const c=[],l=s[o];for(let u=0,h=l.length;u<h;u++){const f=l[u],p=t(f,i);c.push(p)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){const p=l[h];u.push(p.toJSON(t.data))}u.length>0&&(r[c]=u,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const r=t.attributes;for(const l in r){const u=r[l];this.setAttribute(l,u.clone(e))}const s=t.morphAttributes;for(const l in s){const u=[],h=s[l];for(let f=0,p=h.length;f<p;f++)u.push(h[f].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,u=a.length;l<u;l++){const h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Rl=new _e,Bi=new af,Ys=new $c,Cl=new mt,$s=new mt,Ks=new mt,Zs=new mt,ea=new mt,js=new mt,Pl=new mt,Js=new mt;class Pn extends We{constructor(t=new Vn,e=new lf){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(r,t);const o=this.morphTargetInfluences;if(s&&o){js.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const u=o[c],h=s[c];u!==0&&(ea.fromBufferAttribute(h,t),a?js.addScaledVector(ea,u):js.addScaledVector(ea.sub(e),u))}e.add(js)}return e}raycast(t,e){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ys.copy(i.boundingSphere),Ys.applyMatrix4(s),Bi.copy(t.ray).recast(t.near),!(Ys.containsPoint(Bi.origin)===!1&&(Bi.intersectSphere(Ys,Cl)===null||Bi.origin.distanceToSquared(Cl)>(t.far-t.near)**2))&&(Rl.copy(s).invert(),Bi.copy(t.ray).applyMatrix4(Rl),!(i.boundingBox!==null&&Bi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Bi)))}_computeIntersections(t,e,i){let r;const s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){const m=f[g],d=a[m.materialIndex],x=Math.max(m.start,p.start),M=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let S=x,C=M;S<C;S+=3){const y=o.getX(S),R=o.getX(S+1),T=o.getX(S+2);r=Qs(this,d,t,i,l,u,h,y,R,T),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{const g=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let m=g,d=_;m<d;m+=3){const x=o.getX(m),M=o.getX(m+1),S=o.getX(m+2);r=Qs(this,a,t,i,l,u,h,x,M,S),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){const m=f[g],d=a[m.materialIndex],x=Math.max(m.start,p.start),M=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let S=x,C=M;S<C;S+=3){const y=S,R=S+1,T=S+2;r=Qs(this,d,t,i,l,u,h,y,R,T),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{const g=Math.max(0,p.start),_=Math.min(c.count,p.start+p.count);for(let m=g,d=_;m<d;m+=3){const x=m,M=m+1,S=m+2;r=Qs(this,a,t,i,l,u,h,x,M,S),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}}}function ad(n,t,e,i,r,s,a,o){let c;if(t.side===hn?c=i.intersectTriangle(a,s,r,!0,o):c=i.intersectTriangle(r,s,a,t.side===Ui,o),c===null)return null;Js.copy(o),Js.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(Js);return l<e.near||l>e.far?null:{distance:l,point:Js.clone(),object:n}}function Qs(n,t,e,i,r,s,a,o,c,l){n.getVertexPosition(o,$s),n.getVertexPosition(c,Ks),n.getVertexPosition(l,Zs);const u=ad(n,t,e,i,$s,Ks,Zs,Pl);if(u){const h=new mt;Bn.getBarycoord(Pl,$s,Ks,Zs,h),r&&(u.uv=Bn.getInterpolatedAttribute(r,o,c,l,h,new fe)),s&&(u.uv1=Bn.getInterpolatedAttribute(s,o,c,l,h,new fe)),a&&(u.normal=Bn.getInterpolatedAttribute(a,o,c,l,h,new mt),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const f={a:o,b:c,c:l,normal:new mt,materialIndex:0};Bn.getNormal($s,Ks,Zs,f.normal),u.face=f,u.barycoord=h}return u}class Ns extends Vn{constructor(t=1,e=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const c=[],l=[],u=[],h=[];let f=0,p=0;g("z","y","x",-1,-1,i,e,t,a,s,0),g("z","y","x",1,-1,i,e,-t,a,s,1),g("x","z","y",1,1,t,i,e,r,a,2),g("x","z","y",1,-1,t,i,-e,r,a,3),g("x","y","z",1,-1,t,e,i,r,s,4),g("x","y","z",-1,-1,t,e,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new qn(l,3)),this.setAttribute("normal",new qn(u,3)),this.setAttribute("uv",new qn(h,2));function g(_,m,d,x,M,S,C,y,R,T,E){const v=S/R,b=C/T,P=S/2,L=C/2,A=y/2,D=R+1,U=T+1;let z=0,I=0;const W=new mt;for(let G=0;G<U;G++){const j=G*b-L;for(let st=0;st<D;st++){const ft=st*v-P;W[_]=ft*x,W[m]=j*M,W[d]=A,l.push(W.x,W.y,W.z),W[_]=0,W[m]=0,W[d]=y>0?1:-1,u.push(W.x,W.y,W.z),h.push(st/R),h.push(1-G/T),z+=1}}for(let G=0;G<T;G++)for(let j=0;j<R;j++){const st=f+j+D*G,ft=f+j+D*(G+1),V=f+(j+1)+D*(G+1),$=f+(j+1)+D*G;c.push(st,ft,$),c.push(ft,V,$),I+=6}o.addGroup(p,I,E),p+=I,f+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ns(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Gr(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const r=n[e][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone():Array.isArray(r)?t[e][i]=r.slice():t[e][i]=r}}return t}function en(n){const t={};for(let e=0;e<n.length;e++){const i=Gr(n[e]);for(const r in i)t[r]=i[r]}return t}function cd(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function ff(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}const ld={clone:Gr,merge:en};var ud=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ii extends Us{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ud,this.fragmentShader=fd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Gr(t.uniforms),this.uniformsGroups=cd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?e.uniforms[r]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[r]={type:"m4",value:a.toArray()}:e.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class hf extends We{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _e,this.projectionMatrix=new _e,this.projectionMatrixInverse=new _e,this.coordinateSystem=ci}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const xi=new mt,Dl=new fe,Ll=new fe;class On extends hf{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Tc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(No*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Tc*2*Math.atan(Math.tan(No*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(xi.x,xi.y).multiplyScalar(-t/xi.z),xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(xi.x,xi.y).multiplyScalar(-t/xi.z)}getViewSize(t,e){return this.getViewBounds(t,Dl,Ll),e.subVectors(Ll,Dl)}setViewOffset(t,e,i,r,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(No*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/c,e-=a.offsetY*i/l,r*=a.width/c,i*=a.height/l}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const pr=-90,mr=1;class hd extends We{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new On(pr,mr,t,e);r.layers=this.layers,this.add(r);const s=new On(pr,mr,t,e);s.layers=this.layers,this.add(s);const a=new On(pr,mr,t,e);a.layers=this.layers,this.add(a);const o=new On(pr,mr,t,e);o.layers=this.layers,this.add(o);const c=new On(pr,mr,t,e);c.layers=this.layers,this.add(c);const l=new On(pr,mr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,r,s,a,o,c]=e;for(const l of e)this.remove(l);if(t===ci)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Eo)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,c,l,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,r),t.render(e,s),t.setRenderTarget(i,1,r),t.render(e,a),t.setRenderTarget(i,2,r),t.render(e,o),t.setRenderTarget(i,3,r),t.render(e,c),t.setRenderTarget(i,4,r),t.render(e,l),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,r),t.render(e,u),t.setRenderTarget(h,f,p),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class df extends on{constructor(t,e,i,r,s,a,o,c,l,u){t=t!==void 0?t:[],e=e!==void 0?e:zr,super(t,e,i,r,s,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class dd extends nr{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new df(r,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Cn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ns(5,5,5),s=new Ii({name:"CubemapFromEquirect",uniforms:Gr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:hn,blending:Ci});s.uniforms.tEquirect.value=e;const a=new Pn(r,s),o=e.minFilter;return e.minFilter===oi&&(e.minFilter=Cn),new hd(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,r){const s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,r);t.setRenderTarget(s)}}const na=new mt,pd=new mt,md=new jt;class Wi{constructor(t=new mt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const r=na.subVectors(i,e).cross(pd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(na),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||md.getNormalMatrix(t),r=this.coplanarPoint(na).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const zi=new $c,to=new mt;class Zc{constructor(t=new Wi,e=new Wi,i=new Wi,r=new Wi,s=new Wi,a=new Wi){this.planes=[t,e,i,r,s,a]}set(t,e,i,r,s,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ci){const i=this.planes,r=t.elements,s=r[0],a=r[1],o=r[2],c=r[3],l=r[4],u=r[5],h=r[6],f=r[7],p=r[8],g=r[9],_=r[10],m=r[11],d=r[12],x=r[13],M=r[14],S=r[15];if(i[0].setComponents(c-s,f-l,m-p,S-d).normalize(),i[1].setComponents(c+s,f+l,m+p,S+d).normalize(),i[2].setComponents(c+a,f+u,m+g,S+x).normalize(),i[3].setComponents(c-a,f-u,m-g,S-x).normalize(),i[4].setComponents(c-o,f-h,m-_,S-M).normalize(),e===ci)i[5].setComponents(c+o,f+h,m+_,S+M).normalize();else if(e===Eo)i[5].setComponents(o,h,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),zi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),zi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(zi)}intersectsSprite(t){return zi.center.set(0,0,0),zi.radius=.7071067811865476,zi.applyMatrix4(t.matrixWorld),this.intersectsSphere(zi)}intersectsSphere(t){const e=this.planes,i=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const r=e[i];if(to.x=r.normal.x>0?t.max.x:t.min.x,to.y=r.normal.y>0?t.max.y:t.min.y,to.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(to)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function pf(){let n=null,t=!1,e=null,i=null;function r(s,a){e(s,a),i=n.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(r),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function gd(n){const t=new WeakMap;function e(o,c){const l=o.array,u=o.usage,h=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,u),o.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,c,l){const u=c.array,h=c.updateRanges;if(n.bindBuffer(l,o),h.length===0)n.bufferSubData(l,0,u);else{h.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<h.length;p++){const g=h[f],_=h[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,h[f]=_)}h.length=f+1;for(let p=0,g=h.length;p<g;p++){const _=h[p];n.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(n.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:r,remove:s,update:a}}class Do extends Vn{constructor(t=1,e=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:r};const s=t/2,a=e/2,o=Math.floor(i),c=Math.floor(r),l=o+1,u=c+1,h=t/o,f=e/c,p=[],g=[],_=[],m=[];for(let d=0;d<u;d++){const x=d*f-a;for(let M=0;M<l;M++){const S=M*h-s;g.push(S,-x,0),_.push(0,0,1),m.push(M/o),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let x=0;x<o;x++){const M=x+l*d,S=x+l*(d+1),C=x+1+l*(d+1),y=x+1+l*d;p.push(M,S,y),p.push(S,C,y)}this.setIndex(p),this.setAttribute("position",new qn(g,3)),this.setAttribute("normal",new qn(_,3)),this.setAttribute("uv",new qn(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Do(t.width,t.height,t.widthSegments,t.heightSegments)}}var _d=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vd=`#ifdef USE_ALPHAHASH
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
#endif`,xd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Md=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,yd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ed=`#ifdef USE_AOMAP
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
#endif`,bd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Td=`#ifdef USE_BATCHING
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
#endif`,Ad=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Pd=`#ifdef USE_IRIDESCENCE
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
#endif`,Dd=`#ifdef USE_BUMPMAP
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
#endif`,Ld=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ud=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Id=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Nd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Od=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Bd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,zd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,kd=`#define PI 3.141592653589793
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
} // validated`,Hd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Vd=`vec3 transformedNormal = objectNormal;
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
#endif`,Gd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yd="gl_FragColor = linearToOutputTexel( gl_FragColor );",$d=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Kd=`#ifdef USE_ENVMAP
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
#endif`,Zd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,jd=`#ifdef USE_ENVMAP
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
#endif`,Jd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qd=`#ifdef USE_ENVMAP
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
#endif`,tp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ep=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,np=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ip=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rp=`#ifdef USE_GRADIENTMAP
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
}`,sp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,op=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ap=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cp=`uniform bool receiveShadow;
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
#endif`,lp=`#ifdef USE_ENVMAP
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
#endif`,up=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pp=`PhysicalMaterial material;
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
#endif`,mp=`struct PhysicalMaterial {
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
}`,gp=`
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
#endif`,_p=`#if defined( RE_IndirectDiffuse )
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
#endif`,vp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ep=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ap=`#if defined( USE_POINTS_UV )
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
#endif`,wp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Pp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Dp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lp=`#ifdef USE_MORPHTARGETS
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
#endif`,Up=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ip=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Np=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Fp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Op=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,zp=`#ifdef USE_NORMALMAP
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
#endif`,kp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,qp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Yp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$p=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Kp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Zp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,em=`float getShadowMask() {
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
}`,nm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,im=`#ifdef USE_SKINNING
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
#endif`,rm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sm=`#ifdef USE_SKINNING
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
#endif`,om=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,am=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,um=`#ifdef USE_TRANSMISSION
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
#endif`,fm=`#ifdef USE_TRANSMISSION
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
#endif`,hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const gm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_m=`uniform sampler2D t2D;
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
}`,vm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ym=`#include <common>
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
}`,Em=`#if DEPTH_PACKING == 3200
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
}`,bm=`#define DISTANCE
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
}`,Tm=`#define DISTANCE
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
}`,Am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rm=`uniform float scale;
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
}`,Cm=`uniform vec3 diffuse;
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
}`,Pm=`#include <common>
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
}`,Dm=`uniform vec3 diffuse;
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
}`,Lm=`#define LAMBERT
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
}`,Um=`#define LAMBERT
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
}`,Im=`#define MATCAP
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
}`,Nm=`#define MATCAP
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
}`,Fm=`#define NORMAL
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
}`,Om=`#define NORMAL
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
}`,Bm=`#define PHONG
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
}`,zm=`#define PHONG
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
}`,km=`#define STANDARD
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
}`,Hm=`#define STANDARD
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
}`,Vm=`#define TOON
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
}`,Gm=`#define TOON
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
}`,Wm=`uniform float size;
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
}`,Xm=`uniform vec3 diffuse;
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
}`,qm=`#include <common>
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
}`,Ym=`uniform vec3 color;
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
}`,$m=`uniform float rotation;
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
}`,Km=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:_d,alphahash_pars_fragment:vd,alphamap_fragment:xd,alphamap_pars_fragment:Md,alphatest_fragment:Sd,alphatest_pars_fragment:yd,aomap_fragment:Ed,aomap_pars_fragment:bd,batching_pars_vertex:Td,batching_vertex:Ad,begin_vertex:wd,beginnormal_vertex:Rd,bsdfs:Cd,iridescence_fragment:Pd,bumpmap_pars_fragment:Dd,clipping_planes_fragment:Ld,clipping_planes_pars_fragment:Ud,clipping_planes_pars_vertex:Id,clipping_planes_vertex:Nd,color_fragment:Fd,color_pars_fragment:Od,color_pars_vertex:Bd,color_vertex:zd,common:kd,cube_uv_reflection_fragment:Hd,defaultnormal_vertex:Vd,displacementmap_pars_vertex:Gd,displacementmap_vertex:Wd,emissivemap_fragment:Xd,emissivemap_pars_fragment:qd,colorspace_fragment:Yd,colorspace_pars_fragment:$d,envmap_fragment:Kd,envmap_common_pars_fragment:Zd,envmap_pars_fragment:jd,envmap_pars_vertex:Jd,envmap_physical_pars_fragment:lp,envmap_vertex:Qd,fog_vertex:tp,fog_pars_vertex:ep,fog_fragment:np,fog_pars_fragment:ip,gradientmap_pars_fragment:rp,lightmap_pars_fragment:sp,lights_lambert_fragment:op,lights_lambert_pars_fragment:ap,lights_pars_begin:cp,lights_toon_fragment:up,lights_toon_pars_fragment:fp,lights_phong_fragment:hp,lights_phong_pars_fragment:dp,lights_physical_fragment:pp,lights_physical_pars_fragment:mp,lights_fragment_begin:gp,lights_fragment_maps:_p,lights_fragment_end:vp,logdepthbuf_fragment:xp,logdepthbuf_pars_fragment:Mp,logdepthbuf_pars_vertex:Sp,logdepthbuf_vertex:yp,map_fragment:Ep,map_pars_fragment:bp,map_particle_fragment:Tp,map_particle_pars_fragment:Ap,metalnessmap_fragment:wp,metalnessmap_pars_fragment:Rp,morphinstance_vertex:Cp,morphcolor_vertex:Pp,morphnormal_vertex:Dp,morphtarget_pars_vertex:Lp,morphtarget_vertex:Up,normal_fragment_begin:Ip,normal_fragment_maps:Np,normal_pars_fragment:Fp,normal_pars_vertex:Op,normal_vertex:Bp,normalmap_pars_fragment:zp,clearcoat_normal_fragment_begin:kp,clearcoat_normal_fragment_maps:Hp,clearcoat_pars_fragment:Vp,iridescence_pars_fragment:Gp,opaque_fragment:Wp,packing:Xp,premultiplied_alpha_fragment:qp,project_vertex:Yp,dithering_fragment:$p,dithering_pars_fragment:Kp,roughnessmap_fragment:Zp,roughnessmap_pars_fragment:jp,shadowmap_pars_fragment:Jp,shadowmap_pars_vertex:Qp,shadowmap_vertex:tm,shadowmask_pars_fragment:em,skinbase_vertex:nm,skinning_pars_vertex:im,skinning_vertex:rm,skinnormal_vertex:sm,specularmap_fragment:om,specularmap_pars_fragment:am,tonemapping_fragment:cm,tonemapping_pars_fragment:lm,transmission_fragment:um,transmission_pars_fragment:fm,uv_pars_fragment:hm,uv_pars_vertex:dm,uv_vertex:pm,worldpos_vertex:mm,background_vert:gm,background_frag:_m,backgroundCube_vert:vm,backgroundCube_frag:xm,cube_vert:Mm,cube_frag:Sm,depth_vert:ym,depth_frag:Em,distanceRGBA_vert:bm,distanceRGBA_frag:Tm,equirect_vert:Am,equirect_frag:wm,linedashed_vert:Rm,linedashed_frag:Cm,meshbasic_vert:Pm,meshbasic_frag:Dm,meshlambert_vert:Lm,meshlambert_frag:Um,meshmatcap_vert:Im,meshmatcap_frag:Nm,meshnormal_vert:Fm,meshnormal_frag:Om,meshphong_vert:Bm,meshphong_frag:zm,meshphysical_vert:km,meshphysical_frag:Hm,meshtoon_vert:Vm,meshtoon_frag:Gm,points_vert:Wm,points_frag:Xm,shadow_vert:qm,shadow_frag:Ym,sprite_vert:$m,sprite_frag:Km},Ft={common:{diffuse:{value:new ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new ne(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},Wn={basic:{uniforms:en([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:en([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new ne(0)}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:en([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new ne(0)},specular:{value:new ne(1118481)},shininess:{value:30}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:en([Ft.common,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.roughnessmap,Ft.metalnessmap,Ft.fog,Ft.lights,{emissive:{value:new ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:en([Ft.common,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.gradientmap,Ft.fog,Ft.lights,{emissive:{value:new ne(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:en([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:en([Ft.points,Ft.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:en([Ft.common,Ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:en([Ft.common,Ft.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:en([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:en([Ft.sprite,Ft.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distanceRGBA:{uniforms:en([Ft.common,Ft.displacementmap,{referencePosition:{value:new mt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distanceRGBA_vert,fragmentShader:te.distanceRGBA_frag},shadow:{uniforms:en([Ft.lights,Ft.fog,{color:{value:new ne(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};Wn.physical={uniforms:en([Wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new ne(0)},specularColor:{value:new ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};const eo={r:0,b:0,g:0},ki=new Yn,Zm=new _e;function jm(n,t,e,i,r,s,a){const o=new ne(0);let c=s===!0?0:1,l,u,h=null,f=0,p=null;function g(x){let M=x.isScene===!0?x.background:null;return M&&M.isTexture&&(M=(x.backgroundBlurriness>0?e:t).get(M)),M}function _(x){let M=!1;const S=g(x);S===null?d(o,c):S&&S.isColor&&(d(S,1),M=!0);const C=n.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(x,M){const S=g(M);S&&(S.isCubeTexture||S.mapping===Co)?(u===void 0&&(u=new Pn(new Ns(1,1,1),new Ii({name:"BackgroundCubeMaterial",uniforms:Gr(Wn.backgroundCube.uniforms),vertexShader:Wn.backgroundCube.vertexShader,fragmentShader:Wn.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(C,y,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),ki.copy(M.backgroundRotation),ki.x*=-1,ki.y*=-1,ki.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(ki.y*=-1,ki.z*=-1),u.material.uniforms.envMap.value=S,u.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Zm.makeRotationFromEuler(ki)),u.material.toneMapped=ae.getTransfer(S.colorSpace)!==Me,(h!==S||f!==S.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,h=S,f=S.version,p=n.toneMapping),u.layers.enableAll(),x.unshift(u,u.geometry,u.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Pn(new Do(2,2),new Ii({name:"BackgroundMaterial",uniforms:Gr(Wn.background.uniforms),vertexShader:Wn.background.vertexShader,fragmentShader:Wn.background.fragmentShader,side:Ui,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ae.getTransfer(S.colorSpace)!==Me,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||f!==S.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,h=S,f=S.version,p=n.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function d(x,M){x.getRGB(eo,ff(n)),i.buffers.color.setClear(eo.r,eo.g,eo.b,M,a)}return{getClearColor:function(){return o},setClearColor:function(x,M=1){o.set(x),c=M,d(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,d(o,c)},render:_,addToRenderList:m}}function Jm(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null);let s=r,a=!1;function o(v,b,P,L,A){let D=!1;const U=h(L,P,b);s!==U&&(s=U,l(s.object)),D=p(v,L,P,A),D&&g(v,L,P,A),A!==null&&t.update(A,n.ELEMENT_ARRAY_BUFFER),(D||a)&&(a=!1,S(v,b,P,L),A!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(A).buffer))}function c(){return n.createVertexArray()}function l(v){return n.bindVertexArray(v)}function u(v){return n.deleteVertexArray(v)}function h(v,b,P){const L=P.wireframe===!0;let A=i[v.id];A===void 0&&(A={},i[v.id]=A);let D=A[b.id];D===void 0&&(D={},A[b.id]=D);let U=D[L];return U===void 0&&(U=f(c()),D[L]=U),U}function f(v){const b=[],P=[],L=[];for(let A=0;A<e;A++)b[A]=0,P[A]=0,L[A]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:P,attributeDivisors:L,object:v,attributes:{},index:null}}function p(v,b,P,L){const A=s.attributes,D=b.attributes;let U=0;const z=P.getAttributes();for(const I in z)if(z[I].location>=0){const G=A[I];let j=D[I];if(j===void 0&&(I==="instanceMatrix"&&v.instanceMatrix&&(j=v.instanceMatrix),I==="instanceColor"&&v.instanceColor&&(j=v.instanceColor)),G===void 0||G.attribute!==j||j&&G.data!==j.data)return!0;U++}return s.attributesNum!==U||s.index!==L}function g(v,b,P,L){const A={},D=b.attributes;let U=0;const z=P.getAttributes();for(const I in z)if(z[I].location>=0){let G=D[I];G===void 0&&(I==="instanceMatrix"&&v.instanceMatrix&&(G=v.instanceMatrix),I==="instanceColor"&&v.instanceColor&&(G=v.instanceColor));const j={};j.attribute=G,G&&G.data&&(j.data=G.data),A[I]=j,U++}s.attributes=A,s.attributesNum=U,s.index=L}function _(){const v=s.newAttributes;for(let b=0,P=v.length;b<P;b++)v[b]=0}function m(v){d(v,0)}function d(v,b){const P=s.newAttributes,L=s.enabledAttributes,A=s.attributeDivisors;P[v]=1,L[v]===0&&(n.enableVertexAttribArray(v),L[v]=1),A[v]!==b&&(n.vertexAttribDivisor(v,b),A[v]=b)}function x(){const v=s.newAttributes,b=s.enabledAttributes;for(let P=0,L=b.length;P<L;P++)b[P]!==v[P]&&(n.disableVertexAttribArray(P),b[P]=0)}function M(v,b,P,L,A,D,U){U===!0?n.vertexAttribIPointer(v,b,P,A,D):n.vertexAttribPointer(v,b,P,L,A,D)}function S(v,b,P,L){_();const A=L.attributes,D=P.getAttributes(),U=b.defaultAttributeValues;for(const z in D){const I=D[z];if(I.location>=0){let W=A[z];if(W===void 0&&(z==="instanceMatrix"&&v.instanceMatrix&&(W=v.instanceMatrix),z==="instanceColor"&&v.instanceColor&&(W=v.instanceColor)),W!==void 0){const G=W.normalized,j=W.itemSize,st=t.get(W);if(st===void 0)continue;const ft=st.buffer,V=st.type,$=st.bytesPerElement,rt=V===n.INT||V===n.UNSIGNED_INT||W.gpuType===Hc;if(W.isInterleavedBufferAttribute){const k=W.data,H=k.stride,Z=W.offset;if(k.isInstancedInterleavedBuffer){for(let Y=0;Y<I.locationSize;Y++)d(I.location+Y,k.meshPerAttribute);v.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let Y=0;Y<I.locationSize;Y++)m(I.location+Y);n.bindBuffer(n.ARRAY_BUFFER,ft);for(let Y=0;Y<I.locationSize;Y++)M(I.location+Y,j/I.locationSize,V,G,H*$,(Z+j/I.locationSize*Y)*$,rt)}else{if(W.isInstancedBufferAttribute){for(let k=0;k<I.locationSize;k++)d(I.location+k,W.meshPerAttribute);v.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let k=0;k<I.locationSize;k++)m(I.location+k);n.bindBuffer(n.ARRAY_BUFFER,ft);for(let k=0;k<I.locationSize;k++)M(I.location+k,j/I.locationSize,V,G,j*$,j/I.locationSize*k*$,rt)}}else if(U!==void 0){const G=U[z];if(G!==void 0)switch(G.length){case 2:n.vertexAttrib2fv(I.location,G);break;case 3:n.vertexAttrib3fv(I.location,G);break;case 4:n.vertexAttrib4fv(I.location,G);break;default:n.vertexAttrib1fv(I.location,G)}}}}x()}function C(){T();for(const v in i){const b=i[v];for(const P in b){const L=b[P];for(const A in L)u(L[A].object),delete L[A];delete b[P]}delete i[v]}}function y(v){if(i[v.id]===void 0)return;const b=i[v.id];for(const P in b){const L=b[P];for(const A in L)u(L[A].object),delete L[A];delete b[P]}delete i[v.id]}function R(v){for(const b in i){const P=i[b];if(P[v.id]===void 0)continue;const L=P[v.id];for(const A in L)u(L[A].object),delete L[A];delete P[v.id]}}function T(){E(),a=!0,s!==r&&(s=r,l(s.object))}function E(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:T,resetDefaultState:E,dispose:C,releaseStatesOfGeometry:y,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:m,disableUnusedAttributes:x}}function Qm(n,t,e){let i;function r(l){i=l}function s(l,u){n.drawArrays(i,l,u),e.update(u,i,1)}function a(l,u,h){h!==0&&(n.drawArraysInstanced(i,l,u,h),e.update(u,i,h))}function o(l,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,h);let p=0;for(let g=0;g<h;g++)p+=u[g];e.update(p,i,1)}function c(l,u,h,f){if(h===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)a(l[g],u[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(i,l,0,u,0,f,0,h);let g=0;for(let _=0;_<h;_++)g+=u[_]*f[_];e.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function t0(n,t,e,i){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");r=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(R){return!(R!==kn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){const T=R===Cs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==fi&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==ai&&!T)}function c(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const h=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,y=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:S,vertexTextures:C,maxSamples:y}}function e0(n){const t=this;let e=null,i=0,r=!1,s=!1;const a=new Wi,o=new jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const p=h.length!==0||f||i!==0||r;return r=f,i=h.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,p){const g=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,d=n.get(h);if(!r||g===null||g.length===0||s&&!m)s?u(null):l();else{const x=s?0:i,M=x*4;let S=d.clippingState||null;c.value=S,S=u(g,f,M,p);for(let C=0;C!==M;++C)S[C]=e[C];d.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(h,f,p,g){const _=h!==null?h.length:0;let m=null;if(_!==0){if(m=c.value,g!==!0||m===null){const d=p+_*4,x=f.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<d)&&(m=new Float32Array(d));for(let M=0,S=p;M!==_;++M,S+=4)a.copy(h[M]).applyMatrix4(x,o),a.normal.toArray(m,S),m[S+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function n0(n){let t=new WeakMap;function e(a,o){return o===Za?a.mapping=zr:o===ja&&(a.mapping=kr),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===Za||o===ja)if(t.has(a)){const c=t.get(a).texture;return e(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new dd(c.height);return l.fromEquirectangularTexture(n,a),t.set(a,l),a.addEventListener("dispose",r),e(l.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}class mf extends hf{constructor(t=-1,e=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-t,a=i+t,o=r+e,c=r-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Rr=4,Ul=[.125,.215,.35,.446,.526,.582],Zi=20,ia=new mf,Il=new ne;let ra=null,sa=0,oa=0,aa=!1;const Xi=(1+Math.sqrt(5))/2,gr=1/Xi,Nl=[new mt(-Xi,gr,0),new mt(Xi,gr,0),new mt(-gr,0,Xi),new mt(gr,0,Xi),new mt(0,Xi,-gr),new mt(0,Xi,gr),new mt(-1,1,-1),new mt(1,1,-1),new mt(-1,1,1),new mt(1,1,1)];class Fl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,r=100){ra=this._renderer.getRenderTarget(),sa=this._renderer.getActiveCubeFace(),oa=this._renderer.getActiveMipmapLevel(),aa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,i,r,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ra,sa,oa),this._renderer.xr.enabled=aa,t.scissorTest=!1,no(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===zr||t.mapping===kr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ra=this._renderer.getRenderTarget(),sa=this._renderer.getActiveCubeFace(),oa=this._renderer.getActiveMipmapLevel(),aa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Cn,minFilter:Cn,generateMipmaps:!1,type:Cs,format:kn,colorSpace:$r,depthBuffer:!1},r=Ol(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ol(t,e,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=i0(s)),this._blurMaterial=r0(s,t,e)}return r}_compileMaterial(t){const e=new Pn(this._lodPlanes[0],t);this._renderer.compile(e,ia)}_sceneToCubeUV(t,e,i,r){const o=new On(90,1,e,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(Il),u.toneMapping=Pi,u.autoClear=!1;const p=new lf({name:"PMREM.Background",side:hn,depthWrite:!1,depthTest:!1}),g=new Pn(new Ns,p);let _=!1;const m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,_=!0):(p.color.copy(Il),_=!0);for(let d=0;d<6;d++){const x=d%3;x===0?(o.up.set(0,c[d],0),o.lookAt(l[d],0,0)):x===1?(o.up.set(0,0,c[d]),o.lookAt(0,l[d],0)):(o.up.set(0,c[d],0),o.lookAt(0,0,l[d]));const M=this._cubeSize;no(r,x*M,d>2?M:0,M,M),u.setRenderTarget(r),_&&u.render(g,o),u.render(t,o)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=h,t.background=m}_textureToCubeUV(t,e){const i=this._renderer,r=t.mapping===zr||t.mapping===kr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=zl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Bl());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new Pn(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;const c=this._cubeSize;no(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(a,ia)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Nl[(r-s-1)%Nl.length];this._blur(t,s-1,s,a,o)}e.autoClear=i}_blur(t,e,i,r,s){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,r,"latitudinal",s),this._halfBlur(a,t,i,i,r,"longitudinal",s)}_halfBlur(t,e,i,r,s,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new Pn(this._lodPlanes[r],l),f=l.uniforms,p=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Zi-1),_=s/g,m=isFinite(s)?1+Math.floor(u*_):Zi;m>Zi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Zi}`);const d=[];let x=0;for(let R=0;R<Zi;++R){const T=R/_,E=Math.exp(-T*T/2);d.push(E),R===0?x+=E:R<m&&(x+=2*E)}for(let R=0;R<d.length;R++)d[R]=d[R]/x;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-i;const S=this._sizeLods[r],C=3*S*(r>M-Rr?r-M+Rr:0),y=4*(this._cubeSize-S);no(e,C,y,3*S,2*S),c.setRenderTarget(e),c.render(h,ia)}}function i0(n){const t=[],e=[],i=[];let r=n;const s=n-Rr+1+Ul.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);e.push(o);let c=1/o;a>n-Rr?c=Ul[a-n+Rr-1]:a===0&&(c=0),i.push(c);const l=1/(o-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,g=6,_=3,m=2,d=1,x=new Float32Array(_*g*p),M=new Float32Array(m*g*p),S=new Float32Array(d*g*p);for(let y=0;y<p;y++){const R=y%3*2/3-1,T=y>2?0:-1,E=[R,T,0,R+2/3,T,0,R+2/3,T+1,0,R,T,0,R+2/3,T+1,0,R,T+1,0];x.set(E,_*g*y),M.set(f,m*g*y);const v=[y,y,y,y,y,y];S.set(v,d*g*y)}const C=new Vn;C.setAttribute("position",new Ee(x,_)),C.setAttribute("uv",new Ee(M,m)),C.setAttribute("faceIndex",new Ee(S,d)),t.push(C),r>Rr&&r--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Ol(n,t,e){const i=new nr(n,t,e);return i.texture.mapping=Co,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function no(n,t,e,i,r){n.viewport.set(t,e,i,r),n.scissor.set(t,e,i,r)}function r0(n,t,e){const i=new Float32Array(Zi),r=new mt(0,1,0);return new Ii({name:"SphericalGaussianBlur",defines:{n:Zi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:jc(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function Bl(){return new Ii({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:jc(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function zl(){return new Ii({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:jc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function jc(){return`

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
	`}function s0(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){const c=o.mapping,l=c===Za||c===ja,u=c===zr||c===kr;if(l||u){let h=t.get(o);const f=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new Fl(n)),h=l?e.fromEquirectangular(o,h):e.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),h.texture;if(h!==void 0)return h.texture;{const p=o.image;return l&&p&&p.height>0||u&&p&&r(p)?(e===null&&(e=new Fl(n)),h=l?e.fromEquirectangular(o):e.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),o.addEventListener("dispose",s),h.texture):null}}}return o}function r(o){let c=0;const l=6;for(let u=0;u<l;u++)o[u]!==void 0&&c++;return c===l}function s(o){const c=o.target;c.removeEventListener("dispose",s);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function o0(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return t[i]=r,r}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const r=e(i);return r===null&&fs("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function a0(n,t,e,i){const r={},s=new WeakMap;function a(h){const f=h.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);for(const g in f.morphAttributes){const _=f.morphAttributes[g];for(let m=0,d=_.length;m<d;m++)t.remove(_[m])}f.removeEventListener("dispose",a),delete r[f.id];const p=s.get(f);p&&(t.remove(p),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(h,f){return r[f.id]===!0||(f.addEventListener("dispose",a),r[f.id]=!0,e.memory.geometries++),f}function c(h){const f=h.attributes;for(const g in f)t.update(f[g],n.ARRAY_BUFFER);const p=h.morphAttributes;for(const g in p){const _=p[g];for(let m=0,d=_.length;m<d;m++)t.update(_[m],n.ARRAY_BUFFER)}}function l(h){const f=[],p=h.index,g=h.attributes.position;let _=0;if(p!==null){const x=p.array;_=p.version;for(let M=0,S=x.length;M<S;M+=3){const C=x[M+0],y=x[M+1],R=x[M+2];f.push(C,y,y,R,R,C)}}else if(g!==void 0){const x=g.array;_=g.version;for(let M=0,S=x.length/3-1;M<S;M+=3){const C=M+0,y=M+1,R=M+2;f.push(C,y,y,R,R,C)}}else return;const m=new(rf(f)?uf:Is)(f,1);m.version=_;const d=s.get(h);d&&t.remove(d),s.set(h,m)}function u(h){const f=s.get(h);if(f){const p=h.index;p!==null&&f.version<p.version&&l(h)}else l(h);return s.get(h)}return{get:o,update:c,getWireframeAttribute:u}}function c0(n,t,e){let i;function r(f){i=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function c(f,p){n.drawElements(i,p,s,f*a),e.update(p,i,1)}function l(f,p,g){g!==0&&(n.drawElementsInstanced(i,p,s,f*a,g),e.update(p,i,g))}function u(f,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,f,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];e.update(m,i,1)}function h(f,p,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)l(f[d]/a,p[d],_[d]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,s,f,0,_,0,g);let d=0;for(let x=0;x<g;x++)d+=p[x]*_[x];e.update(d,i,1)}}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function l0(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(s/3);break;case n.LINES:e.lines+=o*(s/2);break;case n.LINE_STRIP:e.lines+=o*(s-1);break;case n.LINE_LOOP:e.lines+=o*s;break;case n.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:i}}function u0(n,t,e){const i=new WeakMap,r=new Te;function s(a,o,c){const l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let f=i.get(o);if(f===void 0||f.count!==h){let E=function(){R.dispose(),i.delete(o),o.removeEventListener("dispose",E)};f!==void 0&&f.texture.dispose();const p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let M=0;p===!0&&(M=1),g===!0&&(M=2),_===!0&&(M=3);let S=o.attributes.position.count*M,C=1;S>t.maxTextureSize&&(C=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);const y=new Float32Array(S*C*4*h),R=new of(y,S,C,h);R.type=ai,R.needsUpdate=!0;const T=M*4;for(let v=0;v<h;v++){const b=m[v],P=d[v],L=x[v],A=S*C*4*v;for(let D=0;D<b.count;D++){const U=D*T;p===!0&&(r.fromBufferAttribute(b,D),y[A+U+0]=r.x,y[A+U+1]=r.y,y[A+U+2]=r.z,y[A+U+3]=0),g===!0&&(r.fromBufferAttribute(P,D),y[A+U+4]=r.x,y[A+U+5]=r.y,y[A+U+6]=r.z,y[A+U+7]=0),_===!0&&(r.fromBufferAttribute(L,D),y[A+U+8]=r.x,y[A+U+9]=r.y,y[A+U+10]=r.z,y[A+U+11]=L.itemSize===4?r.w:1)}}f={count:h,texture:R,size:new fe(S,C)},i.set(o,f),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let p=0;for(let _=0;_<l.length;_++)p+=l[_];const g=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function f0(n,t,e,i){let r=new WeakMap;function s(c){const l=i.render.frame,u=c.geometry,h=t.get(c,u);if(r.get(h)!==l&&(t.update(h),r.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==l&&(f.update(),r.set(f,l))}return h}function a(){r=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:a}}class gf extends on{constructor(t,e,i,r,s,a,o,c,l,u=Ur){if(u!==Ur&&u!==Vr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Ur&&(i=er),i===void 0&&u===Vr&&(i=Hr),super(null,r,s,a,o,c,u,i,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Tn,this.minFilter=c!==void 0?c:Tn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const _f=new on,kl=new gf(1,1),vf=new of,xf=new jh,Mf=new df,Hl=[],Vl=[],Gl=new Float32Array(16),Wl=new Float32Array(9),Xl=new Float32Array(4);function Zr(n,t,e){const i=n[0];if(i<=0||i>0)return n;const r=t*e;let s=Hl[r];if(s===void 0&&(s=new Float32Array(r),Hl[r]=s),t!==0){i.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(s,o)}return s}function Ne(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Fe(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Lo(n,t){let e=Vl[t];e===void 0&&(e=new Int32Array(t),Vl[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function h0(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function d0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;n.uniform2fv(this.addr,t),Fe(e,t)}}function p0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ne(e,t))return;n.uniform3fv(this.addr,t),Fe(e,t)}}function m0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;n.uniform4fv(this.addr,t),Fe(e,t)}}function g0(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ne(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,i))return;Xl.set(i),n.uniformMatrix2fv(this.addr,!1,Xl),Fe(e,i)}}function _0(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ne(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,i))return;Wl.set(i),n.uniformMatrix3fv(this.addr,!1,Wl),Fe(e,i)}}function v0(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ne(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,i))return;Gl.set(i),n.uniformMatrix4fv(this.addr,!1,Gl),Fe(e,i)}}function x0(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function M0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;n.uniform2iv(this.addr,t),Fe(e,t)}}function S0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;n.uniform3iv(this.addr,t),Fe(e,t)}}function y0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;n.uniform4iv(this.addr,t),Fe(e,t)}}function E0(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function b0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;n.uniform2uiv(this.addr,t),Fe(e,t)}}function T0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;n.uniform3uiv(this.addr,t),Fe(e,t)}}function A0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;n.uniform4uiv(this.addr,t),Fe(e,t)}}function w0(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(kl.compareFunction=nf,s=kl):s=_f,e.setTexture2D(t||s,r)}function R0(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture3D(t||xf,r)}function C0(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTextureCube(t||Mf,r)}function P0(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture2DArray(t||vf,r)}function D0(n){switch(n){case 5126:return h0;case 35664:return d0;case 35665:return p0;case 35666:return m0;case 35674:return g0;case 35675:return _0;case 35676:return v0;case 5124:case 35670:return x0;case 35667:case 35671:return M0;case 35668:case 35672:return S0;case 35669:case 35673:return y0;case 5125:return E0;case 36294:return b0;case 36295:return T0;case 36296:return A0;case 35678:case 36198:case 36298:case 36306:case 35682:return w0;case 35679:case 36299:case 36307:return R0;case 35680:case 36300:case 36308:case 36293:return C0;case 36289:case 36303:case 36311:case 36292:return P0}}function L0(n,t){n.uniform1fv(this.addr,t)}function U0(n,t){const e=Zr(t,this.size,2);n.uniform2fv(this.addr,e)}function I0(n,t){const e=Zr(t,this.size,3);n.uniform3fv(this.addr,e)}function N0(n,t){const e=Zr(t,this.size,4);n.uniform4fv(this.addr,e)}function F0(n,t){const e=Zr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function O0(n,t){const e=Zr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function B0(n,t){const e=Zr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function z0(n,t){n.uniform1iv(this.addr,t)}function k0(n,t){n.uniform2iv(this.addr,t)}function H0(n,t){n.uniform3iv(this.addr,t)}function V0(n,t){n.uniform4iv(this.addr,t)}function G0(n,t){n.uniform1uiv(this.addr,t)}function W0(n,t){n.uniform2uiv(this.addr,t)}function X0(n,t){n.uniform3uiv(this.addr,t)}function q0(n,t){n.uniform4uiv(this.addr,t)}function Y0(n,t,e){const i=this.cache,r=t.length,s=Lo(e,r);Ne(i,s)||(n.uniform1iv(this.addr,s),Fe(i,s));for(let a=0;a!==r;++a)e.setTexture2D(t[a]||_f,s[a])}function $0(n,t,e){const i=this.cache,r=t.length,s=Lo(e,r);Ne(i,s)||(n.uniform1iv(this.addr,s),Fe(i,s));for(let a=0;a!==r;++a)e.setTexture3D(t[a]||xf,s[a])}function K0(n,t,e){const i=this.cache,r=t.length,s=Lo(e,r);Ne(i,s)||(n.uniform1iv(this.addr,s),Fe(i,s));for(let a=0;a!==r;++a)e.setTextureCube(t[a]||Mf,s[a])}function Z0(n,t,e){const i=this.cache,r=t.length,s=Lo(e,r);Ne(i,s)||(n.uniform1iv(this.addr,s),Fe(i,s));for(let a=0;a!==r;++a)e.setTexture2DArray(t[a]||vf,s[a])}function j0(n){switch(n){case 5126:return L0;case 35664:return U0;case 35665:return I0;case 35666:return N0;case 35674:return F0;case 35675:return O0;case 35676:return B0;case 5124:case 35670:return z0;case 35667:case 35671:return k0;case 35668:case 35672:return H0;case 35669:case 35673:return V0;case 5125:return G0;case 36294:return W0;case 36295:return X0;case 36296:return q0;case 35678:case 36198:case 36298:case 36306:case 35682:return Y0;case 35679:case 36299:case 36307:return $0;case 35680:case 36300:case 36308:case 36293:return K0;case 36289:case 36303:case 36311:case 36292:return Z0}}class J0{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=D0(e.type)}}class Q0{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=j0(e.type)}}class tg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(t,e[o.id],i)}}}const ca=/(\w+)(\])?(\[|\.)?/g;function ql(n,t){n.seq.push(t),n.map[t.id]=t}function eg(n,t,e){const i=n.name,r=i.length;for(ca.lastIndex=0;;){const s=ca.exec(i),a=ca.lastIndex;let o=s[1];const c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===r){ql(e,l===void 0?new J0(o,n,t):new Q0(o,n,t));break}else{let h=e.map[o];h===void 0&&(h=new tg(o),ql(e,h)),e=h}}}class go{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=t.getActiveUniform(e,r),a=t.getUniformLocation(e,s.name);eg(s,a,this)}}setValue(t,e,i,r){const s=this.map[e];s!==void 0&&s.setValue(t,i,r)}setOptional(t,e,i){const r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let s=0,a=e.length;s!==a;++s){const o=e[s],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,r)}}static seqWithValue(t,e){const i=[];for(let r=0,s=t.length;r!==s;++r){const a=t[r];a.id in e&&i.push(a)}return i}}function Yl(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const ng=37297;let ig=0;function rg(n,t){const e=n.split(`
`),i=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}const $l=new jt;function sg(n){ae._getMatrix($l,ae.workingColorSpace,n);const t=`mat3( ${$l.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(n)){case Po:return[t,"LinearTransferOETF"];case Me:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Kl(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=n.getShaderInfoLog(t).trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const a=parseInt(s[1]);return e.toUpperCase()+`

`+r+`

`+rg(n.getShaderSource(t),a)}else return r}function og(n,t){const e=sg(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function ag(n,t){let e;switch(t){case bh:e="Linear";break;case Th:e="Reinhard";break;case Ah:e="Cineon";break;case wh:e="ACESFilmic";break;case Ch:e="AgX";break;case Ph:e="Neutral";break;case Rh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const io=new mt;function cg(){ae.getLuminanceCoefficients(io);const n=io.x.toFixed(4),t=io.y.toFixed(4),e=io.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(hs).join(`
`)}function ug(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function fg(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(t,r),a=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function hs(n){return n!==""}function Zl(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function jl(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const hg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ac(n){return n.replace(hg,pg)}const dg=new Map;function pg(n,t){let e=te[t];if(e===void 0){const i=dg.get(t);if(i!==void 0)e=te[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Ac(e)}const mg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jl(n){return n.replace(mg,gg)}function gg(n,t,e,i){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Ql(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function _g(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Vu?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===ih?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ti&&(t="SHADOWMAP_TYPE_VSM"),t}function vg(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case zr:case kr:t="ENVMAP_TYPE_CUBE";break;case Co:t="ENVMAP_TYPE_CUBE_UV";break}return t}function xg(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case kr:t="ENVMAP_MODE_REFRACTION";break}return t}function Mg(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Gu:t="ENVMAP_BLENDING_MULTIPLY";break;case yh:t="ENVMAP_BLENDING_MIX";break;case Eh:t="ENVMAP_BLENDING_ADD";break}return t}function Sg(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function yg(n,t,e,i){const r=n.getContext(),s=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=_g(e),l=vg(e),u=xg(e),h=Mg(e),f=Sg(e),p=lg(e),g=ug(s),_=r.createProgram();let m,d,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(hs).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(hs).join(`
`),d.length>0&&(d+=`
`)):(m=[Ql(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(hs).join(`
`),d=[Ql(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Pi?"#define TONE_MAPPING":"",e.toneMapping!==Pi?te.tonemapping_pars_fragment:"",e.toneMapping!==Pi?ag("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,og("linearToOutputTexel",e.outputColorSpace),cg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(hs).join(`
`)),a=Ac(a),a=Zl(a,e),a=jl(a,e),o=Ac(o),o=Zl(o,e),o=jl(o,e),a=Jl(a),o=Jl(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===hl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===hl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const M=x+m+a,S=x+d+o,C=Yl(r,r.VERTEX_SHADER,M),y=Yl(r,r.FRAGMENT_SHADER,S);r.attachShader(_,C),r.attachShader(_,y),e.index0AttributeName!==void 0?r.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function R(b){if(n.debug.checkShaderErrors){const P=r.getProgramInfoLog(_).trim(),L=r.getShaderInfoLog(C).trim(),A=r.getShaderInfoLog(y).trim();let D=!0,U=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(D=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,_,C,y);else{const z=Kl(r,C,"vertex"),I=Kl(r,y,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+P+`
`+z+`
`+I)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(L===""||A==="")&&(U=!1);U&&(b.diagnostics={runnable:D,programLog:P,vertexShader:{log:L,prefix:m},fragmentShader:{log:A,prefix:d}})}r.deleteShader(C),r.deleteShader(y),T=new go(r,_),E=fg(r,_)}let T;this.getUniforms=function(){return T===void 0&&R(this),T};let E;this.getAttributes=function(){return E===void 0&&R(this),E};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=r.getProgramParameter(_,ng)),v},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ig++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=C,this.fragmentShader=y,this}let Eg=0;class bg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new Tg(t),e.set(t,i)),i}}class Tg{constructor(t){this.id=Eg++,this.code=t,this.usedTimes=0}}function Ag(n,t,e,i,r,s,a){const o=new Kc,c=new bg,l=new Set,u=[],h=r.logarithmicDepthBuffer,f=r.vertexTextures;let p=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(E){return l.add(E),E===0?"uv":`uv${E}`}function m(E,v,b,P,L){const A=P.fog,D=L.geometry,U=E.isMeshStandardMaterial?P.environment:null,z=(E.isMeshStandardMaterial?e:t).get(E.envMap||U),I=z&&z.mapping===Co?z.image.height:null,W=g[E.type];E.precision!==null&&(p=r.getMaxPrecision(E.precision),p!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",p,"instead."));const G=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,j=G!==void 0?G.length:0;let st=0;D.morphAttributes.position!==void 0&&(st=1),D.morphAttributes.normal!==void 0&&(st=2),D.morphAttributes.color!==void 0&&(st=3);let ft,V,$,rt;if(W){const Gt=Wn[W];ft=Gt.vertexShader,V=Gt.fragmentShader}else ft=E.vertexShader,V=E.fragmentShader,c.update(E),$=c.getVertexShaderID(E),rt=c.getFragmentShaderID(E);const k=n.getRenderTarget(),H=n.state.buffers.depth.getReversed(),Z=L.isInstancedMesh===!0,Y=L.isBatchedMesh===!0,q=!!E.map,at=!!E.matcap,lt=!!z,B=!!E.aoMap,Rt=!!E.lightMap,Tt=!!E.bumpMap,Ct=!!E.normalMap,_t=!!E.displacementMap,yt=!!E.emissiveMap,Mt=!!E.metalnessMap,N=!!E.roughnessMap,w=E.anisotropy>0,K=E.clearcoat>0,X=E.dispersion>0,ot=E.iridescence>0,J=E.sheen>0,ut=E.transmission>0,ct=w&&!!E.anisotropyMap,xt=K&&!!E.clearcoatMap,gt=K&&!!E.clearcoatNormalMap,it=K&&!!E.clearcoatRoughnessMap,vt=ot&&!!E.iridescenceMap,St=ot&&!!E.iridescenceThicknessMap,Et=J&&!!E.sheenColorMap,bt=J&&!!E.sheenRoughnessMap,wt=!!E.specularMap,Lt=!!E.specularColorMap,It=!!E.specularIntensityMap,O=ut&&!!E.transmissionMap,Q=ut&&!!E.thicknessMap,nt=!!E.gradientMap,ht=!!E.alphaMap,At=E.alphaTest>0,Pt=!!E.alphaHash,Ut=!!E.extensions;let Xt=Pi;E.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Xt=n.toneMapping);const he={shaderID:W,shaderType:E.type,shaderName:E.name,vertexShader:ft,fragmentShader:V,defines:E.defines,customVertexShaderID:$,customFragmentShaderID:rt,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:p,batching:Y,batchingColor:Y&&L._colorsTexture!==null,instancing:Z,instancingColor:Z&&L.instanceColor!==null,instancingMorph:Z&&L.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:k===null?n.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:$r,alphaToCoverage:!!E.alphaToCoverage,map:q,matcap:at,envMap:lt,envMapMode:lt&&z.mapping,envMapCubeUVHeight:I,aoMap:B,lightMap:Rt,bumpMap:Tt,normalMap:Ct,displacementMap:f&&_t,emissiveMap:yt,normalMapObjectSpace:Ct&&E.normalMapType===Ih,normalMapTangentSpace:Ct&&E.normalMapType===ef,metalnessMap:Mt,roughnessMap:N,anisotropy:w,anisotropyMap:ct,clearcoat:K,clearcoatMap:xt,clearcoatNormalMap:gt,clearcoatRoughnessMap:it,dispersion:X,iridescence:ot,iridescenceMap:vt,iridescenceThicknessMap:St,sheen:J,sheenColorMap:Et,sheenRoughnessMap:bt,specularMap:wt,specularColorMap:Lt,specularIntensityMap:It,transmission:ut,transmissionMap:O,thicknessMap:Q,gradientMap:nt,opaque:E.transparent===!1&&E.blending===Lr&&E.alphaToCoverage===!1,alphaMap:ht,alphaTest:At,alphaHash:Pt,combine:E.combine,mapUv:q&&_(E.map.channel),aoMapUv:B&&_(E.aoMap.channel),lightMapUv:Rt&&_(E.lightMap.channel),bumpMapUv:Tt&&_(E.bumpMap.channel),normalMapUv:Ct&&_(E.normalMap.channel),displacementMapUv:_t&&_(E.displacementMap.channel),emissiveMapUv:yt&&_(E.emissiveMap.channel),metalnessMapUv:Mt&&_(E.metalnessMap.channel),roughnessMapUv:N&&_(E.roughnessMap.channel),anisotropyMapUv:ct&&_(E.anisotropyMap.channel),clearcoatMapUv:xt&&_(E.clearcoatMap.channel),clearcoatNormalMapUv:gt&&_(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&_(E.clearcoatRoughnessMap.channel),iridescenceMapUv:vt&&_(E.iridescenceMap.channel),iridescenceThicknessMapUv:St&&_(E.iridescenceThicknessMap.channel),sheenColorMapUv:Et&&_(E.sheenColorMap.channel),sheenRoughnessMapUv:bt&&_(E.sheenRoughnessMap.channel),specularMapUv:wt&&_(E.specularMap.channel),specularColorMapUv:Lt&&_(E.specularColorMap.channel),specularIntensityMapUv:It&&_(E.specularIntensityMap.channel),transmissionMapUv:O&&_(E.transmissionMap.channel),thicknessMapUv:Q&&_(E.thicknessMap.channel),alphaMapUv:ht&&_(E.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Ct||w),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!D.attributes.uv&&(q||ht),fog:!!A,useFog:E.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:H,skinning:L.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:st,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&b.length>0,shadowMapType:n.shadowMap.type,toneMapping:Xt,decodeVideoTexture:q&&E.map.isVideoTexture===!0&&ae.getTransfer(E.map.colorSpace)===Me,decodeVideoTextureEmissive:yt&&E.emissiveMap.isVideoTexture===!0&&ae.getTransfer(E.emissiveMap.colorSpace)===Me,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===En,flipSided:E.side===hn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Ut&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&E.extensions.multiDraw===!0||Y)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return he.vertexUv1s=l.has(1),he.vertexUv2s=l.has(2),he.vertexUv3s=l.has(3),l.clear(),he}function d(E){const v=[];if(E.shaderID?v.push(E.shaderID):(v.push(E.customVertexShaderID),v.push(E.customFragmentShaderID)),E.defines!==void 0)for(const b in E.defines)v.push(b),v.push(E.defines[b]);return E.isRawShaderMaterial===!1&&(x(v,E),M(v,E),v.push(n.outputColorSpace)),v.push(E.customProgramCacheKey),v.join()}function x(E,v){E.push(v.precision),E.push(v.outputColorSpace),E.push(v.envMapMode),E.push(v.envMapCubeUVHeight),E.push(v.mapUv),E.push(v.alphaMapUv),E.push(v.lightMapUv),E.push(v.aoMapUv),E.push(v.bumpMapUv),E.push(v.normalMapUv),E.push(v.displacementMapUv),E.push(v.emissiveMapUv),E.push(v.metalnessMapUv),E.push(v.roughnessMapUv),E.push(v.anisotropyMapUv),E.push(v.clearcoatMapUv),E.push(v.clearcoatNormalMapUv),E.push(v.clearcoatRoughnessMapUv),E.push(v.iridescenceMapUv),E.push(v.iridescenceThicknessMapUv),E.push(v.sheenColorMapUv),E.push(v.sheenRoughnessMapUv),E.push(v.specularMapUv),E.push(v.specularColorMapUv),E.push(v.specularIntensityMapUv),E.push(v.transmissionMapUv),E.push(v.thicknessMapUv),E.push(v.combine),E.push(v.fogExp2),E.push(v.sizeAttenuation),E.push(v.morphTargetsCount),E.push(v.morphAttributeCount),E.push(v.numDirLights),E.push(v.numPointLights),E.push(v.numSpotLights),E.push(v.numSpotLightMaps),E.push(v.numHemiLights),E.push(v.numRectAreaLights),E.push(v.numDirLightShadows),E.push(v.numPointLightShadows),E.push(v.numSpotLightShadows),E.push(v.numSpotLightShadowsWithMaps),E.push(v.numLightProbes),E.push(v.shadowMapType),E.push(v.toneMapping),E.push(v.numClippingPlanes),E.push(v.numClipIntersection),E.push(v.depthPacking)}function M(E,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),E.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reverseDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),E.push(o.mask)}function S(E){const v=g[E.type];let b;if(v){const P=Wn[v];b=ld.clone(P.uniforms)}else b=E.uniforms;return b}function C(E,v){let b;for(let P=0,L=u.length;P<L;P++){const A=u[P];if(A.cacheKey===v){b=A,++b.usedTimes;break}}return b===void 0&&(b=new yg(n,v,E,s),u.push(b)),b}function y(E){if(--E.usedTimes===0){const v=u.indexOf(E);u[v]=u[u.length-1],u.pop(),E.destroy()}}function R(E){c.remove(E)}function T(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:S,acquireProgram:C,releaseProgram:y,releaseShaderCache:R,programs:u,dispose:T}}function wg(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,c){n.get(a)[o]=c}function s(){n=new WeakMap}return{has:t,get:e,remove:i,update:r,dispose:s}}function Rg(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function tu(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function eu(){const n=[];let t=0;const e=[],i=[],r=[];function s(){t=0,e.length=0,i.length=0,r.length=0}function a(h,f,p,g,_,m){let d=n[t];return d===void 0?(d={id:h.id,object:h,geometry:f,material:p,groupOrder:g,renderOrder:h.renderOrder,z:_,group:m},n[t]=d):(d.id=h.id,d.object=h,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=h.renderOrder,d.z=_,d.group=m),t++,d}function o(h,f,p,g,_,m){const d=a(h,f,p,g,_,m);p.transmission>0?i.push(d):p.transparent===!0?r.push(d):e.push(d)}function c(h,f,p,g,_,m){const d=a(h,f,p,g,_,m);p.transmission>0?i.unshift(d):p.transparent===!0?r.unshift(d):e.unshift(d)}function l(h,f){e.length>1&&e.sort(h||Rg),i.length>1&&i.sort(f||tu),r.length>1&&r.sort(f||tu)}function u(){for(let h=t,f=n.length;h<f;h++){const p=n[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:r,init:s,push:o,unshift:c,finish:u,sort:l}}function Cg(){let n=new WeakMap;function t(i,r){const s=n.get(i);let a;return s===void 0?(a=new eu,n.set(i,[a])):r>=s.length?(a=new eu,s.push(a)):a=s[r],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Pg(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new mt,color:new ne};break;case"SpotLight":e={position:new mt,direction:new mt,color:new ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new mt,color:new ne,distance:0,decay:0};break;case"HemisphereLight":e={direction:new mt,skyColor:new ne,groundColor:new ne};break;case"RectAreaLight":e={color:new ne,position:new mt,halfWidth:new mt,halfHeight:new mt};break}return n[t.id]=e,e}}}function Dg(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let Lg=0;function Ug(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Ig(n){const t=new Pg,e=Dg(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new mt);const r=new mt,s=new _e,a=new _e;function o(l){let u=0,h=0,f=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let p=0,g=0,_=0,m=0,d=0,x=0,M=0,S=0,C=0,y=0,R=0;l.sort(Ug);for(let E=0,v=l.length;E<v;E++){const b=l[E],P=b.color,L=b.intensity,A=b.distance,D=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)u+=P.r*L,h+=P.g*L,f+=P.b*L;else if(b.isLightProbe){for(let U=0;U<9;U++)i.probe[U].addScaledVector(b.sh.coefficients[U],L);R++}else if(b.isDirectionalLight){const U=t.get(b);if(U.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){const z=b.shadow,I=e.get(b);I.shadowIntensity=z.intensity,I.shadowBias=z.bias,I.shadowNormalBias=z.normalBias,I.shadowRadius=z.radius,I.shadowMapSize=z.mapSize,i.directionalShadow[p]=I,i.directionalShadowMap[p]=D,i.directionalShadowMatrix[p]=b.shadow.matrix,x++}i.directional[p]=U,p++}else if(b.isSpotLight){const U=t.get(b);U.position.setFromMatrixPosition(b.matrixWorld),U.color.copy(P).multiplyScalar(L),U.distance=A,U.coneCos=Math.cos(b.angle),U.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),U.decay=b.decay,i.spot[_]=U;const z=b.shadow;if(b.map&&(i.spotLightMap[C]=b.map,C++,z.updateMatrices(b),b.castShadow&&y++),i.spotLightMatrix[_]=z.matrix,b.castShadow){const I=e.get(b);I.shadowIntensity=z.intensity,I.shadowBias=z.bias,I.shadowNormalBias=z.normalBias,I.shadowRadius=z.radius,I.shadowMapSize=z.mapSize,i.spotShadow[_]=I,i.spotShadowMap[_]=D,S++}_++}else if(b.isRectAreaLight){const U=t.get(b);U.color.copy(P).multiplyScalar(L),U.halfWidth.set(b.width*.5,0,0),U.halfHeight.set(0,b.height*.5,0),i.rectArea[m]=U,m++}else if(b.isPointLight){const U=t.get(b);if(U.color.copy(b.color).multiplyScalar(b.intensity),U.distance=b.distance,U.decay=b.decay,b.castShadow){const z=b.shadow,I=e.get(b);I.shadowIntensity=z.intensity,I.shadowBias=z.bias,I.shadowNormalBias=z.normalBias,I.shadowRadius=z.radius,I.shadowMapSize=z.mapSize,I.shadowCameraNear=z.camera.near,I.shadowCameraFar=z.camera.far,i.pointShadow[g]=I,i.pointShadowMap[g]=D,i.pointShadowMatrix[g]=b.shadow.matrix,M++}i.point[g]=U,g++}else if(b.isHemisphereLight){const U=t.get(b);U.skyColor.copy(b.color).multiplyScalar(L),U.groundColor.copy(b.groundColor).multiplyScalar(L),i.hemi[d]=U,d++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ft.LTC_FLOAT_1,i.rectAreaLTC2=Ft.LTC_FLOAT_2):(i.rectAreaLTC1=Ft.LTC_HALF_1,i.rectAreaLTC2=Ft.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;const T=i.hash;(T.directionalLength!==p||T.pointLength!==g||T.spotLength!==_||T.rectAreaLength!==m||T.hemiLength!==d||T.numDirectionalShadows!==x||T.numPointShadows!==M||T.numSpotShadows!==S||T.numSpotMaps!==C||T.numLightProbes!==R)&&(i.directional.length=p,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=d,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=S,i.spotShadowMap.length=S,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=S+C-y,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=y,i.numLightProbes=R,T.directionalLength=p,T.pointLength=g,T.spotLength=_,T.rectAreaLength=m,T.hemiLength=d,T.numDirectionalShadows=x,T.numPointShadows=M,T.numSpotShadows=S,T.numSpotMaps=C,T.numLightProbes=R,i.version=Lg++)}function c(l,u){let h=0,f=0,p=0,g=0,_=0;const m=u.matrixWorldInverse;for(let d=0,x=l.length;d<x;d++){const M=l[d];if(M.isDirectionalLight){const S=i.directional[h];S.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(m),h++}else if(M.isSpotLight){const S=i.spot[p];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(m),p++}else if(M.isRectAreaLight){const S=i.rectArea[g];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(m),a.identity(),s.copy(M.matrixWorld),s.premultiply(m),a.extractRotation(s),S.halfWidth.set(M.width*.5,0,0),S.halfHeight.set(0,M.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),g++}else if(M.isPointLight){const S=i.point[f];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){const S=i.hemi[_];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(m),_++}}}return{setup:o,setupView:c,state:i}}function nu(n){const t=new Ig(n),e=[],i=[];function r(u){l.camera=u,e.length=0,i.length=0}function s(u){e.push(u)}function a(u){i.push(u)}function o(){t.setup(e)}function c(u){t.setupView(e,u)}const l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:o,setupLightsView:c,pushLight:s,pushShadow:a}}function Ng(n){let t=new WeakMap;function e(r,s=0){const a=t.get(r);let o;return a===void 0?(o=new nu(n),t.set(r,[o])):s>=a.length?(o=new nu(n),a.push(o)):o=a[s],o}function i(){t=new WeakMap}return{get:e,dispose:i}}class Fg extends Us{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Lh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Og extends Us{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Bg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zg=`uniform sampler2D shadow_pass;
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
}`;function kg(n,t,e){let i=new Zc;const r=new fe,s=new fe,a=new Te,o=new Fg({depthPacking:Uh}),c=new Og,l={},u=e.maxTextureSize,h={[Ui]:hn,[hn]:Ui,[En]:En},f=new Ii({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new fe},radius:{value:4}},vertexShader:Bg,fragmentShader:zg}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const g=new Vn;g.setAttribute("position",new Ee(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Pn(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vu;let d=this.type;this.render=function(y,R,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||y.length===0)return;const E=n.getRenderTarget(),v=n.getActiveCubeFace(),b=n.getActiveMipmapLevel(),P=n.state;P.setBlending(Ci),P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);const L=d!==ti&&this.type===ti,A=d===ti&&this.type!==ti;for(let D=0,U=y.length;D<U;D++){const z=y[D],I=z.shadow;if(I===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;r.copy(I.mapSize);const W=I.getFrameExtents();if(r.multiply(W),s.copy(I.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/W.x),r.x=s.x*W.x,I.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/W.y),r.y=s.y*W.y,I.mapSize.y=s.y)),I.map===null||L===!0||A===!0){const j=this.type!==ti?{minFilter:Tn,magFilter:Tn}:{};I.map!==null&&I.map.dispose(),I.map=new nr(r.x,r.y,j),I.map.texture.name=z.name+".shadowMap",I.camera.updateProjectionMatrix()}n.setRenderTarget(I.map),n.clear();const G=I.getViewportCount();for(let j=0;j<G;j++){const st=I.getViewport(j);a.set(s.x*st.x,s.y*st.y,s.x*st.z,s.y*st.w),P.viewport(a),I.updateMatrices(z,j),i=I.getFrustum(),S(R,T,I.camera,z,this.type)}I.isPointLightShadow!==!0&&this.type===ti&&x(I,T),I.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(E,v,b)};function x(y,R){const T=t.update(_);f.defines.VSM_SAMPLES!==y.blurSamples&&(f.defines.VSM_SAMPLES=y.blurSamples,p.defines.VSM_SAMPLES=y.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),y.mapPass===null&&(y.mapPass=new nr(r.x,r.y)),f.uniforms.shadow_pass.value=y.map.texture,f.uniforms.resolution.value=y.mapSize,f.uniforms.radius.value=y.radius,n.setRenderTarget(y.mapPass),n.clear(),n.renderBufferDirect(R,null,T,f,_,null),p.uniforms.shadow_pass.value=y.mapPass.texture,p.uniforms.resolution.value=y.mapSize,p.uniforms.radius.value=y.radius,n.setRenderTarget(y.map),n.clear(),n.renderBufferDirect(R,null,T,p,_,null)}function M(y,R,T,E){let v=null;const b=T.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(b!==void 0)v=b;else if(v=T.isPointLight===!0?c:o,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const P=v.uuid,L=R.uuid;let A=l[P];A===void 0&&(A={},l[P]=A);let D=A[L];D===void 0&&(D=v.clone(),A[L]=D,R.addEventListener("dispose",C)),v=D}if(v.visible=R.visible,v.wireframe=R.wireframe,E===ti?v.side=R.shadowSide!==null?R.shadowSide:R.side:v.side=R.shadowSide!==null?R.shadowSide:h[R.side],v.alphaMap=R.alphaMap,v.alphaTest=R.alphaTest,v.map=R.map,v.clipShadows=R.clipShadows,v.clippingPlanes=R.clippingPlanes,v.clipIntersection=R.clipIntersection,v.displacementMap=R.displacementMap,v.displacementScale=R.displacementScale,v.displacementBias=R.displacementBias,v.wireframeLinewidth=R.wireframeLinewidth,v.linewidth=R.linewidth,T.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const P=n.properties.get(v);P.light=T}return v}function S(y,R,T,E,v){if(y.visible===!1)return;if(y.layers.test(R.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&v===ti)&&(!y.frustumCulled||i.intersectsObject(y))){y.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,y.matrixWorld);const L=t.update(y),A=y.material;if(Array.isArray(A)){const D=L.groups;for(let U=0,z=D.length;U<z;U++){const I=D[U],W=A[I.materialIndex];if(W&&W.visible){const G=M(y,W,E,v);y.onBeforeShadow(n,y,R,T,L,G,I),n.renderBufferDirect(T,null,L,G,y,I),y.onAfterShadow(n,y,R,T,L,G,I)}}}else if(A.visible){const D=M(y,A,E,v);y.onBeforeShadow(n,y,R,T,L,D,null),n.renderBufferDirect(T,null,L,D,y,null),y.onAfterShadow(n,y,R,T,L,D,null)}}const P=y.children;for(let L=0,A=P.length;L<A;L++)S(P[L],R,T,E,v)}function C(y){y.target.removeEventListener("dispose",C);for(const T in l){const E=l[T],v=y.target.uuid;v in E&&(E[v].dispose(),delete E[v])}}}const Hg={[Ga]:Wa,[Xa]:$a,[qa]:Ka,[Br]:Ya,[Wa]:Ga,[$a]:Xa,[Ka]:qa,[Ya]:Br};function Vg(n,t){function e(){let O=!1;const Q=new Te;let nt=null;const ht=new Te(0,0,0,0);return{setMask:function(At){nt!==At&&!O&&(n.colorMask(At,At,At,At),nt=At)},setLocked:function(At){O=At},setClear:function(At,Pt,Ut,Xt,he){he===!0&&(At*=Xt,Pt*=Xt,Ut*=Xt),Q.set(At,Pt,Ut,Xt),ht.equals(Q)===!1&&(n.clearColor(At,Pt,Ut,Xt),ht.copy(Q))},reset:function(){O=!1,nt=null,ht.set(-1,0,0,0)}}}function i(){let O=!1,Q=!1,nt=null,ht=null,At=null;return{setReversed:function(Pt){if(Q!==Pt){const Ut=t.get("EXT_clip_control");Q?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT);const Xt=At;At=null,this.setClear(Xt)}Q=Pt},getReversed:function(){return Q},setTest:function(Pt){Pt?k(n.DEPTH_TEST):H(n.DEPTH_TEST)},setMask:function(Pt){nt!==Pt&&!O&&(n.depthMask(Pt),nt=Pt)},setFunc:function(Pt){if(Q&&(Pt=Hg[Pt]),ht!==Pt){switch(Pt){case Ga:n.depthFunc(n.NEVER);break;case Wa:n.depthFunc(n.ALWAYS);break;case Xa:n.depthFunc(n.LESS);break;case Br:n.depthFunc(n.LEQUAL);break;case qa:n.depthFunc(n.EQUAL);break;case Ya:n.depthFunc(n.GEQUAL);break;case $a:n.depthFunc(n.GREATER);break;case Ka:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ht=Pt}},setLocked:function(Pt){O=Pt},setClear:function(Pt){At!==Pt&&(Q&&(Pt=1-Pt),n.clearDepth(Pt),At=Pt)},reset:function(){O=!1,nt=null,ht=null,At=null,Q=!1}}}function r(){let O=!1,Q=null,nt=null,ht=null,At=null,Pt=null,Ut=null,Xt=null,he=null;return{setTest:function(Gt){O||(Gt?k(n.STENCIL_TEST):H(n.STENCIL_TEST))},setMask:function(Gt){Q!==Gt&&!O&&(n.stencilMask(Gt),Q=Gt)},setFunc:function(Gt,le,se){(nt!==Gt||ht!==le||At!==se)&&(n.stencilFunc(Gt,le,se),nt=Gt,ht=le,At=se)},setOp:function(Gt,le,se){(Pt!==Gt||Ut!==le||Xt!==se)&&(n.stencilOp(Gt,le,se),Pt=Gt,Ut=le,Xt=se)},setLocked:function(Gt){O=Gt},setClear:function(Gt){he!==Gt&&(n.clearStencil(Gt),he=Gt)},reset:function(){O=!1,Q=null,nt=null,ht=null,At=null,Pt=null,Ut=null,Xt=null,he=null}}}const s=new e,a=new i,o=new r,c=new WeakMap,l=new WeakMap;let u={},h={},f=new WeakMap,p=[],g=null,_=!1,m=null,d=null,x=null,M=null,S=null,C=null,y=null,R=new ne(0,0,0),T=0,E=!1,v=null,b=null,P=null,L=null,A=null;const D=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,z=0;const I=n.getParameter(n.VERSION);I.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(I)[1]),U=z>=1):I.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),U=z>=2);let W=null,G={};const j=n.getParameter(n.SCISSOR_BOX),st=n.getParameter(n.VIEWPORT),ft=new Te().fromArray(j),V=new Te().fromArray(st);function $(O,Q,nt,ht){const At=new Uint8Array(4),Pt=n.createTexture();n.bindTexture(O,Pt),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ut=0;Ut<nt;Ut++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(Q,0,n.RGBA,1,1,ht,0,n.RGBA,n.UNSIGNED_BYTE,At):n.texImage2D(Q+Ut,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,At);return Pt}const rt={};rt[n.TEXTURE_2D]=$(n.TEXTURE_2D,n.TEXTURE_2D,1),rt[n.TEXTURE_CUBE_MAP]=$(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),rt[n.TEXTURE_2D_ARRAY]=$(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),rt[n.TEXTURE_3D]=$(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),k(n.DEPTH_TEST),a.setFunc(Br),Tt(!1),Ct(ol),k(n.CULL_FACE),B(Ci);function k(O){u[O]!==!0&&(n.enable(O),u[O]=!0)}function H(O){u[O]!==!1&&(n.disable(O),u[O]=!1)}function Z(O,Q){return h[O]!==Q?(n.bindFramebuffer(O,Q),h[O]=Q,O===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=Q),O===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=Q),!0):!1}function Y(O,Q){let nt=p,ht=!1;if(O){nt=f.get(Q),nt===void 0&&(nt=[],f.set(Q,nt));const At=O.textures;if(nt.length!==At.length||nt[0]!==n.COLOR_ATTACHMENT0){for(let Pt=0,Ut=At.length;Pt<Ut;Pt++)nt[Pt]=n.COLOR_ATTACHMENT0+Pt;nt.length=At.length,ht=!0}}else nt[0]!==n.BACK&&(nt[0]=n.BACK,ht=!0);ht&&n.drawBuffers(nt)}function q(O){return g!==O?(n.useProgram(O),g=O,!0):!1}const at={[Ki]:n.FUNC_ADD,[sh]:n.FUNC_SUBTRACT,[oh]:n.FUNC_REVERSE_SUBTRACT};at[ah]=n.MIN,at[ch]=n.MAX;const lt={[lh]:n.ZERO,[uh]:n.ONE,[fh]:n.SRC_COLOR,[Ha]:n.SRC_ALPHA,[_h]:n.SRC_ALPHA_SATURATE,[mh]:n.DST_COLOR,[dh]:n.DST_ALPHA,[hh]:n.ONE_MINUS_SRC_COLOR,[Va]:n.ONE_MINUS_SRC_ALPHA,[gh]:n.ONE_MINUS_DST_COLOR,[ph]:n.ONE_MINUS_DST_ALPHA,[vh]:n.CONSTANT_COLOR,[xh]:n.ONE_MINUS_CONSTANT_COLOR,[Mh]:n.CONSTANT_ALPHA,[Sh]:n.ONE_MINUS_CONSTANT_ALPHA};function B(O,Q,nt,ht,At,Pt,Ut,Xt,he,Gt){if(O===Ci){_===!0&&(H(n.BLEND),_=!1);return}if(_===!1&&(k(n.BLEND),_=!0),O!==rh){if(O!==m||Gt!==E){if((d!==Ki||S!==Ki)&&(n.blendEquation(n.FUNC_ADD),d=Ki,S=Ki),Gt)switch(O){case Lr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case al:n.blendFunc(n.ONE,n.ONE);break;case cl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ll:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Lr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case al:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case cl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ll:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}x=null,M=null,C=null,y=null,R.set(0,0,0),T=0,m=O,E=Gt}return}At=At||Q,Pt=Pt||nt,Ut=Ut||ht,(Q!==d||At!==S)&&(n.blendEquationSeparate(at[Q],at[At]),d=Q,S=At),(nt!==x||ht!==M||Pt!==C||Ut!==y)&&(n.blendFuncSeparate(lt[nt],lt[ht],lt[Pt],lt[Ut]),x=nt,M=ht,C=Pt,y=Ut),(Xt.equals(R)===!1||he!==T)&&(n.blendColor(Xt.r,Xt.g,Xt.b,he),R.copy(Xt),T=he),m=O,E=!1}function Rt(O,Q){O.side===En?H(n.CULL_FACE):k(n.CULL_FACE);let nt=O.side===hn;Q&&(nt=!nt),Tt(nt),O.blending===Lr&&O.transparent===!1?B(Ci):B(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),s.setMask(O.colorWrite);const ht=O.stencilWrite;o.setTest(ht),ht&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),yt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?k(n.SAMPLE_ALPHA_TO_COVERAGE):H(n.SAMPLE_ALPHA_TO_COVERAGE)}function Tt(O){v!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),v=O)}function Ct(O){O!==eh?(k(n.CULL_FACE),O!==b&&(O===ol?n.cullFace(n.BACK):O===nh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):H(n.CULL_FACE),b=O}function _t(O){O!==P&&(U&&n.lineWidth(O),P=O)}function yt(O,Q,nt){O?(k(n.POLYGON_OFFSET_FILL),(L!==Q||A!==nt)&&(n.polygonOffset(Q,nt),L=Q,A=nt)):H(n.POLYGON_OFFSET_FILL)}function Mt(O){O?k(n.SCISSOR_TEST):H(n.SCISSOR_TEST)}function N(O){O===void 0&&(O=n.TEXTURE0+D-1),W!==O&&(n.activeTexture(O),W=O)}function w(O,Q,nt){nt===void 0&&(W===null?nt=n.TEXTURE0+D-1:nt=W);let ht=G[nt];ht===void 0&&(ht={type:void 0,texture:void 0},G[nt]=ht),(ht.type!==O||ht.texture!==Q)&&(W!==nt&&(n.activeTexture(nt),W=nt),n.bindTexture(O,Q||rt[O]),ht.type=O,ht.texture=Q)}function K(){const O=G[W];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function X(){try{n.compressedTexImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ot(){try{n.compressedTexImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function J(){try{n.texSubImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ut(){try{n.texSubImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ct(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function xt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function gt(){try{n.texStorage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function it(){try{n.texStorage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function vt(){try{n.texImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function St(){try{n.texImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Et(O){ft.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),ft.copy(O))}function bt(O){V.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),V.copy(O))}function wt(O,Q){let nt=l.get(Q);nt===void 0&&(nt=new WeakMap,l.set(Q,nt));let ht=nt.get(O);ht===void 0&&(ht=n.getUniformBlockIndex(Q,O.name),nt.set(O,ht))}function Lt(O,Q){const ht=l.get(Q).get(O);c.get(Q)!==ht&&(n.uniformBlockBinding(Q,ht,O.__bindingPointIndex),c.set(Q,ht))}function It(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},W=null,G={},h={},f=new WeakMap,p=[],g=null,_=!1,m=null,d=null,x=null,M=null,S=null,C=null,y=null,R=new ne(0,0,0),T=0,E=!1,v=null,b=null,P=null,L=null,A=null,ft.set(0,0,n.canvas.width,n.canvas.height),V.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:k,disable:H,bindFramebuffer:Z,drawBuffers:Y,useProgram:q,setBlending:B,setMaterial:Rt,setFlipSided:Tt,setCullFace:Ct,setLineWidth:_t,setPolygonOffset:yt,setScissorTest:Mt,activeTexture:N,bindTexture:w,unbindTexture:K,compressedTexImage2D:X,compressedTexImage3D:ot,texImage2D:vt,texImage3D:St,updateUBOMapping:wt,uniformBlockBinding:Lt,texStorage2D:gt,texStorage3D:it,texSubImage2D:J,texSubImage3D:ut,compressedTexSubImage2D:ct,compressedTexSubImage3D:xt,scissor:Et,viewport:bt,reset:It}}function iu(n,t,e,i){const r=Gg(i);switch(e){case $u:return n*t;case Zu:return n*t;case ju:return n*t*2;case Ju:return n*t/r.components*r.byteLength;case Wc:return n*t/r.components*r.byteLength;case Qu:return n*t*2/r.components*r.byteLength;case Xc:return n*t*2/r.components*r.byteLength;case Ku:return n*t*3/r.components*r.byteLength;case kn:return n*t*4/r.components*r.byteLength;case qc:return n*t*4/r.components*r.byteLength;case uo:case fo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ho:case po:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case tc:case nc:return Math.max(n,16)*Math.max(t,8)/4;case Qa:case ec:return Math.max(n,8)*Math.max(t,8)/2;case ic:case rc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case sc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case oc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ac:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case cc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case lc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case uc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case fc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case hc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case dc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case pc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case mc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case gc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case _c:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case vc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case xc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case mo:case Mc:case Sc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case tf:case yc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ec:case bc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Gg(n){switch(n){case fi:case Xu:return{byteLength:1,components:1};case Ss:case qu:case Cs:return{byteLength:2,components:1};case Vc:case Gc:return{byteLength:2,components:4};case er:case Hc:case ai:return{byteLength:4,components:1};case Yu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function Wg(n,t,e,i,r,s,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new fe,u=new WeakMap;let h;const f=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(N,w){return p?new OffscreenCanvas(N,w):bo("canvas")}function _(N,w,K){let X=1;const ot=Mt(N);if((ot.width>K||ot.height>K)&&(X=K/Math.max(ot.width,ot.height)),X<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const J=Math.floor(X*ot.width),ut=Math.floor(X*ot.height);h===void 0&&(h=g(J,ut));const ct=w?g(J,ut):h;return ct.width=J,ct.height=ut,ct.getContext("2d").drawImage(N,0,0,J,ut),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+J+"x"+ut+")."),ct}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),N;return N}function m(N){return N.generateMipmaps}function d(N){n.generateMipmap(N)}function x(N){return N.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?n.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(N,w,K,X,ot=!1){if(N!==null){if(n[N]!==void 0)return n[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let J=w;if(w===n.RED&&(K===n.FLOAT&&(J=n.R32F),K===n.HALF_FLOAT&&(J=n.R16F),K===n.UNSIGNED_BYTE&&(J=n.R8)),w===n.RED_INTEGER&&(K===n.UNSIGNED_BYTE&&(J=n.R8UI),K===n.UNSIGNED_SHORT&&(J=n.R16UI),K===n.UNSIGNED_INT&&(J=n.R32UI),K===n.BYTE&&(J=n.R8I),K===n.SHORT&&(J=n.R16I),K===n.INT&&(J=n.R32I)),w===n.RG&&(K===n.FLOAT&&(J=n.RG32F),K===n.HALF_FLOAT&&(J=n.RG16F),K===n.UNSIGNED_BYTE&&(J=n.RG8)),w===n.RG_INTEGER&&(K===n.UNSIGNED_BYTE&&(J=n.RG8UI),K===n.UNSIGNED_SHORT&&(J=n.RG16UI),K===n.UNSIGNED_INT&&(J=n.RG32UI),K===n.BYTE&&(J=n.RG8I),K===n.SHORT&&(J=n.RG16I),K===n.INT&&(J=n.RG32I)),w===n.RGB_INTEGER&&(K===n.UNSIGNED_BYTE&&(J=n.RGB8UI),K===n.UNSIGNED_SHORT&&(J=n.RGB16UI),K===n.UNSIGNED_INT&&(J=n.RGB32UI),K===n.BYTE&&(J=n.RGB8I),K===n.SHORT&&(J=n.RGB16I),K===n.INT&&(J=n.RGB32I)),w===n.RGBA_INTEGER&&(K===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),K===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),K===n.UNSIGNED_INT&&(J=n.RGBA32UI),K===n.BYTE&&(J=n.RGBA8I),K===n.SHORT&&(J=n.RGBA16I),K===n.INT&&(J=n.RGBA32I)),w===n.RGB&&K===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),w===n.RGBA){const ut=ot?Po:ae.getTransfer(X);K===n.FLOAT&&(J=n.RGBA32F),K===n.HALF_FLOAT&&(J=n.RGBA16F),K===n.UNSIGNED_BYTE&&(J=ut===Me?n.SRGB8_ALPHA8:n.RGBA8),K===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),K===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function S(N,w){let K;return N?w===null||w===er||w===Hr?K=n.DEPTH24_STENCIL8:w===ai?K=n.DEPTH32F_STENCIL8:w===Ss&&(K=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===er||w===Hr?K=n.DEPTH_COMPONENT24:w===ai?K=n.DEPTH_COMPONENT32F:w===Ss&&(K=n.DEPTH_COMPONENT16),K}function C(N,w){return m(N)===!0||N.isFramebufferTexture&&N.minFilter!==Tn&&N.minFilter!==Cn?Math.log2(Math.max(w.width,w.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?w.mipmaps.length:1}function y(N){const w=N.target;w.removeEventListener("dispose",y),T(w),w.isVideoTexture&&u.delete(w)}function R(N){const w=N.target;w.removeEventListener("dispose",R),v(w)}function T(N){const w=i.get(N);if(w.__webglInit===void 0)return;const K=N.source,X=f.get(K);if(X){const ot=X[w.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&E(N),Object.keys(X).length===0&&f.delete(K)}i.remove(N)}function E(N){const w=i.get(N);n.deleteTexture(w.__webglTexture);const K=N.source,X=f.get(K);delete X[w.__cacheKey],a.memory.textures--}function v(N){const w=i.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),i.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(w.__webglFramebuffer[X]))for(let ot=0;ot<w.__webglFramebuffer[X].length;ot++)n.deleteFramebuffer(w.__webglFramebuffer[X][ot]);else n.deleteFramebuffer(w.__webglFramebuffer[X]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[X])}else{if(Array.isArray(w.__webglFramebuffer))for(let X=0;X<w.__webglFramebuffer.length;X++)n.deleteFramebuffer(w.__webglFramebuffer[X]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let X=0;X<w.__webglColorRenderbuffer.length;X++)w.__webglColorRenderbuffer[X]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[X]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const K=N.textures;for(let X=0,ot=K.length;X<ot;X++){const J=i.get(K[X]);J.__webglTexture&&(n.deleteTexture(J.__webglTexture),a.memory.textures--),i.remove(K[X])}i.remove(N)}let b=0;function P(){b=0}function L(){const N=b;return N>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+r.maxTextures),b+=1,N}function A(N){const w=[];return w.push(N.wrapS),w.push(N.wrapT),w.push(N.wrapR||0),w.push(N.magFilter),w.push(N.minFilter),w.push(N.anisotropy),w.push(N.internalFormat),w.push(N.format),w.push(N.type),w.push(N.generateMipmaps),w.push(N.premultiplyAlpha),w.push(N.flipY),w.push(N.unpackAlignment),w.push(N.colorSpace),w.join()}function D(N,w){const K=i.get(N);if(N.isVideoTexture&&_t(N),N.isRenderTargetTexture===!1&&N.version>0&&K.__version!==N.version){const X=N.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{V(K,N,w);return}}e.bindTexture(n.TEXTURE_2D,K.__webglTexture,n.TEXTURE0+w)}function U(N,w){const K=i.get(N);if(N.version>0&&K.__version!==N.version){V(K,N,w);return}e.bindTexture(n.TEXTURE_2D_ARRAY,K.__webglTexture,n.TEXTURE0+w)}function z(N,w){const K=i.get(N);if(N.version>0&&K.__version!==N.version){V(K,N,w);return}e.bindTexture(n.TEXTURE_3D,K.__webglTexture,n.TEXTURE0+w)}function I(N,w){const K=i.get(N);if(N.version>0&&K.__version!==N.version){$(K,N,w);return}e.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture,n.TEXTURE0+w)}const W={[yo]:n.REPEAT,[Ji]:n.CLAMP_TO_EDGE,[Ja]:n.MIRRORED_REPEAT},G={[Tn]:n.NEAREST,[Dh]:n.NEAREST_MIPMAP_NEAREST,[Os]:n.NEAREST_MIPMAP_LINEAR,[Cn]:n.LINEAR,[Io]:n.LINEAR_MIPMAP_NEAREST,[oi]:n.LINEAR_MIPMAP_LINEAR},j={[Nh]:n.NEVER,[Hh]:n.ALWAYS,[Fh]:n.LESS,[nf]:n.LEQUAL,[Oh]:n.EQUAL,[kh]:n.GEQUAL,[Bh]:n.GREATER,[zh]:n.NOTEQUAL};function st(N,w){if(w.type===ai&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Cn||w.magFilter===Io||w.magFilter===Os||w.magFilter===oi||w.minFilter===Cn||w.minFilter===Io||w.minFilter===Os||w.minFilter===oi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(N,n.TEXTURE_WRAP_S,W[w.wrapS]),n.texParameteri(N,n.TEXTURE_WRAP_T,W[w.wrapT]),(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)&&n.texParameteri(N,n.TEXTURE_WRAP_R,W[w.wrapR]),n.texParameteri(N,n.TEXTURE_MAG_FILTER,G[w.magFilter]),n.texParameteri(N,n.TEXTURE_MIN_FILTER,G[w.minFilter]),w.compareFunction&&(n.texParameteri(N,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(N,n.TEXTURE_COMPARE_FUNC,j[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Tn||w.minFilter!==Os&&w.minFilter!==oi||w.type===ai&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){const K=t.get("EXT_texture_filter_anisotropic");n.texParameterf(N,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function ft(N,w){let K=!1;N.__webglInit===void 0&&(N.__webglInit=!0,w.addEventListener("dispose",y));const X=w.source;let ot=f.get(X);ot===void 0&&(ot={},f.set(X,ot));const J=A(w);if(J!==N.__cacheKey){ot[J]===void 0&&(ot[J]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,K=!0),ot[J].usedTimes++;const ut=ot[N.__cacheKey];ut!==void 0&&(ot[N.__cacheKey].usedTimes--,ut.usedTimes===0&&E(w)),N.__cacheKey=J,N.__webglTexture=ot[J].texture}return K}function V(N,w,K){let X=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(X=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(X=n.TEXTURE_3D);const ot=ft(N,w),J=w.source;e.bindTexture(X,N.__webglTexture,n.TEXTURE0+K);const ut=i.get(J);if(J.version!==ut.__version||ot===!0){e.activeTexture(n.TEXTURE0+K);const ct=ae.getPrimaries(ae.workingColorSpace),xt=w.colorSpace===Ai?null:ae.getPrimaries(w.colorSpace),gt=w.colorSpace===Ai||ct===xt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let it=_(w.image,!1,r.maxTextureSize);it=yt(w,it);const vt=s.convert(w.format,w.colorSpace),St=s.convert(w.type);let Et=M(w.internalFormat,vt,St,w.colorSpace,w.isVideoTexture);st(X,w);let bt;const wt=w.mipmaps,Lt=w.isVideoTexture!==!0,It=ut.__version===void 0||ot===!0,O=J.dataReady,Q=C(w,it);if(w.isDepthTexture)Et=S(w.format===Vr,w.type),It&&(Lt?e.texStorage2D(n.TEXTURE_2D,1,Et,it.width,it.height):e.texImage2D(n.TEXTURE_2D,0,Et,it.width,it.height,0,vt,St,null));else if(w.isDataTexture)if(wt.length>0){Lt&&It&&e.texStorage2D(n.TEXTURE_2D,Q,Et,wt[0].width,wt[0].height);for(let nt=0,ht=wt.length;nt<ht;nt++)bt=wt[nt],Lt?O&&e.texSubImage2D(n.TEXTURE_2D,nt,0,0,bt.width,bt.height,vt,St,bt.data):e.texImage2D(n.TEXTURE_2D,nt,Et,bt.width,bt.height,0,vt,St,bt.data);w.generateMipmaps=!1}else Lt?(It&&e.texStorage2D(n.TEXTURE_2D,Q,Et,it.width,it.height),O&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,it.width,it.height,vt,St,it.data)):e.texImage2D(n.TEXTURE_2D,0,Et,it.width,it.height,0,vt,St,it.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Lt&&It&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Q,Et,wt[0].width,wt[0].height,it.depth);for(let nt=0,ht=wt.length;nt<ht;nt++)if(bt=wt[nt],w.format!==kn)if(vt!==null)if(Lt){if(O)if(w.layerUpdates.size>0){const At=iu(bt.width,bt.height,w.format,w.type);for(const Pt of w.layerUpdates){const Ut=bt.data.subarray(Pt*At/bt.data.BYTES_PER_ELEMENT,(Pt+1)*At/bt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,Pt,bt.width,bt.height,1,vt,Ut)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,0,bt.width,bt.height,it.depth,vt,bt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,nt,Et,bt.width,bt.height,it.depth,0,bt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Lt?O&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,0,bt.width,bt.height,it.depth,vt,St,bt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,nt,Et,bt.width,bt.height,it.depth,0,vt,St,bt.data)}else{Lt&&It&&e.texStorage2D(n.TEXTURE_2D,Q,Et,wt[0].width,wt[0].height);for(let nt=0,ht=wt.length;nt<ht;nt++)bt=wt[nt],w.format!==kn?vt!==null?Lt?O&&e.compressedTexSubImage2D(n.TEXTURE_2D,nt,0,0,bt.width,bt.height,vt,bt.data):e.compressedTexImage2D(n.TEXTURE_2D,nt,Et,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Lt?O&&e.texSubImage2D(n.TEXTURE_2D,nt,0,0,bt.width,bt.height,vt,St,bt.data):e.texImage2D(n.TEXTURE_2D,nt,Et,bt.width,bt.height,0,vt,St,bt.data)}else if(w.isDataArrayTexture)if(Lt){if(It&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Q,Et,it.width,it.height,it.depth),O)if(w.layerUpdates.size>0){const nt=iu(it.width,it.height,w.format,w.type);for(const ht of w.layerUpdates){const At=it.data.subarray(ht*nt/it.data.BYTES_PER_ELEMENT,(ht+1)*nt/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ht,it.width,it.height,1,vt,St,At)}w.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,vt,St,it.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Et,it.width,it.height,it.depth,0,vt,St,it.data);else if(w.isData3DTexture)Lt?(It&&e.texStorage3D(n.TEXTURE_3D,Q,Et,it.width,it.height,it.depth),O&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,vt,St,it.data)):e.texImage3D(n.TEXTURE_3D,0,Et,it.width,it.height,it.depth,0,vt,St,it.data);else if(w.isFramebufferTexture){if(It)if(Lt)e.texStorage2D(n.TEXTURE_2D,Q,Et,it.width,it.height);else{let nt=it.width,ht=it.height;for(let At=0;At<Q;At++)e.texImage2D(n.TEXTURE_2D,At,Et,nt,ht,0,vt,St,null),nt>>=1,ht>>=1}}else if(wt.length>0){if(Lt&&It){const nt=Mt(wt[0]);e.texStorage2D(n.TEXTURE_2D,Q,Et,nt.width,nt.height)}for(let nt=0,ht=wt.length;nt<ht;nt++)bt=wt[nt],Lt?O&&e.texSubImage2D(n.TEXTURE_2D,nt,0,0,vt,St,bt):e.texImage2D(n.TEXTURE_2D,nt,Et,vt,St,bt);w.generateMipmaps=!1}else if(Lt){if(It){const nt=Mt(it);e.texStorage2D(n.TEXTURE_2D,Q,Et,nt.width,nt.height)}O&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,vt,St,it)}else e.texImage2D(n.TEXTURE_2D,0,Et,vt,St,it);m(w)&&d(X),ut.__version=J.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function $(N,w,K){if(w.image.length!==6)return;const X=ft(N,w),ot=w.source;e.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+K);const J=i.get(ot);if(ot.version!==J.__version||X===!0){e.activeTexture(n.TEXTURE0+K);const ut=ae.getPrimaries(ae.workingColorSpace),ct=w.colorSpace===Ai?null:ae.getPrimaries(w.colorSpace),xt=w.colorSpace===Ai||ut===ct?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);const gt=w.isCompressedTexture||w.image[0].isCompressedTexture,it=w.image[0]&&w.image[0].isDataTexture,vt=[];for(let ht=0;ht<6;ht++)!gt&&!it?vt[ht]=_(w.image[ht],!0,r.maxCubemapSize):vt[ht]=it?w.image[ht].image:w.image[ht],vt[ht]=yt(w,vt[ht]);const St=vt[0],Et=s.convert(w.format,w.colorSpace),bt=s.convert(w.type),wt=M(w.internalFormat,Et,bt,w.colorSpace),Lt=w.isVideoTexture!==!0,It=J.__version===void 0||X===!0,O=ot.dataReady;let Q=C(w,St);st(n.TEXTURE_CUBE_MAP,w);let nt;if(gt){Lt&&It&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Q,wt,St.width,St.height);for(let ht=0;ht<6;ht++){nt=vt[ht].mipmaps;for(let At=0;At<nt.length;At++){const Pt=nt[At];w.format!==kn?Et!==null?Lt?O&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,At,0,0,Pt.width,Pt.height,Et,Pt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,At,wt,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Lt?O&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,At,0,0,Pt.width,Pt.height,Et,bt,Pt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,At,wt,Pt.width,Pt.height,0,Et,bt,Pt.data)}}}else{if(nt=w.mipmaps,Lt&&It){nt.length>0&&Q++;const ht=Mt(vt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Q,wt,ht.width,ht.height)}for(let ht=0;ht<6;ht++)if(it){Lt?O&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,vt[ht].width,vt[ht].height,Et,bt,vt[ht].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,wt,vt[ht].width,vt[ht].height,0,Et,bt,vt[ht].data);for(let At=0;At<nt.length;At++){const Ut=nt[At].image[ht].image;Lt?O&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,At+1,0,0,Ut.width,Ut.height,Et,bt,Ut.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,At+1,wt,Ut.width,Ut.height,0,Et,bt,Ut.data)}}else{Lt?O&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,Et,bt,vt[ht]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,wt,Et,bt,vt[ht]);for(let At=0;At<nt.length;At++){const Pt=nt[At];Lt?O&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,At+1,0,0,Et,bt,Pt.image[ht]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,At+1,wt,Et,bt,Pt.image[ht])}}}m(w)&&d(n.TEXTURE_CUBE_MAP),J.__version=ot.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function rt(N,w,K,X,ot,J){const ut=s.convert(K.format,K.colorSpace),ct=s.convert(K.type),xt=M(K.internalFormat,ut,ct,K.colorSpace),gt=i.get(w),it=i.get(K);if(it.__renderTarget=w,!gt.__hasExternalTextures){const vt=Math.max(1,w.width>>J),St=Math.max(1,w.height>>J);ot===n.TEXTURE_3D||ot===n.TEXTURE_2D_ARRAY?e.texImage3D(ot,J,xt,vt,St,w.depth,0,ut,ct,null):e.texImage2D(ot,J,xt,vt,St,0,ut,ct,null)}e.bindFramebuffer(n.FRAMEBUFFER,N),Ct(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,X,ot,it.__webglTexture,0,Tt(w)):(ot===n.TEXTURE_2D||ot>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,X,ot,it.__webglTexture,J),e.bindFramebuffer(n.FRAMEBUFFER,null)}function k(N,w,K){if(n.bindRenderbuffer(n.RENDERBUFFER,N),w.depthBuffer){const X=w.depthTexture,ot=X&&X.isDepthTexture?X.type:null,J=S(w.stencilBuffer,ot),ut=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ct=Tt(w);Ct(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ct,J,w.width,w.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,ct,J,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,J,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ut,n.RENDERBUFFER,N)}else{const X=w.textures;for(let ot=0;ot<X.length;ot++){const J=X[ot],ut=s.convert(J.format,J.colorSpace),ct=s.convert(J.type),xt=M(J.internalFormat,ut,ct,J.colorSpace),gt=Tt(w);K&&Ct(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,gt,xt,w.width,w.height):Ct(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,gt,xt,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,xt,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function H(N,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,N),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const X=i.get(w.depthTexture);X.__renderTarget=w,(!X.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),D(w.depthTexture,0);const ot=X.__webglTexture,J=Tt(w);if(w.depthTexture.format===Ur)Ct(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ot,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ot,0);else if(w.depthTexture.format===Vr)Ct(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ot,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ot,0);else throw new Error("Unknown depthTexture format")}function Z(N){const w=i.get(N),K=N.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==N.depthTexture){const X=N.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),X){const ot=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,X.removeEventListener("dispose",ot)};X.addEventListener("dispose",ot),w.__depthDisposeCallback=ot}w.__boundDepthTexture=X}if(N.depthTexture&&!w.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");H(w.__webglFramebuffer,N)}else if(K){w.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[X]),w.__webglDepthbuffer[X]===void 0)w.__webglDepthbuffer[X]=n.createRenderbuffer(),k(w.__webglDepthbuffer[X],N,!1);else{const ot=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=w.__webglDepthbuffer[X];n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,ot,n.RENDERBUFFER,J)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),k(w.__webglDepthbuffer,N,!1);else{const X=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ot=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ot),n.framebufferRenderbuffer(n.FRAMEBUFFER,X,n.RENDERBUFFER,ot)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Y(N,w,K){const X=i.get(N);w!==void 0&&rt(X.__webglFramebuffer,N,N.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),K!==void 0&&Z(N)}function q(N){const w=N.texture,K=i.get(N),X=i.get(w);N.addEventListener("dispose",R);const ot=N.textures,J=N.isWebGLCubeRenderTarget===!0,ut=ot.length>1;if(ut||(X.__webglTexture===void 0&&(X.__webglTexture=n.createTexture()),X.__version=w.version,a.memory.textures++),J){K.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(w.mipmaps&&w.mipmaps.length>0){K.__webglFramebuffer[ct]=[];for(let xt=0;xt<w.mipmaps.length;xt++)K.__webglFramebuffer[ct][xt]=n.createFramebuffer()}else K.__webglFramebuffer[ct]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){K.__webglFramebuffer=[];for(let ct=0;ct<w.mipmaps.length;ct++)K.__webglFramebuffer[ct]=n.createFramebuffer()}else K.__webglFramebuffer=n.createFramebuffer();if(ut)for(let ct=0,xt=ot.length;ct<xt;ct++){const gt=i.get(ot[ct]);gt.__webglTexture===void 0&&(gt.__webglTexture=n.createTexture(),a.memory.textures++)}if(N.samples>0&&Ct(N)===!1){K.__webglMultisampledFramebuffer=n.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let ct=0;ct<ot.length;ct++){const xt=ot[ct];K.__webglColorRenderbuffer[ct]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,K.__webglColorRenderbuffer[ct]);const gt=s.convert(xt.format,xt.colorSpace),it=s.convert(xt.type),vt=M(xt.internalFormat,gt,it,xt.colorSpace,N.isXRRenderTarget===!0),St=Tt(N);n.renderbufferStorageMultisample(n.RENDERBUFFER,St,vt,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.RENDERBUFFER,K.__webglColorRenderbuffer[ct])}n.bindRenderbuffer(n.RENDERBUFFER,null),N.depthBuffer&&(K.__webglDepthRenderbuffer=n.createRenderbuffer(),k(K.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(J){e.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture),st(n.TEXTURE_CUBE_MAP,w);for(let ct=0;ct<6;ct++)if(w.mipmaps&&w.mipmaps.length>0)for(let xt=0;xt<w.mipmaps.length;xt++)rt(K.__webglFramebuffer[ct][xt],N,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,xt);else rt(K.__webglFramebuffer[ct],N,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);m(w)&&d(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ut){for(let ct=0,xt=ot.length;ct<xt;ct++){const gt=ot[ct],it=i.get(gt);e.bindTexture(n.TEXTURE_2D,it.__webglTexture),st(n.TEXTURE_2D,gt),rt(K.__webglFramebuffer,N,gt,n.COLOR_ATTACHMENT0+ct,n.TEXTURE_2D,0),m(gt)&&d(n.TEXTURE_2D)}e.unbindTexture()}else{let ct=n.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(ct=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ct,X.__webglTexture),st(ct,w),w.mipmaps&&w.mipmaps.length>0)for(let xt=0;xt<w.mipmaps.length;xt++)rt(K.__webglFramebuffer[xt],N,w,n.COLOR_ATTACHMENT0,ct,xt);else rt(K.__webglFramebuffer,N,w,n.COLOR_ATTACHMENT0,ct,0);m(w)&&d(ct),e.unbindTexture()}N.depthBuffer&&Z(N)}function at(N){const w=N.textures;for(let K=0,X=w.length;K<X;K++){const ot=w[K];if(m(ot)){const J=x(N),ut=i.get(ot).__webglTexture;e.bindTexture(J,ut),d(J),e.unbindTexture()}}}const lt=[],B=[];function Rt(N){if(N.samples>0){if(Ct(N)===!1){const w=N.textures,K=N.width,X=N.height;let ot=n.COLOR_BUFFER_BIT;const J=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ut=i.get(N),ct=w.length>1;if(ct)for(let xt=0;xt<w.length;xt++)e.bindFramebuffer(n.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,ut.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let xt=0;xt<w.length;xt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ot|=n.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ot|=n.STENCIL_BUFFER_BIT)),ct){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ut.__webglColorRenderbuffer[xt]);const gt=i.get(w[xt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,gt,0)}n.blitFramebuffer(0,0,K,X,0,0,K,X,ot,n.NEAREST),c===!0&&(lt.length=0,B.length=0,lt.push(n.COLOR_ATTACHMENT0+xt),N.depthBuffer&&N.resolveDepthBuffer===!1&&(lt.push(J),B.push(J),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,B)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,lt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ct)for(let xt=0;xt<w.length;xt++){e.bindFramebuffer(n.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.RENDERBUFFER,ut.__webglColorRenderbuffer[xt]);const gt=i.get(w[xt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,ut.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.TEXTURE_2D,gt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&c){const w=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function Tt(N){return Math.min(r.maxSamples,N.samples)}function Ct(N){const w=i.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function _t(N){const w=a.render.frame;u.get(N)!==w&&(u.set(N,w),N.update())}function yt(N,w){const K=N.colorSpace,X=N.format,ot=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||K!==$r&&K!==Ai&&(ae.getTransfer(K)===Me?(X!==kn||ot!==fi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),w}function Mt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(l.width=N.naturalWidth||N.width,l.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(l.width=N.displayWidth,l.height=N.displayHeight):(l.width=N.width,l.height=N.height),l}this.allocateTextureUnit=L,this.resetTextureUnits=P,this.setTexture2D=D,this.setTexture2DArray=U,this.setTexture3D=z,this.setTextureCube=I,this.rebindTextures=Y,this.setupRenderTarget=q,this.updateRenderTargetMipmap=at,this.updateMultisampleRenderTarget=Rt,this.setupDepthRenderbuffer=Z,this.setupFrameBufferTexture=rt,this.useMultisampledRTT=Ct}function Xg(n,t){function e(i,r=Ai){let s;const a=ae.getTransfer(r);if(i===fi)return n.UNSIGNED_BYTE;if(i===Vc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Gc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Yu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Xu)return n.BYTE;if(i===qu)return n.SHORT;if(i===Ss)return n.UNSIGNED_SHORT;if(i===Hc)return n.INT;if(i===er)return n.UNSIGNED_INT;if(i===ai)return n.FLOAT;if(i===Cs)return n.HALF_FLOAT;if(i===$u)return n.ALPHA;if(i===Ku)return n.RGB;if(i===kn)return n.RGBA;if(i===Zu)return n.LUMINANCE;if(i===ju)return n.LUMINANCE_ALPHA;if(i===Ur)return n.DEPTH_COMPONENT;if(i===Vr)return n.DEPTH_STENCIL;if(i===Ju)return n.RED;if(i===Wc)return n.RED_INTEGER;if(i===Qu)return n.RG;if(i===Xc)return n.RG_INTEGER;if(i===qc)return n.RGBA_INTEGER;if(i===uo||i===fo||i===ho||i===po)if(a===Me)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===uo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===fo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ho)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===po)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===uo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===fo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ho)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===po)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Qa||i===tc||i===ec||i===nc)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Qa)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===tc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ec)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===nc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ic||i===rc||i===sc)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===ic||i===rc)return a===Me?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===sc)return a===Me?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===oc||i===ac||i===cc||i===lc||i===uc||i===fc||i===hc||i===dc||i===pc||i===mc||i===gc||i===_c||i===vc||i===xc)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===oc)return a===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ac)return a===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===cc)return a===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===lc)return a===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===uc)return a===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===fc)return a===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===hc)return a===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===dc)return a===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===pc)return a===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===mc)return a===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===gc)return a===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===_c)return a===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===vc)return a===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===xc)return a===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===mo||i===Mc||i===Sc)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===mo)return a===Me?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Mc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Sc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===tf||i===yc||i===Ec||i===bc)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===mo)return s.COMPRESSED_RED_RGTC1_EXT;if(i===yc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ec)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===bc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Hr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}class qg extends On{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Cr extends We{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Yg={type:"move"};class la{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Cr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Cr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new mt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new mt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Cr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new mt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new mt),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,s=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,i),d=this._getHandJoint(l,_);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),p=.02,g=.005;l.inputState.pinching&&f>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Yg)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Cr;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const $g=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Kg=`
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

}`;class Zg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const r=new on,s=t.properties.get(r);s.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Ii({vertexShader:$g,fragmentShader:Kg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Pn(new Do(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class jg extends Kr{constructor(t,e){super();const i=this;let r=null,s=1,a=null,o="local-floor",c=1,l=null,u=null,h=null,f=null,p=null,g=null;const _=new Zg,m=e.getContextAttributes();let d=null,x=null;const M=[],S=[],C=new fe;let y=null;const R=new On;R.viewport=new Te;const T=new On;T.viewport=new Te;const E=[R,T],v=new qg;let b=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let $=M[V];return $===void 0&&($=new la,M[V]=$),$.getTargetRaySpace()},this.getControllerGrip=function(V){let $=M[V];return $===void 0&&($=new la,M[V]=$),$.getGripSpace()},this.getHand=function(V){let $=M[V];return $===void 0&&($=new la,M[V]=$),$.getHandSpace()};function L(V){const $=S.indexOf(V.inputSource);if($===-1)return;const rt=M[$];rt!==void 0&&(rt.update(V.inputSource,V.frame,l||a),rt.dispatchEvent({type:V.type,data:V.inputSource}))}function A(){r.removeEventListener("select",L),r.removeEventListener("selectstart",L),r.removeEventListener("selectend",L),r.removeEventListener("squeeze",L),r.removeEventListener("squeezestart",L),r.removeEventListener("squeezeend",L),r.removeEventListener("end",A),r.removeEventListener("inputsourceschange",D);for(let V=0;V<M.length;V++){const $=S[V];$!==null&&(S[V]=null,M[V].disconnect($))}b=null,P=null,_.reset(),t.setRenderTarget(d),p=null,f=null,h=null,r=null,x=null,ft.stop(),i.isPresenting=!1,t.setPixelRatio(y),t.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){s=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){o=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(V){l=V},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(V){if(r=V,r!==null){if(d=t.getRenderTarget(),r.addEventListener("select",L),r.addEventListener("selectstart",L),r.addEventListener("selectend",L),r.addEventListener("squeeze",L),r.addEventListener("squeezestart",L),r.addEventListener("squeezeend",L),r.addEventListener("end",A),r.addEventListener("inputsourceschange",D),m.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(C),r.renderState.layers===void 0){const $={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,e,$),r.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new nr(p.framebufferWidth,p.framebufferHeight,{format:kn,type:fi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let $=null,rt=null,k=null;m.depth&&(k=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,$=m.stencil?Vr:Ur,rt=m.stencil?Hr:er);const H={colorFormat:e.RGBA8,depthFormat:k,scaleFactor:s};h=new XRWebGLBinding(r,e),f=h.createProjectionLayer(H),r.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new nr(f.textureWidth,f.textureHeight,{format:kn,type:fi,depthTexture:new gf(f.textureWidth,f.textureHeight,rt,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(o),ft.setContext(r),ft.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function D(V){for(let $=0;$<V.removed.length;$++){const rt=V.removed[$],k=S.indexOf(rt);k>=0&&(S[k]=null,M[k].disconnect(rt))}for(let $=0;$<V.added.length;$++){const rt=V.added[$];let k=S.indexOf(rt);if(k===-1){for(let Z=0;Z<M.length;Z++)if(Z>=S.length){S.push(rt),k=Z;break}else if(S[Z]===null){S[Z]=rt,k=Z;break}if(k===-1)break}const H=M[k];H&&H.connect(rt)}}const U=new mt,z=new mt;function I(V,$,rt){U.setFromMatrixPosition($.matrixWorld),z.setFromMatrixPosition(rt.matrixWorld);const k=U.distanceTo(z),H=$.projectionMatrix.elements,Z=rt.projectionMatrix.elements,Y=H[14]/(H[10]-1),q=H[14]/(H[10]+1),at=(H[9]+1)/H[5],lt=(H[9]-1)/H[5],B=(H[8]-1)/H[0],Rt=(Z[8]+1)/Z[0],Tt=Y*B,Ct=Y*Rt,_t=k/(-B+Rt),yt=_t*-B;if($.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(yt),V.translateZ(_t),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),H[10]===-1)V.projectionMatrix.copy($.projectionMatrix),V.projectionMatrixInverse.copy($.projectionMatrixInverse);else{const Mt=Y+_t,N=q+_t,w=Tt-yt,K=Ct+(k-yt),X=at*q/N*Mt,ot=lt*q/N*Mt;V.projectionMatrix.makePerspective(w,K,X,ot,Mt,N),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function W(V,$){$===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices($.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(r===null)return;let $=V.near,rt=V.far;_.texture!==null&&(_.depthNear>0&&($=_.depthNear),_.depthFar>0&&(rt=_.depthFar)),v.near=T.near=R.near=$,v.far=T.far=R.far=rt,(b!==v.near||P!==v.far)&&(r.updateRenderState({depthNear:v.near,depthFar:v.far}),b=v.near,P=v.far),R.layers.mask=V.layers.mask|2,T.layers.mask=V.layers.mask|4,v.layers.mask=R.layers.mask|T.layers.mask;const k=V.parent,H=v.cameras;W(v,k);for(let Z=0;Z<H.length;Z++)W(H[Z],k);H.length===2?I(v,R,T):v.projectionMatrix.copy(R.projectionMatrix),G(V,v,k)};function G(V,$,rt){rt===null?V.matrix.copy($.matrixWorld):(V.matrix.copy(rt.matrixWorld),V.matrix.invert(),V.matrix.multiply($.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy($.projectionMatrix),V.projectionMatrixInverse.copy($.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Tc*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(V){c=V,f!==null&&(f.fixedFoveation=V),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=V)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(v)};let j=null;function st(V,$){if(u=$.getViewerPose(l||a),g=$,u!==null){const rt=u.views;p!==null&&(t.setRenderTargetFramebuffer(x,p.framebuffer),t.setRenderTarget(x));let k=!1;rt.length!==v.cameras.length&&(v.cameras.length=0,k=!0);for(let Z=0;Z<rt.length;Z++){const Y=rt[Z];let q=null;if(p!==null)q=p.getViewport(Y);else{const lt=h.getViewSubImage(f,Y);q=lt.viewport,Z===0&&(t.setRenderTargetTextures(x,lt.colorTexture,f.ignoreDepthValues?void 0:lt.depthStencilTexture),t.setRenderTarget(x))}let at=E[Z];at===void 0&&(at=new On,at.layers.enable(Z),at.viewport=new Te,E[Z]=at),at.matrix.fromArray(Y.transform.matrix),at.matrix.decompose(at.position,at.quaternion,at.scale),at.projectionMatrix.fromArray(Y.projectionMatrix),at.projectionMatrixInverse.copy(at.projectionMatrix).invert(),at.viewport.set(q.x,q.y,q.width,q.height),Z===0&&(v.matrix.copy(at.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),k===!0&&v.cameras.push(at)}const H=r.enabledFeatures;if(H&&H.includes("depth-sensing")){const Z=h.getDepthInformation(rt[0]);Z&&Z.isValid&&Z.texture&&_.init(t,Z,r.renderState)}}for(let rt=0;rt<M.length;rt++){const k=S[rt],H=M[rt];k!==null&&H!==void 0&&H.update(k,$,l||a)}j&&j(V,$),$.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:$}),g=null}const ft=new pf;ft.setAnimationLoop(st),this.setAnimationLoop=function(V){j=V},this.dispose=function(){}}}const Hi=new Yn,Jg=new _e;function Qg(n,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,ff(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function r(m,d,x,M,S){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(m,d):d.isMeshToonMaterial?(s(m,d),h(m,d)):d.isMeshPhongMaterial?(s(m,d),u(m,d)):d.isMeshStandardMaterial?(s(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,S)):d.isMeshMatcapMaterial?(s(m,d),g(m,d)):d.isMeshDepthMaterial?s(m,d):d.isMeshDistanceMaterial?(s(m,d),_(m,d)):d.isMeshNormalMaterial?s(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?c(m,d,x,M):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===hn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===hn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);const x=t.get(d),M=x.envMap,S=x.envMapRotation;M&&(m.envMap.value=M,Hi.copy(S),Hi.x*=-1,Hi.y*=-1,Hi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Hi.y*=-1,Hi.z*=-1),m.envMapRotation.value.setFromMatrix4(Jg.makeRotationFromEuler(Hi)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,x,M){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*x,m.scale.value=M*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function h(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,x){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===hn&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function _(m,d){const x=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function t_(n,t,e,i){let r={},s={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,M){const S=M.program;i.uniformBlockBinding(x,S)}function l(x,M){let S=r[x.id];S===void 0&&(g(x),S=u(x),r[x.id]=S,x.addEventListener("dispose",m));const C=M.program;i.updateUBOMapping(x,C);const y=t.render.frame;s[x.id]!==y&&(f(x),s[x.id]=y)}function u(x){const M=h();x.__bindingPointIndex=M;const S=n.createBuffer(),C=x.__size,y=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,C,y),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,S),S}function h(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){const M=r[x.id],S=x.uniforms,C=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let y=0,R=S.length;y<R;y++){const T=Array.isArray(S[y])?S[y]:[S[y]];for(let E=0,v=T.length;E<v;E++){const b=T[E];if(p(b,y,E,C)===!0){const P=b.__offset,L=Array.isArray(b.value)?b.value:[b.value];let A=0;for(let D=0;D<L.length;D++){const U=L[D],z=_(U);typeof U=="number"||typeof U=="boolean"?(b.__data[0]=U,n.bufferSubData(n.UNIFORM_BUFFER,P+A,b.__data)):U.isMatrix3?(b.__data[0]=U.elements[0],b.__data[1]=U.elements[1],b.__data[2]=U.elements[2],b.__data[3]=0,b.__data[4]=U.elements[3],b.__data[5]=U.elements[4],b.__data[6]=U.elements[5],b.__data[7]=0,b.__data[8]=U.elements[6],b.__data[9]=U.elements[7],b.__data[10]=U.elements[8],b.__data[11]=0):(U.toArray(b.__data,A),A+=z.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,P,b.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(x,M,S,C){const y=x.value,R=M+"_"+S;if(C[R]===void 0)return typeof y=="number"||typeof y=="boolean"?C[R]=y:C[R]=y.clone(),!0;{const T=C[R];if(typeof y=="number"||typeof y=="boolean"){if(T!==y)return C[R]=y,!0}else if(T.equals(y)===!1)return T.copy(y),!0}return!1}function g(x){const M=x.uniforms;let S=0;const C=16;for(let R=0,T=M.length;R<T;R++){const E=Array.isArray(M[R])?M[R]:[M[R]];for(let v=0,b=E.length;v<b;v++){const P=E[v],L=Array.isArray(P.value)?P.value:[P.value];for(let A=0,D=L.length;A<D;A++){const U=L[A],z=_(U),I=S%C,W=I%z.boundary,G=I+W;S+=W,G!==0&&C-G<z.storage&&(S+=C-G),P.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=S,S+=z.storage}}}const y=S%C;return y>0&&(S+=C-y),x.__size=S,x.__cache={},this}function _(x){const M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=48,M.storage=48):x.isMatrix4?(M.boundary=64,M.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),M}function m(x){const M=x.target;M.removeEventListener("dispose",m);const S=a.indexOf(M.__bindingPointIndex);a.splice(S,1),n.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function d(){for(const x in r)n.deleteBuffer(r[x]);a=[],r={},s={}}return{bind:c,update:l,dispose:d}}class J1{constructor(t={}){const{canvas:e=Gh(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,d=null;const x=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Sn,this.toneMapping=Pi,this.toneMappingExposure=1;const S=this;let C=!1,y=0,R=0,T=null,E=-1,v=null;const b=new Te,P=new Te;let L=null;const A=new ne(0);let D=0,U=e.width,z=e.height,I=1,W=null,G=null;const j=new Te(0,0,U,z),st=new Te(0,0,U,z);let ft=!1;const V=new Zc;let $=!1,rt=!1;const k=new _e,H=new _e,Z=new mt,Y=new Te,q={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let at=!1;function lt(){return T===null?I:1}let B=i;function Rt(F,et){return e.getContext(F,et)}try{const F={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${kc}`),e.addEventListener("webglcontextlost",ht,!1),e.addEventListener("webglcontextrestored",At,!1),e.addEventListener("webglcontextcreationerror",Pt,!1),B===null){const et="webgl2";if(B=Rt(et,F),B===null)throw Rt(et)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(F){throw console.error("THREE.WebGLRenderer: "+F.message),F}let Tt,Ct,_t,yt,Mt,N,w,K,X,ot,J,ut,ct,xt,gt,it,vt,St,Et,bt,wt,Lt,It,O;function Q(){Tt=new o0(B),Tt.init(),Lt=new Xg(B,Tt),Ct=new t0(B,Tt,t,Lt),_t=new Vg(B,Tt),Ct.reverseDepthBuffer&&f&&_t.buffers.depth.setReversed(!0),yt=new l0(B),Mt=new wg,N=new Wg(B,Tt,_t,Mt,Ct,Lt,yt),w=new n0(S),K=new s0(S),X=new gd(B),It=new Jm(B,X),ot=new a0(B,X,yt,It),J=new f0(B,ot,X,yt),Et=new u0(B,Ct,N),it=new e0(Mt),ut=new Ag(S,w,K,Tt,Ct,It,it),ct=new Qg(S,Mt),xt=new Cg,gt=new Ng(Tt),St=new jm(S,w,K,_t,J,p,c),vt=new kg(S,J,Ct),O=new t_(B,yt,Ct,_t),bt=new Qm(B,Tt,yt),wt=new c0(B,Tt,yt),yt.programs=ut.programs,S.capabilities=Ct,S.extensions=Tt,S.properties=Mt,S.renderLists=xt,S.shadowMap=vt,S.state=_t,S.info=yt}Q();const nt=new jg(S,B);this.xr=nt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const F=Tt.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){const F=Tt.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return I},this.setPixelRatio=function(F){F!==void 0&&(I=F,this.setSize(U,z,!1))},this.getSize=function(F){return F.set(U,z)},this.setSize=function(F,et,dt=!0){if(nt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=F,z=et,e.width=Math.floor(F*I),e.height=Math.floor(et*I),dt===!0&&(e.style.width=F+"px",e.style.height=et+"px"),this.setViewport(0,0,F,et)},this.getDrawingBufferSize=function(F){return F.set(U*I,z*I).floor()},this.setDrawingBufferSize=function(F,et,dt){U=F,z=et,I=dt,e.width=Math.floor(F*dt),e.height=Math.floor(et*dt),this.setViewport(0,0,F,et)},this.getCurrentViewport=function(F){return F.copy(b)},this.getViewport=function(F){return F.copy(j)},this.setViewport=function(F,et,dt,pt){F.isVector4?j.set(F.x,F.y,F.z,F.w):j.set(F,et,dt,pt),_t.viewport(b.copy(j).multiplyScalar(I).round())},this.getScissor=function(F){return F.copy(st)},this.setScissor=function(F,et,dt,pt){F.isVector4?st.set(F.x,F.y,F.z,F.w):st.set(F,et,dt,pt),_t.scissor(P.copy(st).multiplyScalar(I).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(F){_t.setScissorTest(ft=F)},this.setOpaqueSort=function(F){W=F},this.setTransparentSort=function(F){G=F},this.getClearColor=function(F){return F.copy(St.getClearColor())},this.setClearColor=function(){St.setClearColor.apply(St,arguments)},this.getClearAlpha=function(){return St.getClearAlpha()},this.setClearAlpha=function(){St.setClearAlpha.apply(St,arguments)},this.clear=function(F=!0,et=!0,dt=!0){let pt=0;if(F){let tt=!1;if(T!==null){const Dt=T.texture.format;tt=Dt===qc||Dt===Xc||Dt===Wc}if(tt){const Dt=T.texture.type,Nt=Dt===fi||Dt===er||Dt===Ss||Dt===Hr||Dt===Vc||Dt===Gc,Bt=St.getClearColor(),Ot=St.getClearAlpha(),Wt=Bt.r,qt=Bt.g,zt=Bt.b;Nt?(g[0]=Wt,g[1]=qt,g[2]=zt,g[3]=Ot,B.clearBufferuiv(B.COLOR,0,g)):(_[0]=Wt,_[1]=qt,_[2]=zt,_[3]=Ot,B.clearBufferiv(B.COLOR,0,_))}else pt|=B.COLOR_BUFFER_BIT}et&&(pt|=B.DEPTH_BUFFER_BIT),dt&&(pt|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(pt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ht,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),xt.dispose(),gt.dispose(),Mt.dispose(),w.dispose(),K.dispose(),J.dispose(),It.dispose(),O.dispose(),ut.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",$t),nt.removeEventListener("sessionend",ce),ve.stop()};function ht(F){F.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function At(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const F=yt.autoReset,et=vt.enabled,dt=vt.autoUpdate,pt=vt.needsUpdate,tt=vt.type;Q(),yt.autoReset=F,vt.enabled=et,vt.autoUpdate=dt,vt.needsUpdate=pt,vt.type=tt}function Pt(F){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function Ut(F){const et=F.target;et.removeEventListener("dispose",Ut),Xt(et)}function Xt(F){he(F),Mt.remove(F)}function he(F){const et=Mt.get(F).programs;et!==void 0&&(et.forEach(function(dt){ut.releaseProgram(dt)}),F.isShaderMaterial&&ut.releaseShaderCache(F))}this.renderBufferDirect=function(F,et,dt,pt,tt,Dt){et===null&&(et=q);const Nt=tt.isMesh&&tt.matrixWorld.determinant()<0,Bt=dn(F,et,dt,pt,tt);_t.setMaterial(pt,Nt);let Ot=dt.index,Wt=1;if(pt.wireframe===!0){if(Ot=ot.getWireframeAttribute(dt),Ot===void 0)return;Wt=2}const qt=dt.drawRange,zt=dt.attributes.position;let Jt=qt.start*Wt,de=(qt.start+qt.count)*Wt;Dt!==null&&(Jt=Math.max(Jt,Dt.start*Wt),de=Math.min(de,(Dt.start+Dt.count)*Wt)),Ot!==null?(Jt=Math.max(Jt,0),de=Math.min(de,Ot.count)):zt!=null&&(Jt=Math.max(Jt,0),de=Math.min(de,zt.count));const ue=de-Jt;if(ue<0||ue===1/0)return;It.setup(tt,pt,Bt,dt,Ot);let De,ie=bt;if(Ot!==null&&(De=X.get(Ot),ie=wt,ie.setIndex(De)),tt.isMesh)pt.wireframe===!0?(_t.setLineWidth(pt.wireframeLinewidth*lt()),ie.setMode(B.LINES)):ie.setMode(B.TRIANGLES);else if(tt.isLine){let Ht=pt.linewidth;Ht===void 0&&(Ht=1),_t.setLineWidth(Ht*lt()),tt.isLineSegments?ie.setMode(B.LINES):tt.isLineLoop?ie.setMode(B.LINE_LOOP):ie.setMode(B.LINE_STRIP)}else tt.isPoints?ie.setMode(B.POINTS):tt.isSprite&&ie.setMode(B.TRIANGLES);if(tt.isBatchedMesh)if(tt._multiDrawInstances!==null)ie.renderMultiDrawInstances(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount,tt._multiDrawInstances);else if(Tt.get("WEBGL_multi_draw"))ie.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else{const Ht=tt._multiDrawStarts,mn=tt._multiDrawCounts,ee=tt._multiDrawCount,Ve=Ot?X.get(Ot).bytesPerElement:1,gn=Mt.get(pt).currentProgram.getUniforms();for(let Re=0;Re<ee;Re++)gn.setValue(B,"_gl_DrawID",Re),ie.render(Ht[Re]/Ve,mn[Re])}else if(tt.isInstancedMesh)ie.renderInstances(Jt,ue,tt.count);else if(dt.isInstancedBufferGeometry){const Ht=dt._maxInstanceCount!==void 0?dt._maxInstanceCount:1/0,mn=Math.min(dt.instanceCount,Ht);ie.renderInstances(Jt,ue,mn)}else ie.render(Jt,ue)};function Gt(F,et,dt){F.transparent===!0&&F.side===En&&F.forceSinglePass===!1?(F.side=hn,F.needsUpdate=!0,He(F,et,dt),F.side=Ui,F.needsUpdate=!0,He(F,et,dt),F.side=En):He(F,et,dt)}this.compile=function(F,et,dt=null){dt===null&&(dt=F),d=gt.get(dt),d.init(et),M.push(d),dt.traverseVisible(function(tt){tt.isLight&&tt.layers.test(et.layers)&&(d.pushLight(tt),tt.castShadow&&d.pushShadow(tt))}),F!==dt&&F.traverseVisible(function(tt){tt.isLight&&tt.layers.test(et.layers)&&(d.pushLight(tt),tt.castShadow&&d.pushShadow(tt))}),d.setupLights();const pt=new Set;return F.traverse(function(tt){if(!(tt.isMesh||tt.isPoints||tt.isLine||tt.isSprite))return;const Dt=tt.material;if(Dt)if(Array.isArray(Dt))for(let Nt=0;Nt<Dt.length;Nt++){const Bt=Dt[Nt];Gt(Bt,dt,tt),pt.add(Bt)}else Gt(Dt,dt,tt),pt.add(Dt)}),M.pop(),d=null,pt},this.compileAsync=function(F,et,dt=null){const pt=this.compile(F,et,dt);return new Promise(tt=>{function Dt(){if(pt.forEach(function(Nt){Mt.get(Nt).currentProgram.isReady()&&pt.delete(Nt)}),pt.size===0){tt(F);return}setTimeout(Dt,10)}Tt.get("KHR_parallel_shader_compile")!==null?Dt():setTimeout(Dt,10)})};let le=null;function se(F){le&&le(F)}function $t(){ve.stop()}function ce(){ve.start()}const ve=new pf;ve.setAnimationLoop(se),typeof self<"u"&&ve.setContext(self),this.setAnimationLoop=function(F){le=F,nt.setAnimationLoop(F),F===null?ve.stop():ve.start()},nt.addEventListener("sessionstart",$t),nt.addEventListener("sessionend",ce),this.render=function(F,et){if(et!==void 0&&et.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),et.parent===null&&et.matrixWorldAutoUpdate===!0&&et.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(et),et=nt.getCamera()),F.isScene===!0&&F.onBeforeRender(S,F,et,T),d=gt.get(F,M.length),d.init(et),M.push(d),H.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),V.setFromProjectionMatrix(H),rt=this.localClippingEnabled,$=it.init(this.clippingPlanes,rt),m=xt.get(F,x.length),m.init(),x.push(m),nt.enabled===!0&&nt.isPresenting===!0){const Dt=S.xr.getDepthSensingMesh();Dt!==null&&we(Dt,et,-1/0,S.sortObjects)}we(F,et,0,S.sortObjects),m.finish(),S.sortObjects===!0&&m.sort(W,G),at=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,at&&St.addToRenderList(m,F),this.info.render.frame++,$===!0&&it.beginShadows();const dt=d.state.shadowsArray;vt.render(dt,F,et),$===!0&&it.endShadows(),this.info.autoReset===!0&&this.info.reset();const pt=m.opaque,tt=m.transmissive;if(d.setupLights(),et.isArrayCamera){const Dt=et.cameras;if(tt.length>0)for(let Nt=0,Bt=Dt.length;Nt<Bt;Nt++){const Ot=Dt[Nt];Pe(pt,tt,F,Ot)}at&&St.render(F);for(let Nt=0,Bt=Dt.length;Nt<Bt;Nt++){const Ot=Dt[Nt];an(m,F,Ot,Ot.viewport)}}else tt.length>0&&Pe(pt,tt,F,et),at&&St.render(F),an(m,F,et);T!==null&&(N.updateMultisampleRenderTarget(T),N.updateRenderTargetMipmap(T)),F.isScene===!0&&F.onAfterRender(S,F,et),It.resetDefaultState(),E=-1,v=null,M.pop(),M.length>0?(d=M[M.length-1],$===!0&&it.setGlobalState(S.clippingPlanes,d.state.camera)):d=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function we(F,et,dt,pt){if(F.visible===!1)return;if(F.layers.test(et.layers)){if(F.isGroup)dt=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update(et);else if(F.isLight)d.pushLight(F),F.castShadow&&d.pushShadow(F);else if(F.isSprite){if(!F.frustumCulled||V.intersectsSprite(F)){pt&&Y.setFromMatrixPosition(F.matrixWorld).applyMatrix4(H);const Nt=J.update(F),Bt=F.material;Bt.visible&&m.push(F,Nt,Bt,dt,Y.z,null)}}else if((F.isMesh||F.isLine||F.isPoints)&&(!F.frustumCulled||V.intersectsObject(F))){const Nt=J.update(F),Bt=F.material;if(pt&&(F.boundingSphere!==void 0?(F.boundingSphere===null&&F.computeBoundingSphere(),Y.copy(F.boundingSphere.center)):(Nt.boundingSphere===null&&Nt.computeBoundingSphere(),Y.copy(Nt.boundingSphere.center)),Y.applyMatrix4(F.matrixWorld).applyMatrix4(H)),Array.isArray(Bt)){const Ot=Nt.groups;for(let Wt=0,qt=Ot.length;Wt<qt;Wt++){const zt=Ot[Wt],Jt=Bt[zt.materialIndex];Jt&&Jt.visible&&m.push(F,Nt,Jt,dt,Y.z,zt)}}else Bt.visible&&m.push(F,Nt,Bt,dt,Y.z,null)}}const Dt=F.children;for(let Nt=0,Bt=Dt.length;Nt<Bt;Nt++)we(Dt[Nt],et,dt,pt)}function an(F,et,dt,pt){const tt=F.opaque,Dt=F.transmissive,Nt=F.transparent;d.setupLightsView(dt),$===!0&&it.setGlobalState(S.clippingPlanes,dt),pt&&_t.viewport(b.copy(pt)),tt.length>0&&Oe(tt,et,dt),Dt.length>0&&Oe(Dt,et,dt),Nt.length>0&&Oe(Nt,et,dt),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function Pe(F,et,dt,pt){if((dt.isScene===!0?dt.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[pt.id]===void 0&&(d.state.transmissionRenderTarget[pt.id]=new nr(1,1,{generateMipmaps:!0,type:Tt.has("EXT_color_buffer_half_float")||Tt.has("EXT_color_buffer_float")?Cs:fi,minFilter:oi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ae.workingColorSpace}));const Dt=d.state.transmissionRenderTarget[pt.id],Nt=pt.viewport||b;Dt.setSize(Nt.z,Nt.w);const Bt=S.getRenderTarget();S.setRenderTarget(Dt),S.getClearColor(A),D=S.getClearAlpha(),D<1&&S.setClearColor(16777215,.5),S.clear(),at&&St.render(dt);const Ot=S.toneMapping;S.toneMapping=Pi;const Wt=pt.viewport;if(pt.viewport!==void 0&&(pt.viewport=void 0),d.setupLightsView(pt),$===!0&&it.setGlobalState(S.clippingPlanes,pt),Oe(F,dt,pt),N.updateMultisampleRenderTarget(Dt),N.updateRenderTargetMipmap(Dt),Tt.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let zt=0,Jt=et.length;zt<Jt;zt++){const de=et[zt],ue=de.object,De=de.geometry,ie=de.material,Ht=de.group;if(ie.side===En&&ue.layers.test(pt.layers)){const mn=ie.side;ie.side=hn,ie.needsUpdate=!0,ke(ue,dt,pt,De,ie,Ht),ie.side=mn,ie.needsUpdate=!0,qt=!0}}qt===!0&&(N.updateMultisampleRenderTarget(Dt),N.updateRenderTargetMipmap(Dt))}S.setRenderTarget(Bt),S.setClearColor(A,D),Wt!==void 0&&(pt.viewport=Wt),S.toneMapping=Ot}function Oe(F,et,dt){const pt=et.isScene===!0?et.overrideMaterial:null;for(let tt=0,Dt=F.length;tt<Dt;tt++){const Nt=F[tt],Bt=Nt.object,Ot=Nt.geometry,Wt=pt===null?Nt.material:pt,qt=Nt.group;Bt.layers.test(dt.layers)&&ke(Bt,et,dt,Ot,Wt,qt)}}function ke(F,et,dt,pt,tt,Dt){F.onBeforeRender(S,et,dt,pt,tt,Dt),F.modelViewMatrix.multiplyMatrices(dt.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),tt.onBeforeRender(S,et,dt,pt,F,Dt),tt.transparent===!0&&tt.side===En&&tt.forceSinglePass===!1?(tt.side=hn,tt.needsUpdate=!0,S.renderBufferDirect(dt,et,pt,tt,F,Dt),tt.side=Ui,tt.needsUpdate=!0,S.renderBufferDirect(dt,et,pt,tt,F,Dt),tt.side=En):S.renderBufferDirect(dt,et,pt,tt,F,Dt),F.onAfterRender(S,et,dt,pt,tt,Dt)}function He(F,et,dt){et.isScene!==!0&&(et=q);const pt=Mt.get(F),tt=d.state.lights,Dt=d.state.shadowsArray,Nt=tt.state.version,Bt=ut.getParameters(F,tt.state,Dt,et,dt),Ot=ut.getProgramCacheKey(Bt);let Wt=pt.programs;pt.environment=F.isMeshStandardMaterial?et.environment:null,pt.fog=et.fog,pt.envMap=(F.isMeshStandardMaterial?K:w).get(F.envMap||pt.environment),pt.envMapRotation=pt.environment!==null&&F.envMap===null?et.environmentRotation:F.envMapRotation,Wt===void 0&&(F.addEventListener("dispose",Ut),Wt=new Map,pt.programs=Wt);let qt=Wt.get(Ot);if(qt!==void 0){if(pt.currentProgram===qt&&pt.lightsStateVersion===Nt)return Ze(F,Bt),qt}else Bt.uniforms=ut.getUniforms(F),F.onBeforeCompile(Bt,S),qt=ut.acquireProgram(Bt,Ot),Wt.set(Ot,qt),pt.uniforms=Bt.uniforms;const zt=pt.uniforms;return(!F.isShaderMaterial&&!F.isRawShaderMaterial||F.clipping===!0)&&(zt.clippingPlanes=it.uniform),Ze(F,Bt),pt.needsLights=pn(F),pt.lightsStateVersion=Nt,pt.needsLights&&(zt.ambientLightColor.value=tt.state.ambient,zt.lightProbe.value=tt.state.probe,zt.directionalLights.value=tt.state.directional,zt.directionalLightShadows.value=tt.state.directionalShadow,zt.spotLights.value=tt.state.spot,zt.spotLightShadows.value=tt.state.spotShadow,zt.rectAreaLights.value=tt.state.rectArea,zt.ltc_1.value=tt.state.rectAreaLTC1,zt.ltc_2.value=tt.state.rectAreaLTC2,zt.pointLights.value=tt.state.point,zt.pointLightShadows.value=tt.state.pointShadow,zt.hemisphereLights.value=tt.state.hemi,zt.directionalShadowMap.value=tt.state.directionalShadowMap,zt.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,zt.spotShadowMap.value=tt.state.spotShadowMap,zt.spotLightMatrix.value=tt.state.spotLightMatrix,zt.spotLightMap.value=tt.state.spotLightMap,zt.pointShadowMap.value=tt.state.pointShadowMap,zt.pointShadowMatrix.value=tt.state.pointShadowMatrix),pt.currentProgram=qt,pt.uniformsList=null,qt}function Ke(F){if(F.uniformsList===null){const et=F.currentProgram.getUniforms();F.uniformsList=go.seqWithValue(et.seq,F.uniforms)}return F.uniformsList}function Ze(F,et){const dt=Mt.get(F);dt.outputColorSpace=et.outputColorSpace,dt.batching=et.batching,dt.batchingColor=et.batchingColor,dt.instancing=et.instancing,dt.instancingColor=et.instancingColor,dt.instancingMorph=et.instancingMorph,dt.skinning=et.skinning,dt.morphTargets=et.morphTargets,dt.morphNormals=et.morphNormals,dt.morphColors=et.morphColors,dt.morphTargetsCount=et.morphTargetsCount,dt.numClippingPlanes=et.numClippingPlanes,dt.numIntersection=et.numClipIntersection,dt.vertexAlphas=et.vertexAlphas,dt.vertexTangents=et.vertexTangents,dt.toneMapping=et.toneMapping}function dn(F,et,dt,pt,tt){et.isScene!==!0&&(et=q),N.resetTextureUnits();const Dt=et.fog,Nt=pt.isMeshStandardMaterial?et.environment:null,Bt=T===null?S.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:$r,Ot=(pt.isMeshStandardMaterial?K:w).get(pt.envMap||Nt),Wt=pt.vertexColors===!0&&!!dt.attributes.color&&dt.attributes.color.itemSize===4,qt=!!dt.attributes.tangent&&(!!pt.normalMap||pt.anisotropy>0),zt=!!dt.morphAttributes.position,Jt=!!dt.morphAttributes.normal,de=!!dt.morphAttributes.color;let ue=Pi;pt.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(ue=S.toneMapping);const De=dt.morphAttributes.position||dt.morphAttributes.normal||dt.morphAttributes.color,ie=De!==void 0?De.length:0,Ht=Mt.get(pt),mn=d.state.lights;if($===!0&&(rt===!0||F!==v)){const Xe=F===v&&pt.id===E;it.setState(pt,F,Xe)}let ee=!1;pt.version===Ht.__version?(Ht.needsLights&&Ht.lightsStateVersion!==mn.state.version||Ht.outputColorSpace!==Bt||tt.isBatchedMesh&&Ht.batching===!1||!tt.isBatchedMesh&&Ht.batching===!0||tt.isBatchedMesh&&Ht.batchingColor===!0&&tt.colorTexture===null||tt.isBatchedMesh&&Ht.batchingColor===!1&&tt.colorTexture!==null||tt.isInstancedMesh&&Ht.instancing===!1||!tt.isInstancedMesh&&Ht.instancing===!0||tt.isSkinnedMesh&&Ht.skinning===!1||!tt.isSkinnedMesh&&Ht.skinning===!0||tt.isInstancedMesh&&Ht.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&Ht.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&Ht.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&Ht.instancingMorph===!1&&tt.morphTexture!==null||Ht.envMap!==Ot||pt.fog===!0&&Ht.fog!==Dt||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==it.numPlanes||Ht.numIntersection!==it.numIntersection)||Ht.vertexAlphas!==Wt||Ht.vertexTangents!==qt||Ht.morphTargets!==zt||Ht.morphNormals!==Jt||Ht.morphColors!==de||Ht.toneMapping!==ue||Ht.morphTargetsCount!==ie)&&(ee=!0):(ee=!0,Ht.__version=pt.version);let Ve=Ht.currentProgram;ee===!0&&(Ve=He(pt,et,tt));let gn=!1,Re=!1,Gn=!1;const pe=Ve.getUniforms(),Je=Ht.uniforms;if(_t.useProgram(Ve.program)&&(gn=!0,Re=!0,Gn=!0),pt.id!==E&&(E=pt.id,Re=!0),gn||v!==F){_t.buffers.depth.getReversed()?(k.copy(F.projectionMatrix),Xh(k),qh(k),pe.setValue(B,"projectionMatrix",k)):pe.setValue(B,"projectionMatrix",F.projectionMatrix),pe.setValue(B,"viewMatrix",F.matrixWorldInverse);const hi=pe.map.cameraPosition;hi!==void 0&&hi.setValue(B,Z.setFromMatrixPosition(F.matrixWorld)),Ct.logarithmicDepthBuffer&&pe.setValue(B,"logDepthBufFC",2/(Math.log(F.far+1)/Math.LN2)),(pt.isMeshPhongMaterial||pt.isMeshToonMaterial||pt.isMeshLambertMaterial||pt.isMeshBasicMaterial||pt.isMeshStandardMaterial||pt.isShaderMaterial)&&pe.setValue(B,"isOrthographic",F.isOrthographicCamera===!0),v!==F&&(v=F,Re=!0,Gn=!0)}if(tt.isSkinnedMesh){pe.setOptional(B,tt,"bindMatrix"),pe.setOptional(B,tt,"bindMatrixInverse");const Xe=tt.skeleton;Xe&&(Xe.boneTexture===null&&Xe.computeBoneTexture(),pe.setValue(B,"boneTexture",Xe.boneTexture,N))}tt.isBatchedMesh&&(pe.setOptional(B,tt,"batchingTexture"),pe.setValue(B,"batchingTexture",tt._matricesTexture,N),pe.setOptional(B,tt,"batchingIdTexture"),pe.setValue(B,"batchingIdTexture",tt._indirectTexture,N),pe.setOptional(B,tt,"batchingColorTexture"),tt._colorsTexture!==null&&pe.setValue(B,"batchingColorTexture",tt._colorsTexture,N));const Dn=dt.morphAttributes;if((Dn.position!==void 0||Dn.normal!==void 0||Dn.color!==void 0)&&Et.update(tt,dt,Ve),(Re||Ht.receiveShadow!==tt.receiveShadow)&&(Ht.receiveShadow=tt.receiveShadow,pe.setValue(B,"receiveShadow",tt.receiveShadow)),pt.isMeshGouraudMaterial&&pt.envMap!==null&&(Je.envMap.value=Ot,Je.flipEnvMap.value=Ot.isCubeTexture&&Ot.isRenderTargetTexture===!1?-1:1),pt.isMeshStandardMaterial&&pt.envMap===null&&et.environment!==null&&(Je.envMapIntensity.value=et.environmentIntensity),Re&&(pe.setValue(B,"toneMappingExposure",S.toneMappingExposure),Ht.needsLights&&je(Je,Gn),Dt&&pt.fog===!0&&ct.refreshFogUniforms(Je,Dt),ct.refreshMaterialUniforms(Je,pt,I,z,d.state.transmissionRenderTarget[F.id]),go.upload(B,Ke(Ht),Je,N)),pt.isShaderMaterial&&pt.uniformsNeedUpdate===!0&&(go.upload(B,Ke(Ht),Je,N),pt.uniformsNeedUpdate=!1),pt.isSpriteMaterial&&pe.setValue(B,"center",tt.center),pe.setValue(B,"modelViewMatrix",tt.modelViewMatrix),pe.setValue(B,"normalMatrix",tt.normalMatrix),pe.setValue(B,"modelMatrix",tt.matrixWorld),pt.isShaderMaterial||pt.isRawShaderMaterial){const Xe=pt.uniformsGroups;for(let hi=0,di=Xe.length;hi<di;hi++){const il=Xe[hi];O.update(il,Ve),O.bind(il,Ve)}}return Ve}function je(F,et){F.ambientLightColor.needsUpdate=et,F.lightProbe.needsUpdate=et,F.directionalLights.needsUpdate=et,F.directionalLightShadows.needsUpdate=et,F.pointLights.needsUpdate=et,F.pointLightShadows.needsUpdate=et,F.spotLights.needsUpdate=et,F.spotLightShadows.needsUpdate=et,F.rectAreaLights.needsUpdate=et,F.hemisphereLights.needsUpdate=et}function pn(F){return F.isMeshLambertMaterial||F.isMeshToonMaterial||F.isMeshPhongMaterial||F.isMeshStandardMaterial||F.isShadowMaterial||F.isShaderMaterial&&F.lights===!0}this.getActiveCubeFace=function(){return y},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(F,et,dt){Mt.get(F.texture).__webglTexture=et,Mt.get(F.depthTexture).__webglTexture=dt;const pt=Mt.get(F);pt.__hasExternalTextures=!0,pt.__autoAllocateDepthBuffer=dt===void 0,pt.__autoAllocateDepthBuffer||Tt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),pt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(F,et){const dt=Mt.get(F);dt.__webglFramebuffer=et,dt.__useDefaultFramebuffer=et===void 0},this.setRenderTarget=function(F,et=0,dt=0){T=F,y=et,R=dt;let pt=!0,tt=null,Dt=!1,Nt=!1;if(F){const Ot=Mt.get(F);if(Ot.__useDefaultFramebuffer!==void 0)_t.bindFramebuffer(B.FRAMEBUFFER,null),pt=!1;else if(Ot.__webglFramebuffer===void 0)N.setupRenderTarget(F);else if(Ot.__hasExternalTextures)N.rebindTextures(F,Mt.get(F.texture).__webglTexture,Mt.get(F.depthTexture).__webglTexture);else if(F.depthBuffer){const zt=F.depthTexture;if(Ot.__boundDepthTexture!==zt){if(zt!==null&&Mt.has(zt)&&(F.width!==zt.image.width||F.height!==zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");N.setupDepthRenderbuffer(F)}}const Wt=F.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(Nt=!0);const qt=Mt.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(Array.isArray(qt[et])?tt=qt[et][dt]:tt=qt[et],Dt=!0):F.samples>0&&N.useMultisampledRTT(F)===!1?tt=Mt.get(F).__webglMultisampledFramebuffer:Array.isArray(qt)?tt=qt[dt]:tt=qt,b.copy(F.viewport),P.copy(F.scissor),L=F.scissorTest}else b.copy(j).multiplyScalar(I).floor(),P.copy(st).multiplyScalar(I).floor(),L=ft;if(_t.bindFramebuffer(B.FRAMEBUFFER,tt)&&pt&&_t.drawBuffers(F,tt),_t.viewport(b),_t.scissor(P),_t.setScissorTest(L),Dt){const Ot=Mt.get(F.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ot.__webglTexture,dt)}else if(Nt){const Ot=Mt.get(F.texture),Wt=et||0;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ot.__webglTexture,dt||0,Wt)}E=-1},this.readRenderTargetPixels=function(F,et,dt,pt,tt,Dt,Nt){if(!(F&&F.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Bt=Mt.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&Nt!==void 0&&(Bt=Bt[Nt]),Bt){_t.bindFramebuffer(B.FRAMEBUFFER,Bt);try{const Ot=F.texture,Wt=Ot.format,qt=Ot.type;if(!Ct.textureFormatReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ct.textureTypeReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}et>=0&&et<=F.width-pt&&dt>=0&&dt<=F.height-tt&&B.readPixels(et,dt,pt,tt,Lt.convert(Wt),Lt.convert(qt),Dt)}finally{const Ot=T!==null?Mt.get(T).__webglFramebuffer:null;_t.bindFramebuffer(B.FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(F,et,dt,pt,tt,Dt,Nt){if(!(F&&F.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Bt=Mt.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&Nt!==void 0&&(Bt=Bt[Nt]),Bt){const Ot=F.texture,Wt=Ot.format,qt=Ot.type;if(!Ct.textureFormatReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ct.textureTypeReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(et>=0&&et<=F.width-pt&&dt>=0&&dt<=F.height-tt){_t.bindFramebuffer(B.FRAMEBUFFER,Bt);const zt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,zt),B.bufferData(B.PIXEL_PACK_BUFFER,Dt.byteLength,B.STREAM_READ),B.readPixels(et,dt,pt,tt,Lt.convert(Wt),Lt.convert(qt),0);const Jt=T!==null?Mt.get(T).__webglFramebuffer:null;_t.bindFramebuffer(B.FRAMEBUFFER,Jt);const de=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Wh(B,de,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,zt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Dt),B.deleteBuffer(zt),B.deleteSync(de),Dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(F,et=null,dt=0){F.isTexture!==!0&&(fs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),et=arguments[0]||null,F=arguments[1]);const pt=Math.pow(2,-dt),tt=Math.floor(F.image.width*pt),Dt=Math.floor(F.image.height*pt),Nt=et!==null?et.x:0,Bt=et!==null?et.y:0;N.setTexture2D(F,0),B.copyTexSubImage2D(B.TEXTURE_2D,dt,0,0,Nt,Bt,tt,Dt),_t.unbindTexture()},this.copyTextureToTexture=function(F,et,dt=null,pt=null,tt=0){F.isTexture!==!0&&(fs("WebGLRenderer: copyTextureToTexture function signature has changed."),pt=arguments[0]||null,F=arguments[1],et=arguments[2],tt=arguments[3]||0,dt=null);let Dt,Nt,Bt,Ot,Wt,qt,zt,Jt,de;const ue=F.isCompressedTexture?F.mipmaps[tt]:F.image;dt!==null?(Dt=dt.max.x-dt.min.x,Nt=dt.max.y-dt.min.y,Bt=dt.isBox3?dt.max.z-dt.min.z:1,Ot=dt.min.x,Wt=dt.min.y,qt=dt.isBox3?dt.min.z:0):(Dt=ue.width,Nt=ue.height,Bt=ue.depth||1,Ot=0,Wt=0,qt=0),pt!==null?(zt=pt.x,Jt=pt.y,de=pt.z):(zt=0,Jt=0,de=0);const De=Lt.convert(et.format),ie=Lt.convert(et.type);let Ht;et.isData3DTexture?(N.setTexture3D(et,0),Ht=B.TEXTURE_3D):et.isDataArrayTexture||et.isCompressedArrayTexture?(N.setTexture2DArray(et,0),Ht=B.TEXTURE_2D_ARRAY):(N.setTexture2D(et,0),Ht=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,et.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,et.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,et.unpackAlignment);const mn=B.getParameter(B.UNPACK_ROW_LENGTH),ee=B.getParameter(B.UNPACK_IMAGE_HEIGHT),Ve=B.getParameter(B.UNPACK_SKIP_PIXELS),gn=B.getParameter(B.UNPACK_SKIP_ROWS),Re=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,ue.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ue.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Ot),B.pixelStorei(B.UNPACK_SKIP_ROWS,Wt),B.pixelStorei(B.UNPACK_SKIP_IMAGES,qt);const Gn=F.isDataArrayTexture||F.isData3DTexture,pe=et.isDataArrayTexture||et.isData3DTexture;if(F.isRenderTargetTexture||F.isDepthTexture){const Je=Mt.get(F),Dn=Mt.get(et),Xe=Mt.get(Je.__renderTarget),hi=Mt.get(Dn.__renderTarget);_t.bindFramebuffer(B.READ_FRAMEBUFFER,Xe.__webglFramebuffer),_t.bindFramebuffer(B.DRAW_FRAMEBUFFER,hi.__webglFramebuffer);for(let di=0;di<Bt;di++)Gn&&B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Mt.get(F).__webglTexture,tt,qt+di),F.isDepthTexture?(pe&&B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Mt.get(et).__webglTexture,tt,de+di),B.blitFramebuffer(Ot,Wt,Dt,Nt,zt,Jt,Dt,Nt,B.DEPTH_BUFFER_BIT,B.NEAREST)):pe?B.copyTexSubImage3D(Ht,tt,zt,Jt,de+di,Ot,Wt,Dt,Nt):B.copyTexSubImage2D(Ht,tt,zt,Jt,de+di,Ot,Wt,Dt,Nt);_t.bindFramebuffer(B.READ_FRAMEBUFFER,null),_t.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else pe?F.isDataTexture||F.isData3DTexture?B.texSubImage3D(Ht,tt,zt,Jt,de,Dt,Nt,Bt,De,ie,ue.data):et.isCompressedArrayTexture?B.compressedTexSubImage3D(Ht,tt,zt,Jt,de,Dt,Nt,Bt,De,ue.data):B.texSubImage3D(Ht,tt,zt,Jt,de,Dt,Nt,Bt,De,ie,ue):F.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,tt,zt,Jt,Dt,Nt,De,ie,ue.data):F.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,tt,zt,Jt,ue.width,ue.height,De,ue.data):B.texSubImage2D(B.TEXTURE_2D,tt,zt,Jt,Dt,Nt,De,ie,ue);B.pixelStorei(B.UNPACK_ROW_LENGTH,mn),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ee),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Ve),B.pixelStorei(B.UNPACK_SKIP_ROWS,gn),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Re),tt===0&&et.generateMipmaps&&B.generateMipmap(Ht),_t.unbindTexture()},this.copyTextureToTexture3D=function(F,et,dt=null,pt=null,tt=0){return F.isTexture!==!0&&(fs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),dt=arguments[0]||null,pt=arguments[1]||null,F=arguments[2],et=arguments[3],tt=arguments[4]||0),fs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(F,et,dt,pt,tt)},this.initRenderTarget=function(F){Mt.get(F).__webglFramebuffer===void 0&&N.setupRenderTarget(F)},this.initTexture=function(F){F.isCubeTexture?N.setTextureCube(F,0):F.isData3DTexture?N.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?N.setTexture2DArray(F,0):N.setTexture2D(F,0),_t.unbindTexture()},this.resetState=function(){y=0,R=0,T=null,_t.reset(),It.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}}class Q1 extends We{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yn,this.environmentIntensity=1,this.environmentRotation=new Yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Sf extends on{constructor(t=null,e=1,i=1,r,s,a,o,c,l=Tn,u=Tn,h,f){super(null,a,o,c,l,u,r,s,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class _s extends Us{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ef,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class yf extends We{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ne(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class tv extends yf{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(We.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ne(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ua=new _e,ru=new mt,su=new mt;class e_{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new fe(512,512),this.map=null,this.mapPass=null,this.matrix=new _e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zc,this._frameExtents=new fe(1,1),this._viewportCount=1,this._viewports=[new Te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;ru.setFromMatrixPosition(t.matrixWorld),e.position.copy(ru),su.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(su),e.updateMatrixWorld(),ua.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ua),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ua)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class n_ extends e_{constructor(){super(new mf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ev extends yf{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(We.DEFAULT_UP),this.updateMatrix(),this.target=new We,this.shadow=new n_}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const ou=new _e;class nv{constructor(t,e,i=0,r=1/0){this.ray=new af(t,e),this.near=i,this.far=r,this.camera=null,this.layers=new Kc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ou.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ou),this}intersectObject(t,e=!0,i=[]){return wc(t,this,i,e),i.sort(au),i}intersectObjects(t,e=!0,i=[]){for(let r=0,s=t.length;r<s;r++)wc(t[r],this,i,e);return i.sort(au),i}}function au(n,t){return n.distance-t.distance}function wc(n,t,e,i){let r=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(r=!1),r===!0&&i===!0){const s=n.children;for(let a=0,o=s.length;a<o;a++)wc(s[a],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:kc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=kc);const{min:fa,max:_r,abs:i_,sqrt:Rc,acos:r_,cos:s_,sin:o_,PI:a_,floor:cu}=Math,ha=n=>n<0?0:n>1?1:n*n*(3-2*n),da=(n,t,e)=>n+(t-n)*e,ys=54,vr=ys,pa=4,ro=154,ns=4;function To(n,t){const e=((1-t)/(1+t))**2,i=n/(a_*(1+t)*(1+3*e/(10+Rc(4-3*e))));return[i,i*t]}function c_(n,t,e){const i=_r(.67,fa(1.63,n/18)),r=1+(i-1)*.52,s=9.2*r,a=11.5*r,o=[[54,0,-.9,n,t],[56,n*.07,-1.01,n*.945,t*.995],[59,n*.21,-.86,n*.815,t*.968],[62,n*.345,-.63,n*.671,t*.91],[64,n*.429,-.31,n*.562,t*.828],[66,n*.515,.02,n*.46,t*.755],[69,n*.551,.31,n*.452,t*.717],[75,n*.546,.57,n*.43,t*.677],[84,da(s,n*.515,.55),.92,7.05*(i*.78+.22),8.14*(i*.79+.21)],[94,s+.33,1.53,5.59*r,6.27*r],[101,s,1.98,5.27*r,5.78*r],[105,s+.04,1.56,5.06*r,5.67*r],[112,s+.21,-.03,5.39*r,6.19*r],[117,s+.52,-.86,5.35*r,6.05*r],[124,s+1.2,-.96,4.41*r,5.05*r],[131,a-.41,-.88,3.37*r,3.96*r],[136,a,-.69,3.13*r,3.84*r],[139,a+.06,-.56,3.55*r,4.07*r],[142,a+.07,-.26,3.38*r,4.45*r],[144,a+.34,.66,3.63*r,5.52*r],[146,a+.71,2.08,4.14*r,7.33*r],[148,a+1.3,5.74,4.48*r,11.12*r],[149.4,a+1.51,7.09,4.69*r,12.41*r],[151.2,a+1.57,7.21,4.66*r,12.54*r],[152.5,a+1.56,7.22,4.41*r,12.03*r],[153.1,a+1.47,7.08,3.78*r,11.22*r],[154,a+1.47,7.08,3.72*r,11.19*r]],c=new Float32Array((1+(ro-vr)*pa)*ns);e(c,o,0,ns,vr,ro);const l=(p,g)=>da(c[p],c[p+ns],g);function u(p){const g=(_r(vr,fa(p,ro-.001))-vr)*pa,_=cu(g),m=g-_,d=_*ns;return[l(d,m),l(d+1,m),l(d+2,m),l(d+3,m)]}function h(p,g,_,m){const d=-p[g+1];if(d>=ro||d<vr)return!1;const x=(d-vr)*pa,M=cu(x),S=x-M,C=M*ns,y=l(C,S),R=l(C+1,S),T=i_(p[g]),E=p[g]<0?-1:1,v=l(C+2,S)+m,b=l(C+3,S)+m;if(T>y+v)return!1;const P=(T-y)/v,L=(p[g+2]-R)/b,A=P*P+L*L;if(A>=.99999)return!1;const D=1/Rc(_r(A,1e-12));if(A<1e-10)p[g+2]=R+b;else if(y+P*v*D<0){const U=b*Rc(_r(0,1-((T-y)/v)**2));p[g+2]=R+(L<0?-1:1)*U}else p[g]=E*(y+P*v*D),p[g+2]=R+L*b*D;return!0}function f(p){const g=[];for(let _=0;_<o.length-1;_++){const m=o[_][0],d=o[_+1][0],x=Math.ceil((d-m)/(m<71?.75:2.1));for(let M=0;M<x;M++)g.push(da(m,d,M/x))}g.push(153.1);for(const _ of[-1,1])p.loft(g,32,(m,d)=>{const[x,M,S,C]=u(m),y=r_(-fa(1,x/S)),R=(d*2-1)*y,T=s_(R),E=o_(R),v=1-.08*_r(0,-T)*ha((m-143)/4),b=_r(0,x+S*T*v),P=(1-.27*(1-ha(b/7)))*(1-.11*ha((m-149)/4));return[b,-m,M-C*E,P]},_,!1)}return{leg:u,project:h,build:f}}const{abs:vs,min:Ef,max:bn,cos:zn,sin:Xn,PI:Di,sqrt:wi}=Math,ri=(n,t,e)=>Ef(e,bn(t,n)),ni=(n,t,e)=>n+(t-n)*e,Se=n=>{const t=ri(n,0,1);return t*t*(3-2*t)},ii=4,qi=-32,ma=155,Ei=8,ze=(n,t,e)=>n[t]+e*(n[t+Ei]-n[t]);function ga(n,t,e,i=8,r=-32,s=155){for(let a=1;a<t[0].length;a++){const o=t.slice(1).map((u,h)=>(u[a]-t[h][a])/(u[0]-t[h][0])),c=t.map((u,h)=>{if(h===0)return o[0];if(h===t.length-1)return o[h-1];const f=o[h-1],p=o[h];return f*p<=0?0:2*f*p/(f+p)});let l=0;for(let u=0;u<=(s-r)*ii;u++){const h=u/ii+r;for(;l<t.length-2&&t[l+1][0]<h;)l++;const f=t[l],p=t[l+1],g=p[0]-f[0],_=ri((h-f[0])/g,0,1),m=1-_;n[u*i+e+a-1]=f[a]*(1+2*_)*m*m+p[a]*(1+2*m)*_*_+g*_*m*(m*c[l]-_*c[l+1])}}}function l_(n){const t=.687+(n-100)*.00135,e=((1-t)/(1+t))**2,i=n/(Di*(1+t)*(1+3*e/(10+wi(4-3*e))));return[i,i*t]}function bf(n){return(1+Se((n-65)/14))*Di*.5}function Tf(n){return 1.8*Se((n-79)/30)}function Nr(n,t){return .29*Se((n-61)/8)*(t-6.25)}function Af(n,t,e,i){const r=Number.isFinite(n)?ri(n,66,165):100,[s,a]=l_(r),o=r/100,c=20.5+(r-100)*.175,l=1+.065*(o-1),u=1+.32*(o-1),h=1+.49*(o-1),f=1+.23*(o-1),p=i==="pants",g=ri(t||r*.825,48,182),_=ri(e||r+1,60,200),[m,d]=p?To(_,.763):[18.35+(o-1)*13.1,13.66+(o-1)*11.3],[x,M]=p?To(g,.727):[15.4+(o-1)*(o>1?18.75:11.9),10.9+(o-1)*(o>1?15.3:8.9)],S=p?c_(m,d,ga):null,C=new Float32Array((1+(ma-qi)*ii)*Ei),R=[...[[-31,.035,.04,0],[-30.75,1.94,2.36,0],[-30,3.95,4.78,.08],[-28.5,5.82,7.16,.13],[-26.4,7.02,8.78,.12],[-24.1,7.65,9.6,.12],[-21.2,7.85,9.92,.19],[-18.6,7.74,9.92,.41],[-16.4,7.44,9.77,.7],[-14.2,7.03,9.26,1.03],[-12,6.45,8.78,1.41],[-10.6,6.02,8.39,1.65],[-9.65,5.78,8.03,1.74],[-8.95,5.64,7.59,1.61],[-8.2,5.55,6.98,1.12]].map(([U,z,I,W])=>[U,z*l,I*l,W]),[-7,5.51*u,6.23*u,.26],[-5.35,5.49*u,5.77*u,-.36],[-2.5,5.7*u,5.86*u,-.48],[-.6,6.18*u,6.17*u,-.22],[0,6.7*u,6.46*u,-.2],[.75,9.56*u,6.88*u,-.25],[2.2,c*.79,7.75*u,-.51],[3.8,c*.94,7.93*u+.098*a,-.65],[6,c*.975,6.3*u+.31*a,-.68],[11,ni(c*.93,s,.42),a*.93,-.31],[19,s,a,.54],[23,s*.995,a*.99,.71],[31,ni(s,x,.47),ni(a,M,.63),.44],[38,ni(s,x,.87),ni(a,M,.94),.21],[42,x,M,.02],[44.5,x+.26,M+.35,-.1],[45,x+.58,M+.67,-.14],[48,x+.87,M+.91,-.32],[52,ni(x+.8,m,.46),ni(M+.85,d,.43),-.52],[61,m,d,-.9],[66,m+.47,d-.05,-.94],[72,m+.9,d*.945,-.7],[79,m+1.15,d*.827,-.03],[88,m+1.38,d*.76,.59],[102,m+1.07,d*.687,1.47],[113,m+.48,d*.633,1.65],[120,m+.56,d*.644,1.04],[130,m+.71,d*.642,-.03],[140,m+.59,d*.617,-.63],[148,m+.62,d*.62,-.64],[155,m+.68,d*.65,-.25]];if(p)for(const U of R)U[0]===52?U[0]=50.8:U[0]>=61&&(U[0]-=61-ys);ga(C,R,0);for(let U=(65-qi)*ii;U<C.length/Ei;U++){const z=U/ii+qi,I=U*Ei;C[I+7]=C[I]-(C[I]-Tf(z))/(1-zn(bf(z)))}const T=c+8.5*h,E=T+6*f,v=p?bn(0,m+7.2-E):0,b=E+v,P=[[1.75,.778*c,-.21,0,0],[2.5,.855*c,-.2,2.75*h,3.6*h],[3.75,.946*c,-.12,4.97*h,5.18*h],[5,c,0,5.68*h,5.96*h],[9.5,c+1.31*h,.12,5.96*h,6.12*h],[14,c+2.64*h,.23,5.72*h,5.91*h],[19,c+3.92*h,.11,5.39*h,5.63*h],[24,c+5.3*h,-.5,5.23*h,5.53*h],[30,c+6.96*h,-.87,4.76*h,4.91*h],[36,T,-1,4.34*h,4.5*h],[40,T+1.17*f,-.73,4.47*h,4.72*h],[44,T+2.28*f,.03,4.35*h,4.53*h],[50,T+3.7*f,1.67,3.81*h,3.96*h],[57,b-1*f,3.68,3.01*f,3.38*f],[62,b,5,2.66*f,3.24*f],[64,b+.19,5.47,2.48*f,3.62*f],[68,b+.25,6.14,2.24*f,4.13*f],[71,b,6.4,1.96*f,4*f],[73,b-.42,6.47,1.68*f,3.53*f],[76,b-1.71*f,6.68,1.88*f,3.92*f],[77,b-2.27*f,6.72,1.78*f,3.86*f],[79,b-2.81*f,7.19,1.17*f,3.06*f],[79.75,b-2.95*f,7.46,.97*f,2.53*f],[80.75,b-3*f,7.46,0,0]];if(v)for(const U of P)U[0]<57&&(U[1]+=v*Se((U[0]-12)/45));ga(C,P,3);function L(U){const z=ri(-U,-31,ma-.01),I=(z-qi)*ii,W=Math.floor(I)*Ei,G=I-Math.floor(I);return[ze(C,W,G),ze(C,W+1,G),ze(C,W+2,G)]}function A(U,z=1){const I=5+ri(U,0,1)*57,W=(I-qi)*ii,G=Math.floor(W)*Ei+3,j=W-Math.floor(W);return[z*ze(C,G,j),-I,ze(C,G+1,j),ze(C,G+3,j)]}function D(U,z,I=0,W=.35){const G=-U[z+1],j=S&&G>=ys,st=j&&S.project(U,z,I,W);if(j&&G>=80.75)return st;if(G<-31||G>=ma||!Number.isFinite(G))return!1;const ft=(G-qi)*ii,V=Math.floor(ft),$=ft-V,rt=V*Ei;let k=U[z],H=U[z+2];const Z=k<0?-1:k>0?1:I===-1?-1:1,Y=ze(C,rt+7,$),q=p?0:Se((G-42)/1.5)*(.36+.12*Se((49.5-G)/1.5)),at=ze(C,rt,$)+W+q-Y,lt=ze(C,rt+2,$),B=ze(C,rt+1,$)+W+q,Rt=bn(0,vs(k)-Y)/at,Tt=(H-lt)/B;let Ct=!!st;if(!j&&Rt*Rt+Tt*Tt<.99998){const _t=wi(Rt*Rt+Tt*Tt);_t<1e-6?H=lt+B:(Rt>0&&(k=Z*(Y+Rt*at/_t)),H=lt+(H-lt)/_t),Ct=!0}if(G>1.75&&G<80.75){const _t=Se((G-63)/5)*Se((75.5-G)/2)*f,yt=Z*(ze(C,rt+3,$)-_t*1.01),Mt=ze(C,rt+4,$)+_t*.94;if(vs(k-yt)<8.5*h+W){const N=Se((G-72)/3)*Se((80.75-G)/1.75)*f,w=ze(C,rt+5,$)+W+_t*1.47+N*.28,K=ze(C,rt+6,$)+W+_t*1.86+N*.54,X=(k+Z*Nr(G,H)-yt)/w,ot=(H-Mt)/K,J=X*X+ot*ot;if(J<.99998){if(J<1e-12)H=Mt+K,k=yt-Z*Nr(G,H);else{const ct=1/wi(J);H=Mt+ot*K*ct,k=yt+X*w*ct-Z*Nr(G,H)}Ct=!0;const ut=(bn(0,vs(k)-Y)/at)**2;if(!j&&ut<1&&ut+((H-lt)/B)**2<.99998){const ct=K*wi(bn(0,1-((k-yt)/w)**2)),xt=B*wi(1-ut),gt=bn(Mt+ct,lt+xt),it=Ef(Mt-ct,lt-xt);H=gt-H<H-it?gt:it}}}}return Ct?(U[z]=k,U[z+2]=H,!0):!1}return{profile:{chest:r,shoulder:c,arm:A,section:L,project:D,waist:g,hip:_,leg:S==null?void 0:S.leg},body:R,arms:P,data:C,wrist:b,wristSize:f,lower:S}}function u_(n=100,t,e,i){return Af(n,t,e,i).profile}function wf(){const n=[],t=[],e=[];function i(a,o,c,l){n.push(a,o,c),t.push(l,l,l)}function r(a,o,c,l=1,u=!0){const h=n.length/3,f=u?o:o+1,p=l>0?(g,_,m)=>e.push(g,_,m):(g,_,m)=>e.push(g,m,_);for(let g=0;g<a.length;g++){const _=h+g*f;for(let m=0;m<f;m++){const[d,x,M,S=1]=c(a[g],m/o);if(i(l*d,x,M,S),!g||m>=o)continue;const C=_+m,y=_+(m+1)%f;p(C-f,C,y-f),p(y-f,C,y)}}for(const g of[!0,!1]){const _=g?h:h+f*(a.length-1);let m=0,d=0,x=0;for(let S=0;S<f;S++){const C=(_+S)*3;m+=n[C],d+=n[C+1],x+=n[C+2]}const M=n.length/3;i(m/f,d/f,x/f,t[_*3]);for(let S=0;S<o;S++){const C=_+S,y=_+(S+1)%f;g?p(M,C,y):p(M,y,C)}}}function s(a,o,c){const l=new Vn;l.setAttribute("position",new qn(n,3)),l.setAttribute("color",new qn(t,3)),l.setIndex(e),l.computeVertexNormals(),l.computeBoundingSphere();const u=new _s({color:o,roughness:c,metalness:0,vertexColors:!0}),h=new Pn(l,u);return h.name=a,h.castShadow=!0,h.receiveShadow=!0,h}return{loft:r,mesh:s}}function _a(n,t=2){const e=[];for(let i=0;i<n.length-1;i++){const r=n[i][0],s=n[i+1][0],a=Math.max(1,Math.ceil((s-r)/t));for(let o=0;o<a;o++)e.push(ni(r,s,o/a))}return e.push(n.at(-1)[0]),e}function f_(n,t,e,i){const r=[[-2.59,76.92,.72,.33],[-.95,79.12,.82,.16],[.79,79.94,.85,-.02],[2.51,79.34,.81,-.28]],s=[0,.09,.18,.34,.48,.63,.8,.91,.955,.98,.995,1];for(const[a,o,c,l]of r)n.loft(s,12,(u,h)=>{const f=h*2*Di,p=ni(70.68,o,u),g=c*i*(1.21-.36*u+.037*zn(u*Di*4))*wi(bn(.003,1-ri((u-.887)/.113,0,1)**2)),_=.07-.56*u-(2.49+l)*u**1.75,d=6.37+i*a*(.92+.095*u)+.63*u-.22*u*u+zn(f)*g;return[e+_*i+Xn(f)*g*1.17-Nr(p,d),-p,d,.79+.21*Se(u/.53)]},t);n.loft(s,14,(a,o)=>{const c=o*2*Di,l=i*(1.48-.64*a)*(.55+.45*Se(a/.26))*wi(bn(.003,1-ri((a-.878)/.122,0,1)**2)),u=e-i*(.18+2.28*Xn(a*1.39)+.25*a),f=6.25+i*(1.35+3.42*Xn(a*1.79))+l*zn(c)*1.25,p=65.07+a*8.26;return[u+l*Xn(c)-Nr(p,f),-p,f,.77+.23*Se(a/.68)]},t)}function h_({profile:n,body:t,arms:e,data:i,wrist:r,wristSize:s,lower:a}){const o=wf(),c=t.filter(([h])=>h<=(a?ys:48)),l=[..._a(c.filter(([h])=>h<=0),.56).slice(0,-1),..._a(c.filter(([h])=>h>=0),1.46)];o.loft(l,48,(h,f)=>{const[p,g,_]=n.section(-h),m=f*Di*2,d=zn(m),x=Xn(m),M=Se((h+18)/9)*Se((-h-6)/2),S=Se((h+27)/6)*Se((-h-10)/6),C=p*x*(1-.245*M*d*d*bn(0,d)),y=M*bn(0,d)*x*x,R=_+g*d*(1+.048*S*x*x*bn(0,d))-3.25*y,E=1-Se((h+8.2)/2.6)*Se((2.5-h)/3)*(.12+.16*bn(0,d))-.08*Se((h+2)/5);return[C,-h,R,E]});const u=_a(e.filter(([h])=>h<=73),2.08);u[0]=2,u.splice(-1,0,71.75,72.4,72.8);for(const h of[-1,1])o.loft(u,24,(f,p)=>{const g=(f-qi)*ii,_=Math.floor(g)*Ei+3,m=g-Math.floor(g),d=ze(i,_,m),x=ze(i,_+1,m),M=ze(i,_+2,m),S=ze(i,_+3,m),C=p*2*Di,y=zn(C),R=Xn(C),T=f>71?wi(bn(.04,1-((f-71)/2.08)**2)):1,E=x+S*y*T;return[d+M*R*T-Nr(f,E),-f,E,.86+.14*Se((f-62)/6)]},h),f_(o,h,r,s);return a?(a.build(o),o.mesh("Full dress form",11315620,.68)):o.mesh("Ivory dress form",14802132,.64)}function d_(n){const t=wf(),e=[44,44.23,44.55,45,46.5,47,47.21,47.46,48,50,52,54,56,59,61,63,65,67,68.5,70,72,74,76,77.5,78.5,79,79.5,80.5,82,84,87,91,95,99,102,106,110,114,117,120,123,127,132,137,141,143,145,147,148,148.45];for(const i of[-1,1])t.loft(e,48,(r,s)=>{const[a,o,c]=n.section(-r),l=Se((r-65)/14),u=bf(r),h=Tf(r),f=(a-h)/(1-zn(u)),p=(2*s-1)*u,g=zn(p),_=Xn(p),m=Se((r-47)/4)*Se((148-r)/3),d=r<47.46?.31-.09*zn((r-44)*1.89):0,x=(.137*Xn(7*p+i*.19*Xn(s*Di)+r*.022)+.088*zn(12*p-r*.065)+.068*zn(16*p+Xn(r*.16)))*m,M=Math.exp(-p*p*24),S=x*Se((1-vs(2*s-1))/.2),C=a+f*(g-1)+g*(d+S),y=c-(o+d+S)*_,R=1-Se((vs(C)-.2)/5),T=(1-.12*M-.27*R*l-.24*(r===47.46?1:0))*(.87+.13*Se((r-59)/16));return[C,-r,y,T]},i,!1);return t.mesh("Charcoal trousers",4276552,.9)}function iv(n=100,t,e,i){const r=Af(n,t,e,i),s=new Cr;return s.name="Formline dress form",s.add(h_(r)),r.lower||s.add(d_(r.profile)),{group:s,profile:r.profile}}const Cc={gsm:400,widthStretch:30,lengthStretch:25,source:"https://naturesfabrics.com/products/black-heavy-organic-cotton-french-terry-fabric"},Ao=n=>n.kind==="hoodie"&&n.mat===0&&n.weight===Cc.gsm,p_=Cc.widthStretch/Cc.lengthStretch,m_={source:"https://lynka.eu/media/fitsize/en/sa_stsu797.pdf",measures:{XXS:[56.5,61,56.5],XS:[59,63,57.5],S:[61.5,68,61.5],M:[64,72,63],L:[67,74,64.5],XL:[70,76,66],XXL:[73,78,67.5],XXXL:[76,80,67.5]}},rv={source:"https://www.theiconic.co.nz/unit-central-mens-hooded-pullover-hoodie-2602555.html",wearer:{size:"L",height:185,chest:107}};function sv(n){if(!Ao(n))return null;const t=m_.measures[n.size];if(!t)return null;const[e,i,r]=t,s={chest:e*2,length:i,sleeve:r};return Object.keys(s).map(a=>({field:a,reference:s[a],delta:n.dims[a]-s[a]}))}const g_=.6*(1.67+1.73)/2;function lu(n,t,e,i){const{max:r,min:s}=Math,a=[];for(let o=0;o<t.length;o+=3){const c=t[o]*3,l=t[o+1]*3,u=t[o+2]*3;if(r(n[c+1],n[l+1],n[u+1])<-45)continue;const h=e*n[c+2],f=e*n[l+2],p=e*n[u+2];if(r(h,f,p)<2)continue;const g=n[c],_=n[l],m=n[u],d=n[c+1]-i*h,x=n[l+1]-i*f,M=n[u+1]-i*p,S=_-g,C=x-d,y=m-g,R=M-d,T=S*R-C*y;Math.abs(T)<1e-6||a.push({ax:g,ay:d,az:h,dz:f-h,ez:p-h,u:S/T,v:C/T,w:y/T,h:R/T,left:s(g,_,m),right:r(g,_,m),lo:s(d,x,M),hi:r(d,x,M)})}return(o,c,l)=>{const u=c-e*l*i;let h=0;for(const f of a){if(o<f.left||o>f.right||u<f.lo||u>f.hi)continue;const p=o-f.ax,g=u-f.ay,_=p*f.h-g*f.w,m=g*f.u-p*f.v;_>=-1e-6&&m>=-1e-6&&_+m<=1.000001&&(h=r(h,f.az+_*f.dz+m*f.ez))}return h?r(0,e*l-h):0}}function __({d:n,m:t,profile:e,xyz:i,pins:r,tri:s,xyzAt:a,paths:o,torso:c,point:l,grid:u,neckX:h,neckZ:f,chestZ:p}){const{min:g,max:_,PI:m,sin:d,cos:x}=Math,M=c[0].length,S=[],C=q=>g(1,_(0,q)),y=q=>(q=C(q),q*q*(3-2*q)),R=t.chest-e.chest,T=1-y((R-70)/20),E=y((R-24)/9)*T*y((t.hood-32)/5)*(1-y((t.hood-41)/9)),v=T*(.35+.65*y((t.chest-106)/10))*y((t.hood-27)/8)*(1-y((t.hood-44)/10)),b=q=>y((q-.982)/.018)*v;for(let q=0;q<M;q++){const at=b(x(q*2*m/M));if(!at)continue;const lt=3*c[0][q],B=c[1][q],Rt=c[2][q];i[lt+1]+=.98*at,i[lt+2]+=2*at,i[3*B+2]+=1.24*at,i[3*Rt+2]+=(1.03+.36*y((124-t.chest)/8))*at,r[B]+=(.9-r[B])*at*.98,r[Rt]+=(.84-r[Rt])*at*.98}if(E)for(let q=3;q<=12;q++)for(let at=-3;at<=3;at++){const lt=c[q][M/2+at],B=E*y((q-2)/4)*y((13-q)/4)*y((4-Math.abs(at))/3);r[lt]+=(.55-r[lt])*B}const P=[.46,.55,.72,1,.98,.92,.81,.96,1,.91,.8,.67,.51,.48],L=q=>Math.exp(-q*q),A=2.95,D=.29,U=lu(i,s,1,A),z=lu(i,s,-1,D),I=Yr(n),W=g(1.11,_(.85,1+(I.softness-1)*.62)),G=[0,0,0,0,.12,1.32,2.58,3.95,4.18,3.1,3.1,3.55,3.11,0],st=1-y((t.hood-40)/10)*y((t.chest-e.chest-38)/26),ft=1-y((t.chest-e.chest-38)/26),V=y((t.hood*.628-.46*t.length)/13)*y((t.hem-t.chest-28)/45),$=y((33-t.hood)/11),rt=ft*y((R-13)/10)*(1-y((e.chest-109)/18)),k=ft*(1-.42*y((4-R)/21))*(1-.55*$)*(1-.4*y((e.chest-119)/25)),H=y((t.hood-24)/10)*(1-y((t.hood-41)/9))*T,Z=_(p,e.section(-19)[1]+1),Y=(1-$)*(1-y((e.chest-114)/25));for(let q=0;q<M;q++){const at=q*2*m/M-m,lt=d(at),B=x(at),Rt=c[0][(M-q)%M],[Tt,Ct,_t]=a(Rt),yt=b(-B),Mt=Ct-.98*yt,N=_t-2*yt,w=y((.93-Math.abs(B))/.64),K=_(0,-B),X=y((B-.48)/.52),ot=y((B-.27)/.53),J=y((.36-B)/.78),ut=K**2,ct=y((.76-Math.abs(B))/.56),xt=_(4.3,5.65+(-.4+1.2*J)*w+.08*(t.hood-38)-1.65*K**6+.23*d(3*at)),gt=st*W*y((B+.5)/1.09),it=1+st*(.054*lt-.53*lt*lt),vt=t.hood*.628*X*it*(1-.36*V),St=5.4+.045*(t.hood-38)+$*.82+K*1.15+(Z-f+2.8)*ot,bt=2.32*(X*X),wt=d(6*at+.5)*.22,Lt=[[0,0],[.34,xt*.58],[.74,xt*.88],[1.42,xt],[2.36,xt-.28],[St*.57,xt*.78+wt-.12*vt],[St*.79,xt*.59+wt-.24*vt],[St*.94,xt*.33-.43*vt+wt],[St-.38*bt,xt*.07-.74*vt],[St-.35-bt,-.55-vt],[St-1.65-bt,-.74-vt],[St-2.58-.61*bt,-.4-vt*.56],[g(St-3.1,St*.68),.84-.19*vt],[g(St-3.45,1.46+1.23*K),.82]];S.push(Lt.map(([It,O],Q)=>{if(Q===0)return Rt;const nt=(1.1+(.6+1.3*J)*w)*y((Q-3)/5)*y((14-Q)/2),At=y((Q-1)/3)*y((14-Q)/3)*gt*(.65+(1.23*X+1.18*w)*y((8-Q)/3)),Pt=st*X*g(.97,W)*G[Q],Ut=y((-O-8)/11),Xt=st*X*W*y((Q-3)/3)*y((13-Q)/4)*(1-.77*Ut),he=9*at-.126*O-.36,Gt=1.01*x(he)+.38*x(14*at+.071*O-.82),le=.126*ot*y((Q-3)/3)+.19*X*y((Q-6)/3),se=y((Q-1)/7)*y((14-Q)/5),$t=ut*(lt+.18-.32*se),ce=ut*Math.exp(-2.8*Math.abs($t)),ve=y(Q/2.6)*y((14-Q)/2.2),we=Y*y((11-Q)/3),an=K**6*we*y((Q-2)/2),Pe=an*L(11.2*$t),Oe=an*L(7*($t+.15)),ke=we*ut*y(Q/3)*y((9-Q)/3),He=L((Q-3.5)/2.52)*(1.35*L((lt+.38)/.36)+1.81*L((lt-.52)/.41)),Ke=L((Q-5.8+.93*lt)/1),Ze=L((Math.abs(lt)-.259)/.14)*L((Q-7)/1.15),dn=It+we*ve*(2.35*ce+1.1*K**5)*y((10-Q)/6)+.37*Oe-.37*Pe+ke*(.54*He-.31*Ke-.18*Ze),je=Tt+lt*dn*(1-st*le*y((13-Q)/2)),pn=4*_(0,I.skin)*K*y((Q-9)/3),F=y((14-Q)/3)*(1-y(K/.55)+y((K-.88)/.09)),et=Y*_(F,y((11-Q)/3)),dt=.42*g(1,e.chest/90)*Y*Y*y((K-.46)/.21)*y((.88-K)/.13)*y((Q-9)/2)*y((13-Q)/2),pt=et*((O+nt+.45*y((Q-1)/2))*(.47*ce+.21*ct)+.1*ce*It+.66*ve*y((.2-Math.abs(B))/.21)),tt=Mt+O+nt+pn+.45*y((Q-1)/2)-.2*d(Q*.45)*X-At+.86*$*K*y((Q-3)/4)*y((14-Q)/2)-pt+dt+.28*Oe-.27*Pe+ke*(He-.23*Ke),Dt=N-B*dn+Pt+Xt*Gt,Nt=ft*y((K-.84)/.12)*K**2*Y*y((Q-2)/5)*y((13-Q)/3)*.84,Bt=Nt?Nt*(1-.26*y((123-t.chest)/8))*g(1,_(0,U(je,tt,Dt)-.17))*(1+.07*rt*L((Q-9.1)/1.74)):0,Ot=k*y((B-.61)/.34)*y((6-tt)/10),Wt=L((Q-6.7+2.1*lt)/1.07)*L((lt-.3)/.42)+.87*L((Q-7.1-3.1*lt)/1.2)*L((lt+.46)/.35),qt=.39-.53*rt*y((B-.91)/.08)*L((Q-10)/1.6)+.69*y((Q-10)/2)+.48*y((19-t.chest+e.chest)/13)+.41*y((10-Q)/3)+.59*Wt,zt=Ot?Ot*(.66+.29*y((B-.876)/.106))*st*(1-.51*y((t.hood-39)/12))*_(0,z(je,tt,Dt)-qt):0,Jt=P[Q]*(1-.48*Pe-.22*ke*Ze+.08*Wt),de=.63*y((e.chest-100)/7)*K*y((Q-9)/2)*y((13-Q)/2),ue=je,De=tt+de-A*Bt-D*zt,ie=Dt-Bt+zt,Ht=(y((B-.579)/.17)+.12*L((B-.606)/.028))*y((1.03-B)/.135)*H,mn=.56+.32*y((t.shoulder-64)/14)+.28*L((Q-11.5)/1.13)+.69*y((128-t.chest)/24),ee=Ht&&Q>8&&Q<13?Ht*y((Q-8)/2)*y((13-Q)/2)*g(1.77+.6*L((B-.605)/.061),_(0,z(ue,De,ie)-mn)):0,Ve=y((K-.6)/.23)*y((1-K)/.1)*H*Y,gn=Ve*y((Q-4)/5)*y((13-Q)/3),Re=E*y((B-.82)/.12)*L((Q-9.92)/1.82),Gn=ue+Math.sign(lt)*gn*1.14,pe=De+gn*.21,Je=ie+gn*.19,Dn=Ve&&Q>6&&Q<12?Ve*(1-.39*y(Q-10))*y((Q-6)/2)*y((12-Q)/2)*_(0,U(Gn,pe,Je)-.27):0;return l(Gn,pe-D*ee-A*Dn,Je+ee-Dn,Q===1||Q>=12?.91:Q<4?.54:.27-.26*Re,2,Jt)}))}S.push(S[0]),u(S,2,()=>"hood"),o.push({ids:S.slice(0,-1).map(q=>q[3]),type:"edge",closed:!0},{ids:S[M/2],type:"edge",closed:!0}),o.push({ids:S.slice(0,-1).map(q=>q[10]),type:"edge",closed:!0});for(const q of[M/2-2,M/2+2])o.push({ids:S[q].slice(10),type:"edge",closed:!1});return S}const{PI:ei,cos:wn,sin:oe,abs:Qe,max:Qt,min:Ce,hypot:uu,pow:is}=Math,xr=ei*2,xe=(n,t,e)=>n+(t-n)*e,Yi=n=>Ce(1,Qt(n,0)),kt=n=>(n=Yi(n),n*n*(3-2*n)),Mr=(n,t)=>Array.from({length:n},(e,i)=>t(i)),so=48,Sr=32,Ge=n=>(1-n*n)*Math.exp(-.5*n*n),Rf=n=>n.kind==="hoodie"&&n.mat===0?kt(((n.weight||360)-280)/115):0,fu=[[2.69,-.31],[1.96,-2.02],[2.26,.76],[1.43,0],[1.1,0],[.84,0],[.65,0]];function v_(n,t){const e=n.dims,i=n.kind==="tee",r=i||n.kind==="sweater",s=i?2:e.band,a=[],o=[],c=[],l=[],u=[],h=[],f=[],p=[],g=[];function _(X,ot,J,ut,ct,xt=1,gt=0){const it=o.length;return a.push(X,ot,J),o.push(ut),c.push(ct),f.push(xt),p.push(gt),it}const m=X=>a.slice(X*3,X*3+3),d=(X,ot,J)=>{var ct,xt,gt;const ut=X[0].length;for(let it=0;it<X.length;it++)for(let vt=0;vt<ut;vt++){const St=X[it][vt],Et=(vt+1)%ut,bt=(vt+2)%ut;if(St<0)continue;const wt=X[it][Et],Lt=(ct=X[it+1])==null?void 0:ct[vt],It=(xt=X[it+1])==null?void 0:xt[Et];if(wt>=0&&!(ot===2?it===X.length-1:it===0&&ot)&&l.push([St,wt,"stretch"]),Lt>=0&&l.push([St,Lt,"stretch"]),wt>=0&&Lt>=0&&It>=0){l.push([St,It,"shear"],[wt,Lt,"shear"]),ot===-1?u.push(St,wt,Lt,wt,It,Lt):!ot&&it===H-1&&vt%24>=8&&vt%24<12?u.push(St,Lt,It,St,It,wt):u.push(St,Lt,wt,wt,Lt,It);const O=J(it,vt);h.push(O,O)}wt>=0&&X[it][bt]>=0&&l.push([St,X[it][bt],"bend"]),Lt>=0&&((gt=X[it+2])==null?void 0:gt[vt])>=0&&l.push([St,X[it+2][vt],"bend"])}};function x(X,ot,J,ut,ct=!1){if(ut)for(let xt=0;xt<X[0].length;xt++){const gt=ct?ut*wn((xt-5)*xr/Sr)**4:ut;let it=3*X[ot][xt],vt=3*X[ot+1][xt],St=a[it],Et=a[it+2];for(let bt=ot+2;bt<=J;bt++){const wt=3*X[bt][xt],Lt=Yi((a[it+1]-a[vt+1])/Qt(.01,a[it+1]-a[wt+1])),It=a[vt],O=a[vt+2];a[vt]=xe(It,xe(St,a[wt],Lt),gt),ct||(a[vt+2]=xe(O,xe(Et,a[wt+2],Lt),gt)),it=vt,vt=wt,St=It,Et=O}}}const M=e.chest-t.chest,S=Yi((M+4)/31),C=i?Ce(e.chest,e.hem)-t.chest:M,y=S*(1-kt((C-(i?35:28))/22)),R=Yr(n),T=R.softness,E=Rf(n),v=kt((C+3)/23)*kt((e.length-s-42)/18)*(1-kt((Qe(e.chest-e.hem)-15)/57)),b=E*v,P=b*kt((e.hem-t.chest)/19),L=T*v,A=i?0:T*(.33+.67*v)*kt((e.length-e.band-32)/27),D=Qt(13.9,e.chest*.133,t.section(-19)[1]+1.68),U=Qt(t.shoulder+2.6,Ce(e.shoulder*.5,t.shoulder+10)),z=Qt(0,e.shoulder*.5-U),I=3.9+Qt(-1.5,(e.shoulder*.5-t.shoulder-4)*.38)+.22*z,W=Qt(I+8,24.4,Ce(e.length*.43,24+(e.chest-120)*.106,i?I+e.sleeve*.82:1/0)),G=Qt(t.arm(.17,1)[3]+.7,Ce(D*.72,14.2)),j=t.arm(Yi((W-5)/57),1),st=j[0]-j[3]-.88,ft=X=>{const ot=t.arm(Yi((-X-5)/57),1);return ot[0]-ot[3]-.95-1.6*kt((-X-25)/12)},V=i?e.band:2.45,$=r?Qt(7.2,.5*e.neck)+V*.72:Qt(8.75,t.section(0)[0]+1.25),rt=r?Qt(8,.43*e.neck)+V*.57:Qt(8.4,t.section(0)[1]+1.1);function k(X){const[ot,J,ut]=t.section(X[1]-.38),ct=uu(X[0]/(ot+.61),(X[2]-ut)/(J+.61));return ct<1&&(X[0]/=ct,X[2]=ut+(X[2]-ut)/ct),X}const H=4,Z=10,Y=26,q=29;function at(X,ot){const J=wn(X),ut=oe(X),ct=xe(st,U,(J+1)*.5)-ut*ut*2.35;return[ot*ct,xe(-W,-I,(J+1)*.5),-G*ut+.15]}const lt=i?kt((M-7)/5):0,B=kt((M+7)/13)*(1-kt((M-25)/23)),Rt=i?xe(.68,.16,lt):.77,Tt=i?xe(1.39,1.06,lt):2.25,Ct=9*2.54,yt=kt((e.length-s-W-14)/21)*B*(i?.62:r?1.68:2.05+1.36*kt(M/Ct)+b*g_),Mt=Mr(q+1,X=>Mr(so,ot=>{const J=xr*ot/so,ut=oe(J),ct=wn(J),xt=ot<=24?ot-12:36-ot,gt=Qe(xt),it=ot<=24?1:-1;if(X>H&&X<Z&&gt<5)return-1;const vt=r?.37-5.95*Qt(0,ct)**1.5-1.7*Ce(0,ct)**2:1.15-Qt(0,ct)*6.1+Ce(ct,0)*.22,St=[ut*$,vt,ct*rt-.15];r&&k(St);let Et,bt=.01,wt=1,Lt=0;function It(O){const Q=(O-H)/(Z-H);if(gt<=5){const Xt=gt===5?Math.sign(xt)*(5+O-H):O===H?xt:xt>=0?16-xt:-16-xt;return at(Xt*xr/Sr,it)}const[nt,ht,At]=at(Math.sign(xt)*(5+O-H)*xr/Sr,it),Pt=(12-gt)/7,Ut=D*(.84+.16*kt(Q))+.4;return[nt*oe(Pt*1.11)/oe(1.11),xe(xe(-10.4,-W,Q),ht,Pt*Pt),xe(ct>0?Ut:-Ut+.9,At,Pt*Pt)]}if(X<=H){const O=X/H,Q=It(H);if(Et=St.map((nt,ht)=>xe(nt,Q[ht],O)),Et[1]+=oe(O*ei)*(r?.79+.23*Qe(ut):1.25+Qe(ut)*.6),Et[2]+=oe(O*ei)*ct*2,X>0){const nt=ht=>{const At=Qe(ht[0])/t.shoulder;return .89-1.8*Qt(0,At-.48)-.087*ht[2]**2-12*Qt(0,At-1.09)};Et[1]=Qt(Et[1],nt(Et)),!r&&X===H-1&&ct<0&&gt>=5&&(Et[1]=Qt(Et[1],nt(Q)+1.56))}bt=X===0?1:X===1?.58:X===2?.24:X===3?.14:.07,wt=.76+.24*O}else if(X<=Z)Et=It(X),bt=.035,wt=1-.21*is(Qe(ut),5);else{const O=Ce(1,(X-Z)/(Y-Z)),Q=Qt(0,(X-Y)/(q-Y)),nt=xe(e.chest,e.hem,kt((O-.1)/.86)),ht=1-.026*oe(O*ei)+.007*oe(O*ei*3),At=.027*ut+.017*oe(3*J+.58),Pt=xe(kt((O-.77+Q*.13)/.31),kt((O-.78+Q*.105+At)/.258),b),Ut=i?ht:ht*(1-(.128+.025*P)*Pt),Xt=nt*.182*Ut,he=nt*.133*Ut,le=(.17+.95*S)*T*(.44*oe(5*J+1.2*O)+.31*wn(7*J-.5+2.5*O)+.14*oe(9*J+3.3*O)),se=.38*oe(J*3+O*10+.76*oe(J*3))+.29*oe(J*2-O*14),$t=i?.18:.76,ce=(O+.61*Qe(ut)-.72+.024*ut)*7.4,ve=y*T*ut*ut*(1-ce*ce)*Math.exp(-.61*ce*ce),we=ut+(.044+.14*R.skew)*oe(4.4*O+ct)+.032*ct,an=L*kt((O-.03)/.56)*(.89*Ge((we-.58+.13*O)/(.203*R.spacing))+1.07*Ge((we+.41+.22*O)/(.218*R.spacing))-.38*Ge((we-.05)/.19)),Pe=O-.84+.086*ut+.113*ut*ut+.044*ct,Oe=A*(.65+.38*ut*ut)*Ge(Pe/(.113*Qt(1,R.spacing))),ke=1-$t*kt((O-.82+Q*.08)/.23),He=1-b*(.58*ut**4+.38*ct**8*kt((O-.57)/.26)),Ke=(O+.94*Qe(ut)-.94+.067*ut)/(.151*R.spacing),Ze=ut-.048*oe(4*O+.35)-.074*ct,dn=b&&b*T*ct*ct*kt(O/.22)*(-.72*Ge(Ke)*kt((Qe(ut)-.22)/.33)+.58*Ge((Ze-.52+.23*O)/.23)*kt(O/.5)-.64*Ge((Ze+.48-.13*O)/.18)*kt(O/.49)),je=O-.82+.087*ut+.055*ut*ut-.035*ct,pn=b&&b*(.46+.68*ut*ut)*Ge(je/.126),et=(P&&P*kt((O-.54)/.32)*(1-kt((O-.91)/.09))*(.41*oe(9*J-2.9*O+.81*wn(3*J))+.15*oe(14*J+5.1*O))*(1-.52*ut**4))+(le*(1.05-.25*O-v*(.34-.03*O))+se*(.24+.72*O*O-v*(.07+.17*O*O))*T+(.74+.38*v)*ve+an*(.67+.33*ct*ct)*(1-.64*b)+Oe*(1-.74*b)+pn+dn)*ke*He,dt=xe(-W,-e.length+s+yt,O)-Q*s,tt=(P&&P*kt((O-.55)/.4)*(.31*oe(5*J-.39)+.67*wn(3*J+1.8*O)-.33*ut)*(1-.59*Q))-.54*pn-.34*dn+(.15*wn(2*J)+.42*oe(3*J+.8)+.23*oe(6*J+O*4))*(1-.63*Q)+(.51-1.02*ct*ct+.26*ut)*O*(i?L:.84*A),[Dt,Nt]=t.section(dt),Bt=Ce(Qt(Dt+.37,Xt+et),ft(dt)+.13*et),Ot=Qt(0,Xt+et-Bt),Wt=[Bt*ut,dt+tt,.32+(Qt(Nt+.37,he+et)+Ot*(.18+.2*oe(J*2)**2))*ct],qt=It(Z);Et=Wt.map((zt,Jt)=>xe(qt[Jt],zt,Jt===1?Ce(1,O*5):kt(O*4.5))),bt=.009+Q*.026,wt=1-.17*is(Qe(ut),4)*(1-O)+.02*wn(4*J),X>=Y&&(wt=X===Y?i?.87:.7:i?.97:.87,Lt=i?0:1)}if(X>H&&X<22&&B>0){const[O,Q,nt]=t.section(Et[1]),ht=Q*Math.sqrt(Qt(0,1-(Et[0]/(O+.54))**2))+.56,At=Qt(0,Math.sign(ct)*(Et[2]-nt)-ht),Pt=kt((X-H)/5)*kt((gt-5+Qt(0,X-Z))/2),Ut=(ct>0?Rt:Tt)*B;Et[2]-=ct*Pt*kt((22-X)/7)*Ce(Ut,At*(i?.72:.83))}return _(...Et,bt,0,wt,Lt)}));x(Mt,Y-5,Y+1,.69*P),d(Mt,0,(X,ot)=>X<4?"shoulder":X<13?"chest":X>=Y&&!i?"band":X>=Y-3?"hem":"length"),g.push({ids:Mt[Y],type:i?"seam":"rib",closed:!0},{ids:Mt[q],type:"edge",closed:!0});const N=[];for(const X of[-1,1]){const ot=Mr(Sr,It=>{const O=It-5;let Q,nt;return O<=5?(Q=H,nt=O):O<=11?(Q=H+(O-5),nt=5):O<=21?(Q=Z,nt=16-O):(Q=Z-(O-21),nt=-5),Mt[Q][X===1?12+nt:36-nt]}),J=i?9:18,ut=i?11:21,ct=[ot],xt=Qt(0,Ce(8,I+e.sleeve-64.7)),gt=I+e.sleeve-(i?1.11:3.2)-.62*xt,it=Qt(i?4.45:.82,W+s+(i?6:12)-gt),vt=Qt(1,Ce(2.55,(gt-s-I-12)/Qt(1,W-I-it))),St=Qt(6.4,Ce(10.8,e.chest*.036+3.7)),Et=E*kt((M-2)/21)*kt((e.sleeve-s-27)/21),bt=Et*T*kt((gt-s-34)/15),wt=Et*kt((I+e.sleeve-51)/13)*(1-kt((e.cuff-11)/6)),Lt=kt((I+e.sleeve-50)/14);for(let It=1;It<=ut;It++){const O=Ce(1,It/J),Q=Qt(0,(It-J)/(ut-J)),nt=kt((O-.76)/.24),ht=bt*kt((O-.17)/.19)*(1-kt((O-.72)/.19)),At=Et*kt((O+.04)/.22)*(1-kt((O-.825)/.193)),Pt=At*kt((O-.11)/.27)*(1-kt((O-.59)/.27)),Ut=At*(.79+1.52*oe(ei*(O+.08))),Xt=wt&&wt*(1-kt((O-.85)/.15))*Ge((O-.8+.035*X)/.22),he=xe(kt((It-J+2.7)/4.1),kt((It-J+1.79)/2.47),wt),Gt=wt*kt((O-.905)/.095)*(1-.45*Q)*.22;ct.push(Mr(Sr,le=>{const se=(le-5)*xr/Sr,$t=wn(se),ce=oe(se),ve=m(ot[le]),we=i?xe(ve[1],-gt+s-(1-$t)*.5*it,O)-s*Q:xe(-I,-gt+s,O)-s*Q-(1-$t)*xe((W-I)/2,it*.5,1-is(1-O,vt)),an=Yi((-we-5)/57),[Pe,,Oe,ke]=t.arm(an,X),He=xe(St,i?e.cuff/ei+.37:e.cuff*.54+.8,kt(O*.96)),Ke=kt((-we-62)/6),Ze=i?Qt(ke+.71,He):xe(Qt(ke+.85,He),Qt(ke+.55+Ke*1.1,e.cuff/ei+.43)+.06*(e.cuff-10),Yi(he)),dn=(.28+.18*O)*oe((i?5:12)*O+2*se+.45*oe(2*se))+.13*oe((i?7:16)*O+3*se),je=(O-.56+.059*$t+.038*ce)*8,pn=.5-.5*ce,F=i?0:.66*pn*Ge((je+.34*X)/R.spacing),et=(.59+.16*X*ce+.035*xt)*Lt*Ge((O-.824+.076*$t-.046*ce-.024*X)/.105),dt=i?.44*v*kt((e.sleeve-13)/9)*ce*ce*Ge(($t-.26+.24*O+.13*X)/.43):0,pt=kt((.41-ce)/1.17),tt=(-we-36.1+(4.1+1.9*X)*$t+.65*ce+1.54*X)/(4.35*R.spacing),Dt=ht&&ht*pt*kt(($t+.93)/.61)*(.79*Ge(tt+1.24)-.41*Ge(tt)+(.41-.11*X)*Ge(tt-1.56)),Nt=ht&&-ht*ce*ce*Ge(($t-.18+.37*O+.21*X)/.45)*.44,Bt=T*((i?.32-.05*v:.88)*(.32*oe(3*se+O*4)+.23*wn(5*se-3*O)+dn)+dt+(F*(1-.87*Et)+et)*kt(($t+1)/.68)),Ot=Ze+Dt+Nt+(Bt*(1-nt*(i?.55:.85))+.24*oe(ei*O))*(1-kt(Q)),Wt=kt((O-.41)/.4),qt=kt((.28-$t)/1.22)*(1-Wt),zt=xe(Ot,Ce(Ot,ke+.55),qt),Jt=Qe(Pe)+.55+.36*(1-Wt)-Ke*1.22,de=(O-.905+(.075+.031*X)*$t+.023*ce+.035*X)/.085,ue=wt&&wt*(1-kt((O-.91)/.09))*kt(($t+.44)/.88)*(.72+.24*T)*Ge(de)*(1-.89*$t*$t),De=wt&&wt*kt((O-.65)/.22)*(1-kt((O-.912)/.088))*(.27*oe(6*se-3*O+.4*X)+.19*oe(4*se+8*O+.6*X)),Ht=Xt*(.53+.21*$t)*$t+Pt*(.38+.14*X)*$t**4+(De-Gt)*$t+Ut*(.5+.5*$t)**2+ue*$t,mn=Ot+.5*qt-.38*At+ue+De-Gt+Pt*(.69+.33*ce),ee=wt&&wt*kt((O-.71)/.23)*(.34*oe(2*se-.5*X)+.18*wn(3*se+.76)+.43*ce*X-.53*X)*(1-.64*Q),Ve=[X*(Jt+zt*$t+Ht-.38*At*$t**4*(Ot-Ze)),we+ee+.32*Dt+(i?.11:.34)*oe(3*se+O*9)*(1-Q),Oe-mn*ce+.16+Ke*.95],gn=1-is(1-Ce(1,O*2.95),1.8),Re=Ve.map((Dn,Xe)=>Xe===1?xe(ve[Xe],Dn,Ce(1,.58+gn)):xe(ve[Xe],Dn,i?kt(O*1.23):gn)),Gn=ft(Re[1])+1.28*Ce(1,It/2)+.75*(1+$t),pe=kt((.22-$t)/.61)*Ce(1,It/1.4);Re[0]=X*xe(Qe(Re[0]),Qt(Gn,Qe(Re[0])),pe);const Je=1-.17*is(Qt(0,-$t),2)*(1-O*.5);return _(...Re,.012+.045*nt,X,Je*(It===J?i?.9:.69:It>J?i?.96:.86:1),It>=J&&!i?1:0)}))}for(let It=1;It<=9;It++){const O=X===1?12+It-5:36-(It-5),Q=[...Mt.slice(2,4).map(Ut=>Ut[O]),...ct.slice(0,5).map(Ut=>Ut[It])],nt=kt((5-Qe(It-5))/4),ht=Q.map(m);for(let Ut=0;Ut<3;Ut++){const Xt=ht.map(Gt=>Gt.slice()),he=(Gt,le)=>uu(Xt[Gt][0]-Xt[le][0],Xt[Gt][1]-Xt[le][1],Xt[Gt][2]-Xt[le][2]);for(let Gt=1;Gt<Q.length-1;Gt++){const le=he(Gt,Gt-1),se=he(Gt,Gt+1),$t=le/Qt(.001,le+se),ce=nt*(Gt===2?.77:Gt<=3?.59:.31);for(let ve=0;ve<3;ve++)ht[Gt][ve]=xe(Xt[Gt][ve],xe(Xt[Gt-1][ve],Xt[Gt+1][ve],$t),ce)}}const At=kt((t.shoulder+8.6-Qe(ht[2][0]))/3.5);ht[1][0]+=X*nt*(.19+At*1.26),ht[1][1]+=.38*nt,ht[2][0]+=X*nt*At*.75,ht[2][1]-=nt*At*.5;for(let Ut=3;Ut<=5;Ut++)ht[Ut][0]+=X*nt*(Ut===3?1.38:Ut===4?1.16:.63);const Pt=E*nt*kt((U-t.shoulder-4)/4);if(Pt)for(let Ut=0;Ut<Q.length;Ut++)ht[Ut][0]+=fu[Ut][0]*Pt*X,ht[Ut][1]+=fu[Ut][1]*Pt;for(let Ut=0;Ut<Q.length;Ut++)for(let Xt=0;Xt<3;Xt++)a[3*Q[Ut]+Xt]=ht[Ut][Xt]}x(ct,1,J-3,.76*Et,!0),x(ct,J-5,J+1,.67*wt);for(let It=0;It<2;It++)x(ct,J-8,J,.76*wt,!0);d(ct,X,It=>It>=J?"cuff":"sleeve"),N.push(ct);for(const[It,O]of[[0,"seam"],[J,i?"seam":"rib"],[ut,"edge"]])g.push({ids:ct[It],closed:!0,type:O})}const w=[];if(r){const X=Mr(3,ot=>Mr(so,J=>{const ut=1-ot/3,[ct,xt,gt]=m(Mt[0][J]),it=wn(J*xr/so),vt=V*(.75-.5*Qt(0,it)),St=ct*(1-ut*V*.72/$),Et=gt*(1-ut*vt/rt),bt=xt+ut*V*(.14+.69*Qt(0,it)**1.25-.15*Ce(0,it));return _(...k([St,bt,Et]),.81,0,ot===0?.93:ot===1?1:.91,1)}));w.push(...X,Mt[0]),d(w,2,ot=>i&&ot>0?"band":"neck"),g.push({ids:w[0],type:"edge",closed:!0},{ids:Mt[0],type:"rib",closed:!0})}const K=r?[]:__({d:n,m:e,profile:t,xyz:a,xyzAt:m,pins:o,tri:u,paths:g,torso:Mt,point:_,grid:d,neckX:$,neckZ:rt,chestZ:D});return{rest:new Float32Array(a),pins:new Float32Array(o),regions:new Int8Array(c),links:l,tri:new Uint16Array(u),fields:h,tone:f,rib:p,torso:Mt,sleeves:N,hood:K,paths:g,collar:w,kind:n.kind||"hoodie"}}const{sin:Mi,cos:rs,min:Tr,max:be,abs:ds,PI:Vi}=Math,Ie=(n,t,e)=>n+(t-n)*e,Pc=n=>be(0,Tr(1,n)),me=n=>(n=Pc(n),n*n*(3-2*n)),ss=(n,t)=>be(n,t)+.35*be(0,1-ds(n-t)/1.4)**2,Gi=n=>(1-n*n)*Math.exp(-.5*n*n),os=(n,t)=>Array.from({length:n},(e,i)=>t(i));function x_(n,t){const e=t!=null&&t.leg?t:u_(n.body,n.bodyWaist,n.bodyHip,"pants"),i=n.dims,r=[],s=[],a=[],o=[],c=[],l=[],u=[],h=[],f=[];function p(gt,it,vt,St,Et,bt=1,wt=0){const Lt=s.length;return r.push(gt,-it,vt),s.push(St),a.push(Et),h.push(bt),f.push(wt),Lt}function g(gt,it,vt){var Et,bt;const St=gt[0].length;for(let wt=0;wt<gt.length;wt++)for(let Lt=0;Lt<St;Lt++){const It=(Lt+1)%St,O=gt[wt][Lt],Q=gt[wt][It],nt=(Et=gt[wt+1])==null?void 0:Et[Lt],ht=(bt=gt[wt+1])==null?void 0:bt[It];if((!it||wt>0)&&o.push([O,Q,"stretch"],[O,gt[wt][(Lt+2)%St],"bend"]),nt!=null){o.push([O,nt,"stretch"],[O,ht,"shear"],[Q,nt,"shear"]),it<0?c.push(O,Q,nt,Q,ht,nt):c.push(O,nt,Q,Q,nt,ht);const At=vt(wt,Lt);l.push(At,At)}gt[wt+2]&&o.push([O,gt[wt+2][Lt],"bend"])}}const _=48,m=36,d=3,x=10,M=16,S=29,C=8.35,y=1.78*Math.tanh(be(0,e.waist-i.waist)/30),R=1.53*Math.tanh(be(0,e.hip+5-i.hip)/30),T=be(40,68.8+C-i.rise-.48*be(0,28-i.rise))-y,E=68.8+.82*be(0,i.rise-36.4)-R,v=Tr(E-5.8,be(ys+1.5,T+i.band+5.6)),b=E+i.inseam,P=be(0,b-144),L=b-.82*P,A=1.65*Math.tanh(P/4)*(1-.75*me((i.opening-40)/20)),D=me((i.waist-e.waist+4)/12),U=[.88,.96,.83,.91,1.11,1.16,1][Rs(n.mat)],z=Yr(n),I=be(.64,Tr(1.36,(1-(n.weight-300)/670)*U*(.45+.55*z.softness))),W=me((i.hip-e.hip+2)/18),G=3.65-.62*W,j=Math.tanh(P/4.5)*(1-.45*me((i.opening-35)/25)),[st,ft]=To(i.waist,.727),[V,$]=To(i.hip,.763),[rt,k]=e.section(-T),[H,Z]=e.section(-v),Y=be(st,rt+.43),q=be(ft,k+.42),at=be(V,H+.74),lt=be($,Z+.73),B=os(M+1,gt=>os(_,it=>{const vt=it<=_/2?1:-1,Et=((it<=_/2?it:_-it)-12)/12,bt=gt<=d?0:me((gt-d)/(x-d)),wt=Pc((gt-x)/(M-x)),Lt=me(wt),It=Et*Vi*(.5+.22*Lt),O=rs(It),Q=-Mi(It),nt=gt<=d?T+i.band*gt/d:gt<=x?Ie(T+i.band,v,(gt-d)/(x-d)):Ie(v,E,wt)-(Et<0?G:3.65)*Lt*Et*Et,ht=me((nt-T-.32*i.band)/(v-T-.32*i.band)),At=Ie(Y,at,ht),Pt=Ie(q,lt,ht),[Ut,Xt,he]=e.section(-nt),[Gt,le,se,$t]=e.leg(nt),ce=be(Gt+se+.78,i.thigh*.304),ve=Vi*(.5+.22*Lt),we=Ie(ss(At,Ut+.64),ce,Lt)*(O-rs(ve))/(1-rs(ve)),an=Ie(ss(Pt,Xt+.63),be(i.thigh*.173,$t+1),Lt),Pe=ds(Et),Oe=Et<0,ke=me((gt-d+.5)/3)*(1-me((wt-.12)/.88)),He=Gi((Pe-.61+vt*.026+.074*bt-.025*wt)/.126),Ke=D*.62*(1-bt)*me((gt-1)/3)*Mi(8*It+.28*vt),Ze=ke*(.4+.77*W)*(Oe?1:.52)*He,dn=Gi((wt+.66*Pe-.91+.046*vt)/.24)*Mi(Vi*Pe)*bt,je=I*(Ke+Ze+dn*(Oe?.47:.37)*(.38+.62*W)),pn=Oe?Et*Et*(Lt*(1.5+.7*W)-.75*bt*(1-Lt)):0,F=1-(gt===d?.21:0)-.06*(1-bt)-.12*Lt*Et**4;return p(vt*be(0,we+je*O*(1-Et*Et)),nt+.06*bt*Mi(It*4),Ie(he,le,Lt)+(an+je+pn)*Q,gt===0?1:gt<=d?.54:gt<6?.11:.028,3,F,gt<=d?1:0)}));g(B,0,(gt,it)=>gt<d?"band":gt<d+3?"waist":gt>M-4||it===0||it===_-1?"rise":"hip");const Rt=(gt,it="seam",vt=!1)=>u.push({ids:gt,type:it,closed:vt});Rt(B[0],"edge",!0),Rt(B[d],"rib",!0);for(const gt of[0,24])Rt(B.slice(d).map(it=>it[gt]));const Tt=B[M][24],Ct=B[M][0],_t=[Tt,...os(m-25,gt=>{const it=(gt+1)/(m-24),vt=Ie(r[Tt*3+2],r[Ct*3+2],it);return p(0,E-(it>.5?G:3.65)*(1-2*it)**2,vt,.085,3,.74)}),Ct];for(let gt=1;gt<_t.length;gt++)o.push([_t[gt-1],_t[gt],"seam"]),gt>1&&o.push([_t[gt-2],_t[gt],"bend"]);const[yt]=e.leg(101),[Mt]=e.leg(136),N=gt=>{const[,,it,vt]=e.leg(gt);return Vi*(3*(it+vt)-Math.sqrt((3*it+vt)*(it+3*vt)))},w=i.thigh-N(74),X=Ie(i.knee,i.opening,.25)-N(114),ot=.25*me((w-3)/3)+.09*me((w-6)/4),J=.57*me((X-3.5)/4)+1.28*me((X-7.5)/5),ut=gt=>-ot*me((gt-69)/10)*me((102-gt)/10)+J*me((gt-102)/12)*me((144-gt)/13)*me((L-gt)/9),ct=[];for(const gt of[-1,1]){const it=[...os(25,St=>B[M][(_+gt*St)%_]),..._t.slice(1,-1)],vt=[it];for(let St=1;St<=S;St++){const Et=St/S,bt=me((Et-.05)/.37),wt=St<=13?Ie(i.thigh,i.knee,me(St/13)+.107*Mi(Vi*St/13)**2):Ie(i.knee,i.opening,(St-13)/(S-13));vt.push(os(m,ht=>{const At=(ht-12)*Vi*2/m,Pt=rs(At),Ut=-Mi(At),Xt=gt*.34,he=Tr(104,Ie(E,L,.55)),Gt=St<=13?Ie(E,he,St/13):St<S?Ie(he,L-1.95,(St-13)/(S-14)):L,le=it[ht]*3,se=me(St/5),$t=Gt+(-r[le+1]-E)*(1-se)+(.11*Mi(3*At+gt)+.04*rs(7*At))*Et-A*me((Et-.8)/.2)*be(0,Ut)**2,[ce,ve,we,an]=e.leg($t),Pe=Pc((wt-2*Vi*(we+an)*.5+2)/18),Oe=ss(we+.72,wt*.151),ke=ss(an+.74,wt*.166),He=bt*Pe*.72,Ke=Ie(ce,Ie(yt,Mt,me(($t-92)/52)),He),Ze=Ie(ve,.62-.86*me(($t-93)/42),He*(1-me(($t-136)/10))),dn=ss(Ke,Oe+.86+.32*bt),je=Pt+.11*Mi(5*Et+Xt)+gt*.055,pn=me((Et-.02)/.27)*ds(Ut)**20,F=Gi((je-.49)/.29)-.64*Gi((je+.48)/.32),et=(.35+.77*Pe)*F*(.54+.46*ds(Ut))*(1-.42*bt*(1-Pe)),dt=($t-104+Pt*4.6+gt*1.8)/4.85,pt=(.33+.54*(1-Pe))*(.56+.44*be(0,-Ut))*Gi(dt),tt=Gi((Et-.14-.045*Pt+gt*.021)/.071)*(.34+.45*Pe)*ds(Ut),Dt=be(0,Ut),Nt=Gi((L-$t-8.7+3.95*Pt-gt*1.3)/3.65),Bt=j*(.73+.9*Dt)*Nt*me((Et-.62)/.17),Ot=I*(.33*pn+et+tt+pt+Bt),Wt=be(.68,dn+(Oe+Ot)*Pt),qt=Ze+ut($t)+(ke+Ot)*Ut,zt=1-(1-Tr(1,St/6))**2,Jt=(1-.2*be(0,-Pt)**3)*(1-(St===S-1?.14:0))*(1+.047*pn);return p(Ie(r[le],gt*Wt,zt),$t,Ie(r[le+2],qt,zt),.009+.046*(1-se),4*gt,Jt)}));const Lt=vt[St];let It=0,O=0,Q=0;for(let ht=0;ht<m;ht++){const At=Lt[ht]*3,Pt=Lt[(ht+1)%m]*3;O+=r[At],Q+=r[At+2],It+=Math.hypot(r[At]-r[Pt],r[At+2]-r[Pt+2])}const nt=me(St/3)*me((S-St)/3)*Tr(.084,be(0,1-wt/It));for(const ht of Lt){const At=3*ht;r[At]+=nt*(O/m-r[At]),r[At+2]+=nt*(Q/m-r[At+2])}}g(vt,gt,St=>St<6?"thigh":St===6||St===7?"inseam":St<17?"knee":St<S-4?"inseam":"opening"),Rt(vt[S-1],"seam",!0),Rt(vt[S],"edge",!0),Rt([...B.slice(d).map(St=>St[gt>0?12:36]),...vt.slice(1).map(St=>St[12])]),Rt(vt.map(St=>St[30])),ct.push(vt)}const xt={band:B[2][0],waist:B[0][3],hip:B[10][5],rise:B[14][0],thigh:ct[1][4][3],knee:ct[1][13][3],inseam:ct[1][20][34],opening:ct[1][S][3]};return{kind:"pants",rest:new Float32Array(r),pins:new Float32Array(s),regions:new Int8Array(a),links:o,tri:new Uint16Array(c),fields:l,tone:h,rib:f,seat:B,legs:ct,paths:u,anchors:xt,sleeves:[],torso:B,hood:[]}}function ov(n,t){return n.kind==="pants"?x_(n,t):v_(n,t)}const Dc=n=>+n.toFixed(3),Cf=(n,t,e)=>Math.max(t,Math.min(e,n)),Hn=(n,t)=>[n[0]+t[0],n[1]+t[1]],Fs=(n,t)=>[n[0]-t[0],n[1]-t[1]],li=(n,t)=>[n[0]*t,n[1]*t],Es=(n,t=[0,0])=>Math.hypot(...Fs(n,t)),Pf=n=>li(n,1/(Es(n)||1)),Df=(n,t,e)=>Hn(n,li(Fs(t,n),e)),va=n=>n.map(Dc).join(","),oo=(n,t)=>Array.isArray(t)&&t.length===2&&t.every(Number.isFinite)?Hn(n,t):n,Lc=n=>n.slice(1).reduce((t,e,i)=>t+Es(e,n[i]),0);function hu(n,t,e){if(!e)return[n,t];const[i,r]=e;return Array.from({length:41},(s,a)=>{const o=a/40,c=1-o;return Hn(Hn(li(n,c*c*c),li(i,3*c*c*o)),Hn(li(r,3*c*o*o),li(t,o*o*o)))})}function M_(n,t){let e=Cf(t,0,1)*Lc(n);for(let i=1;i<n.length;i++){const r=n[i-1],s=n[i],a=Es(r,s);if(e<=a||i===n.length-1){const o=Pf(Fs(s,r));return{p:Df(r,s,e/(a||1)),n:[o[1],-o[0]]}}e-=a}}function Lf(n,t){const e=n.map((a,o)=>{const[c,l]=Pf(Fs(n[(o+1)%n.length],a));return[l,-c]}),i=n.map((a,o)=>{const c=e[(o+n.length-1)%n.length],l=e[o],u=Math.max(.35,1+c[0]*l[0]+c[1]*l[1]);return Hn(a,li(Hn(l,c),t/u))}),r=Math.abs(t)*5;let s=0;for(let a=0;a<i.length&&s<128;a++){const o=i.length,c=i[a],l=i[(a+1)%o],u=l[0]-c[0],h=l[1]-c[1];let f=0;for(let p=2;p<=Math.min(96,o-2);p++){const g=(a+p)%o,_=i[g],m=i[(g+1)%o];if(f+=Es(_,i[(g+o-1)%o]),f>r)break;const d=m[0]-_[0],x=m[1]-_[1],M=u*x-h*d;if(Math.abs(M)<1e-10)continue;const S=_[0]-c[0],C=_[1]-c[1],y=(S*x-C*d)/M,R=(S*h-C*u)/M;if(y<0||R<0||y>1||R>1)continue;const T=Df(c,l,y);g>a?i.splice(a+1,p,T):(i.splice(a+1),i.splice(0,g+1,T)),s++,a=-1;break}}return i.filter((a,o)=>Es(a,i[(o+1)%i.length])>1e-5)}function du(n){const{chest:t,length:e,sleeve:i,shoulder:r,neck:s,depth:a,armhole:o,hem:c}=n,l=s/2,u=t/4,h=r/2,f=c/4,p=n.allowance===!1?0:Cf(+n.seam||0,0,10),g={};function _(G,j,st,ft,V,$,rt){var Rt,Tt,Ct;const k=((Tt=(Rt=n.edits)==null?void 0:Rt.pieces)==null?void 0:Tt[G])||{},H=oo(V,k.offset),Z=j.map((_t,yt)=>{var Mt;return oo(_t,(Mt=k.nodes)==null?void 0:Mt[yt])}),Y=Z.map((_t,yt)=>{var X;const Mt=(yt+1)%j.length,N=Z[Mt],w=(X=st[yt])==null?void 0:X.map((ot,J)=>{var ut,ct;return oo(oo(ot,(ut=k.nodes)==null?void 0:ut[J?Mt:yt]),(ct=k.handles)==null?void 0:ct[yt+"."+J])}),K=hu(_t,N,w);return{a:_t,b:N,ctrl:w,pts:K,length:Lc(K),d:"M"+va(_t)+(w?" C"+w.map(va).join(" "):" L")+" "+va(N)}}),q=Y.flatMap(_t=>_t.pts.slice(0,-1)),at=p?Lf(q,p):q,lt=Y.map((_t,yt)=>yt?_t.d.slice(_t.d.indexOf(" ")):_t.d).join("")+"Z";for(const _t of((Ct=n.edits)==null?void 0:Ct.notches)||[])_t.id===G&&Y[_t.i]&&ft.push([_t.i,_t.f]);const B=ft.map(([_t,yt])=>{const{p:Mt,n:N}=M_(Y[_t].pts,yt);return[Hn(Mt,li(N,p+.12)),Fs(Mt,li(N,.65))]});return g[G]={id:G,xy:H,grain:$,center:rt,coords:Z,edges:Y,outline:q,cut:at,d:lt,marks:B,seam:p},g[G]}const m=Math.max(f,u,h),d=13;function x(G){const j=G?a:2.5,st=G?3.5:2.1,ft=n.style==="boxy"?0:1.2,V=[[-l,0],[0,j],[l,0],[h,3.5],[u,o],[f,e],[-f,e],[-u,o],[-h,3.5]],$={0:[[-l,j*.5523],[-l*.5523,j]],1:[[l*.5523,j],[l,j*.5523]],3:[[h-.7,3.5+(o-3.5)*.37],[Math.min(u,h)-st,o-2.8]],4:[[u-ft*.55,o+(e-o)*.44],[f-ft,e-(e-o)*.29]],6:[[-f+ft,e-(e-o)*.29],[-u+ft*.55,o+(e-o)*.44]],7:[[-Math.min(u,h)+st,o-2.8],[-h+.7,3.5+(o-3.5)*.37]]},rt=[[3,.65],[7,.35],[4,.56],[6,.44]];return G||rt.push([3,.7],[7,.3]),_(G?"front":"back",V,$,rt,[(G?-1:1)*(m+d/2),0],[[0,j+6],[0,e-6]],[0,(j+e)/2])}const M=x(!0),S=x(!1),C=Math.min(o*.51,i*.64);function y(G,j){const st=$=>[[0,0],[j*$*.52,0],[j*$*.6,C*.89],[j*$,C]];let ft=2,V=G+1;for(let $=0;$<23;$++){const rt=(ft+V)/2,[k,H,Z,Y]=st(rt);Lc(hu(k,Y,[H,Z]))>G?V=rt:ft=rt}return st((ft+V)/2)}const[,R,T,E]=y(M.edges[3].length,-1),[,v,b,P]=y(S.edges[3].length,1),L=n.style==="long"?.49:.88,A=(P[0]-E[0])*(1-L)*.5,D=.89*(M.edges[0].length+M.edges[1].length+S.edges[0].length+S.edges[1].length),U=e+18,z=Math.max(m+d/2,(P[0]+D/2+10)/2);_("sleeve",[[0,0],P,[P[0]-A,i],[E[0]+A,i],E],{0:[v,b],4:[T,R]},[[0,.65],[0,.7],[4,.35],[2,.5]],[-z,U],[[0,3],[0,i-2]],[0,i*.55]);const I=D/2,W=5;return _("collar",[[-I,0],[I,0],[I,W],[-I,W]],{},[[0,.25],[0,.5],[0,.75],[2,.5]],[z,U+Math.min(10,i*.4)-2.5],[[-I+2,W/2],[I-2,W/2]],[0,W+6]),g}function S_(n){const t=Object.values(n).flatMap(r=>r.cut.map(s=>Hn(s,r.xy))),e=t.map(r=>r[0]),i=t.map(r=>r[1]);return[Math.min(...e),Math.min(...i),Math.max(...e),Math.max(...i)]}function Uf(n,t){var e;return(((e=n.edits)==null?void 0:e.lines)||[]).map(i=>{var s;const r=((s=t[i.id])==null?void 0:s.xy)||[0,0];return[Hn(i.a,r),Hn(i.b,r)]})}function y_(n,t){const e=S_(n);for(const[i,r]of Uf(t,n).flat())e[0]=Math.min(e[0],i),e[1]=Math.min(e[1],r),e[2]=Math.max(e[2],i),e[3]=Math.max(e[3],r);return e}function E_(n,t){var a;const[e,,,i]=y_(t,n),r=[999,"Formline - units: mm - scale 1:1",0,"SECTION",2,"HEADER",9,"$ACADVER",1,"AC1009",9,"$MEASUREMENT",70,1,0,"ENDSEC",0,"SECTION",2,"ENTITIES"];function s(o,c,l=[0,0],u=!1){r.push(0,"POLYLINE",8,o,66,1,10,0,20,0,30,0,70,+u);for(const[h,f]of c)r.push(0,"VERTEX",8,o,10,Dc(10*(l[0]+h-e)),20,Dc(10*(i-l[1]-f)),30,0);r.push(0,"SEQEND",8,o)}for(const o of Object.values(t)){const c=o.id.toUpperCase();s(c+"_CUT",o.cut,o.xy,!0),o.seam&&s(c+"_STITCH",o.outline,o.xy,!0),s(c+"_GRAIN",o.grain,o.xy);for(const l of o.marks)s(c+"_NOTCH",l,o.xy)}for(const o of Uf(n,t))s("CONSTRUCTION",o);for(const[o,c]of(((a=n.edits)==null?void 0:a.seams)||[]).entries())for(const l of c){const u=t[l.id];s("SEAM_PAIR_"+(o+1),u.edges[l.i].pts,u.xy)}return r.push(0,"ENDSEC",0,"EOF",""),r.join(`\r
`)}const{max:pu,min:b_,hypot:T_,sqrt:A_}=Math;function yr(n,t,e,i){return Array.from({length:33},(r,s)=>{const a=s/32,o=1-a;return[0,1].map(c=>n[c]*o*o*o+3*t[c]*a*o*o+3*e[c]*o*a*a+i[c]*a*a*a)})}function mu(n){let t=0;for(let e=1;e<n.length;e++)t+=T_(n[e][0]-n[e-1][0],n[e][1]-n[e-1][1]);return t}function gu(n,t,e,i){for(let r=0;r<32;r++){const s=(n+t)/2;i(s)>e?t=s:n=s}return(n+t)/2}const xa=(...n)=>n.flatMap((t,e)=>e?t.slice(1):t);function w_(n,t){const e=n.hip/4,i=n.thigh/2,r=n.knee/2,s=n.opening/2,a=Math.max(n.waist,n.hip)/4,o=18-n.band,c=n.rise-n.band,l=b_(pu(3.4,e*.15),.7*(c-o)),u=1.6,h=i-u-l,f=h-e,p=h-a-.75,g=[h,o],_=[p+a,0],m=3.1,d=[p+A_(a**2-m**2),-m],x=(G,j,st)=>xa(yr(G,[G[0],.32*o],[h,.62*o],g),yr(g,[h,o+(st-o)*.5523],[h+j*.4477,st],[h+j,st])),M=gu(o+.1,c,c,G=>mu(x(_,l,G))),S=x(_,l,M),C=x(d,l+2*u,M),y=(i-r)/2,R=(i-s)/2;function T(G,j,st=0){const ft=M+.48*G,V=M+G,$=[j?0:i+st,M],rt=[j?y:y+r+st,ft],k=[j?R:R+s+st,V];return xa(yr($,[$[0]+.36*(rt[0]-$[0]),M+.13*G],[rt[0],ft-.11*G],rt),yr(rt,[rt[0],ft+.12*G],[k[0],V-.15*G],k))}const E=gu(n.inseam*.1,n.inseam,n.inseam,G=>mu(T(G,!1))),v=M+.48*E,b=M+E,P=xa(yr([p,0],[p,.39*o],[f,.71*o],[f,o]),yr([f,o],[f,o+.34*(M-o)],[0,M-.28*(M-o)],[0,M]),T(E,!0)),L={};for(const G of[!0,!1]){const j=G?"pantFront":"pantBack",st=G?-u:u,ft=T(E,!1,st),V=G?S:C,$=[[p,0],...V,...ft.slice(1),...P.slice(1).reverse()],rt=[[p,0],V[0],g,ft[0],ft[32],ft[64],P[128],P[96],P[64],P[32]],k=[],H=(lt,B,Rt)=>k.push([[lt-Rt*(t+.12),B],[lt+Rt*.65,B]]);H(f,o,1),H(y,v,1),H(ft[32][0],v,-1),G||(H(y,v+1.1,1),H(ft[32][0],v+1.1,-1));const Z=i/2+st*.5,Y=M+E*.27,q=ft.findIndex(([,lt])=>lt>=Y),at=ft[q][0]-P[P.length-ft.length+q][0];L[j]={id:j,coords:rt,outline:$,marks:k,labelWidth:at,center:[Z,Y],grain:[[Z,M+1.8],[Z,b-3]],centerSeam:V,inner:ft,outer:P,guides:[[[f,o],g],[ft[32],P[96]]]}}const A=2*a,D=2*n.band,U=[[0,0],[A,0],[A,D],[0,D]];L.waistband={id:"waistband",coords:U,outline:U,marks:[[[A/2,-t],[A/2,.65]],[[A/2,D+t],[A/2,D-.65]]],grain:[[A*.05,D/2],[A*.95,D/2]],center:[A/2,D/2],guides:[[[0,D/2],[A,D/2]]]};const z=n.waist,I=pu(1,n.band-.5),W=[[0,0],[z,0],[z,I],[0,I]];return L.elastic={id:"elastic",coords:W,outline:W,marks:[],cut:[[-t,0],[z+t,0],[z+t,I],[-t,I]],grain:[[z*.06,I/2],[z*.94,I/2]],center:[z/2,I/2]},L}const Ri=(n,t,e)=>Math.max(t,Math.min(n,e)),Ma=n=>n.slice(1).reduce((t,[e,i],r)=>t+Math.hypot(e-n[r][0],i-n[r][1]),0);function Pr(n,t,e,i){return Array.from({length:33},(r,s)=>{const a=s/32,o=1-a;return[0,1].map(c=>o*o*o*n[c]+3*a*o*o*t[c]+3*a*a*o*e[c]+a*a*a*i[c])})}function R_(n){const t=n.map(o=>o[0]),e=n.map(o=>o[1]),i=Math.min(...t),r=Math.min(...e),s=Math.max(...t),a=Math.max(...e);return{l:i,t:r,r:s,b:a,w:s-i,h:a-r}}function C_(n,t,e){const i=n+t,r=m=>Pr([m,.91*e],[m*.79,e*.84],[m*.44,e*.96],[0,e]);let s=0,a=i;for(let m=0;m<25;m++){const d=(s+a)/2;Ma(r(d))>i?a=d:s=d}const o=(s+a)/2,c=r(o),l=[[0,e],[.5*o,0],[1.06*o,e*.11],[o,.91*e]],u=[...Pr(l[0],[-.03*o,e*.61],[-.19*o,0],l[1]).slice(0,-1),...Pr(l[1],[.72*o,0],[.9*o,.02*e],l[2]).slice(0,-1),...Pr(l[2],[o*.93,e*.46],[o*.92,e*.62],l[3]).slice(0,-1),...c.slice(0,-1)];let h=0,f=n;for(;h<c.length-2;){const m=Ma([c[h],c[h+1]]);if(f<=m)break;f-=m,h++}const p=c[h],g=c[h+1],_=p.map((m,d)=>m+f*(g[d]-m)/Ma([p,g]));return{id:"hood",coords:l,outline:u,grain:[[o*.5,e*.14],[o*.5,e*.78]],center:[o*.5,e*.46],notch:_}}function P_(n){const t=.57*n,e=[[n*.21,0],[n*.79,0],[n,t*.68],[n,t],[0,t],[0,t*.68]],i=[e[0],...Pr(e[1],[.82*n,.24*t],[.87*n,.52*t],e[2]),e[3],e[4],...Pr(e[5],[.13*n,.52*t],[.18*n,.24*t],e[0]).slice(0,-1)];return{id:"pocket",coords:e,outline:i,grain:[[n/2,.14*t],[n/2,.86*t]],center:[n/2,t*.53]}}function Sa(n,t,e){const i=[[0,0],[t,0],[t,e],[0,e]];return{id:n,coords:i,outline:i,grain:[[t*.07,e*.5],[t*.93,e*.5]],center:[t/2,e/2],marks:[[[t/2,0],[t/2,1]],[[t/2,e],[t/2,e-1]]]}}function av(n){if(n.kind==="pants")return["pantFront","pantBack","waistband"];const t=["front","back","sleeve"];return n.kind==="tee"?[...t,"neckband"]:n.kind==="sweater"?[...t,"neckband","band"]:[...t,"hood",...n.pocket?["pocket"]:[],"band"]}function D_(n){return{front:Zt("Front","前片"),back:Zt("Back","后片"),sleeve:Zt("Sleeve × 2","袖片 × 2"),hood:Zt("Hood × 4","帽片 × 4"),pocket:Zt("Pocket","袋鼠兜"),hem:Zt("Hem rib","下摆罗纹"),cuff:Zt("Cuff × 2","袖口 × 2"),band:Zt("Ribbing","罗纹"),neckband:Zt("Neckband","领罗纹"),pantFront:Zt("Front leg × 2","前裤片 × 2"),pantBack:Zt("Back leg × 2","后裤片 × 2"),waistband:Zt("Waistband × 2","腰头 × 2"),elastic:Zt("Waist elastic","腰松紧带")}[n]||""}const _u={front:"length",back:"shoulder",sleeve:"sleeve",hood:"hood",pocket:"pocket",hem:"band",cuff:"cuff",band:"band",neckband:"neck",pantFront:"hip",pantBack:"inseam",waistband:"band",elastic:"waist"},Uc=n=>["hem","cuff","neckband","waistband","elastic"].includes(n);function vu(n,t){for(const e of Object.values(n))e.marks??(e.marks=[]),e.seam=t,e.cut??(e.cut=t?Lf(e.outline,t):e.outline),e.key=["cuff","hem"].includes(e.id)?"band":e.id==="elastic"?"waistband":e.id,e.box=R_(e.cut)}function xu(n,t,e=11){const i=(o,c)=>o.reduce((l,u)=>l+c(u),e*(o.length-1)),r=t.map(o=>o.map(c=>{const l=c.map(u=>n[u]);return{items:l,w:Math.max(...l.map(u=>u.box.w)),h:i(l,u=>u.box.h)}})),s=Math.max(...r.map(o=>i(o,c=>c.w)));let a=0;for(const o of r){let c=(s-i(o,u=>u.w))/2;const l=Math.max(...o.map(u=>u.h));for(const u of o){let h=a+(l-u.h)/2;for(const f of u.items)f.xy=[c+(u.w-f.box.w)/2-f.box.l,h-f.box.t],h+=f.box.h+e;c+=u.w+e}a+=l+e}return{pieces:n,width:s,height:a-e}}function Jc(n){var H;const t=Number(n.seam??1);if(n.kind==="pants"){const Z=w_(n.dims,t);return vu(Z,t),xu(Z,[[["pantFront"],["pantBack"]],[["waistband","elastic"]]])}const{length:e,chest:i,hem:r=i,shoulder:s,sleeve:a,cuff:o,hood:c,pocket:l,band:u,neck:h}=n.dims,f=n.kind==="tee",p=f||n.kind==="sweater",g=f?e:e-u,_=f?a:a-u,m={style:"boxy",length:g,chest:i,hem:r,shoulder:s,sleeve:_,neck:p?h:Ri(i*.185,18,27),depth:p?Ri(h*.43,6,11):Ri(i*.08,8,12),armhole:Math.min(g*.68,Ri(i*(f?.211:.235),f?17:21,36))},d=du(m).sleeve.coords,x=(2*o*(f?1:1.28)-(d[2][0]-d[3][0]))/2,M={pieces:{sleeve:{nodes:{2:[x,0],3:[-x,0]}}}},{front:S,back:C,sleeve:y,collar:R}=du({...m,seam:t,edits:M}),T={front:S,back:C,sleeve:y};if(p){const Z=f?u:2,Y=R.edges[0].length;T.neckband=Sa("neckband",Y,2*Z);for(const q of[.25,.75])T.neckband.marks.push([[Y*q,-t],[Y*q,.65]])}else{const Z=C_(S.edges[0].length,C.edges[0].length,c),[Y,q]=Z.notch;Z.marks=[[[Y,q+t+.12],[Y,q-.8]]],T.hood=Z,n.pocket&&(T.pocket=P_(l))}if(f||(T.cuff=Sa("cuff",2*o,2*u),T.hem=Sa("hem",r*.86,2*u)),vu(T,t),p){const Z=[[["front"],["back"]],[["sleeve"],f?["neckband"]:["neckband","cuff"]]];return f||Z.push([["hem"]]),xu(T,Z)}const E=T.hood,v=11,b=S.box,P=C.box,L=y.box,A=E.box,D=(H=T.pocket)==null?void 0:H.box,U=T.cuff.box,z=T.hem.box,I=b.w+v+P.w,W=Math.max(U.w,(D==null?void 0:D.w)??0),G=L.w+v+A.w+v+W,j=Math.max(I,G,z.w),st=Math.max(b.h,P.h)+v,ft=Math.max(L.h,A.h,U.h+(D?v+D.h:0));function V(Z,Y,q){Z.xy=[Y-Z.box.l,q-Z.box.t]}V(S,(j-I)/2,0),V(C,(j-I)/2+b.w+v,0);const $=(j-G)/4;V(y,$,st+(ft-L.h)*.5),V(E,L.w+v+$*2,st+(ft-A.h)*.5);const rt=j-$-W/2,k=st+(ft-U.h-(D?v+D.h:0))*.5;return D&&V(T.pocket,rt-D.w/2,k),V(T.cuff,rt-U.w/2,k+(D?v+D.h:0)),V(T.hem,(j-z.w)/2,st+ft+v),{pieces:T,width:j,height:st+ft+v+z.h}}function cv(n){const{pieces:t,height:e}=Jc(n),i={front:Zt("FRONT X1","前片 X1"),back:Zt("BACK X1","后片 X1"),sleeve:Zt("SLEEVE X2 MIRROR","袖片 X2 镜像"),hood:Zt("HOOD X4 (2 PAIRS)","帽片 X4 两对"),pocket:Zt("KANGAROO POCKET X1","袋鼠兜 X1"),cuff:Zt("CUFF X2 FOLD","袖口 X2 对折"),hem:Zt("HEM RIB X1 FOLD","下摆罗纹 X1 对折"),neckband:Zt("NECKBAND X1 FOLD","领罗纹 X1 对折"),pantFront:Zt("FRONT LEG X2 MIRROR","前裤片 X2 镜像"),pantBack:Zt("BACK LEG X2 MIRROR","后裤片 X2 镜像"),waistband:Zt("WAISTBAND X2 FOLD","腰头 X2 对折"),elastic:Zt("ELASTIC X1 VERIFY TENSION","腰松紧带 X1 复核回弹")},r=[],s=n.size||"M";function a(c,l,u,h){const f=c.replace(/[^\x20-\x7E]/g,p=>"\\U+"+p.charCodeAt(0).toString(16).toUpperCase().padStart(4,"0"));r.push(0,"TEXT",8,"DRAFT_NOTES",10,Number(l.toFixed(3)),20,Number(u.toFixed(3)),30,0,40,h,1,f)}a("FORMLINE     US "+s+"     "+Zt("DRAFT / NOT FOR CUTTING","参考纸样 / 不可直接裁剪")+"     1:1 mm",0,-30,13);for(const c of Object.values(t)){const l=i[c.id],[u,h]=c.center,f=Math.min(10,(c.box.w-2*c.seam)*8/l.length,c.box.h*4);a(l,10*(u+c.xy[0])-f*.34*l.length,10*(e-h-c.xy[1])-f*.5,f)}const o=[];for(const c of Object.values(t))for(const[l,u]of c.guides||[])o.push({id:c.id,a:l,b:u});return E_({edits:{lines:o}},t).replace("Formline - units:","Formline DRAFT / NOT FOR CUTTING - size "+s+" - units:").replace(`9\r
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
EOF`)}const Fr="#ea562c",ya="#303338",wo=(n,t=500)=>t+" "+n+'px "Inter","PingFang SC","Microsoft YaHei",sans-serif';function L_(n,t,e,i,r,s,a){const o=s*(s/a<2?5:2);n.lineWidth=.68*a;const c=(l,u)=>(l%u+u)%u;for(const[l,u]of[[o,"#f0f1f2"],[o*5,"#e5e8eb"]]){n.beginPath(),n.strokeStyle=u;for(let h=c(i,l);h<t;h+=l)n.moveTo(h,0),n.lineTo(h,e);for(let h=c(r,l);h<e;h+=l)n.moveTo(0,h),n.lineTo(t,h);n.stroke()}}function U_(n,t,e){const{length:i,chest:r,hem:s=r,shoulder:a,sleeve:o,cuff:c,hood:l,pocket:u,band:h,neck:f,waist:p,rise:g,inseam:_}=t.dims,m=Zt("Panel","净片"),d=t.kind==="tee";if(t.kind==="pants"){const x=(S,C,y)=>["level",e.coords[S][0],e.coords[C][0],y,[S,C],e.coords[S][1]],M=e.id==="pantFront";switch(n){case"hip":return x(9,2,Zt("¼ hip","¼ 臀围"));case"thigh":return x(8,3,M?Zt("Front thigh","前片横裆"):Zt("Back thigh","后片横裆"));case"knee":return x(7,4,M?Zt("Front knee","前片膝宽"):Zt("Back knee","后片膝宽"));case"opening":return x(6,5,M?Zt("Front hem","前裤脚宽"):Zt("Back hem","后裤脚宽"));case"rise":return["seam",0,g-h,Zt("Front rise excl. band","净前浪不含腰头"),[1,2,3],e.centerSeam];case"inseam":return["seam",0,_,Zt("Inseam","内长"),[3,4,5],e.inner];case"waist":return["below",0,p,Zt("Relaxed","松量"),[0,1]];case"band":return["left",0,2*h,Zt("2× band","双倍腰头高"),[0,3]]}return}switch(n){case"length":return["left",0,d?i:i-h,m,[0,2,5,6]];case"neck":return["above",-f/2,f/2,Zt("Neck","领宽"),[0,2]];case"shoulder":return["above",-a/2,a/2,Zt("Shoulder","肩宽"),[3,8]];case"chest":return["above",-r/4,r/4,Zt("½ chest","半胸围"),[4,7]];case"hem":return["below",-s/4,s/4,Zt("½ hem","半下摆围"),[5,6]];case"sleeve":return["left",0,d?o:o-h,m,[0,2,3]];case"hood":return["left",0,l,Zt("Height","帽高"),[0,1]];case"pocket":return["below",0,u,"",[3,4]];case"cuff":return d?["below",e.coords[3][0],e.coords[2][0],Zt("2× cuff","双倍口宽"),[2,3]]:["below",0,2*c,Zt("2× cuff","双倍口宽"),[0,1,2,3]];case"band":return["left",0,2*h,Zt("2× rib","双倍罗纹高"),[0,3]]}}function I_(n,t,e,i,r){const[s,a,o,c]=r,l=t.box;if(s==="seam"){const S=r[5];n.save(),n.lineWidth=2.8*i,n.strokeStyle=Fr,n.beginPath(),S.forEach(([R,T],E)=>E?n.lineTo(R*e,T*e):n.moveTo(R*e,T*e)),n.stroke();const C=(S.at(-1)[1]+S[0][1])*.5;n.translate(l.r*e+11*i,Math.max(80*i,C*e)),n.rotate(-Math.PI/2),n.font=wo(11*i,600),n.textAlign="center",n.textBaseline="middle",n.fillStyle=Fr,n.strokeStyle="#fff",n.lineWidth=3*i;const y=c+" "+rl(o-a)+" "+sl();n.strokeText(y,0,0),n.fillText(y,0,0),n.restore();return}const u=s!=="left",h=s==="below"?1:-1,f=u?(a+o)*e/2:l.l*e-12*i,p=s==="level"?r[5]*e:u?(s==="above"?l.t:l.b)*e+h*12*i:(a+o)*e/2,g=(o-a)*e/2;n.save(),n.translate(f,p),u||n.rotate(-Math.PI/2),n.strokeStyle=n.fillStyle=Fr,n.lineWidth=.95*i,n.font=wo(12*i,600),n.textAlign="center",n.textBaseline="middle";const _=(c?c+" ":"")+rl(o-a)+" "+sl(),m=n.measureText(_).width/2+4*i,d=m<g-6*i;n.beginPath();for(const S of[-1,1])n.moveTo(S*g,-h*8*i),n.lineTo(S*g,h*3*i),g>5*i&&(n.moveTo(S*(g-4*i),-2*i),n.lineTo(S*g,0),n.lineTo(S*(g-4*i),2*i)),n.moveTo(S*g,0),n.lineTo(S*(d?m:0),0);n.stroke();let x=0,M=d?0:h*8*i;!d&&!u&&Uc(t.id)&&(n.rotate(Math.PI/2),x=(l.l+l.r)*.5*e-f,M=l.t*e-p-10*i),n.strokeStyle="#fff",n.lineWidth=3*i,n.strokeText(_,x,M),n.fillText(_,x,M),n.restore()}function N_(n,t,e,i,r,s){var M;n.save(),n.translate(t.xy[0]*e,t.xy[1]*e),n.lineJoin="round",n.lineCap="round";const a=(S,C=!1)=>{n.beginPath(),S.forEach(([y,R],T)=>T?n.lineTo(y*e,R*e):n.moveTo(y*e,R*e)),C&&n.closePath()},o=r?Fr:ya;if(n.strokeStyle=o,n.fillStyle=r?"#fff2e9":"#fff",n.lineWidth=(r?1.75:1.1)*i,a(t.cut,!0),n.fill(),n.stroke(),t.seam&&(n.lineWidth=.82*i,n.setLineDash([3*i,2.7*i]),a(t.outline,!0),n.stroke(),n.setLineDash([])),(M=t.guides)!=null&&M.length){n.save(),n.globalAlpha=.5,n.strokeStyle=o,n.setLineDash([4*i,4*i]);for(const S of t.guides)a(S),n.stroke();n.restore()}n.lineWidth=1.22*i;for(const S of t.marks)a(S),n.stroke();const[c,l]=t.center.map(S=>S*e),u=D_(t.id),h=!Uc(t.id),[f,p]=t.grain.map(S=>S.map(C=>C*e)),g=Math.min(13.5*i,Math.max(9.5*i,(t.box.h-2*t.seam)*e*.65));n.font=wo(g,550);const _=t.labelWidth??t.box.w-2*t.seam,m=g*Math.min(1,_*e*.85/n.measureText(u).width);n.font=wo(m,550),n.textAlign="center",n.textBaseline="middle",n.fillStyle=ya;const d=h?m*.5+7*i:n.measureText(u).width/2+7*i;if((h?Math.min(l-f[1],p[1]-l):Math.min(c-f[0],p[0]-c))>d+7*i){n.lineWidth=.9*i,n.strokeStyle=ya,n.beginPath();for(const[S,[C,y]]of[f,p].entries()){const R=S?-1:1;n.moveTo(h?c:c-R*d,h?l-R*d:l),n.lineTo(C,y);for(const T of[-1,1])n.moveTo(C,y),n.lineTo(C+(h?T*2:R*4)*i,y+(h?R*4:T*2)*i)}n.stroke()}if(Uc(t.id)&&(n.lineWidth=3*i,n.strokeStyle=r?"#fff2e9":"#fff",n.strokeText(u,c,l)),n.fillText(u,c,l),r){n.lineWidth=1.45*i,n.fillStyle="#fff",n.strokeStyle=Fr;for(const[S,[C,y]]of t.coords.entries())n.fillStyle=s!=null&&s[4].includes(S)?Fr:"#fff",n.beginPath(),n.arc(C*e,y*e,2.55*i,0,Math.PI*2),n.fill(),n.stroke();s&&I_(n,t,e,i,s)}n.restore()}function F_(n,t,e){let i=!1;for(let r=0,s=n.length-1;r<n.length;s=r++){const a=n[r],o=n[s];a[1]>e!=o[1]>e&&t<(o[0]-a[0])*(e-a[1])/(o[1]-a[1])+a[0]&&(i=!i)}return i}function lv(n,t,e="none",i=1,r=!0,s=!0,a={},o){const c=n.getContext("2d"),l=n.width,u=n.height;if(!l||!u||!c)return null;const{pieces:h,width:f,height:p}=Jc(t),g=Math.min(l/450,u/510),_=30*g;i=Ri(Number(i)||1,.25,10);const m=Math.min((l-2*_)/f,(u-2*_)/p)*i,d=Math.max(l*.2,(m*f+2*_-l)/2),x=Math.max(u*.2,(m*p+2*_-u)/2),M={x:Ri(a.x||0,-d,d),y:Ri(a.y||0,-x,x)},S=(l-f*m)/2+M.x,C=(u-p*m)/2+M.y;c.save(),c.setTransform(1,0,0,1,0,0),c.fillStyle="#fff",c.fillRect(0,0,l,u),s&&L_(c,l,u,S,C,m,g),c.translate(S,C);const y=Object.values(h),R=["front","back"].includes(e)?e:"front",T=e==="pantBack"?"pantBack":"pantFront",E=t.kind==="pants"?{waist:"elastic",hip:T,thigh:T,knee:T,opening:T,rise:"pantFront",inseam:T,band:"waistband"}:{length:R,shoulder:R,chest:R,hem:R,sleeve:"sleeve",hood:"hood",neck:R,pocket:"pocket",cuff:t.kind==="tee"?"sleeve":"cuff",band:t.kind==="tee"?"neckband":"hem"},v=h[E[o]];for(const L of y){const A=e===L.key||L===v,D=v?L===v?o:null:_u[L.id],U=r&&A&&D?U_(D,t,L):null;N_(c,L,m,g*Ri(i,.55,1.22),A,U)}c.restore();const b=(L,A)=>y.find(D=>F_(D.cut,(L-S)/m-D.xy[0],(A-C)/m-D.xy[1]));function P(L,A){const D=b(L,A);if(!D)return;const U=(L-S)/m-D.xy[0],z=(A-C)/m-D.xy[1];if(D===h.pantFront||D===h.pantBack){const[,,,I,W,G]=D.coords;if(z>G[1]-7)return"opening";if(Math.abs(z-W[1])<6)return"knee";if(Math.abs(z-I[1])<3)return"thigh";if(Math.abs(z-D.coords[2][1])<3)return"hip";if(z<I[1]&&U>D.coords[2][0]-5&&D===h.pantFront)return"rise";if(z>I[1]+5&&U>D.center[0])return"inseam";if(z<5)return"waist"}if(D===h.neckband&&t.kind==="tee")return"band";if(D===h.sleeve&&t.kind==="tee"&&z>=t.dims.sleeve-4)return"cuff";if(D===h.front||D===h.back){const I=Math.abs(U);if(t.dims.neck&&I<t.dims.neck/2+1&&z<D.coords[1][1]+4)return"neck";const[W,G,j]=D.coords.slice(3,6);if(z<=W[1]+6&&I>=W[0]*.45)return"shoulder";if(z>=j[1]-Math.min(6,(j[1]-G[1])*.45))return"hem";if(Math.abs(z-G[1])<=6&&I>=G[0]*.5)return"chest"}return _u[D.id]}return{shift:M,pick:(L,A)=>{var D;return(D=b(L,A))==null?void 0:D.key},field:P}}const{abs:O_,min:Qc,max:If,sqrt:B_,sin:z_,PI:k_}=Math,un=(n,t,e)=>n+(t-n)*e,Ro=n=>Qc(1,If(0,n)),Nf=n=>n-.023*z_(2*k_*n);function ps(n,t){let e=1;for(;e<n.length-1&&n[e][1]<t;)e++;const i=n[e-1],r=n[e];return un(i[0],r[0],Ro((t-i[1])/(r[1]-i[1]||1)))}function Mu({pts:n,length:t},e){let i=e*t;for(let r=1;r<n.length;r++){const s=n[r-1],a=n[r],o=Math.hypot(a[0]-s[0],a[1]-s[1]);if(i<=o&&o>0)return[un(s[0],a[0],i/o),un(s[1],a[1],i/o)];i-=o}return n.at(-1)}function H_(n,t,e,i){const r=t.torso.length-4;for(const[o,c]of[[e.front,36],[e.back,12]]){const l=o.coords[4][1],u=o.coords[5][1],h=i?2:0,f=n();for(let p=10;p<=(i?r+3:r);p++){const g=p<=r?un(l,u-h,(p-10)/(r-10)):u-h+h*(p-r)/3,_=ps(o.edges[4].pts,g);for(let m=0;m<=24;m++){const d=Nf(m/24);f(t.torso[p][(c+m)%48],m,_*(2*d-1),g,m===0||m===24,p===r,Ro((p-10)/3))}}}i||Ea(n,t.torso,r,36,e.hem),t.collar.length&&Ea(n,t.collar.slice().reverse(),0,24,e.neckband);const{edges:s,coords:a}=e.sleeve;for(const o of t.sleeves){const c=n(),l=o.length-(i?3:4),u=i?2:0;for(let h=0;h<=32;h++){const[f,p]=h<16?Mu(s[4],h/16):Mu(s[0],(h-16)/16),g=un(a[3][0],a[2][0],h/32),_=a[2][1];for(let m=0;m<=(i?l+2:l);m++){const d=Qc(1,m/l),x=un(p,_-u,d)+u*If(0,m-l)/2;c(o[m][(h+21)%32],h,un(f,g,d),x,h===0||h===32,m===l||m===0,.47*Ro((m-1)/4))}}i||Ea(n,o,l,21,e.cuff)}}function Ea(n,t,e,i,r){const s=t[0].length,a=n(!0);for(let o=e;o<t.length;o++){const c=.5*r.coords[2][1]*(o-e)/(t.length-1-e);for(let l=0;l<=s;l++)a(t[o][(i+l)%s],l,c,r.coords[1][0]*l/s,l===0||l===s,o===e,.55)}}function V_(n,t,e){const i=n(!0);for(let r=0;r<=3;r++)for(let s=0;s<=48;s++)i(t.seat[r][(s+12)%48],s,e.waistband.coords[2][1]*r/6,e.elastic.coords[1][0]*s/48,s%24===0,r===3,.55);for(const[r,s]of t.legs.entries())for(const[a,o]of[[e.pantFront,-1],[e.pantBack,1]]){const c=a.coords,l=n(),u=n();for(let f=3;f<=10;f++){const p=(f-3)/7,g=un(c[0][1],c[9][1],p),_=un(c[1][1],c[2][1],p),m=ps(a.outer,g),d=ps(a.centerSeam,_);for(let x=0;x<=12;x++){const M=2*Nf(x/24),S=(12+o*x)*(r?1:-1);l(t.seat[f][(48+S)%48],x,un(m,d,M),un(g,_,M),x===0||x===12,f===3,.72)}}const h=s.length-1;for(let f=0;f<=h;f++){const p=f<=13?un(c[3][1],c[4][1],f/13):un(c[4][1],c[5][1],(f-13)/(h-13)),g=ps(a.outer,p),_=ps(a.inner,p);for(let m=0;m<=18;m++)u(s[f][(12+o*m+36)%36],m,un(g,_,m/18),p,m===0||m===18,f===h-1,Ro(f/5))}}}function G_(n,t){if(!t.dims||!n.torso||!n.kind||n.kind!==t.kind)return null;const{pieces:e}=Jc({kind:t.kind,dims:t.dims,seam:0}),i=Ao(t),r=new Array(n.rest.length/3);function s(a=!1){function o(c,l,u,h,f,p,g){r[c]={piece:o,column:l,u,v:h,side:f,band:p,weight:g,folded:a,next:r[c]}}return o}return t.kind==="pants"?V_(s,n,e):H_(s,n,e,t.kind==="tee"),function(o,c,l){for(let u=r[o];u;u=u.next)for(let h=r[c];h;h=h.next){if(u.piece!==h.piece||O_(u.column-h.column)>2)continue;const f=u.u-h.u,p=u.v-h.v,g=f*f+p*p;if(g>1e-10&&Number.isFinite(g))return l.length=B_(g),l.warp=p*p/g,l.weight=Qc(u.weight,h.weight),l.seam=u.side&&h.side&&u.column===h.column||u.band&&h.band&&u.column!==h.column,l.folded=u.folded,l.terry=i&&!u.folded&&!l.seam,!0}return!1}}const W_=[1.43,1.57,1.38,1.48,1.73,1.82,1.32],X_=[1.14,1.18,1.12,1.18,1.26,1,1.24];function q_(n,t,e,i,r){const s=4*n.warp*(1-n.warp),a=Rs(i),c=(t==="bend"?X_[a]*r:t==="stretch"&&n.terry?p_:W_[a])**(.5-n.warp);n.compliance=(t==="shear"?c*(.81+.34*s):c)*(n.seam?.72:1)*(n.folded?.85:1);const l=(n.length>e?.009:.038)*(t==="bend"?.63:1);return e*(1+n.weight*l*Math.tanh(.37*(n.length/e-1)/l))}function Y_(n,t){const e=Uint32Array.from({length:t},(g,_)=>_),i=Math.max(0,2*t-1),r=new Float64Array(6*i),s=new Int32Array(i),a=new Int32Array(i),o=new Int32Array(i);let c=0;const l=(g,_)=>n[g*6+_]+n[g*6+_+3];function u(g,_,m,d){let x=g,M=_-1;for(;x<M;){const S=l(e[x+M>>>1],d);let C=x,y=M;for(;C<=y;){for(;l(e[C],d)<S;)C++;for(;l(e[y],d)>S;)y--;if(C<=y){const R=e[C];e[C++]=e[y],e[y--]=R}}if(m<=y)M=y;else if(m>=C)x=C;else break}}function h(g,_){const m=c++;if(_-g===1)o[m]=a[m]=e[g];else{a[m]=-1;let d=0,x=-1;for(let S=0;S<3;S++){let C=1/0,y=-1/0;for(let R=g;R<_;R++){const T=l(e[R],S);C=Math.min(C,T),y=Math.max(y,T)}y-C>x&&(d=S,x=y-C)}const M=g+_>>>1;u(g,_,M,d),h(g,M),h(M,_),o[m]=Math.min(o[m+1],o[s[m+1]])}s[m]=c}function f(){!c&&t&&h(0,t);for(let g=c-1;g>=0;g--){const _=g*6,m=a[g];if(m>=0)for(let d=0;d<6;d++)r[_+d]=n[m*6+d];else{const d=_+6,x=s[g+1]*6;for(let M=0;M<3;M++)r[_+M]=Math.min(r[d+M],r[x+M]),r[_+3+M]=Math.max(r[d+3+M],r[x+3+M])}}}function p(g,_,m,d,x=t,M=0){const S=g[_],C=g[_+1],y=g[_+2],R=g[_+3]+M,T=g[_+4]+M,E=g[_+5]+M;for(let v=0;v<c;){const b=6*v;if(o[v]>=x||r[b]>R||r[b+1]>T||r[b+2]>E||r[b+3]+M<S||r[b+4]+M<C||r[b+5]+M<y){v=s[v];continue}const P=a[v++];if(P>=0&&d(m,P)===!1)return!1}return!0}return{refit:f,visit:p}}const{abs:Yt,min:Dr,max:Qn,sqrt:$_}=Math;function yi(n,t,e,i,r,s=!1){const a=3*e,o=3*i,c=3*r,l=t[a]-t[o],u=t[a+1]-t[o+1],h=t[a+2]-t[o+2],f=t[c]-t[o],p=t[c+1]-t[o+1],g=t[c+2]-t[o+2],_=n[a]-n[o]-l,m=n[a+1]-n[o+1]-u,d=n[a+2]-n[o+2]-h,x=n[c]-n[o]-f,M=n[c+1]-n[o+1]-p,S=n[c+2]-n[o+2]-g,C=u*g-h*p,y=h*f-l*g,R=l*p-u*f,T=m*g-d*p+u*S-h*M,E=d*f-_*g+h*x-l*S,v=_*p-m*f+l*M-u*x,b=m*S-d*M,P=d*x-_*S,L=_*M-m*x,A=Qn(Yt(C),Yt(T),Yt(b)),D=Qn(Yt(y),Yt(E),Yt(P)),U=Qn(Yt(R),Yt(v),Yt(L)),z=Qn(A,D,U);function I(H){if(!(H>0&&H<=1.000000001))return 2;const Z=l+_*H,Y=u+m*H,q=h+d*H,at=f+x*H,lt=p+M*H,B=g+S*H,Rt=at*at+lt*lt+B*B,Tt=128*Number.EPSILON*Qn(1,Yt(t[a]),Yt(t[a+1]),Yt(t[a+2]),Yt(l),Yt(u),Yt(h),Yt(f),Yt(p),Yt(g),H*Yt(_),H*Yt(m),H*Yt(d),H*Yt(x),H*Yt(M),H*Yt(S));if(Rt<=Tt*Tt)return s||Z*Z+Y*Y+q*q<=Tt*Tt?Dr(1,H):2;const Ct=(Z*at+Y*lt+q*B)/Rt;return!s&&(Ct<-1e-8||Ct>1.00000001)?2:(Z-Ct*at)**2+(Y-Ct*lt)**2+(q-Ct*B)**2<=(Tt*(1+Yt(Ct)))**2?Dr(1,H):2}const W=Qn(Yt(l),Yt(u),Yt(h),Yt(f),Yt(p),Yt(g),Yt(_),Yt(m),Yt(d),Yt(x),Yt(M),Yt(S)),G=64*Number.EPSILON*W*Qn(W,Yt(t[a]),Yt(t[a+1]),Yt(t[a+2]),Yt(n[a]),Yt(n[a+1]),Yt(n[a+2]));if(z===0||!s&&z<=G){let H=function(Y,q,at,lt,B,Rt){const Tt=lt*lt+B*B+Rt*Rt;return Tt?I(-(Y*lt+q*B+at*Rt)/Tt):2};if(s)return 2;const Z=Dr(H(l,u,h,_,m,d),H(l-f,u-p,h-g,_-x,m-M,d-S));if(z===0||Z<=1)return Z}const j=z===A?b:z===D?P:L,st=z===A?T:z===D?E:v,ft=z===A?C:z===D?y:R;if(Yt(ft)>Yt(j)+Yt(st)+z*1e-10)return 2;if(Yt(j)<1e-13*z)return Yt(st)<1e-13*z?2:I(-ft/st);const V=st*st-4*j*ft,$=Yt(V)<=Qn(1e-13*z,8*G)*z;if(V<0&&!$)return 2;const rt=-.5*(st+(st<0?-1:1)*$_(Qn(0,V))),k=Dr(I(rt/j),I(ft/rt));return $&&k>1?I(-st/(2*j)):k}function Su(n,t,e,i,r,s,a){return a?Dr(yi(n,t,e,r,s),yi(n,t,i,r,s),yi(n,t,r,e,i),yi(n,t,s,e,i)):Dr(yi(n,t,e,i,r),yi(n,t,e,r,s),yi(n,t,e,s,i))}const{abs:Vt,min:as,max:Nn,sqrt:cs}=Math;function Si(n,t,e,i,r,s,a,o,c){return n*(r*c-s*o)-t*(i*c-s*a)+e*(i*o-r*a)}function yu(n,t,e,i,r,s,a,o,c,l,u,h,f,p){let g,_;if(Vt(l)>=Vt(u)&&Vt(l)>=Vt(h)){if(l===0)return!1;g=(t*c-e*o)/l,_=(r*e-s*t)/l}else Vt(u)>=Vt(h)?(g=(e*a-n*c)/u,_=(s*n-i*e)/u):(g=(n*o-t*a)/h,_=(i*t-r*n)/h);if(!(_>=-1e-7&&_<=1.0000001))return!1;if(f){if(!(g<=1e-7&&g>=-1.0000001))return!1;p[0]=1+g,p[1]=-g,p[2]=_-1,p[3]=-_}else{if(!(g>=-1e-7&&g+_<=1.0000001))return!1;p[0]=1,p[1]=g+_-1,p[2]=-g,p[3]=-_}return!0}function K_(n){const t=new Int32Array(4),e=new Float64Array(4),i=new Float64Array(4);function r(a,o,c,l,u,h,f,p,g,_,m){t[0]=c,t[1]=l,t[2]=u,t[3]=h;const d=m/cs(p*p+g*g+_*_);p*=d,g*=d,_*=d;let x=0,M=0;for(let C=0;C<4;C++){const y=t[C],R=3*y,T=e[C];x+=T*T*o[y],M+=T*(a[R]*p+a[R+1]*g+a[R+2]*_)}if(x<1e-10||M>=f)return!1;let S=0;for(let C=0;C<4;C++)S=Nn(S,Vt(e[C])*o[t[C]]);S>4*x&&(x=S/4);for(let C=0;C<4;C++){const y=t[C],R=3*y,T=o[y]*e[C]*(f-M)/x;a[R]+=p*T,a[R+1]+=g*T,a[R+2]+=_*T}return!0}function s(a,o,c,l,u,h,f,p,g,_=!1){s.initial=!1;const m=3*l,d=3*u,x=3*h,M=3*f,S=p?x:d,C=p?d:x,y=p?m:d,R=o[m]-o[S],T=o[m+1]-o[S+1],E=o[m+2]-o[S+2],v=o[C]-o[y],b=o[C+1]-o[y+1],P=o[C+2]-o[y+2],L=o[M]-o[S],A=o[M+1]-o[S+1],D=o[M+2]-o[S+2],U=a[m]-a[S]-R,z=a[m+1]-a[S+1]-T,I=a[m+2]-a[S+2]-E,W=a[C]-a[y]-v,G=a[C+1]-a[y+1]-b,j=a[C+2]-a[y+2]-P,st=a[M]-a[S]-L,ft=a[M+1]-a[S+1]-A,V=a[M+2]-a[S+2]-D,$=Si(R,T,E,v,b,P,L,A,D),rt=Si(U,z,I,v,b,P,L,A,D)+Si(R,T,E,W,G,j,L,A,D)+Si(R,T,E,v,b,P,st,ft,V),k=Si(U,z,I,W,G,j,L,A,D)+Si(U,z,I,v,b,P,st,ft,V)+Si(R,T,E,W,G,j,st,ft,V),H=Si(U,z,I,W,G,j,st,ft,V),Z=Nn(Vt(R),Vt(T),Vt(E),Vt(v),Vt(b),Vt(P),Vt(L),Vt(A),Vt(D),Vt(U),Vt(z),Vt(I),Vt(W),Vt(G),Vt(j),Vt(st),Vt(ft),Vt(V),1e-8),Y=Nn(Z,Vt(o[m]),Vt(o[m+1]),Vt(o[m+2]),Vt(a[m]),Vt(a[m+1]),Vt(a[m+2])),q=Nn(1e-17,96*Number.EPSILON*Y*Z*Z);if(Vt($)>Vt(rt)+Vt(k)+Vt(H)+q)return!1;if((_||n)&&Vt($)<=q){const _t=b*D-P*A,yt=P*L-v*D,Mt=v*A-b*L;if(Vt($)<=Nn(Vt(_t),Vt(yt),Vt(Mt))*32*Number.EPSILON*Y&&(s.initial=yu(R,T,E,v,b,P,L,A,D,_t,yt,Mt,p,e)),s.initial&&n){const N=n(o,l,u,h,f,_t,yt,Mt,p),w=Vt(rt)>q?rt:Vt(k)>q?k:H;if(N*w<0){if(_)return 0;if(r(a,c,l,u,h,f,g,_t,yt,Mt,N))return!0}}}let at=2;if(Nn(Vt($),Vt(rt),Vt(k),Vt(H))<=q&&(at=Su(a,o,l,u,h,f,p),!($||rt||k||H)&&at>1))return!1;let lt=1;i[0]=0;const B=k*k-3*H*rt;if(H===0){if(k!==0){const _t=-rt/(2*k);_t>0&&_t<1&&(i[lt++]=_t)}}else if(B>0){const _t=-k-(k<0?-1:1)*cs(B),yt=_t/(3*H),Mt=rt/_t;as(yt,Mt)>0&&as(yt,Mt)<1&&(i[lt++]=as(yt,Mt)),Nn(yt,Mt)>0&&Nn(yt,Mt)<1&&(i[lt++]=Nn(yt,Mt))}i[lt++]=1;let Rt=$;for(let _t=1;_t<lt;_t++){let yt=i[_t-1],Mt=i[_t];const N=Rt;if(Rt=((H*Mt+k)*Mt+rt)*Mt+$,Vt(Rt)<=16*Number.EPSILON*(((Vt(H)*Mt+Vt(k))*Mt+Vt(rt))*Mt+Vt($))&&(Rt=0),N===0)continue;const w=N>0&&Rt>0||N<0&&Rt<0;if(w&&(_t===lt-1||Vt(Rt)>q||Nn(Vt($),Vt(rt),Vt(k),Vt(H))<=q))continue;let K=N,X=w?0:Rt;for(let O=0;X!==0&&O<(_?36:25);O++){const Q=(yt+Mt)*.5,nt=((H*Q+k)*Q+rt)*Q+$;if(nt===0){yt=Mt=Q;break}nt>0==N>0?(yt=Q,K=nt):(Mt=Q,X=nt)}const ot=yt+(Mt-yt)*(K/(K-X));if(!(ot>0&&ot<=1))continue;if(ot>=at)break;const J=R+ot*U,ut=T+ot*z,ct=E+ot*I,xt=v+ot*W,gt=b+ot*G,it=P+ot*j,vt=L+ot*st,St=A+ot*ft,Et=D+ot*V;let bt=gt*Et-it*St,wt=it*vt-xt*Et,Lt=xt*St-gt*vt;const It=bt*bt+wt*wt+Lt*Lt;if(!It){p&&(at=as(at,Su(a,o,l,u,h,f,!0)));continue}if(!(w&&Vt(J*bt+ut*wt+ct*Lt)>as(1e-8,32*Number.EPSILON*Y)*cs(It))&&yu(J,ut,ct,xt,gt,it,vt,St,Et,bt,wt,Lt,p,e)&&!(p&&It<1e-18*(xt*xt+gt*gt+it*it)*(vt*vt+St*St+Et*Et)&&Nn(Vt(ut*it-ct*gt),Vt(ct*xt-J*it),Vt(J*gt-ut*xt))>1.000001*cs(It)+128*Number.EPSILON*Y*cs(xt*xt+gt*gt+it*it))){if(_)return ot;if(r(a,c,l,u,h,f,g,bt,wt,Lt,N<0?-1:1))return!0}}if(at>1)return!1;if(_)return at;const Tt=at*.975;let Ct=!1;for(const _t of[l,u,h,f])if(c[_t])for(let yt=3*_t;yt<3*_t+3;yt++)a[yt]!==o[yt]&&(Ct=!0),a[yt]=o[yt]+(a[yt]-o[yt])*Tt;return Ct}return s}const{min:Ff,max:Eu,abs:ba}=Math;function Z_(n,t){const e=new Int32Array(t).fill(-1),i=new Int32Array(n.length);for(let r=0;r<n.length;r++){const s=n[r];i[r]=e[s],e[s]=r}return function(s,a,o,c,l,u,h,f,p){let g=0,_=0;const m=1e-9*Eu(ba(u),ba(h),ba(f));for(let d=0;d<=+p;d++){const x=d?c:a,M=d?l:o,S=3*x;for(let C=e[x];C!==-1;C=i[C]){const y=C%3,R=n[C+(y===2?-2:1)],T=n[C+(y===0?2:-1)];if(!(p&&R!==M&&T!==M))for(let E=0;E<(p?1:2);E++){const v=3*(E||p&&R===M?T:R),b=((s[v]-s[S])*u+(s[v+1]-s[S+1])*h+(s[v+2]-s[S+2])*f)*(d?-1:1);g=Ff(g,b),_=Eu(_,b)}}}return+(_>m)-+(g<-m)}}function j_(n,t,e,i,r){const s=3*e,a=3*i,o=3*r,c=t[a]-t[s],l=t[a+1]-t[s+1],u=t[a+2]-t[s+2],h=t[o]-t[s],f=t[o+1]-t[s+1],p=t[o+2]-t[s+2],g=l*p-u*f,_=u*h-c*p,m=c*f-l*h,d=n[a]-n[s],x=n[a+1]-n[s+1],M=n[a+2]-n[s+2],S=n[o]-n[s],C=n[o+1]-n[s+1],y=n[o+2]-n[s+2],R=g*(l*y-u*C+x*p-M*f)+_*(u*S-c*y+M*h-d*p)+m*(c*C-l*S+d*f-x*h),T=g*(x*y-M*C)+_*(M*S-d*y)+m*(d*C-x*S);return R>0&&T>0?2:yi(n,t,e,i,r,!0)}function J_(n){const t=n.length,e=new Int32Array(t),i=new Float64Array(t),r=new Float64Array(4*t);function s(u){for(;e[u]!==u;)e[u]=e[e[u]],u=e[u];return u}function a(){e.fill(-1)}function o(u){return e[u]<0&&(e[u]=u,i[u]=1),s(u)}function c(u,h,f,p,g){const _=o(u),m=o(h),d=o(f),x=o(p);e[m]=e[d]=e[x]=_,i[_]=Ff(g,i[_],i[m],i[d],i[x])}function l(u,h,f){r.fill(0);for(let p=0;p<t;p++)if(e[p]>=0){const g=s(p)*4,_=3*p;if(n[p]){if(r[g+3]>=0){const m=1/n[p];for(let d=0;d<3;d++)r[g+d]+=(u[_+d]-h[_+d])*m;r[g+3]+=m}}else{for(let m=0;m<3;m++)r[g+m]=u[_+m]-h[_+m];r[g+3]=-1}}for(let p=0;p<t;p++)if(e[p]>=0&&n[p]){const g=s(p),_=4*g,m=3*p,d=f>=5?0:i[g]*.93,x=r[_+3]<0?1:f>=7?0:1/r[_+3];for(let M=0;M<3;M++){const S=u[m+M]-h[m+M];u[m+M]=h[m+M]+d*S+(1-d)*r[_+M]*x}}}return{clear:a,limit:c,apply:l}}const{min:nn,max:Ae,sqrt:Ta,abs:ao}=Math;function Ic(n,t){if(n[2]!=="seam")return!1;const e=3*n[0],i=3*n[1];return(n[3]??(t?Math.hypot(t[e]-t[i],t[e+1]-t[i+1],t[e+2]-t[i+2]):1/0))<1e-5}function Q_(n,t){var e,i,r;if(((e=n.tri)==null?void 0:e.length)!==((i=t.tri)==null?void 0:i.length))return!1;if(!((r=n.tri)!=null&&r.length))return!0;if(n.tri!==t.tri){for(let s=0;s<n.tri.length;s++)if(n.tri[s]!==t.tri[s])return!1}if(n.links.length!==t.links.length)return!1;for(let s=0;s<n.links.length;s++){const a=n.links[s],o=t.links[s];if(!(a[2]!=="seam"&&o[2]!=="seam")&&(Ic(a,n.rest)!==Ic(o,t.rest)||a[0]!==o[0]||a[1]!==o[1]))return!1}return!0}function t1(n,t){const e=n.tri;if(e.length%3)throw new RangeError("Incomplete triangle");const i=[],r=[],s=[],a=new Set,o=Int32Array.from({length:t},(h,f)=>f);function c(h){for(;o[h]!==h;)o[h]=o[o[h]],h=o[h];return h}for(const h of n.links)Ic(h,n.rest)&&(o[c(h[0])]=c(h[1]));for(let h=0;h<t;h++)o[h]=c(h);const l=new Uint8Array(t),u=[];for(let h=0;h<e.length;){const f=h;if(h+5<e.length){let _=0;for(let m=3;m<6;m++)_+=+(e[h+m]===e[h]||e[h+m]===e[h+1]||e[h+m]===e[h+2]);_===2&&(h+=3)}h+=3;const p=r.length,g=s.length;for(let _=f;_<h;_+=3)for(let m=0;m<3;m++){const d=e[_+m],x=e[_+(m+1)%3];if(!(Number.isInteger(d)&&d>=0&&d<t))throw new RangeError("Invalid triangle index");l[d]||(l[d]=1,r.push(d));const M=nn(d,x)*t+Ae(d,x);a.has(M)||(a.add(M),s.push(d,x)),i.push(d)}u.push(f,h,p,r.length,g,s.length)}for(let h=0;h<t;h++)l[h]||(u.push(e.length,e.length,r.length,r.length+1,s.length,s.length),r.push(h));return{faces:Int32Array.from(i),points:Int32Array.from(r),edges:Int32Array.from(s),tiles:Int32Array.from(u),group:o}}function co(n){let t=new Int32Array(n),e=0;return{clear(){e=0},add(i,r,s,a){if(e+4>t.length){const o=new Int32Array(t.length*2);o.set(t),t=o}t[e++]=i,t[e++]=r,t[e++]=s,t[e++]=a},get size(){return e},get ids(){return t}}}function e1(n,t){const{tiles:e,points:i,edges:r,faces:s,group:a}=t1(n,t),o=new Float64Array(6*t),c=new Float64Array(3*r.length),l=new Float64Array(2*s.length),u=new Float64Array(e.length),h=Y_(u,e.length/6),f=[co(4*t),co(16*t)],p=[co(2*t),co(8*t)],g=new Uint8Array(t),_=new Uint8Array(e.length/6),m=o.slice();let d,x,M=!1,S=!1,C=0;function y(E,v){for(let b=e[E+2];b<e[E+3];b++){const P=i[b],L=6*P,A=a[P],D=o[L]-C,U=o[L+1]-C,z=o[L+2]-C,I=o[L+3]+C,W=o[L+4]+C,G=o[L+5]+C;for(let j=e[v],st=e[v+1];j<st;j+=3){const ft=2*j;if(I<l[ft]||D>l[ft+3]||W<l[ft+1]||U>l[ft+4]||G<l[ft+2]||z>l[ft+5])continue;const V=s[j],$=s[j+1],rt=s[j+2];A===a[V]||A===a[$]||A===a[rt]||d.add(P,V,$,rt)}}}function R(E,v){if(M&&E<v&&_[v])return;const b=E*6,P=v*6;y(b,P),b!==P&&y(P,b);for(let L=e[b+4];L<e[b+5];L+=2){const A=r[L],D=r[L+1],U=3*L,z=a[A],I=a[D],W=c[U]-C,G=c[U+1]-C,j=c[U+2]-C,st=c[U+3]+C,ft=c[U+4]+C,V=c[U+5]+C;for(let $=e[P+4],rt=b===P?L:e[P+5];$<rt;$+=2){const k=3*$;if(c[k]>st||c[k+3]<W||c[k+1]>ft||c[k+4]<G||c[k+2]>V||c[k+5]<j)continue;const H=r[$],Z=r[$+1];z===a[H]||z===a[Z]||I===a[H]||I===a[Z]||x.add(A,D,H,Z)}}}function T(E,v,b){const P=(C-b)*.5;if(M){let A=0;for(;A<E.length;A++){const D=A+A-A%3,U=nn(E[A],v[A]),z=Ae(E[A],v[A]);if(U<o[D]-P||z>o[D+3]+P||!g[A/3|0]&&(U<m[D]-P||z>m[D+3]+P))break}if(A===E.length)return!1}if(M=!1,S){let A=0;for(let D=0;D<t;D++){const U=D*3,z=U*2;let I=0;for(;I<3&&!(Ae(E[U+I],v[U+I])>m[z+I+3]+P||nn(E[U+I],v[U+I])<m[z+I]-P);I++);if(g[D]=+(I<3),A+=g[D],A>.21*t)break}if(!A)return!1;M=A<=.21*t}S=!0,M||(C=b+.26);const L=M?p:f;d=L[0],x=L[1],d.clear(),x.clear();for(let A=0;A<E.length;A++){const D=A+A-A%3;o[D]=nn(E[A],v[A]),o[D+3]=Ae(E[A],v[A])}M||m.set(o);for(let A=0;A<s.length;A+=3){const D=6*s[A],U=6*s[A+1],z=6*s[A+2],I=2*A;for(let W=0;W<3;W++)l[I+W]=nn(o[D+W],o[U+W],o[z+W]),l[I+W+3]=Ae(o[D+W+3],o[U+W+3],o[z+W+3])}for(let A=0;A<r.length;A+=2){const D=6*r[A],U=6*r[A+1],z=3*A;for(let I=0;I<3;I++)c[z+I]=nn(o[D+I],o[U+I]),c[z+I+3]=Ae(o[D+3+I],o[U+3+I])}for(let A=0;A<e.length;A+=6){const D=e[A],U=e[A+1];if(M){let z=D===U?g[i[e[A+2]]]:0;for(let I=D;I<U;I++)z|=g[s[I]];_[A/6]=z}for(let z=0;z<3;z++){let I=1/0,W=-1/0;for(let G=D;G<U;G+=3){const j=2*G+z;I=nn(I,l[j]),W=Ae(W,l[j+3])}if(D===U){const G=6*i[e[A+2]]+z;I=o[G],W=o[G+3]}u[A+z]=I,u[A+3+z]=W}}h.refit();for(let A=0;A<e.length;A+=6)(!M||_[A/6])&&h.visit(u,A,A/6,R,M?_.length:A/6+1,C);return!0}return{update:T,base:f,extra:p,moved:g,get partial(){return M}}}function Of(){return{candidatePairs:0,faceContacts:0,edgeContacts:0,swept:0,refits:0,limited:0,rejected:0}}function bu(n,t){const e=e1(n,t.length),i=K_(Z_(n.tri,t.length)),r=Of(),s=[new Uint8Array(t.length),new Uint8Array(t.length)],a=J_(t);let o=s[0];function c(){r.candidatePairs=r.faceContacts=r.edgeContacts=r.swept=r.refits=r.limited=r.rejected=0}let l=0;function u(f,p,g,_,m,d,x,M,S,C){const y=m*3,R=d*3,T=x*3,E=M*3,v=S?y:T;let b=!0;for(let P=0;P<3;P++){const L=S?nn(f[y+P],f[R+P],p[y+P],p[R+P]):nn(f[y+P],p[y+P]),A=S?Ae(f[y+P],f[R+P],p[y+P],p[R+P]):Ae(f[y+P],p[y+P]),D=S?nn(f[T+P],f[E+P],p[T+P],p[E+P]):nn(f[R+P],f[T+P],f[E+P],p[R+P],p[T+P],p[E+P]),U=S?Ae(f[T+P],f[E+P],p[T+P],p[E+P]):Ae(f[R+P],f[T+P],f[E+P],p[R+P],p[T+P],p[E+P]);if(L>U+_||D>A+_)return;(L>U||D>A)&&(b=!1)}if(C){if(!b)return;const P=i(f,p,t,m,d,x,M,S,_,!0);if(P===!1||!(t[m]||t[d]||t[x]||t[M]))return;a.limit(m,d,x,M,P),l=Ae(l,_),r.limited++}else if(b&&i(f,p,t,m,d,x,M,S,_))r.swept++,l=Ae(l,_);else{const P=f[R]-f[v],L=f[R+1]-f[v+1],A=f[R+2]-f[v+2],D=f[E]-f[T],U=f[E+1]-f[T+1],z=f[E+2]-f[T+2],I=f[y]-f[T],W=f[y+1]-f[T+1],G=f[y+2]-f[T+2],j=P*P+L*L+A*A,st=D*D+U*U+z*z,ft=P*D+L*U+A*z,V=I*P+W*L+G*A,$=I*D+W*U+G*z,rt=j*st-ft*ft;let k,H,Z,Y;if(S){if(nn(j,st)<1e-12)return;let K=rt>1e-12?nn(1,Ae(0,(ft*$-st*V)/rt)):0;const X=nn(1,Ae(0,($+K*ft)/st));K=nn(1,Ae(0,(ft*X-V)/j)),k=1-K,H=K,Z=X-1,Y=-X}else if(rt<1e-12||(H=($*ft-st*V)/rt,Y=(V*ft-j*$)/rt,k=1,Z=-1-H-Y,Ae(H,Z,Y)>1e-6))return;let q=f[y]*k+f[R]*H+f[T]*Z+f[E]*Y,at=f[y+1]*k+f[R+1]*H+f[T+1]*Z+f[E+1]*Y,lt=f[y+2]*k+f[R+2]*H+f[T+2]*Z+f[E+2]*Y;const B=q*q+at*at+lt*lt;if(B>=_*_)return;const Rt=Ta(B);if(Rt<1e-8){q=p[y]*k+p[R]*H+p[T]*Z+p[E]*Y,at=p[y+1]*k+p[R+1]*H+p[T+1]*Z+p[E+1]*Y,lt=p[y+2]*k+p[R+2]*H+p[T+2]*Z+p[E+2]*Y;let K=Ta(q*q+at*at+lt*lt);if(K<1e-8&&(q=L*z-A*U,at=A*D-P*z,lt=P*U-L*D,K=Ta(q*q+at*at+lt*lt),K<1e-8))return;q/=K,at/=K,lt/=K}else q/=Rt,at/=Rt,lt/=Rt;const Tt=k*k*t[m]+H*H*t[d]+Z*Z*t[x]+Y*Y*t[M];if(Tt<1e-9)return;const Ct=Ae(Tt,.25*Ae(ao(k)*t[m],ao(H)*t[d],ao(Z)*t[x],ao(Y)*t[M])),_t=(_-Rt)/Ct,yt=_t*k*t[m],Mt=_t*H*t[d],N=_t*Z*t[x],w=_t*Y*t[M];f[y]+=q*yt,f[y+1]+=at*yt,f[y+2]+=lt*yt,f[R]+=q*Mt,f[R+1]+=at*Mt,f[R+2]+=lt*Mt,f[T]+=q*N,f[T+1]+=at*N,f[T+2]+=lt*N,f[E]+=q*w,f[E+1]+=at*w,f[E+2]+=lt*w,l=Ae(l,_-Rt)}o[m]=o[d]=o[x]=o[M]=1,g[m]=g[d]=g[x]=g[M]=1,S?r.edgeContacts++:r.faceContacts++}function h(f,p,g,_,m){let d=0;for(let x=0;x<18;x++){e.update(f,p,_)&&r.refits++;const{base:M,extra:S,moved:C,partial:y}=e;r.candidatePairs=(M[0].size+M[1].size+(y?S[0].size+S[1].size:0))/4;const R=x>=2?x:0,T=s[1-x%2];o=s[x%2],o.fill(0),a.clear(),l=0;for(let b=0;b<2;b++)for(let P=0;P<=+y;P++){const L=(P?S:M)[b],A=L.ids,D=L.size;for(let U=0;U<D;U+=4){const z=A[U],I=A[U+1],W=A[U+2],G=A[U+3];x&&!(T[z]|T[I]|T[W]|T[G])||y&&P!==(C[z]|C[I]|C[W]|C[G])||u(f,p,g,_,z,I,W,G,!!b,R)}}const E=n.tri;let v=!1;for(let b=0;b<E.length;b+=3){const P=E[b],L=E[b+1],A=E[b+2];if(x&&!(T[P]|T[L]|T[A]|o[P]|o[L]|o[A])||!(t[P]||t[L]||t[A]))continue;const D=j_(f,p,P,L,A);D>1||(a.limit(P,L,A,A,D),o[P]=o[L]=o[A]=1,g[P]=g[L]=g[A]=1,r.limited++,v=!0,l=Ae(l,_))}if(!l)return d;(R||v)&&a.apply(f,p,x),m&&m(o),d=Ae(d,l)}return r.rejected++,f.set(p),!1}return{solve:h,stats:r,reset:c}}const{min:bi,max:ji,sqrt:Rn,exp:Aa,imul:wa,floor:$i}=Math,_o=(n,t,e)=>bi(e,ji(t,n)),n1=981,Ra={stretch:0,shear:1,bend:2,seam:3},Bf=[[.036,.49,3.7,545,10,.27,.54],[.112,1.3,12.9,434,8.1,.18,.43],[.057,.69,6.1,471,12,.38,.64],[.083,1.02,8.7,402,9.2,.31,.55],[.165,1.49,15.6,368,8.5,.24,.32],[.195,1.63,12.5,337,10.6,.34,.52],[.041,.73,6.4,490,9.7,.3,.41]];function Tu(n,t){if(!Number.isInteger(t)||t<1||n.rest.length!==3*t||n.pins&&n.pins.length!==t||n.regions&&n.regions.length!==t)throw new RangeError("Cloth vertex layout changed. Rebuild the solver.");for(let e=0;e<3*t;e++)if(!Number.isFinite(n.rest[e]))throw new RangeError("Invalid fit coordinate")}function Au(n){return{start:new Uint32Array(n),end:new Uint32Array(n),compliance:new Float32Array(n),lambda:new Float32Array(n),current:new Float32Array(n),goal:new Float32Array(n)}}function Nc(n,t,e){const i=n[t]-n[e],r=n[t+1]-n[e+1],s=n[t+2]-n[e+2];return Rn(i*i+r*r+s*s)}function Ca(n,t,e,i,r){const{start:s,end:a,current:o,compliance:c,lambda:l}=e,u=r?-1:1,h=r?-1:s.length;for(let f=r?s.length-1:0;f!==h;f+=u){const p=s[f],g=a[f],_=n[g]-n[p],m=n[g+1]-n[p+1],d=n[g+2]-n[p+2],x=Rn(_*_+m*m+d*d);if(x<1e-7)continue;const M=t[p/3],S=t[g/3],C=c[f]*i,y=(x-o[f]-C*l[f])/(M+S+C);l[f]+=y;const R=M*y/x,T=S*y/x;n[p]+=R*_,n[p+1]+=R*m,n[p+2]+=R*d,n[g]-=T*_,n[g+1]-=T*m,n[g+2]-=T*d}}function i1(n){const t=1<<Math.ceil(Math.log2(ji(128,4*n))),e=t-1,i=new Int32Array(t),r=new Int32Array(n),s=(a,o,c)=>(wa(a,73856093)^wa(o,19349663)^wa(c,83492791))&e;return function(o,c,l,u,h){i.fill(-1);const f=.5/h,p=h*h;for(let g=0,_=0;g<n;g++,_+=3){const m=o[_],d=o[_+1],x=o[_+2],M=l[g],S=$i(m*f-.5),C=$i(d*f-.5),y=$i(x*f-.5);for(let T=0;T<8;T++){const E=s(S+(T&1),C+(T>>1&1),y+(T>>2));for(let v=i[E];v!==-1;v=r[v]){if(l[v]===M)continue;const b=3*v,P=c[g]+c[v];if(P<1e-7)continue;let L=o[b]-o[_],A=o[b+1]-o[_+1],D=o[b+2]-o[_+2];const U=L*L+A*A+D*D;if(U>=p)continue;const z=u[b]-u[_],I=u[b+1]-u[_+1],W=u[b+2]-u[_+2],G=z*z+I*I+W*W;if(G<=p*4)continue;let j=Rn(U);j<1e-5&&(L=z,A=I,D=W,j=Rn(G));const st=.86*(h-Rn(U))/(P*j),ft=c[g]*st,V=c[v]*st;o[_]-=ft*L,o[_+1]-=ft*A,o[_+2]-=ft*D,o[b]+=V*L,o[b+1]+=V*A,o[b+2]+=V*D}}const R=s($i(o[_]*f),$i(o[_+1]*f),$i(o[_+2]*f));r[g]=i[R],i[R]=g}}}function zf(n,t,e,i,r,s){const a=e.length/3,[o,c,l]=Bf[Rs(t.mat)],u=[o*r,c*r,l*r*s.compliance,.0018],h=G_(n,t),f={};for(let p=0;p<n.links.length;p++){const g=n.links[p],_=g[0],m=g[1],d=Ra[g[2]];if(!(_>=0&&_<a&&m>=0&&m<a&&Number.isInteger(_)&&Number.isInteger(m)&&Number.isInteger(d)))throw new RangeError("Invalid cloth link");const x=_*3,M=m*3;let S=g[3]??Nc(e,x,M);if(!Number.isFinite(S)||S<0)throw new RangeError("Invalid rest length");let C=u[d];if(h&&g[3]==null&&d!==Ra.seam&&S>1e-5&&h(_,m,f))S=q_(f,g[2],S,t.mat,s.grain),C*=f.compliance;else if(d===Ra.bend&&s.grain!==1&&S>1e-5){const y=bi(1,((e[x+1]-e[M+1])/S)**2);C*=s.grain**(.5-y)}i.goal[p]=S,i.compliance[p]=C}}const kf=n=>JSON.stringify([n.kind,n.mat,n.weight,n.dims]);function uv(n,t){const{links:e,rest:i}=n,r={links:e,rest:i,key:kf(t),goal:new Float32Array(e.length),compliance:new Float32Array(e.length)},s=_o(Number(t.weight)||360,125,600)/360,a=i instanceof Float32Array?i:new Float32Array(i);return zf(n,t,a,r,s,Yr(t)),r}function fv(n,t,e={}){var rt;const i=n.rest.length/3;Tu(n,i);const r=new Float32Array(n.rest),s=new Float32Array(3*i),a=new Float32Array(3*i),o=new Float32Array(3*i),c=r.slice(),l=r.slice(),u=new Float32Array(i),h=new Float32Array(i),f=new Int8Array(i),p=new Uint8Array(i),g=i1(i),_=r.slice(),m=Of();let d=(rt=n.tri)!=null&&rt.length?bu(n,u):null,x=Au(n.links.length),M=!1;const S=c.slice();let C=x.current.slice(),y=0,R=0,T=0,E=0,v=!1,b=-1,P=[],L=[0,0,0];function A(k,H){var yt,Mt;const Z=Bf[Rs(e.mat)],Y=_o(Number(e.weight)||360,125,600)/360,[,,,q,at,lt,B]=Z,Rt=Yr(e);T=B+.14*(Y-1)+Rt.skin,y=at/Rn(Y),R=lt,E=q/Rn(Y),l.set(k.rest),M=!1;for(let N=0;N<i;N++){const w=_o(((yt=k.pins)==null?void 0:yt[N])||0,0,1);u[N]=1-w,h[N]=3100*w/ji(1e-4,1-w),f[N]=((Mt=k.regions)==null?void 0:Mt[N])??0,f[N]!==f[0]&&(M=!0)}const Tt=x.start.length!==k.links.length;Tt&&(x=Au(k.links.length),C=x.current.slice());const Ct=k.fitMetric,_t=Ct&&Ct.rest===k.rest&&Ct.links===k.links&&Ct.key===kf(e);if(_t?(x.goal.set(Ct.goal),x.compliance.set(Ct.compliance)):zf(k,e,l,x,Y,Rt),H||!_t||Tt||n.links!==k.links)for(let N=0;N<k.links.length;N++){const w=k.links[N],K=3*w[0],X=3*w[1];H?x.current[N]=x.goal[N]:(Tt||x.start[N]!==K||x.end[N]!==X)&&(x.current[N]=Nc(c,K,X)),x.start[N]=K,x.end[N]=X}v=!H}function D(k,H=t,Z=e){var q;Tu(k,i);let Y=0;for(const at of["chest","waist","hip"]){const lt=(H==null?void 0:H[at])-(t==null?void 0:t[at]);Number.isFinite(lt)&&(Y=ji(Y,Math.abs(lt)))}if(t=H,e=Z,A(k,!1),Q_(n,k)||(d=(q=k.tri)!=null&&q.length?bu(k,u):null),n=k,Y>3){const at=bi(.65,3/Y);for(let lt=0;lt<r.length;lt++)r[lt]=l[lt]+(r[lt]-c[lt])*at,s[lt]*=at;c.set(l),x.current.set(x.goal),v=!1,j(),d&&(d.reset(),d.solve(r,l,p,T*.3,j)===!1&&(s.fill(0),j()))}b>=0&&(P=U(b))}function U(k){const H=[];for(let Z=0;Z<i;Z++){if(!u[Z]||f[Z]!==f[k])continue;const Y=Nc(l,3*Z,3*k)/10;Y<1&&H.push(3*Z,u[Z]*(1-Y*Y)**2)}return H}function z(k,H){if(H==null){b=-1,P=[];return}if(!(Number.isInteger(k)&&k>=0&&k<i))throw new RangeError("Invalid grab point");!Number.isFinite(H[0])||!Number.isFinite(H[1])||!Number.isFinite(H[2])||(k!==b&&(P=U(k)),b=k,L[0]=H[0],L[1]=H[1],L[2]=H[2])}function I(k){const H=3*b;let Z=L[0]-c[H],Y=L[1]-c[H+1],q=L[2]-c[H+2];const at=bi(1,15/(Rn(Z*Z+Y*Y+q*q)||1));Z=c[H]+at*Z-r[H],Y=c[H+1]+at*Y-r[H+1],q=c[H+2]+at*q-r[H+2];const lt=bi(1-Aa(-47*k),130*k/(Rn(Z*Z+Y*Y+q*q)||1));for(let B=0;B<P.length;B+=2){const Rt=P[B],Tt=P[B+1]*lt;r[Rt]+=Tt*Z,r[Rt+1]+=Tt*Y,r[Rt+2]+=Tt*q}}const W=new Float32Array(3);function G(k,H,Z,Y,q){return W[0]=k,W[1]=H,W[2]=Z,t.project(W,0,Y,q)}function j(k){if(t!=null&&t.project)for(let H=0,Z=0;H<i;H++,Z+=3){if(k&&!k[H])continue;const Y=r[Z],q=r[Z+1],at=r[Z+2],lt=f[H],B=t.shoulder?_o((q+11)*.25,0,1):0;if(!B){t.project(r,Z,lt,T)&&(p[H]=1);continue}const Rt=B*(lt===2?.9:.74),Tt=T+B*(lt===2?.83:.75);r[Z+1]=q-Rt;const Ct=t.project(r,Z,lt,Tt);if(r[Z+1]=q,!Ct||(p[H]=1,q>3))continue;const _t=r[Z]-Y,yt=r[Z+2]-at,Mt=q-Rt;let N=0,w=bi(3.5-Mt,Rn(_t*_t+yt*yt)),K=_t*_t+yt*yt,X=r[Z],ot=q,J=r[Z+2];const ut=.61803398875;let ct=w*(1-ut),xt=w*ut;G(Y,Mt+ct,at,lt,Tt);let gt=(W[0]-Y)**2+ct*ct+(W[2]-at)**2;gt<K&&(K=gt,X=W[0],ot=q+ct,J=W[2]),G(Y,Mt+xt,at,lt,Tt);let it=(W[0]-Y)**2+xt*xt+(W[2]-at)**2;it<K&&(K=it,X=W[0],ot=q+xt,J=W[2]);for(let vt=0;vt<22&&w-N>14e-5;vt++){const St=gt<it;St?(w=xt,xt=ct,it=gt,ct=w-ut*(w-N)):(N=ct,ct=xt,gt=it,xt=N+ut*(w-N));const Et=St?ct:xt;G(Y,Mt+Et,at,lt,Tt);const bt=(W[0]-Y)**2+Et*Et+(W[2]-at)**2;bt<K&&(K=bt,X=W[0],ot=q+Et,J=W[2]),St?gt=bt:it=bt}r[Z]=X,r[Z+1]=ot,r[Z+2]=J}}function st(k){const H=1-Aa(-26*k);let Z=0;for(let Y=0,q=0;Y<i;Y++,q+=3){const at=l[q]-c[q],lt=l[q+1]-c[q+1],B=l[q+2]-c[q+2],Rt=at*at+lt*lt+B*B;Z=ji(Z,Rt);const Tt=1-.31*u[Y]/(1+Rt/80),Ct=Rt<1e-7?1:H;r[q]+=Tt*Ct*at,r[q+1]+=Tt*Ct*lt,r[q+2]+=Tt*Ct*B,c[q]+=Ct*at,c[q+1]+=Ct*lt,c[q+2]+=Ct*B}for(let Y=0;Y<x.current.length;Y++){const q=x.goal[Y]-x.current[Y];Z=ji(Z,q*q),x.current[Y]+=q*H}Z<1e-6&&(c.set(l),x.current.set(x.goal),v=!1)}function ft(k,H=!1){d&&_.set(r);const Z=v&&d;Z&&(S.set(c),C.set(x.current)),v&&st(k),o.set(r);const Y=k*k,q=Aa(-y*k),at=1/(3600*Y);for(let lt=0,B=0;lt<i;lt++,B+=3){if(!u[lt]){r[B]=c[B],r[B+1]=c[B+1],r[B+2]=c[B+2];continue}const Rt=1/(1+Y*(h[lt]+E)),Tt=1/(1+Y*(h[lt]+.38*E));r[B]=c[B]+(r[B]-c[B]+s[B]*k*q)*Tt,r[B+1]=c[B+1]+(r[B+1]-c[B+1]+s[B+1]*k*q-n1*Y)*Rt,r[B+2]=c[B+2]+(r[B+2]-c[B+2]+s[B+2]*k*q)*Tt}if(p.fill(0),x.lambda.fill(0),b>=0&&I(k),Ca(r,u,x,at,!1),Ca(r,u,x,at,!0),j(),M&&g(r,u,f,c,2*T),Ca(r,u,x,at,!1),j(),d&&d.solve(r,_,p,T*.3,j)===!1){if(Z&&(c.set(S),x.current.set(C),v=!0),!H)ft(k*.5,!0),ft(k*.5,!0);else for(let lt=0;lt<s.length;lt++)p[lt/3|0]&&(s[lt]*=.25);return}for(let lt=0,B=0;lt<i;lt++,B+=3){const Rt=r[B]-o[B],Tt=r[B+1]-o[B+1],Ct=r[B+2]-o[B+2],_t=Rn(Rt*Rt+Tt*Tt+Ct*Ct),yt=u[lt]?(p[lt]?1-R:1)*bi(1/k,175/(_t||1)):0;s[B]=Rt*yt,s[B+1]=Tt*yt,s[B+2]=Ct*yt}}let V=.5;function $(k=1/60){if(!Number.isFinite(k)||k<=0)return 0;d==null||d.reset(),V+=bi(2,k*60);const H=$i(V);if(V-=H,!H)return 0;a.set(r);for(let Y=0;Y<H;Y++)ft(1/60);let Z=0;for(let Y=0;Y<r.length;Y+=3){const q=r[Y]-a[Y],at=r[Y+1]-a[Y+1],lt=r[Y+2]-a[Y+2];Z=ji(Z,q*q+at*at+lt*lt)}return Rn(Z)}return A(n,!0),j(),{positions:r,step:$,retarget:D,grab:z,get contactStats(){return(d==null?void 0:d.stats)??m}}}const{abs:Wr,max:vo,min:r1}=Math,tl=n=>{var t;return["hoodie","sweater"].includes(n.kind)&&["zip","halfZip"].includes((t=n.design)==null?void 0:t.closure)},Xr=n=>{var t;return((t=n.design)==null?void 0:t.panel)||"plain"},bs=n=>Xr(n)!=="plain"||tl(n);function s1(n,t){const e=n.userData;e.secondary??(e.secondary=new ne),e.secondary.set(Kf(t)),e.tailoringEnabled&&(e.tailoringEnabled.value=bs(t)?1:0)}function Fc(n){const t=new Ee(new Float32Array(n.attributes.position.count*4),4);return n.setAttribute("tailoring",t),t}function el(n){var i;const e=((i=n.design)==null?void 0:i.closure)==="halfZip"?n.dims.length*.4:n.dims.length+2;return(r,s,a,o,c)=>{const l=s*4;r[l+1]=Wr(a),r[l+2]=c,r[l+3]=e-o}}const Hf=(n,t,e,i,r)=>{if(Xr(n)==="stripe")return 3-Wr(e-.33*n.dims.length);if(Xr(n)==="raglan"){const s=(n.dims.neck||17)*.5;return Wr(t)-s-(i-s)*vo(0,e/r)}return-5};function nl(n,t){const e=n.attributes.tailoring;e.needsUpdate=!0;const i=e.array;if(n.userData.detailed=bs(t),!n.userData.detailed)return null;for(let r=0;r<i.length;r+=4)i[r]=-5,i[r+1]=8,i[r+2]=-6,i[r+3]=-6;return i}function wu(n,t,e,i){e[4*n[i]]=2;for(const r of[-1,1]){let s=0;for(let a=i+r;s<3&&a>=0&&a<n.length;a+=r){const o=n[a]*3,c=n[a-r]*3;s+=Math.hypot(t[o]-t[c],t[o+1]-t[c+1],t[o+2]-t[c+2]),e[4*n[a]]=2-s}}}function o1(n,t,e){var f;const i=nl(n,e);if(!i)return;const r=t.rest,s=Xr(e);if(e.kind==="pants"){if(s==="contrast")for(let p=0;p<=3;p++)for(const g of t.seat[p])i[4*g]=p===3?0:2;if(s==="stripe"){for(const p of t.seat.slice(3))for(const g of[12,36])wu(p,r,i,g);for(const p of t.legs)for(const g of p.slice(1))wu(g,r,i,12)}return}const a=t.torso,o=-r[a[0][0]*3+1],c=-r[a.at(-1)[0]*3+1],l=e.dims.length/vo(c,1),u=tl(e)?el(e):null,h=vo(18,-r[a[10][0]*3+1]);for(const p of a)for(let g=0;g<p.length;g++){const _=p[g];if(_<0)continue;const m=r[_*3],d=-r[_*3+1];i[4*_]=Hf(e,m,d*l,Wr(r[a[10][7]*3]),h*l),u&&(g<=5||g>=43)&&u(i,_,m,d*l,d-o)}if(u&&((f=t.collar)!=null&&f.length))for(const p of t.collar)for(let g=0;g<p.length;g++){if(g>5&&g<43)continue;const _=p[g],m=-r[_*3+1];u(i,_,r[_*3],m*l,m-o+1.5)}for(const p of t.sleeves){const g=s==="raglan";for(const _ of p[0])g?i[4*_]=vo(0,i[4*_]):s==="contrast"?i[4*_]=0:s==="stripe"&&(i[4*_]=r1(0,i[4*_]));if(g||s==="contrast")for(const _ of p.slice(1))for(const m of _)i[4*m]=3}}function Ru(n,t){const e=nl(n,t);if(!e)return;const i=n.attributes.flatPos.array,r=el(t),s=t.dims.length-t.dims.band-.57*t.dims.pocket;for(let a=0;a<i.length/3;a++){const o=s+i[a*3+1];Xr(t)==="stripe"&&(e[a*4]=3-Wr(o-.33*t.dims.length)),t.design.closure==="zip"&&r(e,a,i[a*3],o,o)}}function hv(n,t,e){if(!bs(e))return;Fc(n);const i=nl(n,e),r=Xr(e),s=n.attributes.flatPos.array,{name:a}=t,o=t.X*2+1,c=tl(e)?el(e):null,l=e.dims;for(let u=0;u<s.length/3;u++){const h=s[u*3],f=s[u*3+1];if(e.kind==="pants"){if(a.startsWith("waistband"))r==="contrast"&&(i[4*u]=2);else if(r==="stripe"){const p=(u-u%o+o-1)*3;i[4*u]=2-Math.hypot(h-s[p],f-s[p+1])}}else if(a==="front"||a==="back")i[4*u]=Hf(e,h,f,l.chest*.25,24),c&&a==="front"&&c(i,u,h,f,f-s[t.X*3+1]+(e.kind==="sweater"?1.5:0));else if(a.includes("sleeve"))(r==="contrast"||r==="raglan")&&(i[4*u]=2);else if(c&&(a==="front hem"||a==="front collar")){const p=h-s[(o-1)*3]*.5,g=a==="front hem"?l.length-l.band+f:f;c(i,u,p,g,g)}else if(a==="pocket"){const p=l.length-l.band-.57*l.pocket+f;r==="stripe"&&(i[u*4]=3-Wr(p-.33*l.length)),e.design.closure==="zip"&&c(i,u,h,p,p)}}}const{ceil:a1,cos:Cu,floor:c1,hypot:Vf,max:si,min:Ar,PI:Pa,sin:Er}=Math,$e=10,Qi=.38,wr=65,Pu=[22,20],br=[[.55,-.08,.48],[.55,.08,.51],[.5,.145,1.32],[.39,.145,.85],[.35,.095,.47],[.34,.015,.13],[.23,.015,.045]],Da=[[0,.31,.48],[.06,.335,1.3],[.17,.33,.75],[.24,.31,.42],[.32,.336,.9],[1.37,.328,.62],[1.45,.326,1.33],[1.5,.275,.48],[1.5,.03,.28]];function l1(n,t,e,i,r){if(n.visible===!1)return;const s=n.geometry||n,a=s.attributes.position.array,o=s.index.array,c=Ar(...t),l=si(...t);for(let u=0;u<o.length;u+=3){const h=o[u]*3,f=o[u+1]*3,p=o[u+2]*3,g=r*a[h],_=r*a[f],m=r*a[p],d=Ar(g,_,m),x=si(g,_,m);if(d>l||x<c)continue;const M=a[h+1],S=a[f+1],C=a[p+1],y=si(1,a1((e-si(M,S,C))/Qi)),R=Ar(wr-1,c1((e-Ar(M,S,C))/Qi));if(y>R)continue;const T=_-g,E=S-M,v=m-g,b=C-M,P=T*b-E*v;if(Math.abs(P)<1e-7)continue;const L=a[f+2]-a[h+2],A=a[p+2]-a[h+2],D=Ar(.85,.39*Vf(1,(b*L-E*A)/P,(T*A-v*L)/P));for(let U=y;U<=R;U++){if(t[U]<d||t[U]>x)continue;const z=t[U]-g,I=e-U*Qi-M,W=(z*b-I*v)/P,G=(I*T-z*E)/P;if(W<-1e-4||G<-1e-4||W+G>1.0001)continue;const j=r*((1-W-G)*a[h+2]+W*a[f+2]+G*a[p+2]);i[U]=si(i[U],j+D)}}}function u1(n,t,e=!1){const i=new Vn,r=[],s=44,a=br.length+s+Da.length,o=2*a*$e,c=new Float32Array(o*3),l=new Float32Array(o*3),u=new Ee(c,3).setUsage(Yc),h=new Ee(l,3);for(let A=0;A<2;A++)for(let D=0;D<a-1;D++)if(D!==br.length-1)for(let U=0;U<$e;U++){const z=(A*a+D)*$e,I=z+U,W=z+(U+1)%$e;r.push(I,W,I+$e,I+$e,W,W+$e)}i.setAttribute("position",u),i.setAttribute("color",h),i.setIndex(new Is(r,1));const f=new Pn(i,new _s({side:En,vertexColors:!0,roughness:.65}));f.name="Hood drawcords",f.castShadow=f.receiveShadow=!0,f.frustumCulled=!1;function p(A){const D=new ne(7895162),U=A.clone().multiplyScalar(A.g>.45?.82:1.7);for(let z=0;z<2;z++)for(let I=0;I<a;I++){const W=I<br.length?br[I]:Da[I-br.length-s],G=W?D:U;for(let j=0;j<$e;j++){const st=W?W[2]:.95+.14*Er(j*Pa*4/$e-I*2.1);h.setXYZ((z*a+I)*$e+j,G.r*st,G.g*st,G.b*st)}}h.needsUpdate=!0}const g=new mt,_=new mt,m=new mt,d=new mt,x=new mt,M=new mt,S=new mt,C=Array.from({length:$e},(A,D)=>Cu(2*Pa*D/$e)),y=Array.from({length:$e},(A,D)=>Er(2*Pa*D/$e)),R=new Float32Array(wr),T=R.slice(),E=R.slice(),v=R.slice(),b=Array.from({length:s+1},()=>new mt);function P(A,D,U,z){x.set(1,0,0).addScaledVector(U,-U.x).normalize(),M.crossVectors(U,x);for(let I=0;I<$e;I++){const W=(A*$e+I)*3,G=C[I]*z,j=y[I]*z;c[W]=D.x+G*x.x+j*M.x,c[W+1]=D.y+G*x.y+j*M.y,c[W+2]=D.z+G*x.z+j*M.z}}function L(){const A=n[1][0].attributes.position.getX(n[1][1])>=n[0][0].attributes.position.getX(n[0][1])?1:-1;for(let D=0;D<2;D++){const[U,z]=n[D],I=D?1:-1;g.fromBufferAttribute(U.attributes.position,z),_.fromBufferAttribute(U.attributes.normal,z),_.z*A<0&&_.negate(),_.z=A*si(.41,A*_.z),_.normalize();let W=D*a;for(const[k,H]of br)S.copy(g).addScaledVector(_,H),P(W++,S,_,k);const G=e?1.78:.13;d.set(0,-1,-A*G).normalize();const j=si(-1,Ar(1,d.dot(_))),st=Math.acos(j),ft=.71;d.addScaledVector(_,-j).normalize(),b[0].copy(g);for(let k=1;k<=5;k++){const H=st*(k-1)/4;b[k].copy(g).addScaledVector(_,.38+ft*Er(H)).addScaledVector(d,ft*(1-Cu(H)))}S.copy(b[5]);const V=A*S.x,$=S.y,rt=A*S.z;for(let k=0;k<wr;k++){const H=k*Qi/Pu[D];R[k]=V+I*H*((e?2.25:1.35)+.64*Er(H*4.8+I*.54))+.38*Er(3.1*H),E[k]=rt-G*k*Qi}for(const k of t)l1(k,R,$,E,A);T.set(E);for(let k=0;k<13;k++)for(let H=1;H<wr-1;H++)T[H]=si(E[H],.5*(T[H-1]+T[H+1]));v[0]=.38+8*ft*Er(st/8);for(let k=1;k<wr;k++)v[k]=v[k-1]+Vf(R[k]-R[k-1],Qi,T[k]-T[k-1]);for(let k=6,H=1;k<=s;k++){const Z=v[0]+(Pu[D]-1.5-v[0])*(k-5)/(s-5);for(;H<wr-1&&v[H]<Z;)H++;const Y=(Z-v[H-1])/(v[H]-v[H-1]);b[k].set(A*(R[H-1]+Y*(R[H]-R[H-1])),$-Qi*(H-1+Y),A*(T[H-1]+Y*(T[H]-T[H-1])))}m.copy(b[s]);for(let k=0;k<s;k++)d.subVectors(b[k+1],b[si(0,k-1)]).normalize(),P(W++,b[k],d,.3);d.subVectors(m,b[s-2]).normalize();for(const[k,H]of Da)S.copy(m).addScaledVector(d,k),P(W++,S,d,H)}u.needsUpdate=!0,i.computeVertexNormals()}return{mesh:f,update:L,style:p}}const{min:xn,max:Fn,sin:La,cos:Du,PI:lo,floor:f1,sqrt:Ua,abs:Ia}=Math;function h1(){const i=new Float32Array(1395),r=new Uint8Array(1395),s=new Int32Array(3*1395).fill(-1),a=v=>Math.exp(-v*v),o=[],c=[];let l=1395;function u(v,b,P){s[P]=l++,o.push(v),c.push(b)}for(let v=0;v<31;v++)for(let b=0;b<45;b++){const P=v*45+b;b+1<45&&u(P,P+1,P*3),v+1<31&&u(P,P+45,P*3+1),b+1<45&&v+1<31&&u(P+1,P+45,P*3+2)}const h=new Float32Array(l-1395),f=new Float32Array(1395*2),p=new Float32Array(1395),g=new Float32Array(l*3),_=new Float32Array(l*3),m=new Float32Array(l),d=[],x=[];for(let v=0;v<1395;v++)f[2*v]=v%45/2-11,f[2*v+1]=10+f1(v/45)/2;function M(v,b,P,L,A,D){const U=r[v],z=r[b],I=r[P];if(U+z+I===3){x.push(v,b,P);return}!U&&!z&&!I||(d.length=0,U&&d.push(v),U!==z&&d.push(s[L]),z&&d.push(b),z!==I&&d.push(s[A]),I&&d.push(P),I!==U&&d.push(s[D]),x.push(d[0],d[1],d[2]),d.length===4&&x.push(d[0],d[2],d[3]))}let S,C,y,R;function T(v,b,P=35,L=!1){if(v===S&&b===C&&P===y&&L===R)return!1;S=v,C=b,y=P,R=L,x.length=0;for(let A=0;A<1395;A++){const D=f[2*A+1],U=f[2*A],z=Fn(0,xn(1,1-(24.94-D)/b)),I=xn(1,z/.69),W=v*(.58+.42*I*(.42+.58*I)),G=xn(D-(24.94-b),24.94-D,W-Ia(U));_[3*A]=U*P/(2*v),_[3*A+1]=z*P*.57,m[A]=Fn(0,xn(xn(z,1-z)*P*.57,(W-Ia(U))*P/(2*v))),i[A]=G,r[A]=+(G>0);const j=U/W;p[A]=.33+La(lo*z)*(.53+.096*Du(j*lo)+.1*Du(j*7));const st=.79+.21*xn(1,Fn(0,G/.38));if(!L){g.fill(st,3*A,3*A+3);continue}const ft=Fn(0,(W-Ia(U))*P/(2*v)),V=La(lo*I),$=a((ft-.66)/.91)*V,rt=a((ft-2.1)/1.18)*V,k=a((z-.65+.047*ft-.023*j)/.084)*a((ft-2)/3.6),H=La(lo*z)*(.45+.21*xn(1,ft/5));p[A]=Fn(.31,.33+H+.41*$-.21*rt+.17*k);const Z=a(ft/1.8)*(a((z-.69)/.046)+a(z/.052));g.fill(.62+.39*xn(1,Fn(0,G/.49))+.15*$-.16*rt-.18*Z,3*A,3*A+3)}for(let A=0;A<o.length;A++){const D=o[A],U=c[A],z=i[D],I=i[U];h[A]=r[D]===r[U]?.5:Fn(.003,xn(.997,z/(z-I)));for(let W=0;W<2;W++)_[(1395+A)*3+W]=_[3*D+W]*(1-h[A])+_[3*U+W]*h[A];g.fill(L?.62:.79,(1395+A)*3,(1395+A+1)*3)}for(let A=0;A+1<31;A++)for(let D=0;D+1<45;D++){const U=A*45+D,z=U+1,I=U+45;M(U,I,z,3*U+1,3*U+2,3*U),M(z,I,I+1,3*U+2,3*I,3*z+1)}return!0}function E(v,b){for(let P=0;P<1395;P++)b(v,3*P,f[P*2+1],f[P*2],p[P]);for(let P=0;P<h.length;P++){const L=3*o[P],A=3*c[P],D=3*(1395+P),U=h[P];v[D]=v[L]+U*(v[A]-v[L]),v[D+1]=v[L+1]+U*(v[A+1]-v[L+1]),v[D+2]=v[L+2]+U*(v[A+2]-v[L+2])}}return{ids:x,count:l,colors:g,render:E,resize:T,flat:_,sewing:m}}function d1(){const n=[],t=[],e=new Map;function i(s,a){const o=[];for(let c=0;c<s.length;c++){const[l,u]=s[c],[h,f]=s[(c+1)%s.length],p=a(l,u),g=a(h,f);p>=0&&o.push([l,u]),p*g<0&&o.push([l+(h-l)*p/(p-g),u+(f-u)*p/(p-g)])}return o}for(let s=0;s<3;s++){const a=7.9+.4*s;for(let o=7;o<=8;o++)for(let c=2;c<=3;c++)for(const l of[1,-1]){let u=[[2.68,a],[2.68,a+.24],[3.75-s*.33,a+.24],[4-s*.33,a]];for(const f of[p=>p-c,p=>c+1-p,(p,g)=>g-o,(p,g)=>o+1-g,(p,g)=>l*(o+c+1-g-p)])u=i(u,f);if(u.length<3)continue;const h=u.map(([f,p])=>{const g=Math.round(f*1e6)+"/"+Math.round(p*1e6);return e.has(g)||(e.set(g,n.length/2),n.push(f,p)),e.get(g)});for(let f=2;f<u.length;f++){const p=h[0],g=h[f-1],_=h[f];p!==g&&p!==_&&g!==_&&t.push(p,g,_)}}}function r(s,a){for(let o=0;o<n.length;o+=2)a(s,3*o/2,n[o+1],n[o],.11)}return{ids:t,count:n.length/2,render:r}}function p1({torso:n,tri:t}){var f,p,g;const e=new Uint8Array(n.length*48);for(let _=7;_<=25;_++)for(let m=-11;m<=11;m++){const d=n[_][(m+48)%48];d>=0&&(e[d]=1)}const i=[],r=Array.from(e,()=>[]);for(let _=0;_<t.length;_+=3){const m=t[_],d=t[_+1],x=t[_+2];if(!e[m]&&!e[d]&&!e[x])continue;const M=i.length;i.push(3*m,3*d,3*x),(f=r[m])==null||f.push(M),(p=r[d])==null||p.push(M),(g=r[x])==null||g.push(M)}const s=r.map((_,m)=>e[m]?{id:m*3,ring:_}:null).filter(Boolean),a=new Float32Array(i.length),o=new Float32Array(i.length),c=new Float32Array(e.length*3),l=new Float32Array(e.length*3),u=l.slice();function h(_,m){for(const{id:d,ring:x}of s){let M=_[d];for(const S of x)for(let C=S;C<S+3;C++)e[i[C]/3]&&(M=xn(M,_[i[C]]*1.6+.02));m[d]=M}}return function(m,d){for(let x=0;x<i.length;x+=3){const M=i[x],S=i[x+1],C=i[x+2],y=m[S]-m[M],R=m[S+1]-m[M+1],T=m[S+2]-m[M+2],E=m[C]-m[M],v=m[C+1]-m[M+1],b=m[C+2]-m[M+2],P=R*b-T*v,L=T*E-y*b,A=y*v-R*E,D=Ua(P*P+L*L+A*A),U=1/Fn(1e-12,D);a[x]=P*U,a[x+1]=L*U,a[x+2]=A*U,o[x]=D/Ua(Fn(1e-12,y*y+R*R+T*T,E*E+v*v+b*b,(y-E)**2+(R-v)**2+(T-b)**2))}for(const{id:x,ring:M}of s){let E=function(v,b,P){const L=1/Fn(1e-12,Ua(v*v+b*b+P*P));v*=L,b*=L,P*=L;let A=1;for(let D=0;D<M.length;D++){const U=M[D];if(A=xn(A,a[U]*v+a[U+1]*b+a[U+2]*P),A<=R)return}S=v,C=b,y=P,R=A},S=0,C=0,y=0,R=-1/0,T=1/0;for(const v of M)T=xn(T,o[v]);if(E(d[x],d[x+1],d[x+2]),R<.42)for(let v=0;v<M.length;v++){const b=M[v],P=a[b],L=a[b+1],A=a[b+2];for(let D=0;D<v;D++){const U=M[D],z=a[U],I=a[U+1],W=a[U+2];E(P+z,L+I,A+W);for(let G=0;G<D;G++){const j=M[G],st=a[j]-P,ft=a[j+1]-L,V=a[j+2]-A,$=(I-L)*V-(W-A)*ft,rt=(W-A)*st-(z-P)*V,k=(z-P)*ft-(I-L)*st,H=$*P+rt*L+k*A<0?-1:1;E($*H,rt*H,k*H)}}}c[x]=S,c[x+1]=C,c[x+2]=y,l[x]=R<.015?0:xn(1,.65*T*R*Fn(.12,R))}h(l,u),h(u,l);for(const{id:x}of s){const M=l[x];c[x]*=M,c[x+1]*=M,c[x+2]*=M}return c}}const{abs:Ts,min:xs,max:Ti,sqrt:Na,cos:Uo,sin:tr,PI:As,exp:m1}=Math,re=n=>m1(-n*n),ye=n=>(n=Ti(0,xs(1,n)),n*n*(3-2*n)),Kt=n=>.54*re(n+1.24)-re(n);function g1(n,t,e,i){const r=n==="tee",s=n==="sweater",a=t*As/24,o=tr(a),c=Uo(a),l=Math.asin(o)*24/As,u=Ts(l),h=Kt((e-15.6+.93*u+.16*l*c-.05*(u-5)**2)/1.12)*re((u-5.8)/2.42),f=Kt((e-19.2+.92*u-.88*o)/1.16)*re((u-6.7)/3),{spacing:p,skew:g}=i,_=(.32+g)*tr(.31*e+c)+.44*c,m=Kt((l-3.44-_-.103*(e-17))/(.86*p))*re((e-20.5)/7.4)+.91*Kt((l+4.65+.17*(e-19)-.74*c)/(1.04*p))*re((e-19.6)/6.8),d=r?.65*Kt((l+1.1-.24*(e-21))/.85)*re((e-25)/5):Kt((e-23.7+.3*l+.053*l*l-.67*c)/(s?1.08:1.38))*re((l-2.6)/4.8)+.87*Kt((e-23.8-.17*l-.66*c)/.96)*re((l+5.7)/3.7),x=r?.36*Kt((l-1.03+.14*(e-18)+.3*c)/.77)*re((e-20.3)/5.7):.4*Kt((e-21.6-.38*l+.09*l*l+g*c)/(.86*p))*re((l+2)/3.35),M=.27*Kt((e-10.35+.6*u-.77*o)/(p*.92))*re((u-4.7)/2.2),S=Kt((e-19.6+1.26*c+.64*o)/1.34)*re((u-9)/3),C=i.terry&&i.terry*(.49*Kt((e-18.7+1.04*u-.047*(u-5)**2+.81*o)*1.23)*re((u-5.6)/2.58)+.59*Kt((u-6.8+.164*(e-17)+.7*o+.4*c)/(.78*p))*re((e-18.1)/5.5)+.42*Kt((l+2.38+.22*(e-16)-.19*c)/(.8*p))*re((e-16)/3.65)+.58*Kt((e-23.4+.29*l+.021*l*l+.57*c)/(.91*p))*re((l+4.65)/3.67)+.56*Kt((u-6.75-.34*(e-23)+.47*o)/.64)*re((e-23)/2.65)+.73*Kt((e-23.8-.6*o+.37*l+.054*l*l-.27*c)/.78)*re((l+6.8)/2.5)+.79*Kt((e-24.7+.83*o+.03*(l-5)**2-.41*c)/.69)*re((l-6)/2.6)+.61*Kt((e-19.1-.52*l-.63*o+.53*c)/.74)*re((l-6.65)/2.2)+.31*Kt((l-.98-.195*e-.011*(e-15)**2+.41*c)/.96)*re((e-12.4)/4.82)+.31*Kt((e-16.2-.73*l-.018*l*l+.35*c)/.79)*re((l+4.22)/3.2)+.45*Kt((e-24.3-.08*l+.39*c+.24*tr(.71*l))/.72)*re((l-3.8)/4.2));return ye((e-5)/3)*ye(((r?29:26)-e)/2.6)*((M+(.38+.078*o)*h+(.39-.098*o)*f+(r?.7:.64)*m+.62*d+x+C)*ye((12-u)/4.8)+.35*S)}function _1(n,t,e,i,r){const s=(t-5)*As/16,a=Uo(s),o=-tr(s);if(n==="tee"){const g=Kt((e-4.65+2.64*a+.36*i+.4*o)/1.12),_=Kt((a-.41+.079*e+.13*i)/.28)*re((e-5.3)/3.5);return(.29*g+.21*_)*o*o*ye(e/3)*ye((9-e)/2.5)}const c=r.spacing,l=Kt((e-9.85+1.84*a-.52*o+.48*i)/(1.01*c))+.69*Kt((e-11.9-.92*a+.55*o+.27*i)/(.93*c)),u=Kt((e-15.42-1.15*a+.61*o-.49*i)/(.93*c)),h=Kt((e-13.6+1.49*a-.38*i)/(.87*c))*re((a-.16)/.8),f=Kt((a+.15-.074*e+.11*i)/.39)*re((e-5.8)/3.5),p=r.terry&&r.terry*(.44*Kt((e-10.4+1.35*a-.25*o+.6*i)/(.76*c))*ye((o+.51)/1.39)+.46*Kt((a+.24-.046*e+.15*i)/.23)*re((e-5.1)/3.2)*o*o+.39*Kt((e-4.6+1.1*a-.37*i+.82*o)/.73)*ye((.67-a)/1.31)+.47*Kt((a-.27+.16*i+.06*(e-6))/.19)*re((e-5)/2.6)*o*o+.57*Kt((e-7.7+.25*i+(2.4+.92*i)*a+.8*o)/.82)*re((a+.32)/.54)*o*o+.74*Kt((e-13.7-(1.73-.35*i)*a+.36*o+.74*i)/(.72*c))*ye((.95-a)/1.03)+.47*Kt((e-15+1.47*a+.3*o-.54*i)/.74)*ye((a+.4)/.67)*o*o+.85*Kt((e-16.8+2.08*a+.67*o-.42*i)/(.67*c))*ye((a+.7)/.97)+.61*Kt((a-.34+.11*(e-16)-.11*i)/.21)*re((e-16.6)/1.42)*o*o+.87*Kt((a+.43-.09*(e-15)+.08*i)/.22)*re((e-16.6)/1.8)*o*o);return ye((e-1)/3)*ye((18-e)/1.9)*((.31+.15*o)*l+.51*u+.24*h+.32*f*o*o+p)}function v1(n,t){const e=n*As/24,i=Uo(e),r=tr(e),s=Kt((Ts(r)-.57+.037*(t-7)+.05*r)/.134),a=Kt((t-13.4+3.8*Ts(r)-.47*r)/1.12);return ye((t-3)/2.3)*ye((16-t)/3)*(.26*s*re((t-6.4)/3.6)+.27*a*i*i)}function x1(n,t,e){const i=(n-12)*As/18,r=Uo(i),s=-tr(i),a=Kt((t-3.2+1.48*r-.36*e)/1.03)*s*s,o=Kt((r-.35+.12*tr(t*.39+e))/.26)*re((t-15)/10)*s*s,c=Kt((t-13.75-2.06*r+.41*e)/1.18)+.6*Kt((t-11.7+.83*r-.43*s+.52*e)/1.08),l=Kt((t-25.7+1.89*r-.31*e)/1.13)+.68*Kt((t-23.4-1.54*r-.53*s)/1.34);return ye(t/2.7)*ye((29-t)/2.6)*(.36*a+.47*o+(.41-.18*s)*c+(.56+.15*s)*l)}function M1(n,t){const e=n.attributes.position.count,i=n.index.array,r=new Vn,s=new Map,a=[],o=[],c=[],l=new Uint8Array(e),u=(_,m,d)=>{for(let x=m;x<d;x++)for(const M of _[x])M>=0&&(l[M]=1)};if(t.kind==="pants"){u(t.seat,4,16);for(const _ of t.legs)u(_,1,29)}else{u(t.torso,6,t.kind==="tee"?29:26);for(const _ of t.sleeves)u(_,1,t.kind==="tee"?9:18)}function h(_,m){if(!l[_]&&!l[m])return-1;const d=xs(_,m)*e+Ti(_,m);if(s.has(d))return s.get(d);const x=e+a.length/2;return s.set(d,x),a.push(_,m),x}for(let _=0;_<i.length;_+=3){const m=i[_],d=i[_+1],x=i[_+2],M=h(m,d),S=h(d,x),C=h(m,x);for(M<0&&S<0&&C<0?o.push(m,d,x):M<0?o.push(x,C,S,C,m,d,C,d,S):S<0?o.push(m,M,C,M,d,x,M,x,C):C<0?o.push(d,S,M,S,x,m,S,m,M):o.push(m,M,C,M,d,S,C,S,x,M,S,C);c.length<o.length/3;)c.push(_/3)}const f=e+a.length/2;r.setIndex(o),r.userData.sourceFaces=new Uint32Array(c);for(const[_,m]of Object.entries(n.attributes)){const d=new Ee(new Float32Array(f*m.itemSize),m.itemSize);r.setAttribute(_,d.setUsage(Yc))}const p=new Uint32Array(a);function g(_){const m=r.attributes[_],d=m.itemSize,x=m.array,M=n.attributes[_].array;x.set(M);for(let S=0,C=M.length;S<p.length;S+=2){const y=p[S]*d,R=p[S+1]*d;for(let T=0;T<d;T++)x[C++]=.5*(M[y+T]+M[R+T])}m.needsUpdate=!0}return{g:r,edges:p,interpolate:g,size:e,count:f}}function S1(n,t){const{g:e,edges:i,interpolate:r,size:s,count:a}=M1(t,n),{kind:o}=n,c=o==="pants",l=[],u=[],h=new Float32Array(3*a),f=new Int32Array(s*4),p=new Float32Array(6*s),g=new Float32Array(a),_=new Float32Array(a),m=o==="hoodie"?new Float32Array(s):null;function d(v,b,P=0){var D,U;const L=v[0].length,A=l.length;l.push({shape:b,n:L});for(let z=P;z<v.length;z++)for(let I=0;I<L;I++){const W=v[z][I];if(W<0)continue;u[W]={u:I,v:z,panel:A};const G=(j,st)=>f[W*4+j]=3*(st>=0?st:W);G(0,v[z][(I+L-1)%L]),G(1,v[z][(I+1)%L]),G(2,(D=v[z-1])==null?void 0:D[I]),G(3,(U=v[z+1])==null?void 0:U[I])}}let x;c?d(n.seat,v1):d(n.torso,(v,b)=>g1(o,v,b,x));for(const[v,b]of(c?n.legs:n.sleeves).entries()){const P=v*2-1;d(b,(L,A)=>c?x1(L,A,P):_1(o,L,A,P,x),1)}function M(v){if(!((x==null?void 0:x.spacing)===v.spacing&&(x==null?void 0:x.skew)===v.skew&&(x==null?void 0:x.terry)===v.terry)){x=v;for(let b=0;b<a;b++){const P=2*(b-s),L=u[P<0?b:i[P]],A=u[P<0?b:i[P+1]];if(!L||!A||L.panel!==A.panel)continue;const{shape:D,n:U}=l[L.panel],z=(L.u+A.u+(Ts(L.u-A.u)>U/2?U:0))/2,I=(L.v+A.v)/2,W=3*b,G=.18;h[W]=(D(z+G,I)-D(z-G,I))/(2*G),h[W+1]=(D(z,I+G)-D(z,I-G))/(2*G),h[W+2]=xs(0,D(z,I)),_[b]=c&&L.panel&&I>20?ye((I-20)/3):v.terry*(L.panel?ye((I-11)/4):-ye((I-17)/6))}}}r("ribs");const S=new Float32Array(3*a);r("color"),S.set(e.attributes.color.array);const C=new Float32Array(2*s),y=new Float32Array(s);function R(v,b,P){const L=v[P]-v[b],A=v[P+1]-v[b+1],D=v[P+2]-v[b+2];return Na(L*L+A*A+D*D)}function T(v,b,P){if(P&&!e.attributes.chestPanel){const G=new Float32Array(s);for(const j of n.torso)for(let st=0;st<=8;st++)j[st]>=0&&(G[j[st]]=1);t.setAttribute("chestPanel",new Ee(G,1)),e.setAttribute("chestPanel",new Ee(new Float32Array(a),1)),r("chestPanel")}if(e.attributes.tailoring&&e.userData.detailed&&r("tailoring"),b){r("flatPos"),e.attributes.sewing&&r("sewing");for(let G=0;G<C.length;G++)C[G]=R(b.rest,f[G*2],f[G*2+1])}const L=v.dims,A=Yr(v);A.terry=m?Rf(v):0,M(A);const D=c?L.hip-v.bodyHip:L.chest-v.body,z=(.42+.68*ye((D+4)/(c?16:25)))*A.depth,I=c?ye((L.inseam-73)/6):A.terry?.39+.94*ye((L.sleeve-43)/16)*(1-ye((L.cuff-10)/7)):0,W=A.terry?.44+.56*ye((L.hem-v.body+2)/25)*ye((L.length-L.band-41)/22):1;for(let G=0;G<a;G++){const j=_[G];g[G]=z*(1-Ts(j)*(1-(j<0?W:I)))}}function E(){r("position"),r("normal");const v=t.attributes.position.array,b=e.attributes.normal.array,P=e.attributes.color.array,L=x.terry,A=t.attributes.normal.array;for(let D=0;D<C.length;D++){const U=f[D*2],z=f[D*2+1],I=R(v,U,z);if(L){const st=3*(D>>1),ft=A[st]*(v[U]+v[z]-2*v[st])+A[st+1]*(v[U+1]+v[z+1]-2*v[st+1])+A[st+2]*(v[U+2]+v[z+2]-2*v[st+2]),V=U===z||U===st||z===st?0:ft/Ti(1,I);D%2===0?m[D>>1]=V:m[D>>1]=L*xs(.15,Ti(-.038,.62*(m[D>>1]+V)))}const W=I/Ti(.001,C[D]),G=ye((W-.28)/.5)*Ti(.08,xs(1.55,1+4*(1-W)));D%2===0?y[D/2]=.5*G:y[(D-1)/2]+=.5*G;const j=2*G/Ti(1,I*I);for(let st=0;st<3;st++)p[D*3+st]=(v[z+st]-v[U+st])*j}for(let D=0;D<a;D++){const U=D*3,z=2*(D-s),I=z<0?D:i[z],W=z<0?D:i[z+1],G=6*I,j=6*W,st=.5*g[D]*h[U],ft=.5*g[D]*h[U+1];let V=b[U],$=b[U+1],rt=b[U+2];const k=st*(p[G]+p[j])+ft*(p[G+3]+p[j+3]),H=st*(p[G+1]+p[j+1])+ft*(p[G+4]+p[j+4]),Z=st*(p[G+2]+p[j+2])+ft*(p[G+5]+p[j+5]),Y=V*k+$*H+rt*Z,q=1/Na(1+2.6*(k*k+H*H+Z*Z));V-=(k-V*Y)*q,$-=(H-$*Y)*q,rt-=(Z-rt*Y)*q;const at=1/Na(V*V+$*$+rt*rt+1e-16);b[U]=V*at,b[U+1]=$*at,b[U+2]=rt*at;const lt=(.19+.04*L)*(y[I]+y[W])*g[D]*h[U+2]*q,B=L?.5*(m[I]+m[W]):0;P[U]=P[U+1]=P[U+2]=S[U]*Ti(.56,1+lt-B)}e.attributes.color.needsUpdate=!0,e.boundingSphere=t.boundingSphere}return{g:e,style:T,update:E}}const y1=n=>n&&typeof n.id=="string"&&n.id.length>0&&Number.isInteger(n.width)&&n.width>0&&n.width<=96&&Number.isInteger(n.height)&&n.height>0&&n.height<=96&&n.pixels instanceof Uint8Array&&n.pixels.length===n.width*n.height*4,xo=Float32Array.from({length:256},(n,t)=>{const e=t/255;return e<=.04045?e/12.92:((e+.055)/1.055)**2.4}),E1=n=>Math.round(255*(n<=.0031308?12.92*n:1.055*n**(1/2.4)-.055));function b1({pixels:n,width:t,height:e}){const i=t+2,r=e+2,s=new Uint8Array(4*i*r);for(let o=0,c=0;o<e;o++)for(let l=0;l<t;l++,c+=4){const u=4*((o+1)*i+l+1),h=n[c+3]/255;for(let f=0;f<3;f++)s[u+f]=E1(xo[n[c+f]]*h);s[u+3]=n[c+3]}const a=new Sf(s,i,r);return a.colorSpace=Sn,a.flipY=!1,a.magFilter=Cn,a.minFilter=oi,a.generateMipmaps=!0,a.needsUpdate=!0,a}const T1=`
 vec2 markUV = (vec2(yarn.x,-yarn.y)-markPlacement.xy)*markPlacement.zw+.5;
 vec4 inkSample = texture2D(markMap,markUV);
 // Coarse mip levels include ink in the outer texels. Clamp-to-edge would
 // otherwise repeat a stripe across the torso in every direction.
 if (isChest > .99 && gl_FrontFacing && all(lessThan(abs(markUV-.5),vec2(.5)))) {
   #if defined(USE_COLOR) || defined(USE_COLOR_ALPHA)
    inkSample.rgb *= vColor.rgb;
   #endif
   diffuseColor.rgb = diffuseColor.rgb*(1.-inkSample.a)+inkSample.rgb;
 }
`;function A1(n){const t={value:null},e=new Te;let i,r;function s(){var c;(c=t.value)==null||c.dispose(),t.value=null,i=r=void 0}n.addEventListener("dispose",s);function a(c){var p;const l=c.artwork,u=c.kind!=="pants"&&!!y1(l);if(u!==!!t.value&&(n.needsUpdate=!0),!u)return s(),!1;(l.id!==i||l.pixels!==r||l.width+2!==t.value.image.width)&&(s(),t.value=b1(l),i=l.id,r=l.pixels);const h=Math.min(5/l.width,7/l.height),f=((p=c.design)==null?void 0:p.panel)==="stripe"?.33*c.dims.length-4.5-h*l.height/2:.32*c.dims.length;return e.set(.34*c.dims.chest/4,f,1/(h*(l.width+2)),1/(h*(l.height+2))),!0}function o(c){c.uniforms.markMap=t,c.uniforms.markPlacement={value:e},t.value&&(c.vertexShader=`attribute float chestPanel; varying float isChest;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 isChest=chestPanel;`),c.fragmentShader=`uniform sampler2D markMap; uniform vec4 markPlacement; varying float isChest;
`+c.fragmentShader.replace("#include <lights_physical_fragment>",T1+`
#include <lights_physical_fragment>`))}return{map:t,placement:e,update:a,compile:o}}function w1(n,t,e,i){const r=n.placement,{width:s,height:a,data:o}=n.map.value.image,c=((t-r.x)*r.z+.5)*s-.5,l=((-e-r.y)*r.w+.5)*a-.5;if(c<0||l<0||c>=s-1||l>=a-1)return!1;const u=Math.floor(c),h=Math.floor(l),f=c-u,p=l-h;i.fill(0);for(let g=0;g<2;g++)for(let _=0;_<2;_++){const m=4*((h+g)*s+u+_),d=(_?f:1-f)*(g?p:1-p);i[0]+=d*xo[o[m]],i[1]+=d*xo[o[m+1]],i[2]+=d*xo[o[m+2]],i[3]+=d*o[m+3]/255}return!0}function R1(){const t=new Uint8Array(65536);let e=1709;for(let a=0;a<t.length;a+=4)e=Math.imul(e,1664525)+1013904223>>>0,t[a+2]=e>>>24;const i=a=>Math.round(127.5*(1+Math.max(-1,Math.min(1,a)))),r=Math.PI*2;for(let a=0;a<128;a++)for(let o=0;o<128;o++){const c=4*(a*128+o),l=(o+.5)/128,u=(a+.5)/128,h=16*l%1-.5,f=20*u,p=Math.cos(r*(f-1.22*Math.abs(h)));t[c]=i(.6*p-.24*Math.cos(2*r*h)+.16*Math.cos(r*h)),t[c+1]=i(.78*Math.cos(r*32*(l+u))+.22*Math.cos(r*32*(l-u)));let g=0;for(let _=-3;_<=3;_++)g+=t[4*(a*128+(o+_+128)%128)+2]-127.5;t[c+3]=i(g/340)}const s=new Sf(t,128,128);return s.wrapS=s.wrapT=yo,s.magFilter=Cn,s.minFilter=oi,s.generateMipmaps=!0,s.needsUpdate=!0,s}const Lu=[[6.4,.016,.135,0,.217,.066],[5.1,.011,.08,0,.08,.012],[7.2,.021,.046,0,.132,.034],[9,.019,.035,0,.15,.134],[4.8,.01,.088,0,.085,.023],[11.6,.026,.217,0,.119,.056],[8.6,.009,0,.119,.075,.016]],C1=`
 if (tailoringEnabled > .5) {
   vec3 tint = contrastYarn;
   #if defined(USE_COLOR) || defined(USE_COLOR_ALPHA)
    tint *= vColor.rgb;
   #endif
   float aa = clamp(.55*fwidth(finishAt.x),.045,.44);
   float dye = smoothstep(-aa,aa,finishAt.x);
   diffuseColor.rgb = mix(diffuseColor.rgb,tint,dye);
   float fx = finishAt.y, fy = finishAt.z;
   float seamAA = clamp(.6*fwidth(fx),.045,.45);
   float pitchAA = fwidth(fy);
   if (fx < 1.5 && min(fy,finishAt.w) >= -.002) {
     float placket = 1.-smoothstep(.81-seamAA,.81+seamAA,fx);
     float teeth = 1.-smoothstep(.29-seamAA,.29+seamAA,fx);
     float chain = .28 + .13*cos(fy*19.63)*(1.-smoothstep(.08,.24,pitchAA));
     float pull = (1.-smoothstep(.50-seamAA,.50+seamAA,fx))
         * (1.-smoothstep(1.13,1.36,abs(fy-1.62)));
     float glint = .32 + .21*cos(7.5*fx);
     diffuseColor.rgb = mix(diffuseColor.rgb*(1.-.74*placket),vec3(chain),teeth);
     diffuseColor.rgb = mix(diffuseColor.rgb,vec3(glint),pull);
   }
 }
`,P1=`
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
`,D1=`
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
`;function L1(n,t){const e=n.userData.secondary=new ne,i=n.userData.tailoringEnabled={value:0},r=new fe,s=new Te,a=new mt,o={value:0};t==="hoodie"&&(n.defines={...n.defines,HOODIE_FACE:1});const c={tee:4,sweater:5,pants:6}[t]??0;n.userData.setTextile=(h,f=!1)=>{o.value=f?1:0;const p=Zf(h)||Lu[h]||Lu[c],{plain:g=0,ridge:_=0,grid:m=0}=ku(h);a.set(g,_,m),r.fromArray(p),s.fromArray(p,2)},n.userData.setTextile(c);const l=n.userData.artwork=A1(n);n.customProgramCacheKey=()=>l.map.value?t+"-print":t;let u;return n.addEventListener("dispose",()=>{u==null||u.dispose(),u=null}),n.onBeforeCompile=h=>{u??(u=R1()),h.uniforms.contrastYarn={value:e},h.uniforms.tailoringEnabled=i,h.uniforms.fibreMap={value:u},h.uniforms.terryTrim=o,h.uniforms.fibreParams={value:r},h.uniforms.fibreContrast={value:s},h.uniforms.weaveDetail={value:a};const f=`varying vec4 finishAt; varying vec3 yarn; varying vec4 ribData; varying float seamDistance;
`;h.vertexShader="attribute vec4 tailoring; attribute vec3 flatPos; attribute vec4 ribs; attribute float sewing; "+f+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 finishAt=tailoring;yarn=flatPos;ribData=ribs;seamDistance=sewing;`),h.fragmentShader="uniform vec3 contrastYarn; uniform float tailoringEnabled; uniform float terryTrim; uniform sampler2D fibreMap; uniform vec2 fibreParams; uniform vec4 fibreContrast; uniform vec3 weaveDetail; "+f+h.fragmentShader.replace("#include <lights_physical_fragment>",C1+P1+`
#include <lights_physical_fragment>`).replace("#include <opaque_fragment>",D1+`
#include <opaque_fragment>`),l.compile(h)},n}const{floor:Fa,sin:Gf,cos:Wf,PI:U1,min:ms,max:Ms,hypot:Xf}=Math,Oc=U1*2,I1=(n,t)=>Array.from({length:n},(e,i)=>t(i)),ls=(n,t,e)=>{const i=new Pn(n,t);return i.name=e,i.frustumCulled=!1,i.castShadow=i.receiveShadow=!0,i};function Mo(n,t,e){const i=new Vn,r=new Ee(new Float32Array(n*3),3);return r.setUsage(Yc),i.setAttribute("position",r),e&&i.setAttribute("color",new qn(e,3)),i.setIndex(new Is(t,1)),i}function So(n){n.attributes.position.needsUpdate=!0,n.computeVertexNormals(),n.computeBoundingSphere()}function N1(n){const t=[],e=[];let r=0;const s=n.paths.map(l=>{const u=r,h=l.ids.length;r+=h*5;for(let f=0;f<h;f++)for(let p=0;p<5;p++){const g=p===0?1.18:p===1||p===4?.91:.72;if(e.push(g,g,g),!l.closed&&f===h-1)continue;const _=u+f*5,m=u+(f+1)%h*5,d=(p+1)%5;t.push(_+p,m+p,_+d,_+d,m+p,m+d)}return{...l,start:u,n:h,r:l.type==="seam"?.115:l.type==="rib"?.16:.19}}),a=Mo(r,t,e),o=a.attributes.position.array;function c(l,u){for(const{start:h,ids:f,n:p,r:g,closed:_}of s)for(let m=0;m<p;m++){const d=f[_?(m+p-1)%p:Ms(0,m-1)]*3,x=f[_?(m+1)%p:ms(p-1,m+1)]*3,M=f[m]*3,S=u[M],C=u[M+1],y=u[M+2],R=l[x]-l[d],T=l[x+1]-l[d+1],E=l[x+2]-l[d+2],v=C*E-y*T,b=y*R-S*E,P=S*T-C*R,L=1/Ms(.001,Xf(v,b,P));for(let A=0;A<5;A++){const D=(h+m*5+A)*3,U=A*Oc/5,z=g*(Wf(U)+.18),I=g*Gf(U)*L;o[D]=l[M]+z*S+I*v,o[D+1]=l[M+1]+z*C+I*b,o[D+2]=l[M+2]+z*y+I*P}}So(a)}return{g:a,update:c}}function dv(n,t){const e=new Cr,i=t.kind||"hoodie",r=i==="pants",s=n.tone.flatMap(V=>[V,V,V]),a=L1(new _s({side:En,vertexColors:!0,roughness:.94}),i),o=new _s({side:En,vertexColors:!0,roughness:.94}),c=new _s({side:En,roughness:.65}),l=Mo(n.pins.length,n.tri,s);l.setAttribute("flatPos",new Ee(n.rest.slice(),3));const u=new Float32Array(n.pins.length);l.setAttribute("sewing",new Ee(u,1));const h=new Float32Array(n.pins.length*4),f=(V,$)=>{for(let rt=0;rt<V.length;rt++){const k=V[rt],H=Oc*rt/V.length;h[k*4]=n.rib[k],h[k*4+1]=Wf(H),h[k*4+2]=Gf(H),h[k*4+3]=$}};if(r)for(const V of n.seat.slice(0,5))f(V,168);else{for(const V of n.torso.slice(24))f(V,190);for(const V of n.sleeves)for(const $ of V.slice(16))f($,44);for(const V of n.collar||[])f(V,84)}l.setAttribute("ribs",new Ee(h,4));const p=ls(l,a,{tee:"T-shirt",hoodie:"Hoodie",sweater:"Sweater",pants:"Pants"}[i]);l.setAttribute("normal",new Ee(new Float32Array(n.rest.length),3)),Fc(l);const g=S1(n,l),_=ls(g.g,a,p.name);p.visible=!1,p.name+=" hit surface";const m=N1(n),d=ls(m.g,o,"Stitching"),x=i==="hoodie"?h1():null,M=d1(),S=i==="hoodie"?p1(n):null;let C;const y=ls(Mo((x==null?void 0:x.count)||0,[],x==null?void 0:x.colors),a,"Kangaroo pocket");if(x){const V=y.geometry;V.setAttribute("flatPos",new Ee(x.flat,3)),V.setAttribute("sewing",new Ee(x.sewing,1)),V.setAttribute("ribs",new Ee(new Float32Array(x.count*4),4)),Fc(V),V.userData.flatPanel=!0}const R=ls(Mo(M.count,M.ids),c,"Embroidery");e.add(p,_,d,y,R);const T=i==="hoodie"?u1([2,n.hood.length-3].map(V=>[l,n.hood[V][7]]),[l,y]):null;T&&e.add(T.mesh);let E=t.dims,v=Ao(t),b=t;const P=n.fields,L=l.attributes.position.array,A=I1(n.pins.length,()=>[]);for(let[V,$,rt]of n.links)rt==="stretch"&&(A[V].push($*3),A[$].push(V*3));function D(V){jf(a.color,V),s1(a,V),T==null||T.style(a.color),o.color.copy(a.color).multiplyScalar(.88),Jf(c.color,a.color)}function U(V,$){var k;b=V,D(V),T&&(T.mesh.visible=((k=V.design)==null?void 0:k.cord)!==!1),o1(l,$||n,V),g.g.userData.detailed=bs(V),x&&Ru(y.geometry,V),v=Ao(V),g.g.userData.fabricIndex=V.mat,y.geometry.userData.fabricIndex=V.mat,a.userData.setTextile(V.mat,v),g.g.userData.terryTrim=y.geometry.userData.terryTrim=v,y.visible=i==="hoodie"&&!!V.pocket;const rt=a.userData.artwork.update(V);if(rt&&x&&!y.geometry.attributes.chestPanel&&y.geometry.setAttribute("chestPanel",new Ee(new Float32Array(x.count),1)),R.visible=!r&&!rt&&!!V.embroidery,$){u.fill(5);for(const{ids:H}of $.paths)for(const Z of H)u[Z]=0;for(let H=0;H<A.length;H++){const Z=H*3,Y=$.rest;if(u[H])for(const q of A[H])u[q/3]||(u[H]=ms(u[H],Xf(Y[Z]-Y[q],Y[Z+1]-Y[q+1],Y[Z+2]-Y[q+2])))}E=V.dims,l.attributes.flatPos.array.set($.rest),l.attributes.flatPos.needsUpdate=!0}g.style(V,$,rt)}U(t,n);function z(V,$,rt,k,H){const Z=n.torso,Y=ms(25,Ms(4,rt)),q=Fa(Y),at=Y-q,lt=k+48,B=Fa(lt)%48,Rt=(B+1)%48,Tt=lt-Fa(lt),Ct=Z[q][B]*3,_t=Z[q][Rt]*3,yt=Z[q+1][B]*3,Mt=Z[q+1][Rt]*3,N=Tt+at>1,w=N?Mt:Ct,K=N?Tt+at-1:1-Tt-at,X=N?1-at:Tt,ot=N?1-Tt:at,J=C||l.attributes.normal.array;for(let ut=0;ut<3;ut++){const ct=J[w+ut]*K+J[_t+ut]*X+J[yt+ut]*ot;V[$+ut]=L[w+ut]*K+L[_t+ut]*X+L[yt+ut]*ot+ct*H}}let I=t.dims.pocket,W=t.dims.length,G=t.dims.hem;const j=new Float32Array(L.length);function st(){const V=l.attributes.normal.array;j.set(V);for(let $=0;$<A.length;$++){const rt=$*3,k=A[$],H=j[rt],Z=j[rt+1],Y=j[rt+2];let q=H,at=Z,lt=Y;for(let Rt=0;Rt<k.length;Rt++){const Tt=k[Rt],Ct=j[Tt],_t=j[Tt+1],yt=j[Tt+2],Mt=.225*Ms(0,H*Ct+Z*_t+Y*yt)**2;q+=Mt*Ct,at+=Mt*_t,lt+=Mt*yt}const B=1/Math.sqrt(q*q+at*at+lt*lt+1e-20);V[rt]=q*B,V[rt+1]=at*B,V[rt+2]=lt*B}l.attributes.normal.needsUpdate=!0}function ft(V,$,rt=!1){L.set(V),So(l),st(),g.update(),m.update(L,l.attributes.normal.array);const k=E;if(S&&(y.visible||R.visible)&&(C=S(L,l.attributes.normal.array)),y.visible){const H=rt?1:.31;I+=(k.pocket-I)*H,W+=(k.length-W)*H,G+=(k.hem-G)*H;const Z=ms(1.35,I/(G*.326))*48/Oc,Y=ms(14.8,16*.57*I/Ms(13,W-k.band-24)),q=y.geometry;x.resize(Z,Y,I,v)&&(bs(b)&&Ru(q,b),q.attributes.flatPos.needsUpdate=q.attributes.sewing.needsUpdate=!0,q.index.count===x.ids.length?(q.index.array.set(x.ids),q.index.needsUpdate=!0):(q.dispose(),q.setIndex(new Is(x.ids,1))),q.attributes.color.array.set(x.colors),q.attributes.color.needsUpdate=!0),x.render(q.attributes.position.array,z),So(q)}R.visible&&(M.render(R.geometry.attributes.position.array,z),So(R.geometry)),T!=null&&T.mesh.visible&&T.update()}return{group:e,main:p,cloth:_,pocket:y,fields:P,recolor:D,style:U,update:ft}}const{abs:Mn,max:ge,min:Ue,floor:qr,sqrt:ws,sin:Oa,cos:ln,atan2:F1}=Math,tn=2*Math.PI,Ba=[];function O1(n){const[t,e,i,r,s,a]=Hu(n),{plain:o=0,ridge:c=0,grid:l=0}=ku(n),u=[];let h=n+83143;function f(){return h=Math.imul(h,1664525)+1013904223>>>0,h/2147483648-1}const p=256,g=new Float32Array(p*p);for(let x=0;x<g.length;x++)g[x]=f();const _=(x,M)=>g[(x&255)+((M&255)<<8)],m=new Float32Array(g.length);for(let x=0,M=0;x<p;x++)for(let S=0;S<p;S++,M++){const C=S/p,y=x/p,R=C*32+.046*Oa(9*tn*y)+.019*ln(27*tn*y),T=y*40+.06*Oa(4*tn*C)+.03*Oa(14*tn*C),E=R-qr(R)-.5,b=.61*ln(tn*(T-1.23*Mn(E)))+.29*ln(tn*E)-.25*ln(2*tn*E),P=.81*ln(tn*64*(C+y))+.19*ln(tn*64*(C-y));let L=0;for(let U=-7;U<=7;U++)L+=_(S+U,x);const A=.67*_(S,x)+.27*_(S+1,x)+.25*_(S,x-1);let D=i*b+r*P+s*A+a*L*.26;o&&(D+=o*ln(tn*48*C)*ln(tn*48*y)),c&&(D+=c*ln(tn*40*C)),l&&(D+=l*(ln(tn*16*C)+ln(tn*16*y))),m[M]=D}let d=m;for(let x=p;x>=2;x>>=1){u.push({tile:d,mask:x-1,size:x,scale:x/(2*t)});const M=new Float32Array(x*x/4);for(let S=0,C=0;S<x;S+=2)for(let y=0;y<x;y+=2){const R=S*x+y;M[C++]=(d[R]+d[R+1]+d[R+x]+d[R+x+1])*.25}d=M}return{nap:e,sizes:u}}function us(n,t,e){const{tile:i,size:r,mask:s,scale:a}=n,o=t*a,c=e*a,l=qr(o),u=qr(c),h=o-l,f=c-u,p=l&s,g=l+1&s,_=(u&s)*r,m=(u+1&s)*r;return(i[_+p]*(1-h)+i[_+g]*h)*(1-f)+(i[m+p]*(1-h)+i[m+g]*h)*f}function B1(n,t){var S,C,y,R,T,E,v;const{color:e,flatPos:i,position:r,normal:s,ribs:a}=n.attributes,o=n.userData.fabricIndex,c=Number.isInteger(o)&&Hu(o)?o:0,{nap:l,sizes:u}=Ba[c]??(Ba[c]=O1(c)),h=t.vertexColors&&(e==null?void 0:e.array),f=(i||r).array,p=s==null?void 0:s.array,g=(i==null?void 0:i.itemSize)||3,_=t.color,m=1+.16*ge(0,1-ge(_.r,_.g,_.b)*4),d=n.userData.detailed?(S=n.attributes.tailoring)==null?void 0:S.array:null,x=(C=n.attributes.chestPanel)==null?void 0:C.array,M=x&&((T=(R=(y=t.userData)==null?void 0:y.artwork)==null?void 0:R.map)!=null&&T.value)?t.userData.artwork:null;return{mark:M,chest:x,ink:M?new Float32Array(4):null,tailoring:d,secondary:(E=t.userData)==null?void 0:E.secondary,sizes:u,nap:l,terry:c===0,trim:n.userData.terryTrim,c:h,sewing:(v=n.attributes.sewing)==null?void 0:v.array,step:(e==null?void 0:e.itemSize)||3,p:f,stride:g,n:p,ribs:a==null?void 0:a.array,flat:g===2||n.userData.flatPanel,red:_.r*m,green:_.g*m,blue:_.b*m,grid:u[0],coarse:u[0],blend:0,ribFilter:0}}function z1(n,t,e,i,r,s,a,o){const{p:c,stride:l,ribs:u,sizes:h}=n;let f=0;for(let E=0;E<(n.flat?2:3);E++){const v=c[l*e+E]-c[l*t+E],b=c[l*i+E]-c[l*t+E],P=v*r+b*s,L=v*a+b*o;f+=P*P+L*L}const p=h[0].scale*ws(.5*f),g=Ue(h.length-1,ge(0,Math.log2(p)-.18)),_=qr(g);if(n.tailoring&&(n.pitch=p/h[0].scale),n.grid=h[_],n.coarse=h[Ue(h.length-1,_+1)],n.blend=g-_,n.ribFilter=n.pairFilter=0,!u||(t*=4,e*=4,i*=4,ge(u[t],u[e],u[i])<.15))return;const d=u[t+1]+u[e+1]+u[i+1],x=u[t+2]+u[e+2]+u[i+2],M=(u[e+2]-u[t+2])*d-(u[e+1]-u[t+1])*x,S=(u[i+2]-u[t+2])*d-(u[i+1]-u[t+1])*x,C=M*r+S*s,y=M*a+S*o,R=ge(u[t+3],u[e+3],u[i+3]),T=ws(C*C+y*y)*R*3/(tn*ge(.01,d*d+x*x));n.ribFilter=Ue(1,ge(0,(.31-T)*6)),n.pairFilter=Ue(1,ge(0,(.19-T)*12))}const k1=n=>n<.69?n:1-.0961/(n-.38),Bc=new Float32Array(16385);for(let n=0;n<Bc.length;n++){const t=k1(n/8192);Bc[n]=255*(t<=.0031308?12.92*t:1.055*t**(1/2.4)-.055)}const za=n=>Bc[ge(0,Ue(16384,n*8192+.5|0))];function H1(n,t,e,i,r,s,a,o,c,l,u,h){const{p:f,stride:p,n:g,ribs:_,grid:m,coarse:d,blend:x}=n,M=1-a-o,S=i*p,C=r*p,y=s*p,R=f[S]*M+f[C]*a+f[y]*o,T=f[S+1]*M+f[C+1]*a+f[y+1]*o;let E=us(m,R,T);if(x>.015&&(E+=(us(d,R,T)-E)*x),!n.flat&&g){const Y=g[S]*M+g[C]*a+g[y]*o,q=g[S+1]*M+g[C+1]*a+g[y+1]*o,at=f[S+2]*M+f[C+2]*a+f[y+2]*o;Mn(Y)>.12&&(E+=(us(m,at,T)-E)*Y*Y),Mn(q)>.12&&(E+=(us(m,R,at)-E)*q*q)}if(n.terry&&(E+=.29*us(n.sizes[1],.287*R+.014*T,.41*T-.002*R)),n.ribFilter>0){const Y=4*i,q=4*r,at=4*s,lt=_[Y]*M+_[q]*a+_[at]*o;if(lt>.22){const B=_[Y+1]*M+_[q+1]*a+_[at+1]*o,Rt=_[Y+2]*M+_[q+2]*a+_[at+2]*o,Tt=ge(_[Y+3],_[q+3],_[at+3]),Ct=ln(F1(Rt,B)*Tt-.4),_t=n.trim?.238*Ct-.164*(2*Ct*Ct-1)*n.pairFilter:.305*Ct-.072*(2*Ct*Ct-1);E+=n.ribFilter*Ue(1,(lt-.22)*1.55)*(_t-.44*E)}}const v=1/ws(ge(1e-4,c*c+l*l+u*u));c*=v,l*=v,u*=v;const b=-.607*c+.66*l+.443*u,P=ge(0,.83*c+.12*l+.544*u),L=ge(0,Mn(c)*.77+l*.42-u*.46),A=ge(0,b+.12)/1.12,D=(.188+.076*l+.217*P+.396*L*L)*(1-.31*h)+1.19*A*(1-.89*h),U=1-Ue(1,Mn(u)),z=ge(0,-.39*c+.412*l+.822*u),I=z*z*z,W=n.terry?.038+1.36*U*U+.47*I*I*(1+.4*E):.06+1.2*U*U+.33*I*I,G=n.nap*W*(.25+.75*D)*(1-.57*h);if(n.sewing){const Y=n.sewing,q=M*Y[i]+a*Y[r]+o*Y[s];if(n.trim&&q<1.11&&(E+=.41*ge(0,1-Mn(q-.77)/.123)-.27*ge(0,1-Mn(q-.88)/.18)),q<.65){const at=ge(0,1-Mn(q-.34)/.124),lt=ge(0,1-Mn(q-.42)/.18);E+=.53*at-.37*lt-.39*ge(0,1-q/.2)}}const j=1+E;let st=n.red,ft=n.green,V=n.blue;const $=n.tailoring;if($){const Y=4*i,q=4*r,at=4*s,lt=$[Y]*M+$[q]*a+$[at]*o,B=Ue(.42,ge(.055,.59*n.pitch));if(lt>-B){const Tt=Ue(1,.5+.5*lt/B),Ct=n.secondary;st+=(Ct.r-st)*Tt,ft+=(Ct.g-ft)*Tt,V+=(Ct.b-V)*Tt}const Rt=$[Y+1]*M+$[q+1]*a+$[at+1]*o;if(Rt<1.5){const Tt=$[Y+2]*M+$[q+2]*a+$[at+2]*o,Ct=$[Y+3]*M+$[q+3]*a+$[at+3]*o;if(Ue(Tt,Ct)>=-.002){const _t=1-.74*Ue(1,ge(0,.5+(.81-Rt)*.5/B)),yt=Ue(1,ge(0,.5+(.29-Rt)*.5/B)),Mt=.28+.13*ln(Tt*19.63)*Ue(1,ge(0,(.24-n.pitch)/.16)),N=Ue(1,ge(0,.5+(.5-Rt)*.5/B))*Ue(1,ge(0,(1.36-Mn(Tt-1.62))/.23)),w=Mt*yt*(1-N)+(.32+.21*ln(7.5*Rt))*N,K=_t*(1-yt)*(1-N);st=st*K+w,ft=ft*K+w,V=V*K+w}}}if(n.mark&&!n.back){const{chest:Y,ink:q,mark:at}=n;Y[i]*M+Y[r]*a+Y[s]*o>.99&&w1(at,R,n.flat?-T:T,q)&&(st=st*(1-q[3])+q[0],ft=ft*(1-q[3])+q[1],V=V*(1-q[3])+q[2])}let rt=j*(st*D+G),k=j*(ft*D+G),H=j*(V*D+G);const Z=n.c;Z&&(i*=n.step,r*=n.step,s*=n.step,rt*=Z[i]*M+Z[r]*a+Z[s]*o,k*=Z[i+1]*M+Z[r+1]*a+Z[s+1]*o,H*=Z[i+2]*M+Z[r+2]*a+Z[s+2]*o),t[e]=za(rt),t[e+1]=za(k),t[e+2]=za(H)}function Uu(n,t,e,i){const r=(n-t)*i;return r/ws(r*r+e*e)*ge(0,1-Mn(r)*.105)}function V1(n,t,e,i,r){const s=[];function a(o,c,l){const u=Math.round(o/r),h=Math.round(c/r);if(!u&&!h)return;const f=ws(u*u+h*h)*r;s.push({dx:Mn(u),dy:Mn(h),offset:h*t+u,r:f,weight:l})}return a(.2,0,.13),a(0,.2,.13),a(.36,.36,.096),a(-.36,.36,.096),a(1.12,.25,.089),a(-.25,1.12,.089),a(1.75,2.12,.081),a(-2.12,1.75,.081),(o,c,l)=>{const u=n[o],h=Ue(c*2,t-1-c*2),f=Ue(l*2,e-1-l*2);let p=0;for(let g=0;g<s.length;g++){const{dx:_,dy:m,offset:d,r:x,weight:M}=s[g];if(h<_||f<m||!Number.isFinite(n[o+d])||!Number.isFinite(n[o-d]))continue;const S=Uu(u,n[o+d],x,i)+Uu(u,n[o-d],x,i);p+=M*ge(0,S-.095)}return 1-Ue(.48,p)}}function Iu(n,t,e,i,r){const s=1/(2*r+1);for(let a=0;a<i;a++){const o=a*e;let c=0;for(let l=0;l<Ue(e,r);l++)c+=n[o+l];for(let l=0;l<e;l++)l+r<e&&(c+=n[o+l+r]),l>r&&(c-=n[o+l-r-1]),t[l*i+a]=c*s}}function Nu(n,t,e,i,r){const s=n.slice();for(let a=0;a<3;a++)Iu(s,r,t,e,i),Iu(r,s,e,t,i);return s}function Fu(n,t,e,i,r){const s=qr(i),a=qr(r),o=i-s,c=r-a,l=a*t+s;return s<0||a<0||s>=t-1||a>=e-1?0:(n[l]*(1-o)+n[l+1]*o)*(1-c)+(n[l+t]*(1-o)+n[l+t+1]*o)*c}function G1(n,t,e,i){const r=Math.ceil(t/2),s=Math.ceil(e/2),a=new Float32Array(r*s),o=new Float32Array(r*s);for(let h=0,f=3;h<e;h++)for(let p=0;p<t;p++,f+=4)a[(h>>1)*r+(p>>1)]+=n[f]/1020;const c=Ue(1/(2*i),r/32,s/32),l=Nu(a,r,s,ge(1,Math.round(.35*c)),o),u=Nu(a,r,s,ge(1,Math.round(1.31*c)),o);for(let h=0,f=0;h<e;h++)for(let p=0;p<t;p++,f+=4){const g=n[f+3]/255;if(g===1)continue;const _=p*.5-.25,m=h*.5-.25,x=(.265*Fu(l,r,s,_-.21*c,m-.28*c)+.178*Fu(u,r,s,_-.79*c,m-.94*c))*(1-g);if(x<.00196)continue;const M=g+x;n[f]=(n[f]*g+33*x)/M,n[f+1]=(n[f+1]*g+29*x)/M,n[f+2]=(n[f+2]*g+33*x)/M,n[f+3]=M*255}}const{abs:qf,ceil:Ou,floor:Bu,max:rn,min:yn,round:Li,sqrt:Or}=Math,zc=new Float32Array(8193);for(let n=0;n<zc.length;n++){const t=n/8192;zc[n]=255*(t<=.0031308?12.92*t:1.055*t**(1/2.4)-.055)}const ka=n=>zc[yn(8192,rn(0,Li(n*8192)))],sn=448,W1=new _e().set(.59,0,.807,0,.532,.752,-.389,0,.607,-.66,-.443,0,0,0,0,1),X1=new _e().set(.864,0,.503,0,.252,.866,-.432,0,.435,-.5,-.748,0,0,0,0,1);function q1(n,t,e){const i=t.array,r=e.elements,s=sn/190,a=sn*.5-.5;for(let o=0,c=0;o<i.length;o+=3,c+=6){const l=i[o],u=i[o+1],h=i[o+2];n[c]=a+s*(r[0]*l+r[4]*u+r[8]*h+r[12]),n[c+1]=a+s*(r[1]*l+r[5]*u+r[9]*h+r[13]),n[c+2]=r[2]*l+r[6]*u+r[10]*h+r[14]}}function Y1(n,t,e,i){if(i<.07)return 0;const r=Li(n[t]),s=Li(n[t+1]);if(r<6||s<6||r>=sn-6||s>=sn-6)return 0;const a=r+s*sn,o=n[t+2]-.2,c=o-.58/i,l=o-1.32/i,u=o-3.15/i,h=sn,f=(e[a]<c)*2+(e[a-1]<l)+(e[a+1]<l)+(e[a-h]<l)+(e[a+h]<l),p=(e[a-3-h]<u)+(e[a+3+h]<u)+(e[a+1-3*h]<u)+(e[a-1+3*h]<u),g=(e[a-4+4*h]<u)+(e[a+4-4*h]<u)+(e[a+4+4*h]<u)+(e[a-4-4*h]<u);return(f*.075+p*.075+g*.0625)*yn(1,(i-.07)*4)}const gs=[];let Yf=0;for(let n=-8;n<=8;n++)for(let t=-8;t<=8;t++){const e=Or(t*t+n*n);if(e>8||e>2&&(t+n)%2)continue;const i=1/(1+.13*e*e);gs.push(n*sn+t,(e+.55)*190/sn,i),Yf+=i}function $1(n,t,e,i){if(i<.07)return 0;const r=Li(n[t]),s=Li(n[t+1]);if(r<8||s<8||r>=sn-8||s>=sn-8)return 0;const a=r+s*sn,o=n[t+2]-.2,c=Or(rn(0,1-i*i))/i;let l=0;for(let u=0;u<gs.length;u+=3){const h=gs[u+1],f=o-e[a+gs[u]]-h*c;f>0&&(l+=yn(1,f/(.47+1.05*h))*gs[u+2])}return l*yn(.76,(i-.07)*4)/Yf}function K1(n,t,e,i,r,s,a,o,c,l,u,h){const{position:f,normal:p,color:g}=t.attributes,_=f.array,m=p==null?void 0:p.array,d=e.vertexColors&&(g==null?void 0:g.array),x=i.elements,M=r.elements,S=e.color,C=S.r,y=S.g,R=S.b,E=.008+.034*(1-(e.roughness??.85)),v=!e.isMeshBasicMaterial,b=e.polygonOffset?e.polygonOffsetUnits*1e-6:0,P=(s-1)*.5,L=(a-1)*.5;for(let A=0,D=0,U=0;A<_.length;A+=3,D+=9,U+=(g==null?void 0:g.itemSize)||3){const z=_[A],I=_[A+1],W=_[A+2];n[D]=P+(x[0]*z+x[4]*I+x[8]*W+x[12])*s*.5,n[D+1]=L-(x[1]*z+x[5]*I+x[9]*W+x[13])*a*.5,n[D+2]=x[2]*z+x[6]*I+x[10]*W+x[14]+b;let G=0,j=0,st=1;if(v&&m){const ft=m[A],V=m[A+1],$=m[A+2];G=M[0]*ft+M[3]*V+M[6]*$,j=M[1]*ft+M[4]*V+M[7]*$,st=M[2]*ft+M[5]*V+M[8]*$;const rt=1/(Or(G*G+j*j+st*st)||1);G*=rt,j*=rt,st*=rt}if(l){const ft=-(u[2]*G+u[6]*j+u[10]*st);n[D+3]=G,n[D+4]=j,n[D+5]=st,n[D+6]=o?h(o,A*2,c,ft):0,n[D+7]=o?h(o,A*2,c,-ft):0;continue}for(let ft=D+3;ft<=D+6;ft+=3){let V=1,$=0;if(v){const rt=rn(0,-.607*G+.66*j+.443*st),k=rn(0,.83*G+.12*j+.544*st),H=rn(0,qf(G)*.77+j*.42-st*.46),Z=o?h(o,A*2,c,rt):0;V=(.27+.095*j+.24*k+.39*H*H)*(1-.19*Z)+.84*rt*(1-.83*Z);const Y=rn(0,-.357*G+.389*j+.849*st),q=Y*Y,at=q*q;$=(E*at*at*q+.017*H*H*H)*(1-.65*Z)}n[ft]=ka((C*V+$)*(d?d[U]:1)),n[ft+1]=ka((y*V+$)*(d?d[U+1]:1)),n[ft+2]=ka((R*V+$)*(d?d[U+2]:1)),G=-G,j=-j,st=-st}}}function zu(n,t,e,i,r,s,a,o,c,l){const u=s?9:6;for(let h=e;h+2<i;h+=3){let f=(t?t[h]:h)*u,p=(t?t[h+1]:h+1)*u,g=(t?t[h+2]:h+2)*u,_=!1;if(n[f+1]>n[p+1]){const yt=f;f=p,p=yt,_=!_}if(n[p+1]>n[g+1]){const yt=p;p=g,g=yt,_=!_}if(n[f+1]>n[p+1]){const yt=f;f=p,p=yt,_=!_}const m=n[f],d=n[f+1],x=n[p+1],M=n[g+1],S=rn(0,Ou(d)),C=yn(o-1,Bu(M));if(S>C)continue;const y=n[p]-m,R=x-d,T=n[g]-m,E=M-d,v=y*E-T*R;if(!(qf(v)>1e-7))continue;const b=n[f+2],P=n[p+2]-b,L=n[g+2]-b,A=s&&v>0!==_;l!=null&&l.mark&&(l.back=A);const D=A&&!l?6:3,U=n[f+D],z=n[f+D+1],I=n[f+D+2],W=n[p+D]-U,G=n[p+D+1]-z,j=n[p+D+2]-I,st=n[g+D]-U,ft=n[g+D+1]-z,V=n[g+D+2]-I,$=T/E,rt=R?y/R:0,k=E===R?0:(T-y)/(E-R),H=E/v,Z=-R/v,Y=-T/v,q=y/v,at=P*H+L*Z,lt=P*Y+L*q,B=f/9,Rt=p/9,Tt=g/9,Ct=A?-1:1,_t=A?7:6;l&&z1(l,B,Rt,Tt,H,Z,Y,q);for(let yt=S;yt<=C;yt++){const Mt=yt-d,N=m+Mt*$,w=yt<x||x===M?m+Mt*rt:n[p]+(yt-x)*k,K=rn(0,Ou(yn(N,w)-1e-6)),X=yn(a-1,Bu(rn(N,w)+1e-6));if(K>X)continue;const ot=K-m;let J=b+ot*at+Mt*lt;if(!s){for(let xt=yt*a+K,gt=yt*a+X;xt<=gt;xt++,J+=at)J<r[xt]&&(r[xt]=J);continue}let ut=ot*H+Mt*Y,ct=ot*Z+Mt*q;for(let xt=yt*a+K,gt=yt*a+X;xt<=gt;xt++,J+=at,ut+=H,ct+=Z){if(J>r[xt]||J<-1||J>1)continue;r[xt]=J;const it=xt*4;if(l){const vt=n[f+_t]*(1-ut-ct)+n[p+_t]*ut+n[g+_t]*ct;H1(l,s,it,B,Rt,Tt,ut,ct,Ct*(U+ut*W+ct*st),Ct*(z+ut*G+ct*ft),Ct*(I+ut*j+ct*V),vt),s[it+3]=c;continue}s[it]=U+ut*W+ct*st,s[it+1]=z+ut*G+ct*ft,s[it+2]=I+ut*j+ct*V,s[it+3]=c}}}}function Z1(n,t,e,i,r){const s=e*8;for(let a=0,o=0;a<i;a++)for(let c=0,l=a*2*s;c<e;c++,l+=8,o+=4){const u=n[l+3],h=n[l+7],f=n[l+s+3],p=n[l+s+7],g=u+h+f+p;if(g===0)continue;const _=r&&g===1020?r(l/4,c,a):1;for(let m=0;m<3;m++){const d=l+m;t[o+m]=_*(u*n[d]+h*n[d+4]+f*n[d+s]+p*n[d+s+4])/g}t[o+3]=g/4}}function pv(n,{antialias:t=!1,backdrop:e=!1}={}){const i=n.getContext("2d",{alpha:!0});if(!i)throw new Error("Canvas 2D unavailable");let r,s,a,o,c,l,u=new Float32Array(0);const h=new _e,f=new _e,p=new jt,g=new _e,_=new _e,m=new _e().makeTranslation(0,25,0),d=e&&t?X1:W1,x=new WeakMap,M=new Float32Array(sn*sn);function S(T,E,v=!1){T=rn(1,T),E=rn(1,E);const b=t?yn(1,Or(145e4/(T*E))):v?yn(1,Or(27e4/(T*E))):yn(rn(1.2,globalThis.devicePixelRatio||1),1.7,Or(59e4/(T*E))),P=rn(1,Li(T*b)),L=rn(1,Li(E*b));r&&n.width===P&&n.height===L||(n.width=P,n.height=L,r=i.createImageData(P,L),o=t?2*P:P,c=t?2*L:L,s=t?new Uint8ClampedArray(o*c*4):r.data,a=new Float32Array(o*c))}function C(T,E,v,b,P){var z,I,W,G;if(!(E!=null&&E.visible)||!E.color||E.isShadowMaterial||E.opacity<=0||b<=v)return;const L=T.attributes.position.count*9;L>u.length&&(u=new Float32Array(L));const A=((W=(I=(z=E.userData)==null?void 0:z.artwork)==null?void 0:I.map)==null?void 0:W.value)&&T.attributes.chestPanel,D=(t||T.userData.detailed||A)&&!E.isMeshBasicMaterial&&(T.attributes.flatPos||Number.isInteger(T.userData.fabricIndex))?B1(T,E):null;D&&(l=!0),K1(u,T,E,f,p,o,c,P,M,D,d.elements,t?$1:Y1);const U=E.transparent?Li(255*E.opacity):255;zu(u,(G=T.index)==null?void 0:G.array,v,b,a,s,o,c,U,D)}function y(T,E){if(r){if(l=!1,s.fill(0),a.fill(1/0),T.updateMatrixWorld(),E.updateMatrixWorld(),M.fill(1/0),g.copy(E.matrixWorldInverse).setPosition(0,0,0).multiply(m).premultiply(d),T.traverseVisible(v=>{var A,D,U,z;if(!v.isMesh||v.userData.skipSoftware||!v.layers.test(E.layers)||!(v.castShadow||v.receiveShadow))return;const b=v.geometry,P=b.attributes.position;if(!P||((A=v.material)==null?void 0:A.visible)===!1||(D=v.material)!=null&&D.isShadowMaterial)return;let L=x.get(v);if((!L||L.length<P.count*6)&&(L=new Float32Array(P.count*6),x.set(v,L)),q1(L,P,_.multiplyMatrices(g,v.matrixWorld)),v.castShadow){const I=b.drawRange.start,W=yn(I+b.drawRange.count,((U=b.index)==null?void 0:U.count)??P.count);zu(L,(z=b.index)==null?void 0:z.array,I,W,M,null,sn,sn,255)}}),T.traverseVisible(v=>{var U;if(!v.isMesh||v.userData.skipSoftware||!v.layers.test(E.layers))return;const b=v.geometry,P=v.material;if(!b.attributes.position)return;h.multiplyMatrices(E.matrixWorldInverse,v.matrixWorld),f.multiplyMatrices(E.projectionMatrix,h),p.getNormalMatrix(h);const L=b.drawRange.start,A=yn(L+b.drawRange.count,((U=b.index)==null?void 0:U.count)??b.attributes.position.count),D=v.receiveShadow?x.get(v):null;if(Array.isArray(P))for(const z of b.groups)C(b,P[z.materialIndex],rn(L,z.start),yn(A,z.start+z.count),D);else C(b,P,L,A,D)}),t){r.data.fill(0);const v=E.isOrthographicCamera?(E.top-E.bottom)/E.zoom/c:0,b=l&&v>0?V1(a,o,c,(E.far-E.near)/2,v):null;Z1(s,r.data,n.width,n.height,b),e&&b&&G1(r.data,n.width,n.height,2*v)}i.putImageData(r,0,0)}}function R(){s=r=a=null,u=new Float32Array(0),n.width=n.height=1}return{setSize:S,render:y,dispose:R}}export{Vn as A,Ee as B,d1 as C,ev as D,s1 as E,qn as F,tv as H,_s as M,mf as O,ih as P,nv as R,Q1 as S,mt as V,J1 as W,D_ as a,_u as b,cv as c,lv as d,uv as e,fv as f,ov as g,iv as h,dv as i,Ao as j,sv as k,Cc as l,m_ as m,rv as n,th as o,av as p,Yr as q,Jc as r,pv as s,p_ as t,En as u,A1 as v,hv as w,Pn as x,u1 as y,Ls as z};
