import{az as hu,aH as _f,t as $t,f as Oc,u as Bc,aF as vf,aI as xf,aJ as du,aD as Mf,aE as Sf,aK as pu}from"./index-BMAwiYpT.js";const yf=[[["K-44",307,1.01,52.61,6.5,24.09,8.74],["K-30",389,1.13,56.66,6.5,19.55,47.79]],[["K-39",298,.95,48.21,8.4,23.94,23.53]],[["K-23",324,1.55,83.33,2,11.09,15.71]],[["K-25",397,1.64,84.61,2,17.08,1.57]],[["K-19",146,.51,40.1,8,24.9,25.54],["K-10",211,.52,40.15,7,26.66,30.95],["K-36",276,.67,52.92,7.29,21.08,30.64]],[["K-43",277,1.12,43.28,9.67,20.28,26.72]],[["W-18",255,.69,67.68,8,11.51,37.21]]],wi=(n,t,e)=>Math.max(t,Math.min(e,n));function Ef(n,t){const e=hu(n),i=yf[e];let r=i[0],s=r;for(const c of i){if(s=c,c[1]>=t)break;r=c}t===s[1]&&(r=s);const o=r===s?0:(t-r[1])/(s[1]-r[1]),a=c=>r[c]+(s[c]-r[c])*o;return{proxy:e!==n,ids:r===s?[r[0]]:[r[0],s[0]],gsm:a(1),mm:a(2),dc:a(3),folds:a(4),height:a(5),uneven:a(6)}}function fo(n){const t=wi(Number(n==null?void 0:n.weight)||360,125,600),e=Ef(n==null?void 0:n.mat,t),i=_f(n==null?void 0:n.mat),r=wi(t/e.gsm,.6,1.65),s=Math.sqrt((100-e.dc)/50),o=e.height/22,a=wi((.72*s+.28*o)*r**-.32*i,.5,1.23),c=wi((7.5/e.folds)**.6/Math.sqrt(i),.81,1.42),l=(n==null?void 0:n.mat)===5?(3.08/1.44*(1.31/1.09))**.3:1;return{compliance:wi(s**2*i/Math.sqrt(r),.5,1.35),softness:a,spacing:c,grain:l,depth:wi((.65*o+.35*s)*r**-.28*i,.49,1.3),skew:wi(e.uneven/100,.05,.42),skin:(e.mm*r**.5-1)/20}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const xc="170",bf=0,zc=1,Tf=2,mu=1,Af=2,jn=3,Ti=0,ln=1,Mn=2,Si=0,Sr=1,kc=2,Hc=3,Vc=4,wf=5,ki=100,Rf=101,Cf=102,Pf=103,Df=104,Lf=200,Uf=201,If=202,Nf=203,Ma=204,Sa=205,Ff=206,Of=207,Bf=208,zf=209,kf=210,Hf=211,Vf=212,Gf=213,Wf=214,ya=0,Ea=1,ba=2,wr=3,Ta=4,Aa=5,wa=6,Ra=7,gu=0,Xf=1,qf=2,yi=0,Yf=1,$f=2,jf=3,Kf=4,Zf=5,Jf=6,Qf=7,_u=300,Rr=301,Cr=302,Ca=303,Pa=304,ho=306,io=1e3,Vi=1001,Da=1002,yn=1003,th=1004,ys=1005,Tn=1006,vo=1007,ei=1008,oi=1009,vu=1010,xu=1011,as=1012,Mc=1013,Xi=1014,ni=1015,ps=1016,Sc=1017,yc=1018,Pr=1020,Mu=35902,Su=1021,yu=1022,Nn=1023,Eu=1024,bu=1025,yr=1026,Dr=1027,Tu=1028,Ec=1029,Au=1030,bc=1031,Tc=1033,Ys=33776,$s=33777,js=33778,Ks=33779,La=35840,Ua=35841,Ia=35842,Na=35843,Fa=36196,Oa=37492,Ba=37496,za=37808,ka=37809,Ha=37810,Va=37811,Ga=37812,Wa=37813,Xa=37814,qa=37815,Ya=37816,$a=37817,ja=37818,Ka=37819,Za=37820,Ja=37821,Zs=36492,Qa=36494,tc=36495,wu=36283,ec=36284,nc=36285,ic=36286,eh=3200,nh=3201,Ru=0,ih=1,vi="",vn="srgb",Or="srgb-linear",po="linear",ve="srgb",Yi=7680,Gc=519,rh=512,sh=513,oh=514,Cu=515,ah=516,ch=517,lh=518,uh=519,Wc=35044,Ac=35048,Xc="300 es",ii=2e3,ro=2001;class Br{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const r=this._listeners[t];if(r!==void 0){const s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}}const We=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xo=Math.PI/180,rc=180/Math.PI;function ms(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(We[n&255]+We[n>>8&255]+We[n>>16&255]+We[n>>24&255]+"-"+We[t&255]+We[t>>8&255]+"-"+We[t>>16&15|64]+We[t>>24&255]+"-"+We[e&63|128]+We[e>>8&255]+"-"+We[e>>16&255]+We[e>>24&255]+We[i&255]+We[i>>8&255]+We[i>>16&255]+We[i>>24&255]).toLowerCase()}function cn(n,t,e){return Math.max(t,Math.min(e,n))}function fh(n,t){return(n%t+t)%t}function Mo(n,t,e){return(1-e)*n+e*t}function kr(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function on(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class le{constructor(t=0,e=0){le.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(cn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*r+t.x,this.y=s*r+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class jt{constructor(t,e,i,r,s,o,a,c,l){jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,c,l)}set(t,e,i,r,s,o,a,c,l){const u=this.elements;return u[0]=t,u[1]=r,u[2]=a,u[3]=e,u[4]=s,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],f=i[7],h=i[2],m=i[5],g=i[8],_=r[0],p=r[3],d=r[6],x=r[1],S=r[4],M=r[7],L=r[2],y=r[5],C=r[8];return s[0]=o*_+a*x+c*L,s[3]=o*p+a*S+c*y,s[6]=o*d+a*M+c*C,s[1]=l*_+u*x+f*L,s[4]=l*p+u*S+f*y,s[7]=l*d+u*M+f*C,s[2]=h*_+m*x+g*L,s[5]=h*p+m*S+g*y,s[8]=h*d+m*M+g*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-i*s*u+i*a*c+r*s*l-r*o*c}invert(){const t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],f=u*o-a*l,h=a*c-u*s,m=l*s-o*c,g=e*f+i*h+r*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=f*_,t[1]=(r*l-u*i)*_,t[2]=(a*i-r*o)*_,t[3]=h*_,t[4]=(u*e-r*c)*_,t[5]=(r*s-a*e)*_,t[6]=m*_,t[7]=(i*c-l*e)*_,t[8]=(o*e-i*s)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,s,o,a){const c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-r*l,r*c,-r*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(So.makeScale(t,e)),this}rotate(t){return this.premultiply(So.makeRotation(-t)),this}translate(t,e){return this.premultiply(So.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const So=new jt;function Pu(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function so(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function hh(){const n=so("canvas");return n.style.display="block",n}const qc={};function Jr(n){n in qc||(qc[n]=!0,console.warn(n))}function dh(n,t,e){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}function ph(n){const t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function mh(n){const t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const se={enabled:!0,workingColorSpace:Or,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ve&&(n.r=si(n.r),n.g=si(n.g),n.b=si(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ve&&(n.r=Er(n.r),n.g=Er(n.g),n.b=Er(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===vi?po:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function si(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Er(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const Yc=[.64,.33,.3,.6,.15,.06],$c=[.2126,.7152,.0722],jc=[.3127,.329],Kc=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zc=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);se.define({[Or]:{primaries:Yc,whitePoint:jc,transfer:po,toXYZ:Kc,fromXYZ:Zc,luminanceCoefficients:$c,workingColorSpaceConfig:{unpackColorSpace:vn},outputColorSpaceConfig:{drawingBufferColorSpace:vn}},[vn]:{primaries:Yc,whitePoint:jc,transfer:ve,toXYZ:Kc,fromXYZ:Zc,luminanceCoefficients:$c,outputColorSpaceConfig:{drawingBufferColorSpace:vn}}});let $i;class gh{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{$i===void 0&&($i=so("canvas")),$i.width=t.width,$i.height=t.height;const i=$i.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=$i}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=so("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const r=i.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=si(s[o]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(si(e[i]/255)*255):e[i]=si(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let _h=0;class Du{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:_h++}),this.uuid=ms(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(yo(r[o].image)):s.push(yo(r[o]))}else s=yo(r);i.url=s}return e||(t.images[this.uuid]=i),i}}function yo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?gh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let vh=0;class rn extends Br{constructor(t=rn.DEFAULT_IMAGE,e=rn.DEFAULT_MAPPING,i=Vi,r=Vi,s=Tn,o=ei,a=Nn,c=oi,l=rn.DEFAULT_ANISOTROPY,u=vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vh++}),this.uuid=ms(),this.name="",this.source=new Du(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==_u)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case io:t.x=t.x-Math.floor(t.x);break;case Vi:t.x=t.x<0?0:1;break;case Da:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case io:t.y=t.y-Math.floor(t.y);break;case Vi:t.y=t.y<0?0:1;break;case Da:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=_u;rn.DEFAULT_ANISOTROPY=1;class be{constructor(t=0,e=0,i=0,r=1){be.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,r){return this.x=t,this.y=e,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*i+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,r,s;const c=t.elements,l=c[0],u=c[4],f=c[8],h=c[1],m=c[5],g=c[9],_=c[2],p=c[6],d=c[10];if(Math.abs(u-h)<.01&&Math.abs(f-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+_)<.1&&Math.abs(g+p)<.1&&Math.abs(l+m+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(l+1)/2,M=(m+1)/2,L=(d+1)/2,y=(u+h)/4,C=(f+_)/4,w=(g+p)/4;return S>M&&S>L?S<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(S),r=y/i,s=C/i):M>L?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=y/r,s=w/r):L<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(L),i=C/s,r=w/s),this.set(i,r,s,e),this}let x=Math.sqrt((p-g)*(p-g)+(f-_)*(f-_)+(h-u)*(h-u));return Math.abs(x)<.001&&(x=1),this.x=(p-g)/x,this.y=(f-_)/x,this.z=(h-u)/x,this.w=Math.acos((l+m+d-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class xh extends Br{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new be(0,0,t,e),this.scissorTest=!1,this.viewport=new be(0,0,t,e);const r={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new rn(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,r=t.textures.length;i<r;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Du(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class qi extends xh{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Lu extends rn{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=yn,this.minFilter=yn,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Mh extends rn{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=yn,this.minFilter=yn,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class gs{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,s,o,a){let c=i[r+0],l=i[r+1],u=i[r+2],f=i[r+3];const h=s[o+0],m=s[o+1],g=s[o+2],_=s[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=f;return}if(a===1){t[e+0]=h,t[e+1]=m,t[e+2]=g,t[e+3]=_;return}if(f!==_||c!==h||l!==m||u!==g){let p=1-a;const d=c*h+l*m+u*g+f*_,x=d>=0?1:-1,S=1-d*d;if(S>Number.EPSILON){const L=Math.sqrt(S),y=Math.atan2(L,d*x);p=Math.sin(p*y)/L,a=Math.sin(a*y)/L}const M=a*x;if(c=c*p+h*M,l=l*p+m*M,u=u*p+g*M,f=f*p+_*M,p===1-a){const L=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=L,l*=L,u*=L,f*=L}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,r,s,o){const a=i[r],c=i[r+1],l=i[r+2],u=i[r+3],f=s[o],h=s[o+1],m=s[o+2],g=s[o+3];return t[e]=a*g+u*f+c*m-l*h,t[e+1]=c*g+u*h+l*f-a*m,t[e+2]=l*g+u*m+a*h-c*f,t[e+3]=u*g-a*f-c*h-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(r/2),f=a(s/2),h=c(i/2),m=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=h*u*f+l*m*g,this._y=l*m*f-h*u*g,this._z=l*u*g+h*m*f,this._w=l*u*f-h*m*g;break;case"YXZ":this._x=h*u*f+l*m*g,this._y=l*m*f-h*u*g,this._z=l*u*g-h*m*f,this._w=l*u*f+h*m*g;break;case"ZXY":this._x=h*u*f-l*m*g,this._y=l*m*f+h*u*g,this._z=l*u*g+h*m*f,this._w=l*u*f-h*m*g;break;case"ZYX":this._x=h*u*f-l*m*g,this._y=l*m*f+h*u*g,this._z=l*u*g-h*m*f,this._w=l*u*f+h*m*g;break;case"YZX":this._x=h*u*f+l*m*g,this._y=l*m*f+h*u*g,this._z=l*u*g-h*m*f,this._w=l*u*f-h*m*g;break;case"XZY":this._x=h*u*f-l*m*g,this._y=l*m*f-h*u*g,this._z=l*u*g+h*m*f,this._w=l*u*f+h*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],r=e[4],s=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],f=e[10],h=i+a+f;if(h>0){const m=.5/Math.sqrt(h+1);this._w=.25/m,this._x=(u-c)*m,this._y=(s-l)*m,this._z=(o-r)*m}else if(i>a&&i>f){const m=2*Math.sqrt(1+i-a-f);this._w=(u-c)/m,this._x=.25*m,this._y=(r+o)/m,this._z=(s+l)/m}else if(a>f){const m=2*Math.sqrt(1+a-i-f);this._w=(s-l)/m,this._x=(r+o)/m,this._y=.25*m,this._z=(c+u)/m}else{const m=2*Math.sqrt(1+f-i-a);this._w=(o-r)/m,this._x=(s+l)/m,this._y=(c+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(cn(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,r=t._y,s=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=i*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-i*l,this._z=s*u+o*l+i*c-r*a,this._w=o*u-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,r=this._y,s=this._z,o=this._w;let a=o*t._w+i*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const c=1-a*a;if(c<=Number.EPSILON){const m=1-e;return this._w=m*o+e*this._w,this._x=m*i+e*this._x,this._y=m*r+e*this._y,this._z=m*s+e*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),f=Math.sin((1-e)*u)/l,h=Math.sin(e*u)/l;return this._w=o*f+this._w*h,this._x=i*f+this._x*h,this._y=r*f+this._y*h,this._z=s*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ot{constructor(t=0,e=0,i=0){ot.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Jc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Jc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*r,this.y=s[1]*e+s[4]*i+s[7]*r,this.z=s[2]*e+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,r=this.z,s=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*r-a*i),u=2*(a*e-s*r),f=2*(s*i-o*e);return this.x=e+c*l+o*f-a*u,this.y=i+c*u+a*l-s*f,this.z=r+c*f+s*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*r,this.y=s[1]*e+s[5]*i+s[9]*r,this.z=s[2]*e+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,r=t.y,s=t.z,o=e.x,a=e.y,c=e.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Eo.copy(this).projectOnVector(t),this.sub(Eo)}reflect(t){return this.sub(Eo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(cn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Eo=new ot,Jc=new gs;class _s{constructor(t=new ot(1/0,1/0,1/0),e=new ot(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Rn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Rn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Rn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Rn):Rn.fromBufferAttribute(s,o),Rn.applyMatrix4(t.matrixWorld),this.expandByPoint(Rn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Es.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Es.copy(i.boundingBox)),Es.applyMatrix4(t.matrixWorld),this.union(Es)}const r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Rn),Rn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Hr),bs.subVectors(this.max,Hr),ji.subVectors(t.a,Hr),Ki.subVectors(t.b,Hr),Zi.subVectors(t.c,Hr),li.subVectors(Ki,ji),ui.subVectors(Zi,Ki),Ri.subVectors(ji,Zi);let e=[0,-li.z,li.y,0,-ui.z,ui.y,0,-Ri.z,Ri.y,li.z,0,-li.x,ui.z,0,-ui.x,Ri.z,0,-Ri.x,-li.y,li.x,0,-ui.y,ui.x,0,-Ri.y,Ri.x,0];return!bo(e,ji,Ki,Zi,bs)||(e=[1,0,0,0,1,0,0,0,1],!bo(e,ji,Ki,Zi,bs))?!1:(Ts.crossVectors(li,ui),e=[Ts.x,Ts.y,Ts.z],bo(e,ji,Ki,Zi,bs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Rn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Rn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Wn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Wn=[new ot,new ot,new ot,new ot,new ot,new ot,new ot,new ot],Rn=new ot,Es=new _s,ji=new ot,Ki=new ot,Zi=new ot,li=new ot,ui=new ot,Ri=new ot,Hr=new ot,bs=new ot,Ts=new ot,Ci=new ot;function bo(n,t,e,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Ci.fromArray(n,s);const a=r.x*Math.abs(Ci.x)+r.y*Math.abs(Ci.y)+r.z*Math.abs(Ci.z),c=t.dot(Ci),l=e.dot(Ci),u=i.dot(Ci);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const Sh=new _s,Vr=new ot,To=new ot;class wc{constructor(t=new ot,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Sh.setFromPoints(t).getCenter(i);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Vr.subVectors(t,this.center);const e=Vr.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(Vr,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(To.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Vr.copy(t.center).add(To)),this.expandByPoint(Vr.copy(t.center).sub(To))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Xn=new ot,Ao=new ot,As=new ot,fi=new ot,wo=new ot,ws=new ot,Ro=new ot;class Uu{constructor(t=new ot,e=new ot(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Xn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Xn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Xn.copy(this.origin).addScaledVector(this.direction,e),Xn.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){Ao.copy(t).add(e).multiplyScalar(.5),As.copy(e).sub(t).normalize(),fi.copy(this.origin).sub(Ao);const s=t.distanceTo(e)*.5,o=-this.direction.dot(As),a=fi.dot(this.direction),c=-fi.dot(As),l=fi.lengthSq(),u=Math.abs(1-o*o);let f,h,m,g;if(u>0)if(f=o*c-a,h=o*a-c,g=s*u,f>=0)if(h>=-g)if(h<=g){const _=1/u;f*=_,h*=_,m=f*(f+o*h+2*a)+h*(o*f+h+2*c)+l}else h=s,f=Math.max(0,-(o*h+a)),m=-f*f+h*(h+2*c)+l;else h=-s,f=Math.max(0,-(o*h+a)),m=-f*f+h*(h+2*c)+l;else h<=-g?(f=Math.max(0,-(-o*s+a)),h=f>0?-s:Math.min(Math.max(-s,-c),s),m=-f*f+h*(h+2*c)+l):h<=g?(f=0,h=Math.min(Math.max(-s,-c),s),m=h*(h+2*c)+l):(f=Math.max(0,-(o*s+a)),h=f>0?s:Math.min(Math.max(-s,-c),s),m=-f*f+h*(h+2*c)+l);else h=o>0?-s:s,f=Math.max(0,-(o*h+a)),m=-f*f+h*(h+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Ao).addScaledVector(As,h),m}intersectSphere(t,e){Xn.subVectors(t.center,this.origin);const i=Xn.dot(this.direction),r=Xn.dot(Xn)-i*i,s=t.radius*t.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,s,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return l>=0?(i=(t.min.x-h.x)*l,r=(t.max.x-h.x)*l):(i=(t.max.x-h.x)*l,r=(t.min.x-h.x)*l),u>=0?(s=(t.min.y-h.y)*u,o=(t.max.y-h.y)*u):(s=(t.max.y-h.y)*u,o=(t.min.y-h.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(t.min.z-h.z)*f,c=(t.max.z-h.z)*f):(a=(t.max.z-h.z)*f,c=(t.min.z-h.z)*f),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,Xn)!==null}intersectTriangle(t,e,i,r,s){wo.subVectors(e,t),ws.subVectors(i,t),Ro.crossVectors(wo,ws);let o=this.direction.dot(Ro),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;fi.subVectors(this.origin,t);const c=a*this.direction.dot(ws.crossVectors(fi,ws));if(c<0)return null;const l=a*this.direction.dot(wo.cross(fi));if(l<0||c+l>o)return null;const u=-a*fi.dot(Ro);return u<0?null:this.at(u/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class me{constructor(t,e,i,r,s,o,a,c,l,u,f,h,m,g,_,p){me.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,c,l,u,f,h,m,g,_,p)}set(t,e,i,r,s,o,a,c,l,u,f,h,m,g,_,p){const d=this.elements;return d[0]=t,d[4]=e,d[8]=i,d[12]=r,d[1]=s,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=u,d[10]=f,d[14]=h,d[3]=m,d[7]=g,d[11]=_,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new me().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,r=1/Ji.setFromMatrixColumn(t,0).length(),s=1/Ji.setFromMatrixColumn(t,1).length(),o=1/Ji.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,r=t.y,s=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){const h=o*u,m=o*f,g=a*u,_=a*f;e[0]=c*u,e[4]=-c*f,e[8]=l,e[1]=m+g*l,e[5]=h-_*l,e[9]=-a*c,e[2]=_-h*l,e[6]=g+m*l,e[10]=o*c}else if(t.order==="YXZ"){const h=c*u,m=c*f,g=l*u,_=l*f;e[0]=h+_*a,e[4]=g*a-m,e[8]=o*l,e[1]=o*f,e[5]=o*u,e[9]=-a,e[2]=m*a-g,e[6]=_+h*a,e[10]=o*c}else if(t.order==="ZXY"){const h=c*u,m=c*f,g=l*u,_=l*f;e[0]=h-_*a,e[4]=-o*f,e[8]=g+m*a,e[1]=m+g*a,e[5]=o*u,e[9]=_-h*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const h=o*u,m=o*f,g=a*u,_=a*f;e[0]=c*u,e[4]=g*l-m,e[8]=h*l+_,e[1]=c*f,e[5]=_*l+h,e[9]=m*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const h=o*c,m=o*l,g=a*c,_=a*l;e[0]=c*u,e[4]=_-h*f,e[8]=g*f+m,e[1]=f,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=m*f+g,e[10]=h-_*f}else if(t.order==="XZY"){const h=o*c,m=o*l,g=a*c,_=a*l;e[0]=c*u,e[4]=-f,e[8]=l*u,e[1]=h*f+_,e[5]=o*u,e[9]=m*f-g,e[2]=g*f-m,e[6]=a*u,e[10]=_*f+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(yh,t,Eh)}lookAt(t,e,i){const r=this.elements;return pn.subVectors(t,e),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),hi.crossVectors(i,pn),hi.lengthSq()===0&&(Math.abs(i.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),hi.crossVectors(i,pn)),hi.normalize(),Rs.crossVectors(pn,hi),r[0]=hi.x,r[4]=Rs.x,r[8]=pn.x,r[1]=hi.y,r[5]=Rs.y,r[9]=pn.y,r[2]=hi.z,r[6]=Rs.z,r[10]=pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],f=i[5],h=i[9],m=i[13],g=i[2],_=i[6],p=i[10],d=i[14],x=i[3],S=i[7],M=i[11],L=i[15],y=r[0],C=r[4],w=r[8],E=r[12],v=r[1],T=r[5],F=r[9],I=r[13],D=r[2],O=r[6],A=r[10],B=r[14],U=r[3],G=r[7],H=r[11],J=r[15];return s[0]=o*y+a*v+c*D+l*U,s[4]=o*C+a*T+c*O+l*G,s[8]=o*w+a*F+c*A+l*H,s[12]=o*E+a*I+c*B+l*J,s[1]=u*y+f*v+h*D+m*U,s[5]=u*C+f*T+h*O+m*G,s[9]=u*w+f*F+h*A+m*H,s[13]=u*E+f*I+h*B+m*J,s[2]=g*y+_*v+p*D+d*U,s[6]=g*C+_*T+p*O+d*G,s[10]=g*w+_*F+p*A+d*H,s[14]=g*E+_*I+p*B+d*J,s[3]=x*y+S*v+M*D+L*U,s[7]=x*C+S*T+M*O+L*G,s[11]=x*w+S*F+M*A+L*H,s[15]=x*E+S*I+M*B+L*J,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],r=t[8],s=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],f=t[6],h=t[10],m=t[14],g=t[3],_=t[7],p=t[11],d=t[15];return g*(+s*c*f-r*l*f-s*a*h+i*l*h+r*a*m-i*c*m)+_*(+e*c*m-e*l*h+s*o*h-r*o*m+r*l*u-s*c*u)+p*(+e*l*f-e*a*m-s*o*f+i*o*m+s*a*u-i*l*u)+d*(-r*a*u-e*c*f+e*a*h+r*o*f-i*o*h+i*c*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],f=t[9],h=t[10],m=t[11],g=t[12],_=t[13],p=t[14],d=t[15],x=f*p*l-_*h*l+_*c*m-a*p*m-f*c*d+a*h*d,S=g*h*l-u*p*l-g*c*m+o*p*m+u*c*d-o*h*d,M=u*_*l-g*f*l+g*a*m-o*_*m-u*a*d+o*f*d,L=g*f*c-u*_*c-g*a*h+o*_*h+u*a*p-o*f*p,y=e*x+i*S+r*M+s*L;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/y;return t[0]=x*C,t[1]=(_*h*s-f*p*s-_*r*m+i*p*m+f*r*d-i*h*d)*C,t[2]=(a*p*s-_*c*s+_*r*l-i*p*l-a*r*d+i*c*d)*C,t[3]=(f*c*s-a*h*s-f*r*l+i*h*l+a*r*m-i*c*m)*C,t[4]=S*C,t[5]=(u*p*s-g*h*s+g*r*m-e*p*m-u*r*d+e*h*d)*C,t[6]=(g*c*s-o*p*s-g*r*l+e*p*l+o*r*d-e*c*d)*C,t[7]=(o*h*s-u*c*s+u*r*l-e*h*l-o*r*m+e*c*m)*C,t[8]=M*C,t[9]=(g*f*s-u*_*s-g*i*m+e*_*m+u*i*d-e*f*d)*C,t[10]=(o*_*s-g*a*s+g*i*l-e*_*l-o*i*d+e*a*d)*C,t[11]=(u*a*s-o*f*s-u*i*l+e*f*l+o*i*m-e*a*m)*C,t[12]=L*C,t[13]=(u*_*r-g*f*r+g*i*h-e*_*h-u*i*p+e*f*p)*C,t[14]=(g*a*r-o*_*r-g*i*c+e*_*c+o*i*p-e*a*p)*C,t[15]=(o*f*r-u*a*r+u*i*c-e*f*c-o*i*h+e*a*h)*C,this}scale(t){const e=this.elements,i=t.x,r=t.y,s=t.z;return e[0]*=i,e[4]*=r,e[8]*=s,e[1]*=i,e[5]*=r,e[9]*=s,e[2]*=i,e[6]*=r,e[10]*=s,e[3]*=i,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),r=Math.sin(e),s=1-i,o=t.x,a=t.y,c=t.z,l=s*o,u=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+i,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,s,o){return this.set(1,i,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){const r=this.elements,s=e._x,o=e._y,a=e._z,c=e._w,l=s+s,u=o+o,f=a+a,h=s*l,m=s*u,g=s*f,_=o*u,p=o*f,d=a*f,x=c*l,S=c*u,M=c*f,L=i.x,y=i.y,C=i.z;return r[0]=(1-(_+d))*L,r[1]=(m+M)*L,r[2]=(g-S)*L,r[3]=0,r[4]=(m-M)*y,r[5]=(1-(h+d))*y,r[6]=(p+x)*y,r[7]=0,r[8]=(g+S)*C,r[9]=(p-x)*C,r[10]=(1-(h+_))*C,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){const r=this.elements;let s=Ji.set(r[0],r[1],r[2]).length();const o=Ji.set(r[4],r[5],r[6]).length(),a=Ji.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],Cn.copy(this);const l=1/s,u=1/o,f=1/a;return Cn.elements[0]*=l,Cn.elements[1]*=l,Cn.elements[2]*=l,Cn.elements[4]*=u,Cn.elements[5]*=u,Cn.elements[6]*=u,Cn.elements[8]*=f,Cn.elements[9]*=f,Cn.elements[10]*=f,e.setFromRotationMatrix(Cn),i.x=s,i.y=o,i.z=a,this}makePerspective(t,e,i,r,s,o,a=ii){const c=this.elements,l=2*s/(e-t),u=2*s/(i-r),f=(e+t)/(e-t),h=(i+r)/(i-r);let m,g;if(a===ii)m=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===ro)m=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,r,s,o,a=ii){const c=this.elements,l=1/(e-t),u=1/(i-r),f=1/(o-s),h=(e+t)*l,m=(i+r)*u;let g,_;if(a===ii)g=(o+s)*f,_=-2*f;else if(a===ro)g=s*f,_=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-h,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Ji=new ot,Cn=new me,yh=new ot(0,0,0),Eh=new ot(1,1,1),hi=new ot,Rs=new ot,pn=new ot,Qc=new me,tl=new gs;class Gn{constructor(t=0,e=0,i=0,r=Gn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const r=t.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],f=r[2],h=r[6],m=r[10];switch(e){case"XYZ":this._y=Math.asin(cn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-cn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(cn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-cn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,m),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(cn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-cn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Qc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Qc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return tl.setFromEuler(this),this.setFromQuaternion(tl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Gn.DEFAULT_ORDER="XYZ";class Rc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let bh=0;const el=new ot,Qi=new gs,qn=new me,Cs=new ot,Gr=new ot,Th=new ot,Ah=new gs,nl=new ot(1,0,0),il=new ot(0,1,0),rl=new ot(0,0,1),sl={type:"added"},wh={type:"removed"},tr={type:"childadded",child:null},Co={type:"childremoved",child:null};class Ve extends Br{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bh++}),this.uuid=ms(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ve.DEFAULT_UP.clone();const t=new ot,e=new Gn,i=new gs,r=new ot(1,1,1);function s(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new me},normalMatrix:{value:new jt}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=Ve.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Rc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Qi.setFromAxisAngle(t,e),this.quaternion.multiply(Qi),this}rotateOnWorldAxis(t,e){return Qi.setFromAxisAngle(t,e),this.quaternion.premultiply(Qi),this}rotateX(t){return this.rotateOnAxis(nl,t)}rotateY(t){return this.rotateOnAxis(il,t)}rotateZ(t){return this.rotateOnAxis(rl,t)}translateOnAxis(t,e){return el.copy(t).applyQuaternion(this.quaternion),this.position.add(el.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(nl,t)}translateY(t){return this.translateOnAxis(il,t)}translateZ(t){return this.translateOnAxis(rl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(qn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Cs.copy(t):Cs.set(t,e,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qn.lookAt(Gr,Cs,this.up):qn.lookAt(Cs,Gr,this.up),this.quaternion.setFromRotationMatrix(qn),r&&(qn.extractRotation(r.matrixWorld),Qi.setFromRotationMatrix(qn),this.quaternion.premultiply(Qi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(sl),tr.child=t,this.dispatchEvent(tr),tr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(wh),Co.child=t,this.dispatchEvent(Co),Co.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),qn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),qn.multiply(t.parent.matrixWorld)),t.applyMatrix4(qn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(sl),tr.child=t,this.dispatchEvent(tr),tr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,t,Th),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,Ah,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const f=c[l];s(t.shapes,f)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(t.materials,this.material[c]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];r.animations.push(s(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),f=o(t.shapes),h=o(t.skeletons),m=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const r=t.children[i];this.add(r.clone())}return this}}Ve.DEFAULT_UP=new ot(0,1,0);Ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Pn=new ot,Yn=new ot,Po=new ot,$n=new ot,er=new ot,nr=new ot,ol=new ot,Do=new ot,Lo=new ot,Uo=new ot,Io=new be,No=new be,Fo=new be;class Un{constructor(t=new ot,e=new ot,i=new ot){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,r){r.subVectors(i,e),Pn.subVectors(t,e),r.cross(Pn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,i,r,s){Pn.subVectors(r,e),Yn.subVectors(i,e),Po.subVectors(t,e);const o=Pn.dot(Pn),a=Pn.dot(Yn),c=Pn.dot(Po),l=Yn.dot(Yn),u=Yn.dot(Po),f=o*l-a*a;if(f===0)return s.set(0,0,0),null;const h=1/f,m=(l*c-a*u)*h,g=(o*u-a*c)*h;return s.set(1-m-g,g,m)}static containsPoint(t,e,i,r){return this.getBarycoord(t,e,i,r,$n)===null?!1:$n.x>=0&&$n.y>=0&&$n.x+$n.y<=1}static getInterpolation(t,e,i,r,s,o,a,c){return this.getBarycoord(t,e,i,r,$n)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,$n.x),c.addScaledVector(o,$n.y),c.addScaledVector(a,$n.z),c)}static getInterpolatedAttribute(t,e,i,r,s,o){return Io.setScalar(0),No.setScalar(0),Fo.setScalar(0),Io.fromBufferAttribute(t,e),No.fromBufferAttribute(t,i),Fo.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(Io,s.x),o.addScaledVector(No,s.y),o.addScaledVector(Fo,s.z),o}static isFrontFacing(t,e,i,r){return Pn.subVectors(i,e),Yn.subVectors(t,e),Pn.cross(Yn).dot(r)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,r){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,i,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Pn.subVectors(this.c,this.b),Yn.subVectors(this.a,this.b),Pn.cross(Yn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Un.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Un.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,r,s){return Un.getInterpolation(t,this.a,this.b,this.c,e,i,r,s)}containsPoint(t){return Un.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Un.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,r=this.b,s=this.c;let o,a;er.subVectors(r,i),nr.subVectors(s,i),Do.subVectors(t,i);const c=er.dot(Do),l=nr.dot(Do);if(c<=0&&l<=0)return e.copy(i);Lo.subVectors(t,r);const u=er.dot(Lo),f=nr.dot(Lo);if(u>=0&&f<=u)return e.copy(r);const h=c*f-u*l;if(h<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(i).addScaledVector(er,o);Uo.subVectors(t,s);const m=er.dot(Uo),g=nr.dot(Uo);if(g>=0&&m<=g)return e.copy(s);const _=m*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(i).addScaledVector(nr,a);const p=u*g-m*f;if(p<=0&&f-u>=0&&m-g>=0)return ol.subVectors(s,r),a=(f-u)/(f-u+(m-g)),e.copy(r).addScaledVector(ol,a);const d=1/(p+_+h);return o=_*d,a=h*d,e.copy(i).addScaledVector(er,o).addScaledVector(nr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Iu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},di={h:0,s:0,l:0},Ps={h:0,s:0,l:0};function Oo(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class te{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=vn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.toWorkingColorSpace(this,e),this}setRGB(t,e,i,r=se.workingColorSpace){return this.r=t,this.g=e,this.b=i,se.toWorkingColorSpace(this,r),this}setHSL(t,e,i,r=se.workingColorSpace){if(t=fh(t,1),e=cn(e,0,1),i=cn(i,0,1),e===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+e):i+e-i*e,o=2*i-s;this.r=Oo(o,s,t+1/3),this.g=Oo(o,s,t),this.b=Oo(o,s,t-1/3)}return se.toWorkingColorSpace(this,r),this}setStyle(t,e=vn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=vn){const i=Iu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=si(t.r),this.g=si(t.g),this.b=si(t.b),this}copyLinearToSRGB(t){return this.r=Er(t.r),this.g=Er(t.g),this.b=Er(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=vn){return se.fromWorkingColorSpace(Xe.copy(this),t),Math.round(cn(Xe.r*255,0,255))*65536+Math.round(cn(Xe.g*255,0,255))*256+Math.round(cn(Xe.b*255,0,255))}getHexString(t=vn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.fromWorkingColorSpace(Xe.copy(this),e);const i=Xe.r,r=Xe.g,s=Xe.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const f=o-a;switch(l=u<=.5?f/(o+a):f/(2-o-a),o){case i:c=(r-s)/f+(r<s?6:0);break;case r:c=(s-i)/f+2;break;case s:c=(i-r)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=se.workingColorSpace){return se.fromWorkingColorSpace(Xe.copy(this),e),t.r=Xe.r,t.g=Xe.g,t.b=Xe.b,t}getStyle(t=vn){se.fromWorkingColorSpace(Xe.copy(this),t);const e=Xe.r,i=Xe.g,r=Xe.b;return t!==vn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(di),this.setHSL(di.h+t,di.s+e,di.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(di),t.getHSL(Ps);const i=Mo(di.h,Ps.h,e),r=Mo(di.s,Ps.s,e),s=Mo(di.l,Ps.l,e);return this.setHSL(i,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*r,this.g=s[1]*e+s[4]*i+s[7]*r,this.b=s[2]*e+s[5]*i+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Xe=new te;te.NAMES=Iu;let Rh=0;class vs extends Br{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rh++}),this.uuid=ms(),this.name="",this.blending=Sr,this.side=Ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ma,this.blendDst=Sa,this.blendEquation=ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new te(0,0,0),this.blendAlpha=0,this.depthFunc=wr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yi,this.stencilZFail=Yi,this.stencilZPass=Yi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Sr&&(i.blending=this.blending),this.side!==Ti&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ma&&(i.blendSrc=this.blendSrc),this.blendDst!==Sa&&(i.blendDst=this.blendDst),this.blendEquation!==ki&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==wr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Gc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Yi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Yi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Yi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const c=s[a];delete c.metadata,o.push(c)}return o}if(e){const s=r(t.textures),o=r(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const r=e.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Nu extends vs{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=gu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Pe=new ot,Ds=new le;class Se{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Wc,this.updateRanges=[],this.gpuType=ni,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ds.fromBufferAttribute(this,e),Ds.applyMatrix3(t),this.setXY(e,Ds.x,Ds.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix3(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix4(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.applyNormalMatrix(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.transformDirection(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=kr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=on(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=kr(e,this.array)),e}setX(t,e){return this.normalized&&(e=on(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=kr(e,this.array)),e}setY(t,e){return this.normalized&&(e=on(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=kr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=on(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=kr(e,this.array)),e}setW(t,e){return this.normalized&&(e=on(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=on(e,this.array),i=on(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=on(e,this.array),i=on(i,this.array),r=on(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t*=this.itemSize,this.normalized&&(e=on(e,this.array),i=on(i,this.array),r=on(r,this.array),s=on(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Wc&&(t.usage=this.usage),t}}class xs extends Se{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Fu extends Se{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Vn extends Se{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Ch=0;const En=new me,Bo=new Ve,ir=new ot,mn=new _s,Wr=new _s,Fe=new ot;class On extends Br{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ch++}),this.uuid=ms(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Pu(t)?Fu:xs)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new jt().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return En.makeRotationFromQuaternion(t),this.applyMatrix4(En),this}rotateX(t){return En.makeRotationX(t),this.applyMatrix4(En),this}rotateY(t){return En.makeRotationY(t),this.applyMatrix4(En),this}rotateZ(t){return En.makeRotationZ(t),this.applyMatrix4(En),this}translate(t,e,i){return En.makeTranslation(t,e,i),this.applyMatrix4(En),this}scale(t,e,i){return En.makeScale(t,e,i),this.applyMatrix4(En),this}lookAt(t){return Bo.lookAt(t),Bo.updateMatrix(),this.applyMatrix4(Bo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ir).negate(),this.translate(ir.x,ir.y,ir.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let r=0,s=t.length;r<s;r++){const o=t[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Vn(i,3))}else{for(let i=0,r=e.count;i<r;i++){const s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _s);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ot(-1/0,-1/0,-1/0),new ot(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){const s=e[i];mn.setFromBufferAttribute(s),this.morphTargetsRelative?(Fe.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(Fe),Fe.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(Fe)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wc);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ot,1/0);return}if(t){const i=this.boundingSphere.center;if(mn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];Wr.setFromBufferAttribute(a),this.morphTargetsRelative?(Fe.addVectors(mn.min,Wr.min),mn.expandByPoint(Fe),Fe.addVectors(mn.max,Wr.max),mn.expandByPoint(Fe)):(mn.expandByPoint(Wr.min),mn.expandByPoint(Wr.max))}mn.getCenter(i);let r=0;for(let s=0,o=t.count;s<o;s++)Fe.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared(Fe));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Fe.fromBufferAttribute(a,l),c&&(ir.fromBufferAttribute(t,l),Fe.add(ir)),r=Math.max(r,i.distanceToSquared(Fe))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Se(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let w=0;w<i.count;w++)a[w]=new ot,c[w]=new ot;const l=new ot,u=new ot,f=new ot,h=new le,m=new le,g=new le,_=new ot,p=new ot;function d(w,E,v){l.fromBufferAttribute(i,w),u.fromBufferAttribute(i,E),f.fromBufferAttribute(i,v),h.fromBufferAttribute(s,w),m.fromBufferAttribute(s,E),g.fromBufferAttribute(s,v),u.sub(l),f.sub(l),m.sub(h),g.sub(h);const T=1/(m.x*g.y-g.x*m.y);isFinite(T)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(f,-m.y).multiplyScalar(T),p.copy(f).multiplyScalar(m.x).addScaledVector(u,-g.x).multiplyScalar(T),a[w].add(_),a[E].add(_),a[v].add(_),c[w].add(p),c[E].add(p),c[v].add(p))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let w=0,E=x.length;w<E;++w){const v=x[w],T=v.start,F=v.count;for(let I=T,D=T+F;I<D;I+=3)d(t.getX(I+0),t.getX(I+1),t.getX(I+2))}const S=new ot,M=new ot,L=new ot,y=new ot;function C(w){L.fromBufferAttribute(r,w),y.copy(L);const E=a[w];S.copy(E),S.sub(L.multiplyScalar(L.dot(E))).normalize(),M.crossVectors(y,E);const T=M.dot(c[w])<0?-1:1;o.setXYZW(w,S.x,S.y,S.z,T)}for(let w=0,E=x.length;w<E;++w){const v=x[w],T=v.start,F=v.count;for(let I=T,D=T+F;I<D;I+=3)C(t.getX(I+0)),C(t.getX(I+1)),C(t.getX(I+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Se(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let h=0,m=i.count;h<m;h++)i.setXYZ(h,0,0,0);const r=new ot,s=new ot,o=new ot,a=new ot,c=new ot,l=new ot,u=new ot,f=new ot;if(t)for(let h=0,m=t.count;h<m;h+=3){const g=t.getX(h+0),_=t.getX(h+1),p=t.getX(h+2);r.fromBufferAttribute(e,g),s.fromBufferAttribute(e,_),o.fromBufferAttribute(e,p),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,p),a.add(u),c.add(u),l.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let h=0,m=e.count;h<m;h+=3)r.fromBufferAttribute(e,h+0),s.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Fe.fromBufferAttribute(t,e),Fe.normalize(),t.setXYZ(e,Fe.x,Fe.y,Fe.z)}toNonIndexed(){function t(a,c){const l=a.array,u=a.itemSize,f=a.normalized,h=new l.constructor(c.length*u);let m=0,g=0;for(let _=0,p=c.length;_<p;_++){a.isInterleavedBufferAttribute?m=c[_]*a.data.stride+a.offset:m=c[_]*u;for(let d=0;d<u;d++)h[g++]=l[m++]}return new Se(h,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new On,i=this.index.array,r=this.attributes;for(const a in r){const c=r[a],l=t(c,i);e.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const c=[],l=s[a];for(let u=0,f=l.length;u<f;u++){const h=l[u],m=t(h,i);c.push(m)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let f=0,h=l.length;f<h;f++){const m=l[f];u.push(m.toJSON(t.data))}u.length>0&&(r[c]=u,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const r=t.attributes;for(const l in r){const u=r[l];this.setAttribute(l,u.clone(e))}const s=t.morphAttributes;for(const l in s){const u=[],f=s[l];for(let h=0,m=f.length;h<m;h++)u.push(f[h].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,u=o.length;l<u;l++){const f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const al=new me,Pi=new Uu,Ls=new wc,cl=new ot,Us=new ot,Is=new ot,Ns=new ot,zo=new ot,Fs=new ot,ll=new ot,Os=new ot;class An extends Ve{constructor(t=new On,e=new Nu){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(r,t);const a=this.morphTargetInfluences;if(s&&a){Fs.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const u=a[c],f=s[c];u!==0&&(zo.fromBufferAttribute(f,t),o?Fs.addScaledVector(zo,u):Fs.addScaledVector(zo.sub(e),u))}e.add(Fs)}return e}raycast(t,e){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ls.copy(i.boundingSphere),Ls.applyMatrix4(s),Pi.copy(t.ray).recast(t.near),!(Ls.containsPoint(Pi.origin)===!1&&(Pi.intersectSphere(Ls,cl)===null||Pi.origin.distanceToSquared(cl)>(t.far-t.near)**2))&&(al.copy(s).invert(),Pi.copy(t.ray).applyMatrix4(al),!(i.boundingBox!==null&&Pi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Pi)))}_computeIntersections(t,e,i){let r;const s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,h=s.groups,m=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=h.length;g<_;g++){const p=h[g],d=o[p.materialIndex],x=Math.max(p.start,m.start),S=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let M=x,L=S;M<L;M+=3){const y=a.getX(M),C=a.getX(M+1),w=a.getX(M+2);r=Bs(this,d,t,i,l,u,f,y,C,w),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=p.materialIndex,e.push(r))}}else{const g=Math.max(0,m.start),_=Math.min(a.count,m.start+m.count);for(let p=g,d=_;p<d;p+=3){const x=a.getX(p),S=a.getX(p+1),M=a.getX(p+2);r=Bs(this,o,t,i,l,u,f,x,S,M),r&&(r.faceIndex=Math.floor(p/3),e.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=h.length;g<_;g++){const p=h[g],d=o[p.materialIndex],x=Math.max(p.start,m.start),S=Math.min(c.count,Math.min(p.start+p.count,m.start+m.count));for(let M=x,L=S;M<L;M+=3){const y=M,C=M+1,w=M+2;r=Bs(this,d,t,i,l,u,f,y,C,w),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=p.materialIndex,e.push(r))}}else{const g=Math.max(0,m.start),_=Math.min(c.count,m.start+m.count);for(let p=g,d=_;p<d;p+=3){const x=p,S=p+1,M=p+2;r=Bs(this,o,t,i,l,u,f,x,S,M),r&&(r.faceIndex=Math.floor(p/3),e.push(r))}}}}function Ph(n,t,e,i,r,s,o,a){let c;if(t.side===ln?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,t.side===Ti,a),c===null)return null;Os.copy(a),Os.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(Os);return l<e.near||l>e.far?null:{distance:l,point:Os.clone(),object:n}}function Bs(n,t,e,i,r,s,o,a,c,l){n.getVertexPosition(a,Us),n.getVertexPosition(c,Is),n.getVertexPosition(l,Ns);const u=Ph(n,t,e,i,Us,Is,Ns,ll);if(u){const f=new ot;Un.getBarycoord(ll,Us,Is,Ns,f),r&&(u.uv=Un.getInterpolatedAttribute(r,a,c,l,f,new le)),s&&(u.uv1=Un.getInterpolatedAttribute(s,a,c,l,f,new le)),o&&(u.normal=Un.getInterpolatedAttribute(o,a,c,l,f,new ot),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const h={a,b:c,c:l,normal:new ot,materialIndex:0};Un.getNormal(Us,Is,Ns,h.normal),u.face=h,u.barycoord=f}return u}class Ms extends On{constructor(t=1,e=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const c=[],l=[],u=[],f=[];let h=0,m=0;g("z","y","x",-1,-1,i,e,t,o,s,0),g("z","y","x",1,-1,i,e,-t,o,s,1),g("x","z","y",1,1,t,i,e,r,o,2),g("x","z","y",1,-1,t,i,-e,r,o,3),g("x","y","z",1,-1,t,e,i,r,s,4),g("x","y","z",-1,-1,t,e,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new Vn(l,3)),this.setAttribute("normal",new Vn(u,3)),this.setAttribute("uv",new Vn(f,2));function g(_,p,d,x,S,M,L,y,C,w,E){const v=M/C,T=L/w,F=M/2,I=L/2,D=y/2,O=C+1,A=w+1;let B=0,U=0;const G=new ot;for(let H=0;H<A;H++){const J=H*T-I;for(let ft=0;ft<O;ft++){const dt=ft*v-F;G[_]=dt*x,G[p]=J*S,G[d]=D,l.push(G.x,G.y,G.z),G[_]=0,G[p]=0,G[d]=y>0?1:-1,u.push(G.x,G.y,G.z),f.push(ft/C),f.push(1-H/w),B+=1}}for(let H=0;H<w;H++)for(let J=0;J<C;J++){const ft=h+J+O*H,dt=h+J+O*(H+1),k=h+(J+1)+O*(H+1),W=h+(J+1)+O*H;c.push(ft,dt,W),c.push(dt,k,W),U+=6}a.addGroup(m,U,E),m+=U,h+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ms(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Lr(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const r=n[e][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone():Array.isArray(r)?t[e][i]=r.slice():t[e][i]=r}}return t}function tn(n){const t={};for(let e=0;e<n.length;e++){const i=Lr(n[e]);for(const r in i)t[r]=i[r]}return t}function Dh(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Ou(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}const Lh={clone:Lr,merge:tn};var Uh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ih=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ai extends vs{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Uh,this.fragmentShader=Ih,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Lr(t.uniforms),this.uniformsGroups=Dh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Bu extends Ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=ii}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const pi=new ot,ul=new le,fl=new le;class Ln extends Bu{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=rc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(xo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return rc*2*Math.atan(Math.tan(xo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(pi.x,pi.y).multiplyScalar(-t/pi.z),pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(pi.x,pi.y).multiplyScalar(-t/pi.z)}getViewSize(t,e){return this.getViewBounds(t,ul,fl),e.subVectors(fl,ul)}setViewOffset(t,e,i,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(xo*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,e-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const rr=-90,sr=1;class Nh extends Ve{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Ln(rr,sr,t,e);r.layers=this.layers,this.add(r);const s=new Ln(rr,sr,t,e);s.layers=this.layers,this.add(s);const o=new Ln(rr,sr,t,e);o.layers=this.layers,this.add(o);const a=new Ln(rr,sr,t,e);a.layers=this.layers,this.add(a);const c=new Ln(rr,sr,t,e);c.layers=this.layers,this.add(c);const l=new Ln(rr,sr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,r,s,o,a,c]=e;for(const l of e)this.remove(l);if(t===ii)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ro)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,c,l,u]=this.children,f=t.getRenderTarget(),h=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,r),t.render(e,s),t.setRenderTarget(i,1,r),t.render(e,o),t.setRenderTarget(i,2,r),t.render(e,a),t.setRenderTarget(i,3,r),t.render(e,c),t.setRenderTarget(i,4,r),t.render(e,l),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,r),t.render(e,u),t.setRenderTarget(f,h,m),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class zu extends rn{constructor(t,e,i,r,s,o,a,c,l,u){t=t!==void 0?t:[],e=e!==void 0?e:Rr,super(t,e,i,r,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Fh extends qi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new zu(r,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Tn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ms(5,5,5),s=new Ai({name:"CubemapFromEquirect",uniforms:Lr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ln,blending:Si});s.uniforms.tEquirect.value=e;const o=new An(r,s),a=e.minFilter;return e.minFilter===ei&&(e.minFilter=Tn),new Nh(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,r){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,r);t.setRenderTarget(s)}}const ko=new ot,Oh=new ot,Bh=new jt;class Fi{constructor(t=new ot(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const r=ko.subVectors(i,e).cross(Oh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(ko),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Bh.getNormalMatrix(t),r=this.coplanarPoint(ko).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Di=new wc,zs=new ot;class Cc{constructor(t=new Fi,e=new Fi,i=new Fi,r=new Fi,s=new Fi,o=new Fi){this.planes=[t,e,i,r,s,o]}set(t,e,i,r,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ii){const i=this.planes,r=t.elements,s=r[0],o=r[1],a=r[2],c=r[3],l=r[4],u=r[5],f=r[6],h=r[7],m=r[8],g=r[9],_=r[10],p=r[11],d=r[12],x=r[13],S=r[14],M=r[15];if(i[0].setComponents(c-s,h-l,p-m,M-d).normalize(),i[1].setComponents(c+s,h+l,p+m,M+d).normalize(),i[2].setComponents(c+o,h+u,p+g,M+x).normalize(),i[3].setComponents(c-o,h-u,p-g,M-x).normalize(),i[4].setComponents(c-a,h-f,p-_,M-S).normalize(),e===ii)i[5].setComponents(c+a,h+f,p+_,M+S).normalize();else if(e===ro)i[5].setComponents(a,f,_,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Di.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Di.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Di)}intersectsSprite(t){return Di.center.set(0,0,0),Di.radius=.7071067811865476,Di.applyMatrix4(t.matrixWorld),this.intersectsSphere(Di)}intersectsSphere(t){const e=this.planes,i=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const r=e[i];if(zs.x=r.normal.x>0?t.max.x:t.min.x,zs.y=r.normal.y>0?t.max.y:t.min.y,zs.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(zs)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function ku(){let n=null,t=!1,e=null,i=null;function r(s,o){e(s,o),i=n.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(r),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function zh(n){const t=new WeakMap;function e(a,c){const l=a.array,u=a.usage,f=l.byteLength,h=n.createBuffer();n.bindBuffer(c,h),n.bufferData(c,l,u),a.onUploadCallback();let m;if(l instanceof Float32Array)m=n.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=n.SHORT;else if(l instanceof Uint32Array)m=n.UNSIGNED_INT;else if(l instanceof Int32Array)m=n.INT;else if(l instanceof Int8Array)m=n.BYTE;else if(l instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,c,l){const u=c.array,f=c.updateRanges;if(n.bindBuffer(l,a),f.length===0)n.bufferSubData(l,0,u);else{f.sort((m,g)=>m.start-g.start);let h=0;for(let m=1;m<f.length;m++){const g=f[h],_=f[m];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++h,f[h]=_)}f.length=h+1;for(let m=0,g=f.length;m<g;m++){const _=f[m];n.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}class mo extends On{constructor(t=1,e=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:r};const s=t/2,o=e/2,a=Math.floor(i),c=Math.floor(r),l=a+1,u=c+1,f=t/a,h=e/c,m=[],g=[],_=[],p=[];for(let d=0;d<u;d++){const x=d*h-o;for(let S=0;S<l;S++){const M=S*f-s;g.push(M,-x,0),_.push(0,0,1),p.push(S/a),p.push(1-d/c)}}for(let d=0;d<c;d++)for(let x=0;x<a;x++){const S=x+l*d,M=x+l*(d+1),L=x+1+l*(d+1),y=x+1+l*d;m.push(S,M,y),m.push(M,L,y)}this.setIndex(m),this.setAttribute("position",new Vn(g,3)),this.setAttribute("normal",new Vn(_,3)),this.setAttribute("uv",new Vn(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new mo(t.width,t.height,t.widthSegments,t.heightSegments)}}var kh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hh=`#ifdef USE_ALPHAHASH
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
#endif`,Vh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qh=`#ifdef USE_AOMAP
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
#endif`,Yh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$h=`#ifdef USE_BATCHING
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
#endif`,jh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Kh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qh=`#ifdef USE_IRIDESCENCE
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
#endif`,td=`#ifdef USE_BUMPMAP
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
#endif`,ed=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,nd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,id=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,od=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ad=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,cd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ld=`#define PI 3.141592653589793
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
} // validated`,ud=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,fd=`vec3 transformedNormal = objectNormal;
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
#endif`,hd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,md=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gd="gl_FragColor = linearToOutputTexel( gl_FragColor );",_d=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vd=`#ifdef USE_ENVMAP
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
#endif`,xd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Md=`#ifdef USE_ENVMAP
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
#endif`,Sd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yd=`#ifdef USE_ENVMAP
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
#endif`,Ed=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Td=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ad=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wd=`#ifdef USE_GRADIENTMAP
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
}`,Rd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Pd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Dd=`uniform bool receiveShadow;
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
#endif`,Ld=`#ifdef USE_ENVMAP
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
#endif`,Ud=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Id=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Nd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Od=`PhysicalMaterial material;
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
#endif`,Bd=`struct PhysicalMaterial {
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
}`,zd=`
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
#endif`,kd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Hd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$d=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,jd=`#if defined( USE_POINTS_UV )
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
#endif`,Kd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,tp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ep=`#ifdef USE_MORPHTARGETS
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
#endif`,np=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ip=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,rp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,op=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ap=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,cp=`#ifdef USE_NORMALMAP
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
#endif`,lp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,up=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,mp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_p=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ep=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,bp=`float getShadowMask() {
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
}`,Tp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ap=`#ifdef USE_SKINNING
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
#endif`,wp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Rp=`#ifdef USE_SKINNING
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
#endif`,Cp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Pp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Dp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Lp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Up=`#ifdef USE_TRANSMISSION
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
#endif`,Ip=`#ifdef USE_TRANSMISSION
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
#endif`,Np=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Op=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const zp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,kp=`uniform sampler2D t2D;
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
}`,Hp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Gp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xp=`#include <common>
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
}`,qp=`#if DEPTH_PACKING == 3200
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
}`,Yp=`#define DISTANCE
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
}`,$p=`#define DISTANCE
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
}`,jp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Kp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zp=`uniform float scale;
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
}`,Jp=`uniform vec3 diffuse;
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
}`,Qp=`#include <common>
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
}`,tm=`uniform vec3 diffuse;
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
}`,em=`#define LAMBERT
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
}`,nm=`#define LAMBERT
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
}`,im=`#define MATCAP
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
}`,rm=`#define MATCAP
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
}`,sm=`#define NORMAL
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
}`,om=`#define NORMAL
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
}`,am=`#define PHONG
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
}`,cm=`#define PHONG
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
}`,lm=`#define STANDARD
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
}`,um=`#define STANDARD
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
}`,fm=`#define TOON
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
}`,hm=`#define TOON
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
}`,dm=`uniform float size;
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
}`,pm=`uniform vec3 diffuse;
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
}`,mm=`#include <common>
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
}`,gm=`uniform vec3 color;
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
}`,_m=`uniform float rotation;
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
}`,vm=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:kh,alphahash_pars_fragment:Hh,alphamap_fragment:Vh,alphamap_pars_fragment:Gh,alphatest_fragment:Wh,alphatest_pars_fragment:Xh,aomap_fragment:qh,aomap_pars_fragment:Yh,batching_pars_vertex:$h,batching_vertex:jh,begin_vertex:Kh,beginnormal_vertex:Zh,bsdfs:Jh,iridescence_fragment:Qh,bumpmap_pars_fragment:td,clipping_planes_fragment:ed,clipping_planes_pars_fragment:nd,clipping_planes_pars_vertex:id,clipping_planes_vertex:rd,color_fragment:sd,color_pars_fragment:od,color_pars_vertex:ad,color_vertex:cd,common:ld,cube_uv_reflection_fragment:ud,defaultnormal_vertex:fd,displacementmap_pars_vertex:hd,displacementmap_vertex:dd,emissivemap_fragment:pd,emissivemap_pars_fragment:md,colorspace_fragment:gd,colorspace_pars_fragment:_d,envmap_fragment:vd,envmap_common_pars_fragment:xd,envmap_pars_fragment:Md,envmap_pars_vertex:Sd,envmap_physical_pars_fragment:Ld,envmap_vertex:yd,fog_vertex:Ed,fog_pars_vertex:bd,fog_fragment:Td,fog_pars_fragment:Ad,gradientmap_pars_fragment:wd,lightmap_pars_fragment:Rd,lights_lambert_fragment:Cd,lights_lambert_pars_fragment:Pd,lights_pars_begin:Dd,lights_toon_fragment:Ud,lights_toon_pars_fragment:Id,lights_phong_fragment:Nd,lights_phong_pars_fragment:Fd,lights_physical_fragment:Od,lights_physical_pars_fragment:Bd,lights_fragment_begin:zd,lights_fragment_maps:kd,lights_fragment_end:Hd,logdepthbuf_fragment:Vd,logdepthbuf_pars_fragment:Gd,logdepthbuf_pars_vertex:Wd,logdepthbuf_vertex:Xd,map_fragment:qd,map_pars_fragment:Yd,map_particle_fragment:$d,map_particle_pars_fragment:jd,metalnessmap_fragment:Kd,metalnessmap_pars_fragment:Zd,morphinstance_vertex:Jd,morphcolor_vertex:Qd,morphnormal_vertex:tp,morphtarget_pars_vertex:ep,morphtarget_vertex:np,normal_fragment_begin:ip,normal_fragment_maps:rp,normal_pars_fragment:sp,normal_pars_vertex:op,normal_vertex:ap,normalmap_pars_fragment:cp,clearcoat_normal_fragment_begin:lp,clearcoat_normal_fragment_maps:up,clearcoat_pars_fragment:fp,iridescence_pars_fragment:hp,opaque_fragment:dp,packing:pp,premultiplied_alpha_fragment:mp,project_vertex:gp,dithering_fragment:_p,dithering_pars_fragment:vp,roughnessmap_fragment:xp,roughnessmap_pars_fragment:Mp,shadowmap_pars_fragment:Sp,shadowmap_pars_vertex:yp,shadowmap_vertex:Ep,shadowmask_pars_fragment:bp,skinbase_vertex:Tp,skinning_pars_vertex:Ap,skinning_vertex:wp,skinnormal_vertex:Rp,specularmap_fragment:Cp,specularmap_pars_fragment:Pp,tonemapping_fragment:Dp,tonemapping_pars_fragment:Lp,transmission_fragment:Up,transmission_pars_fragment:Ip,uv_pars_fragment:Np,uv_pars_vertex:Fp,uv_vertex:Op,worldpos_vertex:Bp,background_vert:zp,background_frag:kp,backgroundCube_vert:Hp,backgroundCube_frag:Vp,cube_vert:Gp,cube_frag:Wp,depth_vert:Xp,depth_frag:qp,distanceRGBA_vert:Yp,distanceRGBA_frag:$p,equirect_vert:jp,equirect_frag:Kp,linedashed_vert:Zp,linedashed_frag:Jp,meshbasic_vert:Qp,meshbasic_frag:tm,meshlambert_vert:em,meshlambert_frag:nm,meshmatcap_vert:im,meshmatcap_frag:rm,meshnormal_vert:sm,meshnormal_frag:om,meshphong_vert:am,meshphong_frag:cm,meshphysical_vert:lm,meshphysical_frag:um,meshtoon_vert:fm,meshtoon_frag:hm,points_vert:dm,points_frag:pm,shadow_vert:mm,shadow_frag:gm,sprite_vert:_m,sprite_frag:vm},Lt={common:{diffuse:{value:new te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new te(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},zn={basic:{uniforms:tn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:tn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new te(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:tn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new te(0)},specular:{value:new te(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:tn([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:tn([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new te(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:tn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:tn([Lt.points,Lt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:tn([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:tn([Lt.common,Lt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:tn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:tn([Lt.sprite,Lt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:tn([Lt.common,Lt.displacementmap,{referencePosition:{value:new ot},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:tn([Lt.lights,Lt.fog,{color:{value:new te(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};zn.physical={uniforms:tn([zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new te(0)},specularColor:{value:new te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};const ks={r:0,b:0,g:0},Li=new Gn,xm=new me;function Mm(n,t,e,i,r,s,o){const a=new te(0);let c=s===!0?0:1,l,u,f=null,h=0,m=null;function g(x){let S=x.isScene===!0?x.background:null;return S&&S.isTexture&&(S=(x.backgroundBlurriness>0?e:t).get(S)),S}function _(x){let S=!1;const M=g(x);M===null?d(a,c):M&&M.isColor&&(d(M,1),S=!0);const L=n.xr.getEnvironmentBlendMode();L==="additive"?i.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||S)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(x,S){const M=g(S);M&&(M.isCubeTexture||M.mapping===ho)?(u===void 0&&(u=new An(new Ms(1,1,1),new Ai({name:"BackgroundCubeMaterial",uniforms:Lr(zn.backgroundCube.uniforms),vertexShader:zn.backgroundCube.vertexShader,fragmentShader:zn.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(L,y,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Li.copy(S.backgroundRotation),Li.x*=-1,Li.y*=-1,Li.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Li.y*=-1,Li.z*=-1),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(xm.makeRotationFromEuler(Li)),u.material.toneMapped=se.getTransfer(M.colorSpace)!==ve,(f!==M||h!==M.version||m!==n.toneMapping)&&(u.material.needsUpdate=!0,f=M,h=M.version,m=n.toneMapping),u.layers.enableAll(),x.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new An(new mo(2,2),new Ai({name:"BackgroundMaterial",uniforms:Lr(zn.background.uniforms),vertexShader:zn.background.vertexShader,fragmentShader:zn.background.fragmentShader,side:Ti,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=se.getTransfer(M.colorSpace)!==ve,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||h!==M.version||m!==n.toneMapping)&&(l.material.needsUpdate=!0,f=M,h=M.version,m=n.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function d(x,S){x.getRGB(ks,Ou(n)),i.buffers.color.setClear(ks.r,ks.g,ks.b,S,o)}return{getClearColor:function(){return a},setClearColor:function(x,S=1){a.set(x),c=S,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,d(a,c)},render:_,addToRenderList:p}}function Sm(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=h(null);let s=r,o=!1;function a(v,T,F,I,D){let O=!1;const A=f(I,F,T);s!==A&&(s=A,l(s.object)),O=m(v,I,F,D),O&&g(v,I,F,D),D!==null&&t.update(D,n.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,M(v,T,F,I),D!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function c(){return n.createVertexArray()}function l(v){return n.bindVertexArray(v)}function u(v){return n.deleteVertexArray(v)}function f(v,T,F){const I=F.wireframe===!0;let D=i[v.id];D===void 0&&(D={},i[v.id]=D);let O=D[T.id];O===void 0&&(O={},D[T.id]=O);let A=O[I];return A===void 0&&(A=h(c()),O[I]=A),A}function h(v){const T=[],F=[],I=[];for(let D=0;D<e;D++)T[D]=0,F[D]=0,I[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:F,attributeDivisors:I,object:v,attributes:{},index:null}}function m(v,T,F,I){const D=s.attributes,O=T.attributes;let A=0;const B=F.getAttributes();for(const U in B)if(B[U].location>=0){const H=D[U];let J=O[U];if(J===void 0&&(U==="instanceMatrix"&&v.instanceMatrix&&(J=v.instanceMatrix),U==="instanceColor"&&v.instanceColor&&(J=v.instanceColor)),H===void 0||H.attribute!==J||J&&H.data!==J.data)return!0;A++}return s.attributesNum!==A||s.index!==I}function g(v,T,F,I){const D={},O=T.attributes;let A=0;const B=F.getAttributes();for(const U in B)if(B[U].location>=0){let H=O[U];H===void 0&&(U==="instanceMatrix"&&v.instanceMatrix&&(H=v.instanceMatrix),U==="instanceColor"&&v.instanceColor&&(H=v.instanceColor));const J={};J.attribute=H,H&&H.data&&(J.data=H.data),D[U]=J,A++}s.attributes=D,s.attributesNum=A,s.index=I}function _(){const v=s.newAttributes;for(let T=0,F=v.length;T<F;T++)v[T]=0}function p(v){d(v,0)}function d(v,T){const F=s.newAttributes,I=s.enabledAttributes,D=s.attributeDivisors;F[v]=1,I[v]===0&&(n.enableVertexAttribArray(v),I[v]=1),D[v]!==T&&(n.vertexAttribDivisor(v,T),D[v]=T)}function x(){const v=s.newAttributes,T=s.enabledAttributes;for(let F=0,I=T.length;F<I;F++)T[F]!==v[F]&&(n.disableVertexAttribArray(F),T[F]=0)}function S(v,T,F,I,D,O,A){A===!0?n.vertexAttribIPointer(v,T,F,D,O):n.vertexAttribPointer(v,T,F,I,D,O)}function M(v,T,F,I){_();const D=I.attributes,O=F.getAttributes(),A=T.defaultAttributeValues;for(const B in O){const U=O[B];if(U.location>=0){let G=D[B];if(G===void 0&&(B==="instanceMatrix"&&v.instanceMatrix&&(G=v.instanceMatrix),B==="instanceColor"&&v.instanceColor&&(G=v.instanceColor)),G!==void 0){const H=G.normalized,J=G.itemSize,ft=t.get(G);if(ft===void 0)continue;const dt=ft.buffer,k=ft.type,W=ft.bytesPerElement,ct=k===n.INT||k===n.UNSIGNED_INT||G.gpuType===Mc;if(G.isInterleavedBufferAttribute){const j=G.data,Z=j.stride,ut=G.offset;if(j.isInstancedInterleavedBuffer){for(let ht=0;ht<U.locationSize;ht++)d(U.location+ht,j.meshPerAttribute);v.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ht=0;ht<U.locationSize;ht++)p(U.location+ht);n.bindBuffer(n.ARRAY_BUFFER,dt);for(let ht=0;ht<U.locationSize;ht++)S(U.location+ht,J/U.locationSize,k,H,Z*W,(ut+J/U.locationSize*ht)*W,ct)}else{if(G.isInstancedBufferAttribute){for(let j=0;j<U.locationSize;j++)d(U.location+j,G.meshPerAttribute);v.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let j=0;j<U.locationSize;j++)p(U.location+j);n.bindBuffer(n.ARRAY_BUFFER,dt);for(let j=0;j<U.locationSize;j++)S(U.location+j,J/U.locationSize,k,H,J*W,J/U.locationSize*j*W,ct)}}else if(A!==void 0){const H=A[B];if(H!==void 0)switch(H.length){case 2:n.vertexAttrib2fv(U.location,H);break;case 3:n.vertexAttrib3fv(U.location,H);break;case 4:n.vertexAttrib4fv(U.location,H);break;default:n.vertexAttrib1fv(U.location,H)}}}}x()}function L(){w();for(const v in i){const T=i[v];for(const F in T){const I=T[F];for(const D in I)u(I[D].object),delete I[D];delete T[F]}delete i[v]}}function y(v){if(i[v.id]===void 0)return;const T=i[v.id];for(const F in T){const I=T[F];for(const D in I)u(I[D].object),delete I[D];delete T[F]}delete i[v.id]}function C(v){for(const T in i){const F=i[T];if(F[v.id]===void 0)continue;const I=F[v.id];for(const D in I)u(I[D].object),delete I[D];delete F[v.id]}}function w(){E(),o=!0,s!==r&&(s=r,l(s.object))}function E(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:w,resetDefaultState:E,dispose:L,releaseStatesOfGeometry:y,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:p,disableUnusedAttributes:x}}function ym(n,t,e){let i;function r(l){i=l}function s(l,u){n.drawArrays(i,l,u),e.update(u,i,1)}function o(l,u,f){f!==0&&(n.drawArraysInstanced(i,l,u,f),e.update(u,i,f))}function a(l,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,f);let m=0;for(let g=0;g<f;g++)m+=u[g];e.update(m,i,1)}function c(l,u,f,h){if(f===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<l.length;g++)o(l[g],u[g],h[g]);else{m.multiDrawArraysInstancedWEBGL(i,l,0,u,0,h,0,f);let g=0;for(let _=0;_<f;_++)g+=u[_]*h[_];e.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Em(n,t,e,i){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");r=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(C){return!(C!==Nn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const w=C===ps&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==oi&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==ni&&!w)}function c(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const f=e.logarithmicDepthBuffer===!0,h=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,y=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:h,maxTextures:m,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:x,maxVaryings:S,maxFragmentUniforms:M,vertexTextures:L,maxSamples:y}}function bm(n){const t=this;let e=null,i=0,r=!1,s=!1;const o=new Fi,a=new jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const m=f.length!==0||h||i!==0||r;return r=h,i=f.length,m},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,h){e=u(f,h,0)},this.setState=function(f,h,m){const g=f.clippingPlanes,_=f.clipIntersection,p=f.clipShadows,d=n.get(f);if(!r||g===null||g.length===0||s&&!p)s?u(null):l();else{const x=s?0:i,S=x*4;let M=d.clippingState||null;c.value=M,M=u(g,h,S,m);for(let L=0;L!==S;++L)M[L]=e[L];d.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(f,h,m,g){const _=f!==null?f.length:0;let p=null;if(_!==0){if(p=c.value,g!==!0||p===null){const d=m+_*4,x=h.matrixWorldInverse;a.getNormalMatrix(x),(p===null||p.length<d)&&(p=new Float32Array(d));for(let S=0,M=m;S!==_;++S,M+=4)o.copy(f[S]).applyMatrix4(x,a),o.normal.toArray(p,M),p[M+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}function Tm(n){let t=new WeakMap;function e(o,a){return a===Ca?o.mapping=Rr:a===Pa&&(o.mapping=Cr),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Ca||a===Pa)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Fh(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",r),e(l.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}class Hu extends Bu{constructor(t=-1,e=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-t,o=i+t,a=r+e,c=r-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const vr=4,hl=[.125,.215,.35,.446,.526,.582],Hi=20,Ho=new Hu,dl=new te;let Vo=null,Go=0,Wo=0,Xo=!1;const Oi=(1+Math.sqrt(5))/2,or=1/Oi,pl=[new ot(-Oi,or,0),new ot(Oi,or,0),new ot(-or,0,Oi),new ot(or,0,Oi),new ot(0,Oi,-or),new ot(0,Oi,or),new ot(-1,1,-1),new ot(1,1,-1),new ot(-1,1,1),new ot(1,1,1)];class ml{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,r=100){Vo=this._renderer.getRenderTarget(),Go=this._renderer.getActiveCubeFace(),Wo=this._renderer.getActiveMipmapLevel(),Xo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,i,r,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_l(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Vo,Go,Wo),this._renderer.xr.enabled=Xo,t.scissorTest=!1,Hs(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Rr||t.mapping===Cr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Vo=this._renderer.getRenderTarget(),Go=this._renderer.getActiveCubeFace(),Wo=this._renderer.getActiveMipmapLevel(),Xo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Tn,minFilter:Tn,generateMipmaps:!1,type:ps,format:Nn,colorSpace:Or,depthBuffer:!1},r=gl(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=gl(t,e,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Am(s)),this._blurMaterial=wm(s,t,e)}return r}_compileMaterial(t){const e=new An(this._lodPlanes[0],t);this._renderer.compile(e,Ho)}_sceneToCubeUV(t,e,i,r){const a=new Ln(90,1,e,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,h=u.toneMapping;u.getClearColor(dl),u.toneMapping=yi,u.autoClear=!1;const m=new Nu({name:"PMREM.Background",side:ln,depthWrite:!1,depthTest:!1}),g=new An(new Ms,m);let _=!1;const p=t.background;p?p.isColor&&(m.color.copy(p),t.background=null,_=!0):(m.color.copy(dl),_=!0);for(let d=0;d<6;d++){const x=d%3;x===0?(a.up.set(0,c[d],0),a.lookAt(l[d],0,0)):x===1?(a.up.set(0,0,c[d]),a.lookAt(0,l[d],0)):(a.up.set(0,c[d],0),a.lookAt(0,0,l[d]));const S=this._cubeSize;Hs(r,x*S,d>2?S:0,S,S),u.setRenderTarget(r),_&&u.render(g,a),u.render(t,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=h,u.autoClear=f,t.background=p}_textureToCubeUV(t,e){const i=this._renderer,r=t.mapping===Rr||t.mapping===Cr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=vl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=_l());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new An(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const c=this._cubeSize;Hs(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,Ho)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=pl[(r-s-1)%pl.length];this._blur(t,s-1,s,o,a)}e.autoClear=i}_blur(t,e,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,r,"latitudinal",s),this._halfBlur(o,t,i,i,r,"longitudinal",s)}_halfBlur(t,e,i,r,s,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new An(this._lodPlanes[r],l),h=l.uniforms,m=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*Hi-1),_=s/g,p=isFinite(s)?1+Math.floor(u*_):Hi;p>Hi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Hi}`);const d=[];let x=0;for(let C=0;C<Hi;++C){const w=C/_,E=Math.exp(-w*w/2);d.push(E),C===0?x+=E:C<p&&(x+=2*E)}for(let C=0;C<d.length;C++)d[C]=d[C]/x;h.envMap.value=t.texture,h.samples.value=p,h.weights.value=d,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:S}=this;h.dTheta.value=g,h.mipInt.value=S-i;const M=this._sizeLods[r],L=3*M*(r>S-vr?r-S+vr:0),y=4*(this._cubeSize-M);Hs(e,L,y,3*M,2*M),c.setRenderTarget(e),c.render(f,Ho)}}function Am(n){const t=[],e=[],i=[];let r=n;const s=n-vr+1+hl.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);e.push(a);let c=1/a;o>n-vr?c=hl[o-n+vr-1]:o===0&&(c=0),i.push(c);const l=1/(a-2),u=-l,f=1+l,h=[u,u,f,u,f,f,u,u,f,f,u,f],m=6,g=6,_=3,p=2,d=1,x=new Float32Array(_*g*m),S=new Float32Array(p*g*m),M=new Float32Array(d*g*m);for(let y=0;y<m;y++){const C=y%3*2/3-1,w=y>2?0:-1,E=[C,w,0,C+2/3,w,0,C+2/3,w+1,0,C,w,0,C+2/3,w+1,0,C,w+1,0];x.set(E,_*g*y),S.set(h,p*g*y);const v=[y,y,y,y,y,y];M.set(v,d*g*y)}const L=new On;L.setAttribute("position",new Se(x,_)),L.setAttribute("uv",new Se(S,p)),L.setAttribute("faceIndex",new Se(M,d)),t.push(L),r>vr&&r--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function gl(n,t,e){const i=new qi(n,t,e);return i.texture.mapping=ho,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Hs(n,t,e,i,r){n.viewport.set(t,e,i,r),n.scissor.set(t,e,i,r)}function wm(n,t,e){const i=new Float32Array(Hi),r=new ot(0,1,0);return new Ai({name:"SphericalGaussianBlur",defines:{n:Hi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Pc(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function _l(){return new Ai({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Pc(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function vl(){return new Ai({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Pc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Si,depthTest:!1,depthWrite:!1})}function Pc(){return`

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
	`}function Rm(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===Ca||c===Pa,u=c===Rr||c===Cr;if(l||u){let f=t.get(a);const h=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return e===null&&(e=new ml(n)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{const m=a.image;return l&&m&&m.height>0||u&&m&&r(m)?(e===null&&(e=new ml(n)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function s(a){const c=a.target;c.removeEventListener("dispose",s);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Cm(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return t[i]=r,r}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const r=e(i);return r===null&&Jr("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Pm(n,t,e,i){const r={},s=new WeakMap;function o(f){const h=f.target;h.index!==null&&t.remove(h.index);for(const g in h.attributes)t.remove(h.attributes[g]);for(const g in h.morphAttributes){const _=h.morphAttributes[g];for(let p=0,d=_.length;p<d;p++)t.remove(_[p])}h.removeEventListener("dispose",o),delete r[h.id];const m=s.get(h);m&&(t.remove(m),s.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function a(f,h){return r[h.id]===!0||(h.addEventListener("dispose",o),r[h.id]=!0,e.memory.geometries++),h}function c(f){const h=f.attributes;for(const g in h)t.update(h[g],n.ARRAY_BUFFER);const m=f.morphAttributes;for(const g in m){const _=m[g];for(let p=0,d=_.length;p<d;p++)t.update(_[p],n.ARRAY_BUFFER)}}function l(f){const h=[],m=f.index,g=f.attributes.position;let _=0;if(m!==null){const x=m.array;_=m.version;for(let S=0,M=x.length;S<M;S+=3){const L=x[S+0],y=x[S+1],C=x[S+2];h.push(L,y,y,C,C,L)}}else if(g!==void 0){const x=g.array;_=g.version;for(let S=0,M=x.length/3-1;S<M;S+=3){const L=S+0,y=S+1,C=S+2;h.push(L,y,y,C,C,L)}}else return;const p=new(Pu(h)?Fu:xs)(h,1);p.version=_;const d=s.get(f);d&&t.remove(d),s.set(f,p)}function u(f){const h=s.get(f);if(h){const m=f.index;m!==null&&h.version<m.version&&l(f)}else l(f);return s.get(f)}return{get:a,update:c,getWireframeAttribute:u}}function Dm(n,t,e){let i;function r(h){i=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function c(h,m){n.drawElements(i,m,s,h*o),e.update(m,i,1)}function l(h,m,g){g!==0&&(n.drawElementsInstanced(i,m,s,h*o,g),e.update(m,i,g))}function u(h,m,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,s,h,0,g);let p=0;for(let d=0;d<g;d++)p+=m[d];e.update(p,i,1)}function f(h,m,g,_){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<h.length;d++)l(h[d]/o,m[d],_[d]);else{p.multiDrawElementsInstancedWEBGL(i,m,0,s,h,0,_,0,g);let d=0;for(let x=0;x<g;x++)d+=m[x]*_[x];e.update(d,i,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function Lm(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(s/3);break;case n.LINES:e.lines+=a*(s/2);break;case n.LINE_STRIP:e.lines+=a*(s-1);break;case n.LINE_LOOP:e.lines+=a*s;break;case n.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:i}}function Um(n,t,e){const i=new WeakMap,r=new be;function s(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0;let h=i.get(a);if(h===void 0||h.count!==f){let E=function(){C.dispose(),i.delete(a),a.removeEventListener("dispose",E)};h!==void 0&&h.texture.dispose();const m=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let S=0;m===!0&&(S=1),g===!0&&(S=2),_===!0&&(S=3);let M=a.attributes.position.count*S,L=1;M>t.maxTextureSize&&(L=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);const y=new Float32Array(M*L*4*f),C=new Lu(y,M,L,f);C.type=ni,C.needsUpdate=!0;const w=S*4;for(let v=0;v<f;v++){const T=p[v],F=d[v],I=x[v],D=M*L*4*v;for(let O=0;O<T.count;O++){const A=O*w;m===!0&&(r.fromBufferAttribute(T,O),y[D+A+0]=r.x,y[D+A+1]=r.y,y[D+A+2]=r.z,y[D+A+3]=0),g===!0&&(r.fromBufferAttribute(F,O),y[D+A+4]=r.x,y[D+A+5]=r.y,y[D+A+6]=r.z,y[D+A+7]=0),_===!0&&(r.fromBufferAttribute(I,O),y[D+A+8]=r.x,y[D+A+9]=r.y,y[D+A+10]=r.z,y[D+A+11]=I.itemSize===4?r.w:1)}}h={count:f,texture:C,size:new le(M,L)},i.set(a,h),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let m=0;for(let _=0;_<l.length;_++)m+=l[_];const g=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",h.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function Im(n,t,e,i){let r=new WeakMap;function s(c){const l=i.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==l&&(t.update(f),r.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){const h=c.skeleton;r.get(h)!==l&&(h.update(),r.set(h,l))}return f}function o(){r=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:o}}class Vu extends rn{constructor(t,e,i,r,s,o,a,c,l,u=yr){if(u!==yr&&u!==Dr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===yr&&(i=Xi),i===void 0&&u===Dr&&(i=Pr),super(null,r,s,o,a,c,u,i,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:yn,this.minFilter=c!==void 0?c:yn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Gu=new rn,xl=new Vu(1,1),Wu=new Lu,Xu=new Mh,qu=new zu,Ml=[],Sl=[],yl=new Float32Array(16),El=new Float32Array(9),bl=new Float32Array(4);function zr(n,t,e){const i=n[0];if(i<=0||i>0)return n;const r=t*e;let s=Ml[r];if(s===void 0&&(s=new Float32Array(r),Ml[r]=s),t!==0){i.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(s,a)}return s}function Ue(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ie(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function go(n,t){let e=Sl[t];e===void 0&&(e=new Int32Array(t),Sl[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Nm(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Fm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;n.uniform2fv(this.addr,t),Ie(e,t)}}function Om(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ue(e,t))return;n.uniform3fv(this.addr,t),Ie(e,t)}}function Bm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;n.uniform4fv(this.addr,t),Ie(e,t)}}function zm(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ue(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ie(e,t)}else{if(Ue(e,i))return;bl.set(i),n.uniformMatrix2fv(this.addr,!1,bl),Ie(e,i)}}function km(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ue(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ie(e,t)}else{if(Ue(e,i))return;El.set(i),n.uniformMatrix3fv(this.addr,!1,El),Ie(e,i)}}function Hm(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ue(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ie(e,t)}else{if(Ue(e,i))return;yl.set(i),n.uniformMatrix4fv(this.addr,!1,yl),Ie(e,i)}}function Vm(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Gm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;n.uniform2iv(this.addr,t),Ie(e,t)}}function Wm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;n.uniform3iv(this.addr,t),Ie(e,t)}}function Xm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;n.uniform4iv(this.addr,t),Ie(e,t)}}function qm(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Ym(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;n.uniform2uiv(this.addr,t),Ie(e,t)}}function $m(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;n.uniform3uiv(this.addr,t),Ie(e,t)}}function jm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;n.uniform4uiv(this.addr,t),Ie(e,t)}}function Km(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(xl.compareFunction=Cu,s=xl):s=Gu,e.setTexture2D(t||s,r)}function Zm(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture3D(t||Xu,r)}function Jm(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTextureCube(t||qu,r)}function Qm(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture2DArray(t||Wu,r)}function tg(n){switch(n){case 5126:return Nm;case 35664:return Fm;case 35665:return Om;case 35666:return Bm;case 35674:return zm;case 35675:return km;case 35676:return Hm;case 5124:case 35670:return Vm;case 35667:case 35671:return Gm;case 35668:case 35672:return Wm;case 35669:case 35673:return Xm;case 5125:return qm;case 36294:return Ym;case 36295:return $m;case 36296:return jm;case 35678:case 36198:case 36298:case 36306:case 35682:return Km;case 35679:case 36299:case 36307:return Zm;case 35680:case 36300:case 36308:case 36293:return Jm;case 36289:case 36303:case 36311:case 36292:return Qm}}function eg(n,t){n.uniform1fv(this.addr,t)}function ng(n,t){const e=zr(t,this.size,2);n.uniform2fv(this.addr,e)}function ig(n,t){const e=zr(t,this.size,3);n.uniform3fv(this.addr,e)}function rg(n,t){const e=zr(t,this.size,4);n.uniform4fv(this.addr,e)}function sg(n,t){const e=zr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function og(n,t){const e=zr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function ag(n,t){const e=zr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function cg(n,t){n.uniform1iv(this.addr,t)}function lg(n,t){n.uniform2iv(this.addr,t)}function ug(n,t){n.uniform3iv(this.addr,t)}function fg(n,t){n.uniform4iv(this.addr,t)}function hg(n,t){n.uniform1uiv(this.addr,t)}function dg(n,t){n.uniform2uiv(this.addr,t)}function pg(n,t){n.uniform3uiv(this.addr,t)}function mg(n,t){n.uniform4uiv(this.addr,t)}function gg(n,t,e){const i=this.cache,r=t.length,s=go(e,r);Ue(i,s)||(n.uniform1iv(this.addr,s),Ie(i,s));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||Gu,s[o])}function _g(n,t,e){const i=this.cache,r=t.length,s=go(e,r);Ue(i,s)||(n.uniform1iv(this.addr,s),Ie(i,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||Xu,s[o])}function vg(n,t,e){const i=this.cache,r=t.length,s=go(e,r);Ue(i,s)||(n.uniform1iv(this.addr,s),Ie(i,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||qu,s[o])}function xg(n,t,e){const i=this.cache,r=t.length,s=go(e,r);Ue(i,s)||(n.uniform1iv(this.addr,s),Ie(i,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||Wu,s[o])}function Mg(n){switch(n){case 5126:return eg;case 35664:return ng;case 35665:return ig;case 35666:return rg;case 35674:return sg;case 35675:return og;case 35676:return ag;case 5124:case 35670:return cg;case 35667:case 35671:return lg;case 35668:case 35672:return ug;case 35669:case 35673:return fg;case 5125:return hg;case 36294:return dg;case 36295:return pg;case 36296:return mg;case 35678:case 36198:case 36298:case 36306:case 35682:return gg;case 35679:case 36299:case 36307:return _g;case 35680:case 36300:case 36308:case 36293:return vg;case 36289:case 36303:case 36311:case 36292:return xg}}class Sg{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=tg(e.type)}}class yg{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Mg(e.type)}}class Eg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(t,e[a.id],i)}}}const qo=/(\w+)(\])?(\[|\.)?/g;function Tl(n,t){n.seq.push(t),n.map[t.id]=t}function bg(n,t,e){const i=n.name,r=i.length;for(qo.lastIndex=0;;){const s=qo.exec(i),o=qo.lastIndex;let a=s[1];const c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){Tl(e,l===void 0?new Sg(a,n,t):new yg(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new Eg(a),Tl(e,f)),e=f}}}class Js{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=t.getActiveUniform(e,r),o=t.getUniformLocation(e,s.name);bg(s,o,this)}}setValue(t,e,i,r){const s=this.map[e];s!==void 0&&s.setValue(t,i,r)}setOptional(t,e,i){const r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let s=0,o=e.length;s!==o;++s){const a=e[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,r)}}static seqWithValue(t,e){const i=[];for(let r=0,s=t.length;r!==s;++r){const o=t[r];o.id in e&&i.push(o)}return i}}function Al(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const Tg=37297;let Ag=0;function wg(n,t){const e=n.split(`
`),i=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const wl=new jt;function Rg(n){se._getMatrix(wl,se.workingColorSpace,n);const t=`mat3( ${wl.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(n)){case po:return[t,"LinearTransferOETF"];case ve:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Rl(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=n.getShaderInfoLog(t).trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const o=parseInt(s[1]);return e.toUpperCase()+`

`+r+`

`+wg(n.getShaderSource(t),o)}else return r}function Cg(n,t){const e=Rg(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Pg(n,t){let e;switch(t){case Yf:e="Linear";break;case $f:e="Reinhard";break;case jf:e="Cineon";break;case Kf:e="ACESFilmic";break;case Jf:e="AgX";break;case Qf:e="Neutral";break;case Zf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Vs=new ot;function Dg(){se.getLuminanceCoefficients(Vs);const n=Vs.x.toFixed(4),t=Vs.y.toFixed(4),e=Vs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Lg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qr).join(`
`)}function Ug(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Ig(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(t,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Qr(n){return n!==""}function Cl(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Pl(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Ng=/^[ \t]*#include +<([\w\d./]+)>/gm;function sc(n){return n.replace(Ng,Og)}const Fg=new Map;function Og(n,t){let e=Jt[t];if(e===void 0){const i=Fg.get(t);if(i!==void 0)e=Jt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return sc(e)}const Bg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dl(n){return n.replace(Bg,zg)}function zg(n,t,e,i){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Ll(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function kg(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===mu?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Af?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===jn&&(t="SHADOWMAP_TYPE_VSM"),t}function Hg(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Rr:case Cr:t="ENVMAP_TYPE_CUBE";break;case ho:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Vg(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Cr:t="ENVMAP_MODE_REFRACTION";break}return t}function Gg(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case gu:t="ENVMAP_BLENDING_MULTIPLY";break;case Xf:t="ENVMAP_BLENDING_MIX";break;case qf:t="ENVMAP_BLENDING_ADD";break}return t}function Wg(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Xg(n,t,e,i){const r=n.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=kg(e),l=Hg(e),u=Vg(e),f=Gg(e),h=Wg(e),m=Lg(e),g=Ug(s),_=r.createProgram();let p,d,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Qr).join(`
`),p.length>0&&(p+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Qr).join(`
`),d.length>0&&(d+=`
`)):(p=[Ll(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qr).join(`
`),d=[Ll(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==yi?"#define TONE_MAPPING":"",e.toneMapping!==yi?Jt.tonemapping_pars_fragment:"",e.toneMapping!==yi?Pg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,Cg("linearToOutputTexel",e.outputColorSpace),Dg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Qr).join(`
`)),o=sc(o),o=Cl(o,e),o=Pl(o,e),a=sc(a),a=Cl(a,e),a=Pl(a,e),o=Dl(o),a=Dl(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,d=["#define varying in",e.glslVersion===Xc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Xc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const S=x+p+o,M=x+d+a,L=Al(r,r.VERTEX_SHADER,S),y=Al(r,r.FRAGMENT_SHADER,M);r.attachShader(_,L),r.attachShader(_,y),e.index0AttributeName!==void 0?r.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function C(T){if(n.debug.checkShaderErrors){const F=r.getProgramInfoLog(_).trim(),I=r.getShaderInfoLog(L).trim(),D=r.getShaderInfoLog(y).trim();let O=!0,A=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,_,L,y);else{const B=Rl(r,L,"vertex"),U=Rl(r,y,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+F+`
`+B+`
`+U)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(I===""||D==="")&&(A=!1);A&&(T.diagnostics={runnable:O,programLog:F,vertexShader:{log:I,prefix:p},fragmentShader:{log:D,prefix:d}})}r.deleteShader(L),r.deleteShader(y),w=new Js(r,_),E=Ig(r,_)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let E;this.getAttributes=function(){return E===void 0&&C(this),E};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=r.getProgramParameter(_,Tg)),v},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ag++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=L,this.fragmentShader=y,this}let qg=0;class Yg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new $g(t),e.set(t,i)),i}}class $g{constructor(t){this.id=qg++,this.code=t,this.usedTimes=0}}function jg(n,t,e,i,r,s,o){const a=new Rc,c=new Yg,l=new Set,u=[],f=r.logarithmicDepthBuffer,h=r.vertexTextures;let m=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(E){return l.add(E),E===0?"uv":`uv${E}`}function p(E,v,T,F,I){const D=F.fog,O=I.geometry,A=E.isMeshStandardMaterial?F.environment:null,B=(E.isMeshStandardMaterial?e:t).get(E.envMap||A),U=B&&B.mapping===ho?B.image.height:null,G=g[E.type];E.precision!==null&&(m=r.getMaxPrecision(E.precision),m!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",m,"instead."));const H=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,J=H!==void 0?H.length:0;let ft=0;O.morphAttributes.position!==void 0&&(ft=1),O.morphAttributes.normal!==void 0&&(ft=2),O.morphAttributes.color!==void 0&&(ft=3);let dt,k,W,ct;if(G){const Vt=zn[G];dt=Vt.vertexShader,k=Vt.fragmentShader}else dt=E.vertexShader,k=E.fragmentShader,c.update(E),W=c.getVertexShaderID(E),ct=c.getFragmentShaderID(E);const j=n.getRenderTarget(),Z=n.state.buffers.depth.getReversed(),ut=I.isInstancedMesh===!0,ht=I.isBatchedMesh===!0,lt=!!E.map,gt=!!E.matcap,Ct=!!B,z=!!E.aoMap,kt=!!E.lightMap,It=!!E.bumpMap,Ft=!!E.normalMap,Mt=!!E.displacementMap,Ut=!!E.emissiveMap,At=!!E.metalnessMap,N=!!E.roughnessMap,b=E.anisotropy>0,X=E.clearcoat>0,V=E.dispersion>0,rt=E.iridescence>0,Y=E.sheen>0,at=E.transmission>0,nt=b&&!!E.anisotropyMap,vt=X&&!!E.clearcoatMap,pt=X&&!!E.clearcoatNormalMap,tt=X&&!!E.clearcoatRoughnessMap,mt=rt&&!!E.iridescenceMap,_t=rt&&!!E.iridescenceThicknessMap,St=Y&&!!E.sheenColorMap,Et=Y&&!!E.sheenRoughnessMap,bt=!!E.specularMap,Rt=!!E.specularColorMap,Pt=!!E.specularIntensityMap,P=at&&!!E.transmissionMap,K=at&&!!E.thicknessMap,Q=!!E.gradientMap,et=!!E.alphaMap,xt=E.alphaTest>0,yt=!!E.alphaHash,wt=!!E.extensions;let Wt=yi;E.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Wt=n.toneMapping);const ue={shaderID:G,shaderType:E.type,shaderName:E.name,vertexShader:dt,fragmentShader:k,defines:E.defines,customVertexShaderID:W,customFragmentShaderID:ct,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:m,batching:ht,batchingColor:ht&&I._colorsTexture!==null,instancing:ut,instancingColor:ut&&I.instanceColor!==null,instancingMorph:ut&&I.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:j===null?n.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Or,alphaToCoverage:!!E.alphaToCoverage,map:lt,matcap:gt,envMap:Ct,envMapMode:Ct&&B.mapping,envMapCubeUVHeight:U,aoMap:z,lightMap:kt,bumpMap:It,normalMap:Ft,displacementMap:h&&Mt,emissiveMap:Ut,normalMapObjectSpace:Ft&&E.normalMapType===ih,normalMapTangentSpace:Ft&&E.normalMapType===Ru,metalnessMap:At,roughnessMap:N,anisotropy:b,anisotropyMap:nt,clearcoat:X,clearcoatMap:vt,clearcoatNormalMap:pt,clearcoatRoughnessMap:tt,dispersion:V,iridescence:rt,iridescenceMap:mt,iridescenceThicknessMap:_t,sheen:Y,sheenColorMap:St,sheenRoughnessMap:Et,specularMap:bt,specularColorMap:Rt,specularIntensityMap:Pt,transmission:at,transmissionMap:P,thicknessMap:K,gradientMap:Q,opaque:E.transparent===!1&&E.blending===Sr&&E.alphaToCoverage===!1,alphaMap:et,alphaTest:xt,alphaHash:yt,combine:E.combine,mapUv:lt&&_(E.map.channel),aoMapUv:z&&_(E.aoMap.channel),lightMapUv:kt&&_(E.lightMap.channel),bumpMapUv:It&&_(E.bumpMap.channel),normalMapUv:Ft&&_(E.normalMap.channel),displacementMapUv:Mt&&_(E.displacementMap.channel),emissiveMapUv:Ut&&_(E.emissiveMap.channel),metalnessMapUv:At&&_(E.metalnessMap.channel),roughnessMapUv:N&&_(E.roughnessMap.channel),anisotropyMapUv:nt&&_(E.anisotropyMap.channel),clearcoatMapUv:vt&&_(E.clearcoatMap.channel),clearcoatNormalMapUv:pt&&_(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&_(E.clearcoatRoughnessMap.channel),iridescenceMapUv:mt&&_(E.iridescenceMap.channel),iridescenceThicknessMapUv:_t&&_(E.iridescenceThicknessMap.channel),sheenColorMapUv:St&&_(E.sheenColorMap.channel),sheenRoughnessMapUv:Et&&_(E.sheenRoughnessMap.channel),specularMapUv:bt&&_(E.specularMap.channel),specularColorMapUv:Rt&&_(E.specularColorMap.channel),specularIntensityMapUv:Pt&&_(E.specularIntensityMap.channel),transmissionMapUv:P&&_(E.transmissionMap.channel),thicknessMapUv:K&&_(E.thicknessMap.channel),alphaMapUv:et&&_(E.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Ft||b),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!O.attributes.uv&&(lt||et),fog:!!D,useFog:E.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Z,skinning:I.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:ft,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&T.length>0,shadowMapType:n.shadowMap.type,toneMapping:Wt,decodeVideoTexture:lt&&E.map.isVideoTexture===!0&&se.getTransfer(E.map.colorSpace)===ve,decodeVideoTextureEmissive:Ut&&E.emissiveMap.isVideoTexture===!0&&se.getTransfer(E.emissiveMap.colorSpace)===ve,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Mn,flipSided:E.side===ln,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:wt&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(wt&&E.extensions.multiDraw===!0||ht)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return ue.vertexUv1s=l.has(1),ue.vertexUv2s=l.has(2),ue.vertexUv3s=l.has(3),l.clear(),ue}function d(E){const v=[];if(E.shaderID?v.push(E.shaderID):(v.push(E.customVertexShaderID),v.push(E.customFragmentShaderID)),E.defines!==void 0)for(const T in E.defines)v.push(T),v.push(E.defines[T]);return E.isRawShaderMaterial===!1&&(x(v,E),S(v,E),v.push(n.outputColorSpace)),v.push(E.customProgramCacheKey),v.join()}function x(E,v){E.push(v.precision),E.push(v.outputColorSpace),E.push(v.envMapMode),E.push(v.envMapCubeUVHeight),E.push(v.mapUv),E.push(v.alphaMapUv),E.push(v.lightMapUv),E.push(v.aoMapUv),E.push(v.bumpMapUv),E.push(v.normalMapUv),E.push(v.displacementMapUv),E.push(v.emissiveMapUv),E.push(v.metalnessMapUv),E.push(v.roughnessMapUv),E.push(v.anisotropyMapUv),E.push(v.clearcoatMapUv),E.push(v.clearcoatNormalMapUv),E.push(v.clearcoatRoughnessMapUv),E.push(v.iridescenceMapUv),E.push(v.iridescenceThicknessMapUv),E.push(v.sheenColorMapUv),E.push(v.sheenRoughnessMapUv),E.push(v.specularMapUv),E.push(v.specularColorMapUv),E.push(v.specularIntensityMapUv),E.push(v.transmissionMapUv),E.push(v.thicknessMapUv),E.push(v.combine),E.push(v.fogExp2),E.push(v.sizeAttenuation),E.push(v.morphTargetsCount),E.push(v.morphAttributeCount),E.push(v.numDirLights),E.push(v.numPointLights),E.push(v.numSpotLights),E.push(v.numSpotLightMaps),E.push(v.numHemiLights),E.push(v.numRectAreaLights),E.push(v.numDirLightShadows),E.push(v.numPointLightShadows),E.push(v.numSpotLightShadows),E.push(v.numSpotLightShadowsWithMaps),E.push(v.numLightProbes),E.push(v.shadowMapType),E.push(v.toneMapping),E.push(v.numClippingPlanes),E.push(v.numClipIntersection),E.push(v.depthPacking)}function S(E,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),E.push(a.mask)}function M(E){const v=g[E.type];let T;if(v){const F=zn[v];T=Lh.clone(F.uniforms)}else T=E.uniforms;return T}function L(E,v){let T;for(let F=0,I=u.length;F<I;F++){const D=u[F];if(D.cacheKey===v){T=D,++T.usedTimes;break}}return T===void 0&&(T=new Xg(n,v,E,s),u.push(T)),T}function y(E){if(--E.usedTimes===0){const v=u.indexOf(E);u[v]=u[u.length-1],u.pop(),E.destroy()}}function C(E){c.remove(E)}function w(){c.dispose()}return{getParameters:p,getProgramCacheKey:d,getUniforms:M,acquireProgram:L,releaseProgram:y,releaseShaderCache:C,programs:u,dispose:w}}function Kg(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:t,get:e,remove:i,update:r,dispose:s}}function Zg(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Ul(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Il(){const n=[];let t=0;const e=[],i=[],r=[];function s(){t=0,e.length=0,i.length=0,r.length=0}function o(f,h,m,g,_,p){let d=n[t];return d===void 0?(d={id:f.id,object:f,geometry:h,material:m,groupOrder:g,renderOrder:f.renderOrder,z:_,group:p},n[t]=d):(d.id=f.id,d.object=f,d.geometry=h,d.material=m,d.groupOrder=g,d.renderOrder=f.renderOrder,d.z=_,d.group=p),t++,d}function a(f,h,m,g,_,p){const d=o(f,h,m,g,_,p);m.transmission>0?i.push(d):m.transparent===!0?r.push(d):e.push(d)}function c(f,h,m,g,_,p){const d=o(f,h,m,g,_,p);m.transmission>0?i.unshift(d):m.transparent===!0?r.unshift(d):e.unshift(d)}function l(f,h){e.length>1&&e.sort(f||Zg),i.length>1&&i.sort(h||Ul),r.length>1&&r.sort(h||Ul)}function u(){for(let f=t,h=n.length;f<h;f++){const m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:r,init:s,push:a,unshift:c,finish:u,sort:l}}function Jg(){let n=new WeakMap;function t(i,r){const s=n.get(i);let o;return s===void 0?(o=new Il,n.set(i,[o])):r>=s.length?(o=new Il,s.push(o)):o=s[r],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Qg(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new ot,color:new te};break;case"SpotLight":e={position:new ot,direction:new ot,color:new te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new ot,color:new te,distance:0,decay:0};break;case"HemisphereLight":e={direction:new ot,skyColor:new te,groundColor:new te};break;case"RectAreaLight":e={color:new te,position:new ot,halfWidth:new ot,halfHeight:new ot};break}return n[t.id]=e,e}}}function t0(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let e0=0;function n0(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function i0(n){const t=new Qg,e=t0(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new ot);const r=new ot,s=new me,o=new me;function a(l){let u=0,f=0,h=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let m=0,g=0,_=0,p=0,d=0,x=0,S=0,M=0,L=0,y=0,C=0;l.sort(n0);for(let E=0,v=l.length;E<v;E++){const T=l[E],F=T.color,I=T.intensity,D=T.distance,O=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)u+=F.r*I,f+=F.g*I,h+=F.b*I;else if(T.isLightProbe){for(let A=0;A<9;A++)i.probe[A].addScaledVector(T.sh.coefficients[A],I);C++}else if(T.isDirectionalLight){const A=t.get(T);if(A.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const B=T.shadow,U=e.get(T);U.shadowIntensity=B.intensity,U.shadowBias=B.bias,U.shadowNormalBias=B.normalBias,U.shadowRadius=B.radius,U.shadowMapSize=B.mapSize,i.directionalShadow[m]=U,i.directionalShadowMap[m]=O,i.directionalShadowMatrix[m]=T.shadow.matrix,x++}i.directional[m]=A,m++}else if(T.isSpotLight){const A=t.get(T);A.position.setFromMatrixPosition(T.matrixWorld),A.color.copy(F).multiplyScalar(I),A.distance=D,A.coneCos=Math.cos(T.angle),A.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),A.decay=T.decay,i.spot[_]=A;const B=T.shadow;if(T.map&&(i.spotLightMap[L]=T.map,L++,B.updateMatrices(T),T.castShadow&&y++),i.spotLightMatrix[_]=B.matrix,T.castShadow){const U=e.get(T);U.shadowIntensity=B.intensity,U.shadowBias=B.bias,U.shadowNormalBias=B.normalBias,U.shadowRadius=B.radius,U.shadowMapSize=B.mapSize,i.spotShadow[_]=U,i.spotShadowMap[_]=O,M++}_++}else if(T.isRectAreaLight){const A=t.get(T);A.color.copy(F).multiplyScalar(I),A.halfWidth.set(T.width*.5,0,0),A.halfHeight.set(0,T.height*.5,0),i.rectArea[p]=A,p++}else if(T.isPointLight){const A=t.get(T);if(A.color.copy(T.color).multiplyScalar(T.intensity),A.distance=T.distance,A.decay=T.decay,T.castShadow){const B=T.shadow,U=e.get(T);U.shadowIntensity=B.intensity,U.shadowBias=B.bias,U.shadowNormalBias=B.normalBias,U.shadowRadius=B.radius,U.shadowMapSize=B.mapSize,U.shadowCameraNear=B.camera.near,U.shadowCameraFar=B.camera.far,i.pointShadow[g]=U,i.pointShadowMap[g]=O,i.pointShadowMatrix[g]=T.shadow.matrix,S++}i.point[g]=A,g++}else if(T.isHemisphereLight){const A=t.get(T);A.skyColor.copy(T.color).multiplyScalar(I),A.groundColor.copy(T.groundColor).multiplyScalar(I),i.hemi[d]=A,d++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Lt.LTC_FLOAT_1,i.rectAreaLTC2=Lt.LTC_FLOAT_2):(i.rectAreaLTC1=Lt.LTC_HALF_1,i.rectAreaLTC2=Lt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=h;const w=i.hash;(w.directionalLength!==m||w.pointLength!==g||w.spotLength!==_||w.rectAreaLength!==p||w.hemiLength!==d||w.numDirectionalShadows!==x||w.numPointShadows!==S||w.numSpotShadows!==M||w.numSpotMaps!==L||w.numLightProbes!==C)&&(i.directional.length=m,i.spot.length=_,i.rectArea.length=p,i.point.length=g,i.hemi.length=d,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=M+L-y,i.spotLightMap.length=L,i.numSpotLightShadowsWithMaps=y,i.numLightProbes=C,w.directionalLength=m,w.pointLength=g,w.spotLength=_,w.rectAreaLength=p,w.hemiLength=d,w.numDirectionalShadows=x,w.numPointShadows=S,w.numSpotShadows=M,w.numSpotMaps=L,w.numLightProbes=C,i.version=e0++)}function c(l,u){let f=0,h=0,m=0,g=0,_=0;const p=u.matrixWorldInverse;for(let d=0,x=l.length;d<x;d++){const S=l[d];if(S.isDirectionalLight){const M=i.directional[f];M.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(p),f++}else if(S.isSpotLight){const M=i.spot[m];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(p),M.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(p),m++}else if(S.isRectAreaLight){const M=i.rectArea[g];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(p),o.identity(),s.copy(S.matrixWorld),s.premultiply(p),o.extractRotation(s),M.halfWidth.set(S.width*.5,0,0),M.halfHeight.set(0,S.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){const M=i.point[h];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(p),h++}else if(S.isHemisphereLight){const M=i.hemi[_];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(p),_++}}}return{setup:a,setupView:c,state:i}}function Nl(n){const t=new i0(n),e=[],i=[];function r(u){l.camera=u,e.length=0,i.length=0}function s(u){e.push(u)}function o(u){i.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}const l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function r0(n){let t=new WeakMap;function e(r,s=0){const o=t.get(r);let a;return o===void 0?(a=new Nl(n),t.set(r,[a])):s>=o.length?(a=new Nl(n),o.push(a)):a=o[s],a}function i(){t=new WeakMap}return{get:e,dispose:i}}class s0 extends vs{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=eh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class o0 extends vs{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const a0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,c0=`uniform sampler2D shadow_pass;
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
}`;function l0(n,t,e){let i=new Cc;const r=new le,s=new le,o=new be,a=new s0({depthPacking:nh}),c=new o0,l={},u=e.maxTextureSize,f={[Ti]:ln,[ln]:Ti,[Mn]:Mn},h=new Ai({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:a0,fragmentShader:c0}),m=h.clone();m.defines.HORIZONTAL_PASS=1;const g=new On;g.setAttribute("position",new Se(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new An(g,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mu;let d=this.type;this.render=function(y,C,w){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||y.length===0)return;const E=n.getRenderTarget(),v=n.getActiveCubeFace(),T=n.getActiveMipmapLevel(),F=n.state;F.setBlending(Si),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const I=d!==jn&&this.type===jn,D=d===jn&&this.type!==jn;for(let O=0,A=y.length;O<A;O++){const B=y[O],U=B.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",B,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;r.copy(U.mapSize);const G=U.getFrameExtents();if(r.multiply(G),s.copy(U.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/G.x),r.x=s.x*G.x,U.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/G.y),r.y=s.y*G.y,U.mapSize.y=s.y)),U.map===null||I===!0||D===!0){const J=this.type!==jn?{minFilter:yn,magFilter:yn}:{};U.map!==null&&U.map.dispose(),U.map=new qi(r.x,r.y,J),U.map.texture.name=B.name+".shadowMap",U.camera.updateProjectionMatrix()}n.setRenderTarget(U.map),n.clear();const H=U.getViewportCount();for(let J=0;J<H;J++){const ft=U.getViewport(J);o.set(s.x*ft.x,s.y*ft.y,s.x*ft.z,s.y*ft.w),F.viewport(o),U.updateMatrices(B,J),i=U.getFrustum(),M(C,w,U.camera,B,this.type)}U.isPointLightShadow!==!0&&this.type===jn&&x(U,w),U.needsUpdate=!1}d=this.type,p.needsUpdate=!1,n.setRenderTarget(E,v,T)};function x(y,C){const w=t.update(_);h.defines.VSM_SAMPLES!==y.blurSamples&&(h.defines.VSM_SAMPLES=y.blurSamples,m.defines.VSM_SAMPLES=y.blurSamples,h.needsUpdate=!0,m.needsUpdate=!0),y.mapPass===null&&(y.mapPass=new qi(r.x,r.y)),h.uniforms.shadow_pass.value=y.map.texture,h.uniforms.resolution.value=y.mapSize,h.uniforms.radius.value=y.radius,n.setRenderTarget(y.mapPass),n.clear(),n.renderBufferDirect(C,null,w,h,_,null),m.uniforms.shadow_pass.value=y.mapPass.texture,m.uniforms.resolution.value=y.mapSize,m.uniforms.radius.value=y.radius,n.setRenderTarget(y.map),n.clear(),n.renderBufferDirect(C,null,w,m,_,null)}function S(y,C,w,E){let v=null;const T=w.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(T!==void 0)v=T;else if(v=w.isPointLight===!0?c:a,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const F=v.uuid,I=C.uuid;let D=l[F];D===void 0&&(D={},l[F]=D);let O=D[I];O===void 0&&(O=v.clone(),D[I]=O,C.addEventListener("dispose",L)),v=O}if(v.visible=C.visible,v.wireframe=C.wireframe,E===jn?v.side=C.shadowSide!==null?C.shadowSide:C.side:v.side=C.shadowSide!==null?C.shadowSide:f[C.side],v.alphaMap=C.alphaMap,v.alphaTest=C.alphaTest,v.map=C.map,v.clipShadows=C.clipShadows,v.clippingPlanes=C.clippingPlanes,v.clipIntersection=C.clipIntersection,v.displacementMap=C.displacementMap,v.displacementScale=C.displacementScale,v.displacementBias=C.displacementBias,v.wireframeLinewidth=C.wireframeLinewidth,v.linewidth=C.linewidth,w.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const F=n.properties.get(v);F.light=w}return v}function M(y,C,w,E,v){if(y.visible===!1)return;if(y.layers.test(C.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&v===jn)&&(!y.frustumCulled||i.intersectsObject(y))){y.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,y.matrixWorld);const I=t.update(y),D=y.material;if(Array.isArray(D)){const O=I.groups;for(let A=0,B=O.length;A<B;A++){const U=O[A],G=D[U.materialIndex];if(G&&G.visible){const H=S(y,G,E,v);y.onBeforeShadow(n,y,C,w,I,H,U),n.renderBufferDirect(w,null,I,H,y,U),y.onAfterShadow(n,y,C,w,I,H,U)}}}else if(D.visible){const O=S(y,D,E,v);y.onBeforeShadow(n,y,C,w,I,O,null),n.renderBufferDirect(w,null,I,O,y,null),y.onAfterShadow(n,y,C,w,I,O,null)}}const F=y.children;for(let I=0,D=F.length;I<D;I++)M(F[I],C,w,E,v)}function L(y){y.target.removeEventListener("dispose",L);for(const w in l){const E=l[w],v=y.target.uuid;v in E&&(E[v].dispose(),delete E[v])}}}const u0={[ya]:Ea,[ba]:wa,[Ta]:Ra,[wr]:Aa,[Ea]:ya,[wa]:ba,[Ra]:Ta,[Aa]:wr};function f0(n,t){function e(){let P=!1;const K=new be;let Q=null;const et=new be(0,0,0,0);return{setMask:function(xt){Q!==xt&&!P&&(n.colorMask(xt,xt,xt,xt),Q=xt)},setLocked:function(xt){P=xt},setClear:function(xt,yt,wt,Wt,ue){ue===!0&&(xt*=Wt,yt*=Wt,wt*=Wt),K.set(xt,yt,wt,Wt),et.equals(K)===!1&&(n.clearColor(xt,yt,wt,Wt),et.copy(K))},reset:function(){P=!1,Q=null,et.set(-1,0,0,0)}}}function i(){let P=!1,K=!1,Q=null,et=null,xt=null;return{setReversed:function(yt){if(K!==yt){const wt=t.get("EXT_clip_control");K?wt.clipControlEXT(wt.LOWER_LEFT_EXT,wt.ZERO_TO_ONE_EXT):wt.clipControlEXT(wt.LOWER_LEFT_EXT,wt.NEGATIVE_ONE_TO_ONE_EXT);const Wt=xt;xt=null,this.setClear(Wt)}K=yt},getReversed:function(){return K},setTest:function(yt){yt?j(n.DEPTH_TEST):Z(n.DEPTH_TEST)},setMask:function(yt){Q!==yt&&!P&&(n.depthMask(yt),Q=yt)},setFunc:function(yt){if(K&&(yt=u0[yt]),et!==yt){switch(yt){case ya:n.depthFunc(n.NEVER);break;case Ea:n.depthFunc(n.ALWAYS);break;case ba:n.depthFunc(n.LESS);break;case wr:n.depthFunc(n.LEQUAL);break;case Ta:n.depthFunc(n.EQUAL);break;case Aa:n.depthFunc(n.GEQUAL);break;case wa:n.depthFunc(n.GREATER);break;case Ra:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}et=yt}},setLocked:function(yt){P=yt},setClear:function(yt){xt!==yt&&(K&&(yt=1-yt),n.clearDepth(yt),xt=yt)},reset:function(){P=!1,Q=null,et=null,xt=null,K=!1}}}function r(){let P=!1,K=null,Q=null,et=null,xt=null,yt=null,wt=null,Wt=null,ue=null;return{setTest:function(Vt){P||(Vt?j(n.STENCIL_TEST):Z(n.STENCIL_TEST))},setMask:function(Vt){K!==Vt&&!P&&(n.stencilMask(Vt),K=Vt)},setFunc:function(Vt,ae,ie){(Q!==Vt||et!==ae||xt!==ie)&&(n.stencilFunc(Vt,ae,ie),Q=Vt,et=ae,xt=ie)},setOp:function(Vt,ae,ie){(yt!==Vt||wt!==ae||Wt!==ie)&&(n.stencilOp(Vt,ae,ie),yt=Vt,wt=ae,Wt=ie)},setLocked:function(Vt){P=Vt},setClear:function(Vt){ue!==Vt&&(n.clearStencil(Vt),ue=Vt)},reset:function(){P=!1,K=null,Q=null,et=null,xt=null,yt=null,wt=null,Wt=null,ue=null}}}const s=new e,o=new i,a=new r,c=new WeakMap,l=new WeakMap;let u={},f={},h=new WeakMap,m=[],g=null,_=!1,p=null,d=null,x=null,S=null,M=null,L=null,y=null,C=new te(0,0,0),w=0,E=!1,v=null,T=null,F=null,I=null,D=null;const O=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let A=!1,B=0;const U=n.getParameter(n.VERSION);U.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(U)[1]),A=B>=1):U.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),A=B>=2);let G=null,H={};const J=n.getParameter(n.SCISSOR_BOX),ft=n.getParameter(n.VIEWPORT),dt=new be().fromArray(J),k=new be().fromArray(ft);function W(P,K,Q,et){const xt=new Uint8Array(4),yt=n.createTexture();n.bindTexture(P,yt),n.texParameteri(P,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(P,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let wt=0;wt<Q;wt++)P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY?n.texImage3D(K,0,n.RGBA,1,1,et,0,n.RGBA,n.UNSIGNED_BYTE,xt):n.texImage2D(K+wt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,xt);return yt}const ct={};ct[n.TEXTURE_2D]=W(n.TEXTURE_2D,n.TEXTURE_2D,1),ct[n.TEXTURE_CUBE_MAP]=W(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ct[n.TEXTURE_2D_ARRAY]=W(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ct[n.TEXTURE_3D]=W(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(n.DEPTH_TEST),o.setFunc(wr),It(!1),Ft(zc),j(n.CULL_FACE),z(Si);function j(P){u[P]!==!0&&(n.enable(P),u[P]=!0)}function Z(P){u[P]!==!1&&(n.disable(P),u[P]=!1)}function ut(P,K){return f[P]!==K?(n.bindFramebuffer(P,K),f[P]=K,P===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=K),P===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=K),!0):!1}function ht(P,K){let Q=m,et=!1;if(P){Q=h.get(K),Q===void 0&&(Q=[],h.set(K,Q));const xt=P.textures;if(Q.length!==xt.length||Q[0]!==n.COLOR_ATTACHMENT0){for(let yt=0,wt=xt.length;yt<wt;yt++)Q[yt]=n.COLOR_ATTACHMENT0+yt;Q.length=xt.length,et=!0}}else Q[0]!==n.BACK&&(Q[0]=n.BACK,et=!0);et&&n.drawBuffers(Q)}function lt(P){return g!==P?(n.useProgram(P),g=P,!0):!1}const gt={[ki]:n.FUNC_ADD,[Rf]:n.FUNC_SUBTRACT,[Cf]:n.FUNC_REVERSE_SUBTRACT};gt[Pf]=n.MIN,gt[Df]=n.MAX;const Ct={[Lf]:n.ZERO,[Uf]:n.ONE,[If]:n.SRC_COLOR,[Ma]:n.SRC_ALPHA,[kf]:n.SRC_ALPHA_SATURATE,[Bf]:n.DST_COLOR,[Ff]:n.DST_ALPHA,[Nf]:n.ONE_MINUS_SRC_COLOR,[Sa]:n.ONE_MINUS_SRC_ALPHA,[zf]:n.ONE_MINUS_DST_COLOR,[Of]:n.ONE_MINUS_DST_ALPHA,[Hf]:n.CONSTANT_COLOR,[Vf]:n.ONE_MINUS_CONSTANT_COLOR,[Gf]:n.CONSTANT_ALPHA,[Wf]:n.ONE_MINUS_CONSTANT_ALPHA};function z(P,K,Q,et,xt,yt,wt,Wt,ue,Vt){if(P===Si){_===!0&&(Z(n.BLEND),_=!1);return}if(_===!1&&(j(n.BLEND),_=!0),P!==wf){if(P!==p||Vt!==E){if((d!==ki||M!==ki)&&(n.blendEquation(n.FUNC_ADD),d=ki,M=ki),Vt)switch(P){case Sr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case kc:n.blendFunc(n.ONE,n.ONE);break;case Hc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Vc:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}else switch(P){case Sr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case kc:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Hc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Vc:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}x=null,S=null,L=null,y=null,C.set(0,0,0),w=0,p=P,E=Vt}return}xt=xt||K,yt=yt||Q,wt=wt||et,(K!==d||xt!==M)&&(n.blendEquationSeparate(gt[K],gt[xt]),d=K,M=xt),(Q!==x||et!==S||yt!==L||wt!==y)&&(n.blendFuncSeparate(Ct[Q],Ct[et],Ct[yt],Ct[wt]),x=Q,S=et,L=yt,y=wt),(Wt.equals(C)===!1||ue!==w)&&(n.blendColor(Wt.r,Wt.g,Wt.b,ue),C.copy(Wt),w=ue),p=P,E=!1}function kt(P,K){P.side===Mn?Z(n.CULL_FACE):j(n.CULL_FACE);let Q=P.side===ln;K&&(Q=!Q),It(Q),P.blending===Sr&&P.transparent===!1?z(Si):z(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),o.setFunc(P.depthFunc),o.setTest(P.depthTest),o.setMask(P.depthWrite),s.setMask(P.colorWrite);const et=P.stencilWrite;a.setTest(et),et&&(a.setMask(P.stencilWriteMask),a.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),a.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Ut(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?j(n.SAMPLE_ALPHA_TO_COVERAGE):Z(n.SAMPLE_ALPHA_TO_COVERAGE)}function It(P){v!==P&&(P?n.frontFace(n.CW):n.frontFace(n.CCW),v=P)}function Ft(P){P!==bf?(j(n.CULL_FACE),P!==T&&(P===zc?n.cullFace(n.BACK):P===Tf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Z(n.CULL_FACE),T=P}function Mt(P){P!==F&&(A&&n.lineWidth(P),F=P)}function Ut(P,K,Q){P?(j(n.POLYGON_OFFSET_FILL),(I!==K||D!==Q)&&(n.polygonOffset(K,Q),I=K,D=Q)):Z(n.POLYGON_OFFSET_FILL)}function At(P){P?j(n.SCISSOR_TEST):Z(n.SCISSOR_TEST)}function N(P){P===void 0&&(P=n.TEXTURE0+O-1),G!==P&&(n.activeTexture(P),G=P)}function b(P,K,Q){Q===void 0&&(G===null?Q=n.TEXTURE0+O-1:Q=G);let et=H[Q];et===void 0&&(et={type:void 0,texture:void 0},H[Q]=et),(et.type!==P||et.texture!==K)&&(G!==Q&&(n.activeTexture(Q),G=Q),n.bindTexture(P,K||ct[P]),et.type=P,et.texture=K)}function X(){const P=H[G];P!==void 0&&P.type!==void 0&&(n.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function V(){try{n.compressedTexImage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function rt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Y(){try{n.texSubImage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function at(){try{n.texSubImage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function nt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function vt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function pt(){try{n.texStorage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function tt(){try{n.texStorage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function mt(){try{n.texImage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function _t(){try{n.texImage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function St(P){dt.equals(P)===!1&&(n.scissor(P.x,P.y,P.z,P.w),dt.copy(P))}function Et(P){k.equals(P)===!1&&(n.viewport(P.x,P.y,P.z,P.w),k.copy(P))}function bt(P,K){let Q=l.get(K);Q===void 0&&(Q=new WeakMap,l.set(K,Q));let et=Q.get(P);et===void 0&&(et=n.getUniformBlockIndex(K,P.name),Q.set(P,et))}function Rt(P,K){const et=l.get(K).get(P);c.get(K)!==et&&(n.uniformBlockBinding(K,et,P.__bindingPointIndex),c.set(K,et))}function Pt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},G=null,H={},f={},h=new WeakMap,m=[],g=null,_=!1,p=null,d=null,x=null,S=null,M=null,L=null,y=null,C=new te(0,0,0),w=0,E=!1,v=null,T=null,F=null,I=null,D=null,dt.set(0,0,n.canvas.width,n.canvas.height),k.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:j,disable:Z,bindFramebuffer:ut,drawBuffers:ht,useProgram:lt,setBlending:z,setMaterial:kt,setFlipSided:It,setCullFace:Ft,setLineWidth:Mt,setPolygonOffset:Ut,setScissorTest:At,activeTexture:N,bindTexture:b,unbindTexture:X,compressedTexImage2D:V,compressedTexImage3D:rt,texImage2D:mt,texImage3D:_t,updateUBOMapping:bt,uniformBlockBinding:Rt,texStorage2D:pt,texStorage3D:tt,texSubImage2D:Y,texSubImage3D:at,compressedTexSubImage2D:nt,compressedTexSubImage3D:vt,scissor:St,viewport:Et,reset:Pt}}function Fl(n,t,e,i){const r=h0(i);switch(e){case Su:return n*t;case Eu:return n*t;case bu:return n*t*2;case Tu:return n*t/r.components*r.byteLength;case Ec:return n*t/r.components*r.byteLength;case Au:return n*t*2/r.components*r.byteLength;case bc:return n*t*2/r.components*r.byteLength;case yu:return n*t*3/r.components*r.byteLength;case Nn:return n*t*4/r.components*r.byteLength;case Tc:return n*t*4/r.components*r.byteLength;case Ys:case $s:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case js:case Ks:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ua:case Na:return Math.max(n,16)*Math.max(t,8)/4;case La:case Ia:return Math.max(n,8)*Math.max(t,8)/2;case Fa:case Oa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ba:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case za:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ka:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Ha:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Va:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Ga:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Wa:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Xa:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case qa:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Ya:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case $a:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case ja:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Ka:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Za:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Ja:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Zs:case Qa:case tc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case wu:case ec:return Math.ceil(n/4)*Math.ceil(t/4)*8;case nc:case ic:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function h0(n){switch(n){case oi:case vu:return{byteLength:1,components:1};case as:case xu:case ps:return{byteLength:2,components:1};case Sc:case yc:return{byteLength:2,components:4};case Xi:case Mc:case ni:return{byteLength:4,components:1};case Mu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function d0(n,t,e,i,r,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new le,u=new WeakMap;let f;const h=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(N,b){return m?new OffscreenCanvas(N,b):so("canvas")}function _(N,b,X){let V=1;const rt=At(N);if((rt.width>X||rt.height>X)&&(V=X/Math.max(rt.width,rt.height)),V<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const Y=Math.floor(V*rt.width),at=Math.floor(V*rt.height);f===void 0&&(f=g(Y,at));const nt=b?g(Y,at):f;return nt.width=Y,nt.height=at,nt.getContext("2d").drawImage(N,0,0,Y,at),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+Y+"x"+at+")."),nt}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),N;return N}function p(N){return N.generateMipmaps}function d(N){n.generateMipmap(N)}function x(N){return N.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?n.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(N,b,X,V,rt=!1){if(N!==null){if(n[N]!==void 0)return n[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let Y=b;if(b===n.RED&&(X===n.FLOAT&&(Y=n.R32F),X===n.HALF_FLOAT&&(Y=n.R16F),X===n.UNSIGNED_BYTE&&(Y=n.R8)),b===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(Y=n.R8UI),X===n.UNSIGNED_SHORT&&(Y=n.R16UI),X===n.UNSIGNED_INT&&(Y=n.R32UI),X===n.BYTE&&(Y=n.R8I),X===n.SHORT&&(Y=n.R16I),X===n.INT&&(Y=n.R32I)),b===n.RG&&(X===n.FLOAT&&(Y=n.RG32F),X===n.HALF_FLOAT&&(Y=n.RG16F),X===n.UNSIGNED_BYTE&&(Y=n.RG8)),b===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(Y=n.RG8UI),X===n.UNSIGNED_SHORT&&(Y=n.RG16UI),X===n.UNSIGNED_INT&&(Y=n.RG32UI),X===n.BYTE&&(Y=n.RG8I),X===n.SHORT&&(Y=n.RG16I),X===n.INT&&(Y=n.RG32I)),b===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),X===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),X===n.UNSIGNED_INT&&(Y=n.RGB32UI),X===n.BYTE&&(Y=n.RGB8I),X===n.SHORT&&(Y=n.RGB16I),X===n.INT&&(Y=n.RGB32I)),b===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),X===n.UNSIGNED_INT&&(Y=n.RGBA32UI),X===n.BYTE&&(Y=n.RGBA8I),X===n.SHORT&&(Y=n.RGBA16I),X===n.INT&&(Y=n.RGBA32I)),b===n.RGB&&X===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),b===n.RGBA){const at=rt?po:se.getTransfer(V);X===n.FLOAT&&(Y=n.RGBA32F),X===n.HALF_FLOAT&&(Y=n.RGBA16F),X===n.UNSIGNED_BYTE&&(Y=at===ve?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function M(N,b){let X;return N?b===null||b===Xi||b===Pr?X=n.DEPTH24_STENCIL8:b===ni?X=n.DEPTH32F_STENCIL8:b===as&&(X=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Xi||b===Pr?X=n.DEPTH_COMPONENT24:b===ni?X=n.DEPTH_COMPONENT32F:b===as&&(X=n.DEPTH_COMPONENT16),X}function L(N,b){return p(N)===!0||N.isFramebufferTexture&&N.minFilter!==yn&&N.minFilter!==Tn?Math.log2(Math.max(b.width,b.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?b.mipmaps.length:1}function y(N){const b=N.target;b.removeEventListener("dispose",y),w(b),b.isVideoTexture&&u.delete(b)}function C(N){const b=N.target;b.removeEventListener("dispose",C),v(b)}function w(N){const b=i.get(N);if(b.__webglInit===void 0)return;const X=N.source,V=h.get(X);if(V){const rt=V[b.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&E(N),Object.keys(V).length===0&&h.delete(X)}i.remove(N)}function E(N){const b=i.get(N);n.deleteTexture(b.__webglTexture);const X=N.source,V=h.get(X);delete V[b.__cacheKey],o.memory.textures--}function v(N){const b=i.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),i.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let V=0;V<6;V++){if(Array.isArray(b.__webglFramebuffer[V]))for(let rt=0;rt<b.__webglFramebuffer[V].length;rt++)n.deleteFramebuffer(b.__webglFramebuffer[V][rt]);else n.deleteFramebuffer(b.__webglFramebuffer[V]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[V])}else{if(Array.isArray(b.__webglFramebuffer))for(let V=0;V<b.__webglFramebuffer.length;V++)n.deleteFramebuffer(b.__webglFramebuffer[V]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let V=0;V<b.__webglColorRenderbuffer.length;V++)b.__webglColorRenderbuffer[V]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[V]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const X=N.textures;for(let V=0,rt=X.length;V<rt;V++){const Y=i.get(X[V]);Y.__webglTexture&&(n.deleteTexture(Y.__webglTexture),o.memory.textures--),i.remove(X[V])}i.remove(N)}let T=0;function F(){T=0}function I(){const N=T;return N>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+r.maxTextures),T+=1,N}function D(N){const b=[];return b.push(N.wrapS),b.push(N.wrapT),b.push(N.wrapR||0),b.push(N.magFilter),b.push(N.minFilter),b.push(N.anisotropy),b.push(N.internalFormat),b.push(N.format),b.push(N.type),b.push(N.generateMipmaps),b.push(N.premultiplyAlpha),b.push(N.flipY),b.push(N.unpackAlignment),b.push(N.colorSpace),b.join()}function O(N,b){const X=i.get(N);if(N.isVideoTexture&&Mt(N),N.isRenderTargetTexture===!1&&N.version>0&&X.__version!==N.version){const V=N.image;if(V===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(V.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{k(X,N,b);return}}e.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+b)}function A(N,b){const X=i.get(N);if(N.version>0&&X.__version!==N.version){k(X,N,b);return}e.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+b)}function B(N,b){const X=i.get(N);if(N.version>0&&X.__version!==N.version){k(X,N,b);return}e.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+b)}function U(N,b){const X=i.get(N);if(N.version>0&&X.__version!==N.version){W(X,N,b);return}e.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+b)}const G={[io]:n.REPEAT,[Vi]:n.CLAMP_TO_EDGE,[Da]:n.MIRRORED_REPEAT},H={[yn]:n.NEAREST,[th]:n.NEAREST_MIPMAP_NEAREST,[ys]:n.NEAREST_MIPMAP_LINEAR,[Tn]:n.LINEAR,[vo]:n.LINEAR_MIPMAP_NEAREST,[ei]:n.LINEAR_MIPMAP_LINEAR},J={[rh]:n.NEVER,[uh]:n.ALWAYS,[sh]:n.LESS,[Cu]:n.LEQUAL,[oh]:n.EQUAL,[lh]:n.GEQUAL,[ah]:n.GREATER,[ch]:n.NOTEQUAL};function ft(N,b){if(b.type===ni&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Tn||b.magFilter===vo||b.magFilter===ys||b.magFilter===ei||b.minFilter===Tn||b.minFilter===vo||b.minFilter===ys||b.minFilter===ei)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(N,n.TEXTURE_WRAP_S,G[b.wrapS]),n.texParameteri(N,n.TEXTURE_WRAP_T,G[b.wrapT]),(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)&&n.texParameteri(N,n.TEXTURE_WRAP_R,G[b.wrapR]),n.texParameteri(N,n.TEXTURE_MAG_FILTER,H[b.magFilter]),n.texParameteri(N,n.TEXTURE_MIN_FILTER,H[b.minFilter]),b.compareFunction&&(n.texParameteri(N,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(N,n.TEXTURE_COMPARE_FUNC,J[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===yn||b.minFilter!==ys&&b.minFilter!==ei||b.type===ni&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){const X=t.get("EXT_texture_filter_anisotropic");n.texParameterf(N,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function dt(N,b){let X=!1;N.__webglInit===void 0&&(N.__webglInit=!0,b.addEventListener("dispose",y));const V=b.source;let rt=h.get(V);rt===void 0&&(rt={},h.set(V,rt));const Y=D(b);if(Y!==N.__cacheKey){rt[Y]===void 0&&(rt[Y]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,X=!0),rt[Y].usedTimes++;const at=rt[N.__cacheKey];at!==void 0&&(rt[N.__cacheKey].usedTimes--,at.usedTimes===0&&E(b)),N.__cacheKey=Y,N.__webglTexture=rt[Y].texture}return X}function k(N,b,X){let V=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(V=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(V=n.TEXTURE_3D);const rt=dt(N,b),Y=b.source;e.bindTexture(V,N.__webglTexture,n.TEXTURE0+X);const at=i.get(Y);if(Y.version!==at.__version||rt===!0){e.activeTexture(n.TEXTURE0+X);const nt=se.getPrimaries(se.workingColorSpace),vt=b.colorSpace===vi?null:se.getPrimaries(b.colorSpace),pt=b.colorSpace===vi||nt===vt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);let tt=_(b.image,!1,r.maxTextureSize);tt=Ut(b,tt);const mt=s.convert(b.format,b.colorSpace),_t=s.convert(b.type);let St=S(b.internalFormat,mt,_t,b.colorSpace,b.isVideoTexture);ft(V,b);let Et;const bt=b.mipmaps,Rt=b.isVideoTexture!==!0,Pt=at.__version===void 0||rt===!0,P=Y.dataReady,K=L(b,tt);if(b.isDepthTexture)St=M(b.format===Dr,b.type),Pt&&(Rt?e.texStorage2D(n.TEXTURE_2D,1,St,tt.width,tt.height):e.texImage2D(n.TEXTURE_2D,0,St,tt.width,tt.height,0,mt,_t,null));else if(b.isDataTexture)if(bt.length>0){Rt&&Pt&&e.texStorage2D(n.TEXTURE_2D,K,St,bt[0].width,bt[0].height);for(let Q=0,et=bt.length;Q<et;Q++)Et=bt[Q],Rt?P&&e.texSubImage2D(n.TEXTURE_2D,Q,0,0,Et.width,Et.height,mt,_t,Et.data):e.texImage2D(n.TEXTURE_2D,Q,St,Et.width,Et.height,0,mt,_t,Et.data);b.generateMipmaps=!1}else Rt?(Pt&&e.texStorage2D(n.TEXTURE_2D,K,St,tt.width,tt.height),P&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,tt.width,tt.height,mt,_t,tt.data)):e.texImage2D(n.TEXTURE_2D,0,St,tt.width,tt.height,0,mt,_t,tt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Rt&&Pt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,K,St,bt[0].width,bt[0].height,tt.depth);for(let Q=0,et=bt.length;Q<et;Q++)if(Et=bt[Q],b.format!==Nn)if(mt!==null)if(Rt){if(P)if(b.layerUpdates.size>0){const xt=Fl(Et.width,Et.height,b.format,b.type);for(const yt of b.layerUpdates){const wt=Et.data.subarray(yt*xt/Et.data.BYTES_PER_ELEMENT,(yt+1)*xt/Et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,yt,Et.width,Et.height,1,mt,wt)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,0,Et.width,Et.height,tt.depth,mt,Et.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Q,St,Et.width,Et.height,tt.depth,0,Et.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Rt?P&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,0,Et.width,Et.height,tt.depth,mt,_t,Et.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Q,St,Et.width,Et.height,tt.depth,0,mt,_t,Et.data)}else{Rt&&Pt&&e.texStorage2D(n.TEXTURE_2D,K,St,bt[0].width,bt[0].height);for(let Q=0,et=bt.length;Q<et;Q++)Et=bt[Q],b.format!==Nn?mt!==null?Rt?P&&e.compressedTexSubImage2D(n.TEXTURE_2D,Q,0,0,Et.width,Et.height,mt,Et.data):e.compressedTexImage2D(n.TEXTURE_2D,Q,St,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Rt?P&&e.texSubImage2D(n.TEXTURE_2D,Q,0,0,Et.width,Et.height,mt,_t,Et.data):e.texImage2D(n.TEXTURE_2D,Q,St,Et.width,Et.height,0,mt,_t,Et.data)}else if(b.isDataArrayTexture)if(Rt){if(Pt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,K,St,tt.width,tt.height,tt.depth),P)if(b.layerUpdates.size>0){const Q=Fl(tt.width,tt.height,b.format,b.type);for(const et of b.layerUpdates){const xt=tt.data.subarray(et*Q/tt.data.BYTES_PER_ELEMENT,(et+1)*Q/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,et,tt.width,tt.height,1,mt,_t,xt)}b.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,mt,_t,tt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,St,tt.width,tt.height,tt.depth,0,mt,_t,tt.data);else if(b.isData3DTexture)Rt?(Pt&&e.texStorage3D(n.TEXTURE_3D,K,St,tt.width,tt.height,tt.depth),P&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,mt,_t,tt.data)):e.texImage3D(n.TEXTURE_3D,0,St,tt.width,tt.height,tt.depth,0,mt,_t,tt.data);else if(b.isFramebufferTexture){if(Pt)if(Rt)e.texStorage2D(n.TEXTURE_2D,K,St,tt.width,tt.height);else{let Q=tt.width,et=tt.height;for(let xt=0;xt<K;xt++)e.texImage2D(n.TEXTURE_2D,xt,St,Q,et,0,mt,_t,null),Q>>=1,et>>=1}}else if(bt.length>0){if(Rt&&Pt){const Q=At(bt[0]);e.texStorage2D(n.TEXTURE_2D,K,St,Q.width,Q.height)}for(let Q=0,et=bt.length;Q<et;Q++)Et=bt[Q],Rt?P&&e.texSubImage2D(n.TEXTURE_2D,Q,0,0,mt,_t,Et):e.texImage2D(n.TEXTURE_2D,Q,St,mt,_t,Et);b.generateMipmaps=!1}else if(Rt){if(Pt){const Q=At(tt);e.texStorage2D(n.TEXTURE_2D,K,St,Q.width,Q.height)}P&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,mt,_t,tt)}else e.texImage2D(n.TEXTURE_2D,0,St,mt,_t,tt);p(b)&&d(V),at.__version=Y.version,b.onUpdate&&b.onUpdate(b)}N.__version=b.version}function W(N,b,X){if(b.image.length!==6)return;const V=dt(N,b),rt=b.source;e.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+X);const Y=i.get(rt);if(rt.version!==Y.__version||V===!0){e.activeTexture(n.TEXTURE0+X);const at=se.getPrimaries(se.workingColorSpace),nt=b.colorSpace===vi?null:se.getPrimaries(b.colorSpace),vt=b.colorSpace===vi||at===nt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);const pt=b.isCompressedTexture||b.image[0].isCompressedTexture,tt=b.image[0]&&b.image[0].isDataTexture,mt=[];for(let et=0;et<6;et++)!pt&&!tt?mt[et]=_(b.image[et],!0,r.maxCubemapSize):mt[et]=tt?b.image[et].image:b.image[et],mt[et]=Ut(b,mt[et]);const _t=mt[0],St=s.convert(b.format,b.colorSpace),Et=s.convert(b.type),bt=S(b.internalFormat,St,Et,b.colorSpace),Rt=b.isVideoTexture!==!0,Pt=Y.__version===void 0||V===!0,P=rt.dataReady;let K=L(b,_t);ft(n.TEXTURE_CUBE_MAP,b);let Q;if(pt){Rt&&Pt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,K,bt,_t.width,_t.height);for(let et=0;et<6;et++){Q=mt[et].mipmaps;for(let xt=0;xt<Q.length;xt++){const yt=Q[xt];b.format!==Nn?St!==null?Rt?P&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,xt,0,0,yt.width,yt.height,St,yt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,xt,bt,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Rt?P&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,xt,0,0,yt.width,yt.height,St,Et,yt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,xt,bt,yt.width,yt.height,0,St,Et,yt.data)}}}else{if(Q=b.mipmaps,Rt&&Pt){Q.length>0&&K++;const et=At(mt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,K,bt,et.width,et.height)}for(let et=0;et<6;et++)if(tt){Rt?P&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,mt[et].width,mt[et].height,St,Et,mt[et].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,bt,mt[et].width,mt[et].height,0,St,Et,mt[et].data);for(let xt=0;xt<Q.length;xt++){const wt=Q[xt].image[et].image;Rt?P&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,xt+1,0,0,wt.width,wt.height,St,Et,wt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,xt+1,bt,wt.width,wt.height,0,St,Et,wt.data)}}else{Rt?P&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,St,Et,mt[et]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,bt,St,Et,mt[et]);for(let xt=0;xt<Q.length;xt++){const yt=Q[xt];Rt?P&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,xt+1,0,0,St,Et,yt.image[et]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,xt+1,bt,St,Et,yt.image[et])}}}p(b)&&d(n.TEXTURE_CUBE_MAP),Y.__version=rt.version,b.onUpdate&&b.onUpdate(b)}N.__version=b.version}function ct(N,b,X,V,rt,Y){const at=s.convert(X.format,X.colorSpace),nt=s.convert(X.type),vt=S(X.internalFormat,at,nt,X.colorSpace),pt=i.get(b),tt=i.get(X);if(tt.__renderTarget=b,!pt.__hasExternalTextures){const mt=Math.max(1,b.width>>Y),_t=Math.max(1,b.height>>Y);rt===n.TEXTURE_3D||rt===n.TEXTURE_2D_ARRAY?e.texImage3D(rt,Y,vt,mt,_t,b.depth,0,at,nt,null):e.texImage2D(rt,Y,vt,mt,_t,0,at,nt,null)}e.bindFramebuffer(n.FRAMEBUFFER,N),Ft(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,V,rt,tt.__webglTexture,0,It(b)):(rt===n.TEXTURE_2D||rt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,V,rt,tt.__webglTexture,Y),e.bindFramebuffer(n.FRAMEBUFFER,null)}function j(N,b,X){if(n.bindRenderbuffer(n.RENDERBUFFER,N),b.depthBuffer){const V=b.depthTexture,rt=V&&V.isDepthTexture?V.type:null,Y=M(b.stencilBuffer,rt),at=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,nt=It(b);Ft(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,nt,Y,b.width,b.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,nt,Y,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Y,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,at,n.RENDERBUFFER,N)}else{const V=b.textures;for(let rt=0;rt<V.length;rt++){const Y=V[rt],at=s.convert(Y.format,Y.colorSpace),nt=s.convert(Y.type),vt=S(Y.internalFormat,at,nt,Y.colorSpace),pt=It(b);X&&Ft(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,pt,vt,b.width,b.height):Ft(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pt,vt,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,vt,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Z(N,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,N),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const V=i.get(b.depthTexture);V.__renderTarget=b,(!V.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),O(b.depthTexture,0);const rt=V.__webglTexture,Y=It(b);if(b.depthTexture.format===yr)Ft(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,rt,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,rt,0);else if(b.depthTexture.format===Dr)Ft(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,rt,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function ut(N){const b=i.get(N),X=N.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==N.depthTexture){const V=N.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),V){const rt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,V.removeEventListener("dispose",rt)};V.addEventListener("dispose",rt),b.__depthDisposeCallback=rt}b.__boundDepthTexture=V}if(N.depthTexture&&!b.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");Z(b.__webglFramebuffer,N)}else if(X){b.__webglDepthbuffer=[];for(let V=0;V<6;V++)if(e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[V]),b.__webglDepthbuffer[V]===void 0)b.__webglDepthbuffer[V]=n.createRenderbuffer(),j(b.__webglDepthbuffer[V],N,!1);else{const rt=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=b.__webglDepthbuffer[V];n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,rt,n.RENDERBUFFER,Y)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),j(b.__webglDepthbuffer,N,!1);else{const V=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,rt=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,rt),n.framebufferRenderbuffer(n.FRAMEBUFFER,V,n.RENDERBUFFER,rt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ht(N,b,X){const V=i.get(N);b!==void 0&&ct(V.__webglFramebuffer,N,N.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&ut(N)}function lt(N){const b=N.texture,X=i.get(N),V=i.get(b);N.addEventListener("dispose",C);const rt=N.textures,Y=N.isWebGLCubeRenderTarget===!0,at=rt.length>1;if(at||(V.__webglTexture===void 0&&(V.__webglTexture=n.createTexture()),V.__version=b.version,o.memory.textures++),Y){X.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(b.mipmaps&&b.mipmaps.length>0){X.__webglFramebuffer[nt]=[];for(let vt=0;vt<b.mipmaps.length;vt++)X.__webglFramebuffer[nt][vt]=n.createFramebuffer()}else X.__webglFramebuffer[nt]=n.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){X.__webglFramebuffer=[];for(let nt=0;nt<b.mipmaps.length;nt++)X.__webglFramebuffer[nt]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(at)for(let nt=0,vt=rt.length;nt<vt;nt++){const pt=i.get(rt[nt]);pt.__webglTexture===void 0&&(pt.__webglTexture=n.createTexture(),o.memory.textures++)}if(N.samples>0&&Ft(N)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let nt=0;nt<rt.length;nt++){const vt=rt[nt];X.__webglColorRenderbuffer[nt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[nt]);const pt=s.convert(vt.format,vt.colorSpace),tt=s.convert(vt.type),mt=S(vt.internalFormat,pt,tt,vt.colorSpace,N.isXRRenderTarget===!0),_t=It(N);n.renderbufferStorageMultisample(n.RENDERBUFFER,_t,mt,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+nt,n.RENDERBUFFER,X.__webglColorRenderbuffer[nt])}n.bindRenderbuffer(n.RENDERBUFFER,null),N.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),j(X.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Y){e.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture),ft(n.TEXTURE_CUBE_MAP,b);for(let nt=0;nt<6;nt++)if(b.mipmaps&&b.mipmaps.length>0)for(let vt=0;vt<b.mipmaps.length;vt++)ct(X.__webglFramebuffer[nt][vt],N,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,vt);else ct(X.__webglFramebuffer[nt],N,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);p(b)&&d(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(at){for(let nt=0,vt=rt.length;nt<vt;nt++){const pt=rt[nt],tt=i.get(pt);e.bindTexture(n.TEXTURE_2D,tt.__webglTexture),ft(n.TEXTURE_2D,pt),ct(X.__webglFramebuffer,N,pt,n.COLOR_ATTACHMENT0+nt,n.TEXTURE_2D,0),p(pt)&&d(n.TEXTURE_2D)}e.unbindTexture()}else{let nt=n.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(nt=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(nt,V.__webglTexture),ft(nt,b),b.mipmaps&&b.mipmaps.length>0)for(let vt=0;vt<b.mipmaps.length;vt++)ct(X.__webglFramebuffer[vt],N,b,n.COLOR_ATTACHMENT0,nt,vt);else ct(X.__webglFramebuffer,N,b,n.COLOR_ATTACHMENT0,nt,0);p(b)&&d(nt),e.unbindTexture()}N.depthBuffer&&ut(N)}function gt(N){const b=N.textures;for(let X=0,V=b.length;X<V;X++){const rt=b[X];if(p(rt)){const Y=x(N),at=i.get(rt).__webglTexture;e.bindTexture(Y,at),d(Y),e.unbindTexture()}}}const Ct=[],z=[];function kt(N){if(N.samples>0){if(Ft(N)===!1){const b=N.textures,X=N.width,V=N.height;let rt=n.COLOR_BUFFER_BIT;const Y=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,at=i.get(N),nt=b.length>1;if(nt)for(let vt=0;vt<b.length;vt++)e.bindFramebuffer(n.FRAMEBUFFER,at.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,at.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,at.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,at.__webglFramebuffer);for(let vt=0;vt<b.length;vt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(rt|=n.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(rt|=n.STENCIL_BUFFER_BIT)),nt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,at.__webglColorRenderbuffer[vt]);const pt=i.get(b[vt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,pt,0)}n.blitFramebuffer(0,0,X,V,0,0,X,V,rt,n.NEAREST),c===!0&&(Ct.length=0,z.length=0,Ct.push(n.COLOR_ATTACHMENT0+vt),N.depthBuffer&&N.resolveDepthBuffer===!1&&(Ct.push(Y),z.push(Y),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,z)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ct))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),nt)for(let vt=0;vt<b.length;vt++){e.bindFramebuffer(n.FRAMEBUFFER,at.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.RENDERBUFFER,at.__webglColorRenderbuffer[vt]);const pt=i.get(b[vt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,at.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.TEXTURE_2D,pt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,at.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&c){const b=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function It(N){return Math.min(r.maxSamples,N.samples)}function Ft(N){const b=i.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Mt(N){const b=o.render.frame;u.get(N)!==b&&(u.set(N,b),N.update())}function Ut(N,b){const X=N.colorSpace,V=N.format,rt=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||X!==Or&&X!==vi&&(se.getTransfer(X)===ve?(V!==Nn||rt!==oi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),b}function At(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(l.width=N.naturalWidth||N.width,l.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(l.width=N.displayWidth,l.height=N.displayHeight):(l.width=N.width,l.height=N.height),l}this.allocateTextureUnit=I,this.resetTextureUnits=F,this.setTexture2D=O,this.setTexture2DArray=A,this.setTexture3D=B,this.setTextureCube=U,this.rebindTextures=ht,this.setupRenderTarget=lt,this.updateRenderTargetMipmap=gt,this.updateMultisampleRenderTarget=kt,this.setupDepthRenderbuffer=ut,this.setupFrameBufferTexture=ct,this.useMultisampledRTT=Ft}function p0(n,t){function e(i,r=vi){let s;const o=se.getTransfer(r);if(i===oi)return n.UNSIGNED_BYTE;if(i===Sc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===yc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Mu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===vu)return n.BYTE;if(i===xu)return n.SHORT;if(i===as)return n.UNSIGNED_SHORT;if(i===Mc)return n.INT;if(i===Xi)return n.UNSIGNED_INT;if(i===ni)return n.FLOAT;if(i===ps)return n.HALF_FLOAT;if(i===Su)return n.ALPHA;if(i===yu)return n.RGB;if(i===Nn)return n.RGBA;if(i===Eu)return n.LUMINANCE;if(i===bu)return n.LUMINANCE_ALPHA;if(i===yr)return n.DEPTH_COMPONENT;if(i===Dr)return n.DEPTH_STENCIL;if(i===Tu)return n.RED;if(i===Ec)return n.RED_INTEGER;if(i===Au)return n.RG;if(i===bc)return n.RG_INTEGER;if(i===Tc)return n.RGBA_INTEGER;if(i===Ys||i===$s||i===js||i===Ks)if(o===ve)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Ys)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===$s)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===js)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ks)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Ys)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===$s)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===js)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ks)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===La||i===Ua||i===Ia||i===Na)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===La)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ua)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ia)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Na)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Fa||i===Oa||i===Ba)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Fa||i===Oa)return o===ve?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Ba)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===za||i===ka||i===Ha||i===Va||i===Ga||i===Wa||i===Xa||i===qa||i===Ya||i===$a||i===ja||i===Ka||i===Za||i===Ja)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===za)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ka)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ha)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Va)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ga)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Wa)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Xa)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===qa)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ya)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===$a)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ja)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ka)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Za)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ja)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Zs||i===Qa||i===tc)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===Zs)return o===ve?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Qa)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===tc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===wu||i===ec||i===nc||i===ic)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===Zs)return s.COMPRESSED_RED_RGTC1_EXT;if(i===ec)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===nc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ic)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Pr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}class m0 extends Ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class xr extends Ve{constructor(){super(),this.isGroup=!0,this.type="Group"}}const g0={type:"move"};class Yo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ot,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ot),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ot,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ot),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,s=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const _ of t.hand.values()){const p=e.getJointPose(_,i),d=this._getHandJoint(l,_);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}const u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],h=u.position.distanceTo(f.position),m=.02,g=.005;l.inputState.pinching&&h>m+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&h<=m-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(g0)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new xr;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const _0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,v0=`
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

}`;class x0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const r=new rn,s=t.properties.get(r);s.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Ai({vertexShader:_0,fragmentShader:v0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new An(new mo(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class M0 extends Br{constructor(t,e){super();const i=this;let r=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,f=null,h=null,m=null,g=null;const _=new x0,p=e.getContextAttributes();let d=null,x=null;const S=[],M=[],L=new le;let y=null;const C=new Ln;C.viewport=new be;const w=new Ln;w.viewport=new be;const E=[C,w],v=new m0;let T=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let W=S[k];return W===void 0&&(W=new Yo,S[k]=W),W.getTargetRaySpace()},this.getControllerGrip=function(k){let W=S[k];return W===void 0&&(W=new Yo,S[k]=W),W.getGripSpace()},this.getHand=function(k){let W=S[k];return W===void 0&&(W=new Yo,S[k]=W),W.getHandSpace()};function I(k){const W=M.indexOf(k.inputSource);if(W===-1)return;const ct=S[W];ct!==void 0&&(ct.update(k.inputSource,k.frame,l||o),ct.dispatchEvent({type:k.type,data:k.inputSource}))}function D(){r.removeEventListener("select",I),r.removeEventListener("selectstart",I),r.removeEventListener("selectend",I),r.removeEventListener("squeeze",I),r.removeEventListener("squeezestart",I),r.removeEventListener("squeezeend",I),r.removeEventListener("end",D),r.removeEventListener("inputsourceschange",O);for(let k=0;k<S.length;k++){const W=M[k];W!==null&&(M[k]=null,S[k].disconnect(W))}T=null,F=null,_.reset(),t.setRenderTarget(d),m=null,h=null,f=null,r=null,x=null,dt.stop(),i.isPresenting=!1,t.setPixelRatio(y),t.setSize(L.width,L.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){s=k,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){a=k,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(k){l=k},this.getBaseLayer=function(){return h!==null?h:m},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(k){if(r=k,r!==null){if(d=t.getRenderTarget(),r.addEventListener("select",I),r.addEventListener("selectstart",I),r.addEventListener("selectend",I),r.addEventListener("squeeze",I),r.addEventListener("squeezestart",I),r.addEventListener("squeezeend",I),r.addEventListener("end",D),r.addEventListener("inputsourceschange",O),p.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(L),r.renderState.layers===void 0){const W={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,e,W),r.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),x=new qi(m.framebufferWidth,m.framebufferHeight,{format:Nn,type:oi,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let W=null,ct=null,j=null;p.depth&&(j=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,W=p.stencil?Dr:yr,ct=p.stencil?Pr:Xi);const Z={colorFormat:e.RGBA8,depthFormat:j,scaleFactor:s};f=new XRWebGLBinding(r,e),h=f.createProjectionLayer(Z),r.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),x=new qi(h.textureWidth,h.textureHeight,{format:Nn,type:oi,depthTexture:new Vu(h.textureWidth,h.textureHeight,ct,void 0,void 0,void 0,void 0,void 0,void 0,W),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),dt.setContext(r),dt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function O(k){for(let W=0;W<k.removed.length;W++){const ct=k.removed[W],j=M.indexOf(ct);j>=0&&(M[j]=null,S[j].disconnect(ct))}for(let W=0;W<k.added.length;W++){const ct=k.added[W];let j=M.indexOf(ct);if(j===-1){for(let ut=0;ut<S.length;ut++)if(ut>=M.length){M.push(ct),j=ut;break}else if(M[ut]===null){M[ut]=ct,j=ut;break}if(j===-1)break}const Z=S[j];Z&&Z.connect(ct)}}const A=new ot,B=new ot;function U(k,W,ct){A.setFromMatrixPosition(W.matrixWorld),B.setFromMatrixPosition(ct.matrixWorld);const j=A.distanceTo(B),Z=W.projectionMatrix.elements,ut=ct.projectionMatrix.elements,ht=Z[14]/(Z[10]-1),lt=Z[14]/(Z[10]+1),gt=(Z[9]+1)/Z[5],Ct=(Z[9]-1)/Z[5],z=(Z[8]-1)/Z[0],kt=(ut[8]+1)/ut[0],It=ht*z,Ft=ht*kt,Mt=j/(-z+kt),Ut=Mt*-z;if(W.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(Ut),k.translateZ(Mt),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert(),Z[10]===-1)k.projectionMatrix.copy(W.projectionMatrix),k.projectionMatrixInverse.copy(W.projectionMatrixInverse);else{const At=ht+Mt,N=lt+Mt,b=It-Ut,X=Ft+(j-Ut),V=gt*lt/N*At,rt=Ct*lt/N*At;k.projectionMatrix.makePerspective(b,X,V,rt,At,N),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}}function G(k,W){W===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(W.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(r===null)return;let W=k.near,ct=k.far;_.texture!==null&&(_.depthNear>0&&(W=_.depthNear),_.depthFar>0&&(ct=_.depthFar)),v.near=w.near=C.near=W,v.far=w.far=C.far=ct,(T!==v.near||F!==v.far)&&(r.updateRenderState({depthNear:v.near,depthFar:v.far}),T=v.near,F=v.far),C.layers.mask=k.layers.mask|2,w.layers.mask=k.layers.mask|4,v.layers.mask=C.layers.mask|w.layers.mask;const j=k.parent,Z=v.cameras;G(v,j);for(let ut=0;ut<Z.length;ut++)G(Z[ut],j);Z.length===2?U(v,C,w):v.projectionMatrix.copy(C.projectionMatrix),H(k,v,j)};function H(k,W,ct){ct===null?k.matrix.copy(W.matrixWorld):(k.matrix.copy(ct.matrixWorld),k.matrix.invert(),k.matrix.multiply(W.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(W.projectionMatrix),k.projectionMatrixInverse.copy(W.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=rc*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(h===null&&m===null))return c},this.setFoveation=function(k){c=k,h!==null&&(h.fixedFoveation=k),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=k)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(v)};let J=null;function ft(k,W){if(u=W.getViewerPose(l||o),g=W,u!==null){const ct=u.views;m!==null&&(t.setRenderTargetFramebuffer(x,m.framebuffer),t.setRenderTarget(x));let j=!1;ct.length!==v.cameras.length&&(v.cameras.length=0,j=!0);for(let ut=0;ut<ct.length;ut++){const ht=ct[ut];let lt=null;if(m!==null)lt=m.getViewport(ht);else{const Ct=f.getViewSubImage(h,ht);lt=Ct.viewport,ut===0&&(t.setRenderTargetTextures(x,Ct.colorTexture,h.ignoreDepthValues?void 0:Ct.depthStencilTexture),t.setRenderTarget(x))}let gt=E[ut];gt===void 0&&(gt=new Ln,gt.layers.enable(ut),gt.viewport=new be,E[ut]=gt),gt.matrix.fromArray(ht.transform.matrix),gt.matrix.decompose(gt.position,gt.quaternion,gt.scale),gt.projectionMatrix.fromArray(ht.projectionMatrix),gt.projectionMatrixInverse.copy(gt.projectionMatrix).invert(),gt.viewport.set(lt.x,lt.y,lt.width,lt.height),ut===0&&(v.matrix.copy(gt.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),j===!0&&v.cameras.push(gt)}const Z=r.enabledFeatures;if(Z&&Z.includes("depth-sensing")){const ut=f.getDepthInformation(ct[0]);ut&&ut.isValid&&ut.texture&&_.init(t,ut,r.renderState)}}for(let ct=0;ct<S.length;ct++){const j=M[ct],Z=S[ct];j!==null&&Z!==void 0&&Z.update(j,W,l||o)}J&&J(k,W),W.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:W}),g=null}const dt=new ku;dt.setAnimationLoop(ft),this.setAnimationLoop=function(k){J=k},this.dispose=function(){}}}const Ui=new Gn,S0=new me;function y0(n,t){function e(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function i(p,d){d.color.getRGB(p.fogColor.value,Ou(n)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function r(p,d,x,S,M){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(p,d):d.isMeshToonMaterial?(s(p,d),f(p,d)):d.isMeshPhongMaterial?(s(p,d),u(p,d)):d.isMeshStandardMaterial?(s(p,d),h(p,d),d.isMeshPhysicalMaterial&&m(p,d,M)):d.isMeshMatcapMaterial?(s(p,d),g(p,d)):d.isMeshDepthMaterial?s(p,d):d.isMeshDistanceMaterial?(s(p,d),_(p,d)):d.isMeshNormalMaterial?s(p,d):d.isLineBasicMaterial?(o(p,d),d.isLineDashedMaterial&&a(p,d)):d.isPointsMaterial?c(p,d,x,S):d.isSpriteMaterial?l(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,e(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===ln&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,e(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===ln&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,e(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,e(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);const x=t.get(d),S=x.envMap,M=x.envMapRotation;S&&(p.envMap.value=S,Ui.copy(M),Ui.x*=-1,Ui.y*=-1,Ui.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Ui.y*=-1,Ui.z*=-1),p.envMapRotation.value.setFromMatrix4(S0.makeRotationFromEuler(Ui)),p.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,p.aoMapTransform))}function o(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform))}function a(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function c(p,d,x,S){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*x,p.scale.value=S*.5,d.map&&(p.map.value=d.map,e(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function l(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function u(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function f(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function h(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function m(p,d,x){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===ln&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,d){d.matcap&&(p.matcap.value=d.matcap)}function _(p,d){const x=t.get(d).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function E0(n,t,e,i){let r={},s={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,S){const M=S.program;i.uniformBlockBinding(x,M)}function l(x,S){let M=r[x.id];M===void 0&&(g(x),M=u(x),r[x.id]=M,x.addEventListener("dispose",p));const L=S.program;i.updateUBOMapping(x,L);const y=t.render.frame;s[x.id]!==y&&(h(x),s[x.id]=y)}function u(x){const S=f();x.__bindingPointIndex=S;const M=n.createBuffer(),L=x.__size,y=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,L,y),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,M),M}function f(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(x){const S=r[x.id],M=x.uniforms,L=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let y=0,C=M.length;y<C;y++){const w=Array.isArray(M[y])?M[y]:[M[y]];for(let E=0,v=w.length;E<v;E++){const T=w[E];if(m(T,y,E,L)===!0){const F=T.__offset,I=Array.isArray(T.value)?T.value:[T.value];let D=0;for(let O=0;O<I.length;O++){const A=I[O],B=_(A);typeof A=="number"||typeof A=="boolean"?(T.__data[0]=A,n.bufferSubData(n.UNIFORM_BUFFER,F+D,T.__data)):A.isMatrix3?(T.__data[0]=A.elements[0],T.__data[1]=A.elements[1],T.__data[2]=A.elements[2],T.__data[3]=0,T.__data[4]=A.elements[3],T.__data[5]=A.elements[4],T.__data[6]=A.elements[5],T.__data[7]=0,T.__data[8]=A.elements[6],T.__data[9]=A.elements[7],T.__data[10]=A.elements[8],T.__data[11]=0):(A.toArray(T.__data,D),D+=B.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,F,T.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(x,S,M,L){const y=x.value,C=S+"_"+M;if(L[C]===void 0)return typeof y=="number"||typeof y=="boolean"?L[C]=y:L[C]=y.clone(),!0;{const w=L[C];if(typeof y=="number"||typeof y=="boolean"){if(w!==y)return L[C]=y,!0}else if(w.equals(y)===!1)return w.copy(y),!0}return!1}function g(x){const S=x.uniforms;let M=0;const L=16;for(let C=0,w=S.length;C<w;C++){const E=Array.isArray(S[C])?S[C]:[S[C]];for(let v=0,T=E.length;v<T;v++){const F=E[v],I=Array.isArray(F.value)?F.value:[F.value];for(let D=0,O=I.length;D<O;D++){const A=I[D],B=_(A),U=M%L,G=U%B.boundary,H=U+G;M+=G,H!==0&&L-H<B.storage&&(M+=L-H),F.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=M,M+=B.storage}}}const y=M%L;return y>0&&(M+=L-y),x.__size=M,x.__cache={},this}function _(x){const S={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(S.boundary=4,S.storage=4):x.isVector2?(S.boundary=8,S.storage=8):x.isVector3||x.isColor?(S.boundary=16,S.storage=12):x.isVector4?(S.boundary=16,S.storage=16):x.isMatrix3?(S.boundary=48,S.storage=48):x.isMatrix4?(S.boundary=64,S.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),S}function p(x){const S=x.target;S.removeEventListener("dispose",p);const M=o.indexOf(S.__bindingPointIndex);o.splice(M,1),n.deleteBuffer(r[S.id]),delete r[S.id],delete s[S.id]}function d(){for(const x in r)n.deleteBuffer(r[x]);o=[],r={},s={}}return{bind:c,update:l,dispose:d}}class s1{constructor(t={}){const{canvas:e=hh(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;const g=new Uint32Array(4),_=new Int32Array(4);let p=null,d=null;const x=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=vn,this.toneMapping=yi,this.toneMappingExposure=1;const M=this;let L=!1,y=0,C=0,w=null,E=-1,v=null;const T=new be,F=new be;let I=null;const D=new te(0);let O=0,A=e.width,B=e.height,U=1,G=null,H=null;const J=new be(0,0,A,B),ft=new be(0,0,A,B);let dt=!1;const k=new Cc;let W=!1,ct=!1;const j=new me,Z=new me,ut=new ot,ht=new be,lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let gt=!1;function Ct(){return w===null?U:1}let z=i;function kt(R,$){return e.getContext(R,$)}try{const R={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${xc}`),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",xt,!1),e.addEventListener("webglcontextcreationerror",yt,!1),z===null){const $="webgl2";if(z=kt($,R),z===null)throw kt($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let It,Ft,Mt,Ut,At,N,b,X,V,rt,Y,at,nt,vt,pt,tt,mt,_t,St,Et,bt,Rt,Pt,P;function K(){It=new Cm(z),It.init(),Rt=new p0(z,It),Ft=new Em(z,It,t,Rt),Mt=new f0(z,It),Ft.reverseDepthBuffer&&h&&Mt.buffers.depth.setReversed(!0),Ut=new Lm(z),At=new Kg,N=new d0(z,It,Mt,At,Ft,Rt,Ut),b=new Tm(M),X=new Rm(M),V=new zh(z),Pt=new Sm(z,V),rt=new Pm(z,V,Ut,Pt),Y=new Im(z,rt,V,Ut),St=new Um(z,Ft,N),tt=new bm(At),at=new jg(M,b,X,It,Ft,Pt,tt),nt=new y0(M,At),vt=new Jg,pt=new r0(It),_t=new Mm(M,b,X,Mt,Y,m,c),mt=new l0(M,Y,Ft),P=new E0(z,Ut,Ft,Mt),Et=new ym(z,It,Ut),bt=new Dm(z,It,Ut),Ut.programs=at.programs,M.capabilities=Ft,M.extensions=It,M.properties=At,M.renderLists=vt,M.shadowMap=mt,M.state=Mt,M.info=Ut}K();const Q=new M0(M,z);this.xr=Q,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const R=It.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=It.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(R){R!==void 0&&(U=R,this.setSize(A,B,!1))},this.getSize=function(R){return R.set(A,B)},this.setSize=function(R,$,it=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}A=R,B=$,e.width=Math.floor(R*U),e.height=Math.floor($*U),it===!0&&(e.style.width=R+"px",e.style.height=$+"px"),this.setViewport(0,0,R,$)},this.getDrawingBufferSize=function(R){return R.set(A*U,B*U).floor()},this.setDrawingBufferSize=function(R,$,it){A=R,B=$,U=it,e.width=Math.floor(R*it),e.height=Math.floor($*it),this.setViewport(0,0,R,$)},this.getCurrentViewport=function(R){return R.copy(T)},this.getViewport=function(R){return R.copy(J)},this.setViewport=function(R,$,it,st){R.isVector4?J.set(R.x,R.y,R.z,R.w):J.set(R,$,it,st),Mt.viewport(T.copy(J).multiplyScalar(U).round())},this.getScissor=function(R){return R.copy(ft)},this.setScissor=function(R,$,it,st){R.isVector4?ft.set(R.x,R.y,R.z,R.w):ft.set(R,$,it,st),Mt.scissor(F.copy(ft).multiplyScalar(U).round())},this.getScissorTest=function(){return dt},this.setScissorTest=function(R){Mt.setScissorTest(dt=R)},this.setOpaqueSort=function(R){G=R},this.setTransparentSort=function(R){H=R},this.getClearColor=function(R){return R.copy(_t.getClearColor())},this.setClearColor=function(){_t.setClearColor.apply(_t,arguments)},this.getClearAlpha=function(){return _t.getClearAlpha()},this.setClearAlpha=function(){_t.setClearAlpha.apply(_t,arguments)},this.clear=function(R=!0,$=!0,it=!0){let st=0;if(R){let q=!1;if(w!==null){const Tt=w.texture.format;q=Tt===Tc||Tt===bc||Tt===Ec}if(q){const Tt=w.texture.type,Dt=Tt===oi||Tt===Xi||Tt===as||Tt===Pr||Tt===Sc||Tt===yc,Ot=_t.getClearColor(),Nt=_t.getClearAlpha(),Gt=Ot.r,Xt=Ot.g,Bt=Ot.b;Dt?(g[0]=Gt,g[1]=Xt,g[2]=Bt,g[3]=Nt,z.clearBufferuiv(z.COLOR,0,g)):(_[0]=Gt,_[1]=Xt,_[2]=Bt,_[3]=Nt,z.clearBufferiv(z.COLOR,0,_))}else st|=z.COLOR_BUFFER_BIT}$&&(st|=z.DEPTH_BUFFER_BIT),it&&(st|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",xt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),vt.dispose(),pt.dispose(),At.dispose(),b.dispose(),X.dispose(),Y.dispose(),Pt.dispose(),P.dispose(),at.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",qt),Q.removeEventListener("sessionend",oe),ge.stop()};function et(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function xt(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;const R=Ut.autoReset,$=mt.enabled,it=mt.autoUpdate,st=mt.needsUpdate,q=mt.type;K(),Ut.autoReset=R,mt.enabled=$,mt.autoUpdate=it,mt.needsUpdate=st,mt.type=q}function yt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function wt(R){const $=R.target;$.removeEventListener("dispose",wt),Wt($)}function Wt(R){ue(R),At.remove(R)}function ue(R){const $=At.get(R).programs;$!==void 0&&($.forEach(function(it){at.releaseProgram(it)}),R.isShaderMaterial&&at.releaseShaderCache(R))}this.renderBufferDirect=function(R,$,it,st,q,Tt){$===null&&($=lt);const Dt=q.isMesh&&q.matrixWorld.determinant()<0,Ot=un(R,$,it,st,q);Mt.setMaterial(st,Dt);let Nt=it.index,Gt=1;if(st.wireframe===!0){if(Nt=rt.getWireframeAttribute(it),Nt===void 0)return;Gt=2}const Xt=it.drawRange,Bt=it.attributes.position;let Kt=Xt.start*Gt,fe=(Xt.start+Xt.count)*Gt;Tt!==null&&(Kt=Math.max(Kt,Tt.start*Gt),fe=Math.min(fe,(Tt.start+Tt.count)*Gt)),Nt!==null?(Kt=Math.max(Kt,0),fe=Math.min(fe,Nt.count)):Bt!=null&&(Kt=Math.max(Kt,0),fe=Math.min(fe,Bt.count));const ce=fe-Kt;if(ce<0||ce===1/0)return;Pt.setup(q,st,Ot,it,Nt);let Ce,ee=Et;if(Nt!==null&&(Ce=V.get(Nt),ee=bt,ee.setIndex(Ce)),q.isMesh)st.wireframe===!0?(Mt.setLineWidth(st.wireframeLinewidth*Ct()),ee.setMode(z.LINES)):ee.setMode(z.TRIANGLES);else if(q.isLine){let Ht=st.linewidth;Ht===void 0&&(Ht=1),Mt.setLineWidth(Ht*Ct()),q.isLineSegments?ee.setMode(z.LINES):q.isLineLoop?ee.setMode(z.LINE_LOOP):ee.setMode(z.LINE_STRIP)}else q.isPoints?ee.setMode(z.POINTS):q.isSprite&&ee.setMode(z.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)ee.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(It.get("WEBGL_multi_draw"))ee.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const Ht=q._multiDrawStarts,hn=q._multiDrawCounts,Qt=q._multiDrawCount,ke=Nt?V.get(Nt).bytesPerElement:1,dn=At.get(st).currentProgram.getUniforms();for(let Ae=0;Ae<Qt;Ae++)dn.setValue(z,"_gl_DrawID",Ae),ee.render(Ht[Ae]/ke,hn[Ae])}else if(q.isInstancedMesh)ee.renderInstances(Kt,ce,q.count);else if(it.isInstancedBufferGeometry){const Ht=it._maxInstanceCount!==void 0?it._maxInstanceCount:1/0,hn=Math.min(it.instanceCount,Ht);ee.renderInstances(Kt,ce,hn)}else ee.render(Kt,ce)};function Vt(R,$,it){R.transparent===!0&&R.side===Mn&&R.forceSinglePass===!1?(R.side=ln,R.needsUpdate=!0,ze(R,$,it),R.side=Ti,R.needsUpdate=!0,ze(R,$,it),R.side=Mn):ze(R,$,it)}this.compile=function(R,$,it=null){it===null&&(it=R),d=pt.get(it),d.init($),S.push(d),it.traverseVisible(function(q){q.isLight&&q.layers.test($.layers)&&(d.pushLight(q),q.castShadow&&d.pushShadow(q))}),R!==it&&R.traverseVisible(function(q){q.isLight&&q.layers.test($.layers)&&(d.pushLight(q),q.castShadow&&d.pushShadow(q))}),d.setupLights();const st=new Set;return R.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const Tt=q.material;if(Tt)if(Array.isArray(Tt))for(let Dt=0;Dt<Tt.length;Dt++){const Ot=Tt[Dt];Vt(Ot,it,q),st.add(Ot)}else Vt(Tt,it,q),st.add(Tt)}),S.pop(),d=null,st},this.compileAsync=function(R,$,it=null){const st=this.compile(R,$,it);return new Promise(q=>{function Tt(){if(st.forEach(function(Dt){At.get(Dt).currentProgram.isReady()&&st.delete(Dt)}),st.size===0){q(R);return}setTimeout(Tt,10)}It.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let ae=null;function ie(R){ae&&ae(R)}function qt(){ge.stop()}function oe(){ge.start()}const ge=new ku;ge.setAnimationLoop(ie),typeof self<"u"&&ge.setContext(self),this.setAnimationLoop=function(R){ae=R,Q.setAnimationLoop(R),R===null?ge.stop():ge.start()},Q.addEventListener("sessionstart",qt),Q.addEventListener("sessionend",oe),this.render=function(R,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera($),$=Q.getCamera()),R.isScene===!0&&R.onBeforeRender(M,R,$,w),d=pt.get(R,S.length),d.init($),S.push(d),Z.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),k.setFromProjectionMatrix(Z),ct=this.localClippingEnabled,W=tt.init(this.clippingPlanes,ct),p=vt.get(R,x.length),p.init(),x.push(p),Q.enabled===!0&&Q.isPresenting===!0){const Tt=M.xr.getDepthSensingMesh();Tt!==null&&Te(Tt,$,-1/0,M.sortObjects)}Te(R,$,0,M.sortObjects),p.finish(),M.sortObjects===!0&&p.sort(G,H),gt=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,gt&&_t.addToRenderList(p,R),this.info.render.frame++,W===!0&&tt.beginShadows();const it=d.state.shadowsArray;mt.render(it,R,$),W===!0&&tt.endShadows(),this.info.autoReset===!0&&this.info.reset();const st=p.opaque,q=p.transmissive;if(d.setupLights(),$.isArrayCamera){const Tt=$.cameras;if(q.length>0)for(let Dt=0,Ot=Tt.length;Dt<Ot;Dt++){const Nt=Tt[Dt];Re(st,q,R,Nt)}gt&&_t.render(R);for(let Dt=0,Ot=Tt.length;Dt<Ot;Dt++){const Nt=Tt[Dt];sn(p,R,Nt,Nt.viewport)}}else q.length>0&&Re(st,q,R,$),gt&&_t.render(R),sn(p,R,$);w!==null&&(N.updateMultisampleRenderTarget(w),N.updateRenderTargetMipmap(w)),R.isScene===!0&&R.onAfterRender(M,R,$),Pt.resetDefaultState(),E=-1,v=null,S.pop(),S.length>0?(d=S[S.length-1],W===!0&&tt.setGlobalState(M.clippingPlanes,d.state.camera)):d=null,x.pop(),x.length>0?p=x[x.length-1]:p=null};function Te(R,$,it,st){if(R.visible===!1)return;if(R.layers.test($.layers)){if(R.isGroup)it=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update($);else if(R.isLight)d.pushLight(R),R.castShadow&&d.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||k.intersectsSprite(R)){st&&ht.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Z);const Dt=Y.update(R),Ot=R.material;Ot.visible&&p.push(R,Dt,Ot,it,ht.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||k.intersectsObject(R))){const Dt=Y.update(R),Ot=R.material;if(st&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ht.copy(R.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),ht.copy(Dt.boundingSphere.center)),ht.applyMatrix4(R.matrixWorld).applyMatrix4(Z)),Array.isArray(Ot)){const Nt=Dt.groups;for(let Gt=0,Xt=Nt.length;Gt<Xt;Gt++){const Bt=Nt[Gt],Kt=Ot[Bt.materialIndex];Kt&&Kt.visible&&p.push(R,Dt,Kt,it,ht.z,Bt)}}else Ot.visible&&p.push(R,Dt,Ot,it,ht.z,null)}}const Tt=R.children;for(let Dt=0,Ot=Tt.length;Dt<Ot;Dt++)Te(Tt[Dt],$,it,st)}function sn(R,$,it,st){const q=R.opaque,Tt=R.transmissive,Dt=R.transparent;d.setupLightsView(it),W===!0&&tt.setGlobalState(M.clippingPlanes,it),st&&Mt.viewport(T.copy(st)),q.length>0&&Ne(q,$,it),Tt.length>0&&Ne(Tt,$,it),Dt.length>0&&Ne(Dt,$,it),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function Re(R,$,it,st){if((it.isScene===!0?it.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[st.id]===void 0&&(d.state.transmissionRenderTarget[st.id]=new qi(1,1,{generateMipmaps:!0,type:It.has("EXT_color_buffer_half_float")||It.has("EXT_color_buffer_float")?ps:oi,minFilter:ei,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:se.workingColorSpace}));const Tt=d.state.transmissionRenderTarget[st.id],Dt=st.viewport||T;Tt.setSize(Dt.z,Dt.w);const Ot=M.getRenderTarget();M.setRenderTarget(Tt),M.getClearColor(D),O=M.getClearAlpha(),O<1&&M.setClearColor(16777215,.5),M.clear(),gt&&_t.render(it);const Nt=M.toneMapping;M.toneMapping=yi;const Gt=st.viewport;if(st.viewport!==void 0&&(st.viewport=void 0),d.setupLightsView(st),W===!0&&tt.setGlobalState(M.clippingPlanes,st),Ne(R,it,st),N.updateMultisampleRenderTarget(Tt),N.updateRenderTargetMipmap(Tt),It.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let Bt=0,Kt=$.length;Bt<Kt;Bt++){const fe=$[Bt],ce=fe.object,Ce=fe.geometry,ee=fe.material,Ht=fe.group;if(ee.side===Mn&&ce.layers.test(st.layers)){const hn=ee.side;ee.side=ln,ee.needsUpdate=!0,Be(ce,it,st,Ce,ee,Ht),ee.side=hn,ee.needsUpdate=!0,Xt=!0}}Xt===!0&&(N.updateMultisampleRenderTarget(Tt),N.updateRenderTargetMipmap(Tt))}M.setRenderTarget(Ot),M.setClearColor(D,O),Gt!==void 0&&(st.viewport=Gt),M.toneMapping=Nt}function Ne(R,$,it){const st=$.isScene===!0?$.overrideMaterial:null;for(let q=0,Tt=R.length;q<Tt;q++){const Dt=R[q],Ot=Dt.object,Nt=Dt.geometry,Gt=st===null?Dt.material:st,Xt=Dt.group;Ot.layers.test(it.layers)&&Be(Ot,$,it,Nt,Gt,Xt)}}function Be(R,$,it,st,q,Tt){R.onBeforeRender(M,$,it,st,q,Tt),R.modelViewMatrix.multiplyMatrices(it.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),q.onBeforeRender(M,$,it,st,R,Tt),q.transparent===!0&&q.side===Mn&&q.forceSinglePass===!1?(q.side=ln,q.needsUpdate=!0,M.renderBufferDirect(it,$,st,q,R,Tt),q.side=Ti,q.needsUpdate=!0,M.renderBufferDirect(it,$,st,q,R,Tt),q.side=Mn):M.renderBufferDirect(it,$,st,q,R,Tt),R.onAfterRender(M,$,it,st,q,Tt)}function ze(R,$,it){$.isScene!==!0&&($=lt);const st=At.get(R),q=d.state.lights,Tt=d.state.shadowsArray,Dt=q.state.version,Ot=at.getParameters(R,q.state,Tt,$,it),Nt=at.getProgramCacheKey(Ot);let Gt=st.programs;st.environment=R.isMeshStandardMaterial?$.environment:null,st.fog=$.fog,st.envMap=(R.isMeshStandardMaterial?X:b).get(R.envMap||st.environment),st.envMapRotation=st.environment!==null&&R.envMap===null?$.environmentRotation:R.envMapRotation,Gt===void 0&&(R.addEventListener("dispose",wt),Gt=new Map,st.programs=Gt);let Xt=Gt.get(Nt);if(Xt!==void 0){if(st.currentProgram===Xt&&st.lightsStateVersion===Dt)return je(R,Ot),Xt}else Ot.uniforms=at.getUniforms(R),R.onBeforeCompile(Ot,M),Xt=at.acquireProgram(Ot,Nt),Gt.set(Nt,Xt),st.uniforms=Ot.uniforms;const Bt=st.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Bt.clippingPlanes=tt.uniform),je(R,Ot),st.needsLights=fn(R),st.lightsStateVersion=Dt,st.needsLights&&(Bt.ambientLightColor.value=q.state.ambient,Bt.lightProbe.value=q.state.probe,Bt.directionalLights.value=q.state.directional,Bt.directionalLightShadows.value=q.state.directionalShadow,Bt.spotLights.value=q.state.spot,Bt.spotLightShadows.value=q.state.spotShadow,Bt.rectAreaLights.value=q.state.rectArea,Bt.ltc_1.value=q.state.rectAreaLTC1,Bt.ltc_2.value=q.state.rectAreaLTC2,Bt.pointLights.value=q.state.point,Bt.pointLightShadows.value=q.state.pointShadow,Bt.hemisphereLights.value=q.state.hemi,Bt.directionalShadowMap.value=q.state.directionalShadowMap,Bt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Bt.spotShadowMap.value=q.state.spotShadowMap,Bt.spotLightMatrix.value=q.state.spotLightMatrix,Bt.spotLightMap.value=q.state.spotLightMap,Bt.pointShadowMap.value=q.state.pointShadowMap,Bt.pointShadowMatrix.value=q.state.pointShadowMatrix),st.currentProgram=Xt,st.uniformsList=null,Xt}function $e(R){if(R.uniformsList===null){const $=R.currentProgram.getUniforms();R.uniformsList=Js.seqWithValue($.seq,R.uniforms)}return R.uniformsList}function je(R,$){const it=At.get(R);it.outputColorSpace=$.outputColorSpace,it.batching=$.batching,it.batchingColor=$.batchingColor,it.instancing=$.instancing,it.instancingColor=$.instancingColor,it.instancingMorph=$.instancingMorph,it.skinning=$.skinning,it.morphTargets=$.morphTargets,it.morphNormals=$.morphNormals,it.morphColors=$.morphColors,it.morphTargetsCount=$.morphTargetsCount,it.numClippingPlanes=$.numClippingPlanes,it.numIntersection=$.numClipIntersection,it.vertexAlphas=$.vertexAlphas,it.vertexTangents=$.vertexTangents,it.toneMapping=$.toneMapping}function un(R,$,it,st,q){$.isScene!==!0&&($=lt),N.resetTextureUnits();const Tt=$.fog,Dt=st.isMeshStandardMaterial?$.environment:null,Ot=w===null?M.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Or,Nt=(st.isMeshStandardMaterial?X:b).get(st.envMap||Dt),Gt=st.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,Xt=!!it.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),Bt=!!it.morphAttributes.position,Kt=!!it.morphAttributes.normal,fe=!!it.morphAttributes.color;let ce=yi;st.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(ce=M.toneMapping);const Ce=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,ee=Ce!==void 0?Ce.length:0,Ht=At.get(st),hn=d.state.lights;if(W===!0&&(ct===!0||R!==v)){const Ge=R===v&&st.id===E;tt.setState(st,R,Ge)}let Qt=!1;st.version===Ht.__version?(Ht.needsLights&&Ht.lightsStateVersion!==hn.state.version||Ht.outputColorSpace!==Ot||q.isBatchedMesh&&Ht.batching===!1||!q.isBatchedMesh&&Ht.batching===!0||q.isBatchedMesh&&Ht.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&Ht.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&Ht.instancing===!1||!q.isInstancedMesh&&Ht.instancing===!0||q.isSkinnedMesh&&Ht.skinning===!1||!q.isSkinnedMesh&&Ht.skinning===!0||q.isInstancedMesh&&Ht.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ht.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ht.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ht.instancingMorph===!1&&q.morphTexture!==null||Ht.envMap!==Nt||st.fog===!0&&Ht.fog!==Tt||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==tt.numPlanes||Ht.numIntersection!==tt.numIntersection)||Ht.vertexAlphas!==Gt||Ht.vertexTangents!==Xt||Ht.morphTargets!==Bt||Ht.morphNormals!==Kt||Ht.morphColors!==fe||Ht.toneMapping!==ce||Ht.morphTargetsCount!==ee)&&(Qt=!0):(Qt=!0,Ht.__version=st.version);let ke=Ht.currentProgram;Qt===!0&&(ke=ze(st,$,q));let dn=!1,Ae=!1,Bn=!1;const he=ke.getUniforms(),Ze=Ht.uniforms;if(Mt.useProgram(ke.program)&&(dn=!0,Ae=!0,Bn=!0),st.id!==E&&(E=st.id,Ae=!0),dn||v!==R){Mt.buffers.depth.getReversed()?(j.copy(R.projectionMatrix),ph(j),mh(j),he.setValue(z,"projectionMatrix",j)):he.setValue(z,"projectionMatrix",R.projectionMatrix),he.setValue(z,"viewMatrix",R.matrixWorldInverse);const ai=he.map.cameraPosition;ai!==void 0&&ai.setValue(z,ut.setFromMatrixPosition(R.matrixWorld)),Ft.logarithmicDepthBuffer&&he.setValue(z,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&he.setValue(z,"isOrthographic",R.isOrthographicCamera===!0),v!==R&&(v=R,Ae=!0,Bn=!0)}if(q.isSkinnedMesh){he.setOptional(z,q,"bindMatrix"),he.setOptional(z,q,"bindMatrixInverse");const Ge=q.skeleton;Ge&&(Ge.boneTexture===null&&Ge.computeBoneTexture(),he.setValue(z,"boneTexture",Ge.boneTexture,N))}q.isBatchedMesh&&(he.setOptional(z,q,"batchingTexture"),he.setValue(z,"batchingTexture",q._matricesTexture,N),he.setOptional(z,q,"batchingIdTexture"),he.setValue(z,"batchingIdTexture",q._indirectTexture,N),he.setOptional(z,q,"batchingColorTexture"),q._colorsTexture!==null&&he.setValue(z,"batchingColorTexture",q._colorsTexture,N));const wn=it.morphAttributes;if((wn.position!==void 0||wn.normal!==void 0||wn.color!==void 0)&&St.update(q,it,ke),(Ae||Ht.receiveShadow!==q.receiveShadow)&&(Ht.receiveShadow=q.receiveShadow,he.setValue(z,"receiveShadow",q.receiveShadow)),st.isMeshGouraudMaterial&&st.envMap!==null&&(Ze.envMap.value=Nt,Ze.flipEnvMap.value=Nt.isCubeTexture&&Nt.isRenderTargetTexture===!1?-1:1),st.isMeshStandardMaterial&&st.envMap===null&&$.environment!==null&&(Ze.envMapIntensity.value=$.environmentIntensity),Ae&&(he.setValue(z,"toneMappingExposure",M.toneMappingExposure),Ht.needsLights&&Ke(Ze,Bn),Tt&&st.fog===!0&&nt.refreshFogUniforms(Ze,Tt),nt.refreshMaterialUniforms(Ze,st,U,B,d.state.transmissionRenderTarget[R.id]),Js.upload(z,$e(Ht),Ze,N)),st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(Js.upload(z,$e(Ht),Ze,N),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&he.setValue(z,"center",q.center),he.setValue(z,"modelViewMatrix",q.modelViewMatrix),he.setValue(z,"normalMatrix",q.normalMatrix),he.setValue(z,"modelMatrix",q.matrixWorld),st.isShaderMaterial||st.isRawShaderMaterial){const Ge=st.uniformsGroups;for(let ai=0,ci=Ge.length;ai<ci;ai++){const Fc=Ge[ai];P.update(Fc,ke),P.bind(Fc,ke)}}return ke}function Ke(R,$){R.ambientLightColor.needsUpdate=$,R.lightProbe.needsUpdate=$,R.directionalLights.needsUpdate=$,R.directionalLightShadows.needsUpdate=$,R.pointLights.needsUpdate=$,R.pointLightShadows.needsUpdate=$,R.spotLights.needsUpdate=$,R.spotLightShadows.needsUpdate=$,R.rectAreaLights.needsUpdate=$,R.hemisphereLights.needsUpdate=$}function fn(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return y},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(R,$,it){At.get(R.texture).__webglTexture=$,At.get(R.depthTexture).__webglTexture=it;const st=At.get(R);st.__hasExternalTextures=!0,st.__autoAllocateDepthBuffer=it===void 0,st.__autoAllocateDepthBuffer||It.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),st.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,$){const it=At.get(R);it.__webglFramebuffer=$,it.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(R,$=0,it=0){w=R,y=$,C=it;let st=!0,q=null,Tt=!1,Dt=!1;if(R){const Nt=At.get(R);if(Nt.__useDefaultFramebuffer!==void 0)Mt.bindFramebuffer(z.FRAMEBUFFER,null),st=!1;else if(Nt.__webglFramebuffer===void 0)N.setupRenderTarget(R);else if(Nt.__hasExternalTextures)N.rebindTextures(R,At.get(R.texture).__webglTexture,At.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Bt=R.depthTexture;if(Nt.__boundDepthTexture!==Bt){if(Bt!==null&&At.has(Bt)&&(R.width!==Bt.image.width||R.height!==Bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");N.setupDepthRenderbuffer(R)}}const Gt=R.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(Dt=!0);const Xt=At.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Xt[$])?q=Xt[$][it]:q=Xt[$],Tt=!0):R.samples>0&&N.useMultisampledRTT(R)===!1?q=At.get(R).__webglMultisampledFramebuffer:Array.isArray(Xt)?q=Xt[it]:q=Xt,T.copy(R.viewport),F.copy(R.scissor),I=R.scissorTest}else T.copy(J).multiplyScalar(U).floor(),F.copy(ft).multiplyScalar(U).floor(),I=dt;if(Mt.bindFramebuffer(z.FRAMEBUFFER,q)&&st&&Mt.drawBuffers(R,q),Mt.viewport(T),Mt.scissor(F),Mt.setScissorTest(I),Tt){const Nt=At.get(R.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+$,Nt.__webglTexture,it)}else if(Dt){const Nt=At.get(R.texture),Gt=$||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,Nt.__webglTexture,it||0,Gt)}E=-1},this.readRenderTargetPixels=function(R,$,it,st,q,Tt,Dt){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=At.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Dt!==void 0&&(Ot=Ot[Dt]),Ot){Mt.bindFramebuffer(z.FRAMEBUFFER,Ot);try{const Nt=R.texture,Gt=Nt.format,Xt=Nt.type;if(!Ft.textureFormatReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ft.textureTypeReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=R.width-st&&it>=0&&it<=R.height-q&&z.readPixels($,it,st,q,Rt.convert(Gt),Rt.convert(Xt),Tt)}finally{const Nt=w!==null?At.get(w).__webglFramebuffer:null;Mt.bindFramebuffer(z.FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(R,$,it,st,q,Tt,Dt){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=At.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Dt!==void 0&&(Ot=Ot[Dt]),Ot){const Nt=R.texture,Gt=Nt.format,Xt=Nt.type;if(!Ft.textureFormatReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ft.textureTypeReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if($>=0&&$<=R.width-st&&it>=0&&it<=R.height-q){Mt.bindFramebuffer(z.FRAMEBUFFER,Ot);const Bt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Bt),z.bufferData(z.PIXEL_PACK_BUFFER,Tt.byteLength,z.STREAM_READ),z.readPixels($,it,st,q,Rt.convert(Gt),Rt.convert(Xt),0);const Kt=w!==null?At.get(w).__webglFramebuffer:null;Mt.bindFramebuffer(z.FRAMEBUFFER,Kt);const fe=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await dh(z,fe,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Bt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Tt),z.deleteBuffer(Bt),z.deleteSync(fe),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,$=null,it=0){R.isTexture!==!0&&(Jr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),$=arguments[0]||null,R=arguments[1]);const st=Math.pow(2,-it),q=Math.floor(R.image.width*st),Tt=Math.floor(R.image.height*st),Dt=$!==null?$.x:0,Ot=$!==null?$.y:0;N.setTexture2D(R,0),z.copyTexSubImage2D(z.TEXTURE_2D,it,0,0,Dt,Ot,q,Tt),Mt.unbindTexture()},this.copyTextureToTexture=function(R,$,it=null,st=null,q=0){R.isTexture!==!0&&(Jr("WebGLRenderer: copyTextureToTexture function signature has changed."),st=arguments[0]||null,R=arguments[1],$=arguments[2],q=arguments[3]||0,it=null);let Tt,Dt,Ot,Nt,Gt,Xt,Bt,Kt,fe;const ce=R.isCompressedTexture?R.mipmaps[q]:R.image;it!==null?(Tt=it.max.x-it.min.x,Dt=it.max.y-it.min.y,Ot=it.isBox3?it.max.z-it.min.z:1,Nt=it.min.x,Gt=it.min.y,Xt=it.isBox3?it.min.z:0):(Tt=ce.width,Dt=ce.height,Ot=ce.depth||1,Nt=0,Gt=0,Xt=0),st!==null?(Bt=st.x,Kt=st.y,fe=st.z):(Bt=0,Kt=0,fe=0);const Ce=Rt.convert($.format),ee=Rt.convert($.type);let Ht;$.isData3DTexture?(N.setTexture3D($,0),Ht=z.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(N.setTexture2DArray($,0),Ht=z.TEXTURE_2D_ARRAY):(N.setTexture2D($,0),Ht=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,$.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,$.unpackAlignment);const hn=z.getParameter(z.UNPACK_ROW_LENGTH),Qt=z.getParameter(z.UNPACK_IMAGE_HEIGHT),ke=z.getParameter(z.UNPACK_SKIP_PIXELS),dn=z.getParameter(z.UNPACK_SKIP_ROWS),Ae=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,ce.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ce.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Nt),z.pixelStorei(z.UNPACK_SKIP_ROWS,Gt),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Xt);const Bn=R.isDataArrayTexture||R.isData3DTexture,he=$.isDataArrayTexture||$.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){const Ze=At.get(R),wn=At.get($),Ge=At.get(Ze.__renderTarget),ai=At.get(wn.__renderTarget);Mt.bindFramebuffer(z.READ_FRAMEBUFFER,Ge.__webglFramebuffer),Mt.bindFramebuffer(z.DRAW_FRAMEBUFFER,ai.__webglFramebuffer);for(let ci=0;ci<Ot;ci++)Bn&&z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,At.get(R).__webglTexture,q,Xt+ci),R.isDepthTexture?(he&&z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,At.get($).__webglTexture,q,fe+ci),z.blitFramebuffer(Nt,Gt,Tt,Dt,Bt,Kt,Tt,Dt,z.DEPTH_BUFFER_BIT,z.NEAREST)):he?z.copyTexSubImage3D(Ht,q,Bt,Kt,fe+ci,Nt,Gt,Tt,Dt):z.copyTexSubImage2D(Ht,q,Bt,Kt,fe+ci,Nt,Gt,Tt,Dt);Mt.bindFramebuffer(z.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else he?R.isDataTexture||R.isData3DTexture?z.texSubImage3D(Ht,q,Bt,Kt,fe,Tt,Dt,Ot,Ce,ee,ce.data):$.isCompressedArrayTexture?z.compressedTexSubImage3D(Ht,q,Bt,Kt,fe,Tt,Dt,Ot,Ce,ce.data):z.texSubImage3D(Ht,q,Bt,Kt,fe,Tt,Dt,Ot,Ce,ee,ce):R.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,q,Bt,Kt,Tt,Dt,Ce,ee,ce.data):R.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,q,Bt,Kt,ce.width,ce.height,Ce,ce.data):z.texSubImage2D(z.TEXTURE_2D,q,Bt,Kt,Tt,Dt,Ce,ee,ce);z.pixelStorei(z.UNPACK_ROW_LENGTH,hn),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Qt),z.pixelStorei(z.UNPACK_SKIP_PIXELS,ke),z.pixelStorei(z.UNPACK_SKIP_ROWS,dn),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Ae),q===0&&$.generateMipmaps&&z.generateMipmap(Ht),Mt.unbindTexture()},this.copyTextureToTexture3D=function(R,$,it=null,st=null,q=0){return R.isTexture!==!0&&(Jr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),it=arguments[0]||null,st=arguments[1]||null,R=arguments[2],$=arguments[3],q=arguments[4]||0),Jr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,$,it,st,q)},this.initRenderTarget=function(R){At.get(R).__webglFramebuffer===void 0&&N.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?N.setTextureCube(R,0):R.isData3DTexture?N.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?N.setTexture2DArray(R,0):N.setTexture2D(R,0),Mt.unbindTexture()},this.resetState=function(){y=0,C=0,w=null,Mt.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}}class o1 extends Ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gn,this.environmentIntensity=1,this.environmentRotation=new Gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Yu extends rn{constructor(t=null,e=1,i=1,r,s,o,a,c,l=yn,u=yn,f,h){super(null,o,a,c,l,u,r,s,f,h),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class is extends vs{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ru,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class $u extends Ve{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new te(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class a1 extends $u{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.groundColor=new te(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const $o=new me,Ol=new ot,Bl=new ot;class b0{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Cc,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Ol.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ol),Bl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Bl),e.updateMatrixWorld(),$o.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix($o),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply($o)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class T0 extends b0{constructor(){super(new Hu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class c1 extends $u{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.target=new Ve,this.shadow=new T0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const zl=new me;class l1{constructor(t,e,i=0,r=1/0){this.ray=new Uu(t,e),this.near=i,this.far=r,this.camera=null,this.layers=new Rc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return zl.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(zl),this}intersectObject(t,e=!0,i=[]){return oc(t,this,i,e),i.sort(kl),i}intersectObjects(t,e=!0,i=[]){for(let r=0,s=t.length;r<s;r++)oc(t[r],this,i,e);return i.sort(kl),i}}function kl(n,t){return n.distance-t.distance}function oc(n,t,e,i){let r=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(r=!1),r===!0&&i===!0){const s=n.children;for(let o=0,a=s.length;o<a;o++)oc(s[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:xc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=xc);const{min:jo,max:ar,abs:A0,sqrt:ac,acos:w0,cos:R0,sin:C0,PI:P0,floor:Hl}=Math,Ko=n=>n<0?0:n>1?1:n*n*(3-2*n),Zo=(n,t,e)=>n+(t-n)*e,cs=54,cr=cs,Jo=4,Gs=154,Xr=4;function oo(n,t){const e=((1-t)/(1+t))**2,i=n/(P0*(1+t)*(1+3*e/(10+ac(4-3*e))));return[i,i*t]}function D0(n,t,e){const i=ar(.67,jo(1.63,n/18)),r=1+(i-1)*.52,s=9.2*r,o=11.5*r,a=[[54,0,-.9,n,t],[56,n*.07,-1.01,n*.945,t*.995],[59,n*.21,-.86,n*.815,t*.968],[62,n*.345,-.63,n*.671,t*.91],[64,n*.429,-.31,n*.562,t*.828],[66,n*.515,.02,n*.46,t*.755],[69,n*.551,.31,n*.452,t*.717],[75,n*.546,.57,n*.43,t*.677],[84,Zo(s,n*.515,.55),.92,7.05*(i*.78+.22),8.14*(i*.79+.21)],[94,s+.33,1.53,5.59*r,6.27*r],[101,s,1.98,5.27*r,5.78*r],[105,s+.04,1.56,5.06*r,5.67*r],[112,s+.21,-.03,5.39*r,6.19*r],[117,s+.52,-.86,5.35*r,6.05*r],[124,s+1.2,-.96,4.41*r,5.05*r],[131,o-.41,-.88,3.37*r,3.96*r],[136,o,-.69,3.13*r,3.84*r],[139,o+.06,-.56,3.55*r,4.07*r],[142,o+.07,-.26,3.38*r,4.45*r],[144,o+.34,.66,3.63*r,5.52*r],[146,o+.71,2.08,4.14*r,7.33*r],[148,o+1.3,5.74,4.48*r,11.12*r],[149.4,o+1.51,7.09,4.69*r,12.41*r],[151.2,o+1.57,7.21,4.66*r,12.54*r],[152.5,o+1.56,7.22,4.41*r,12.03*r],[153.1,o+1.47,7.08,3.78*r,11.22*r],[154,o+1.47,7.08,3.72*r,11.19*r]],c=new Float32Array((1+(Gs-cr)*Jo)*Xr);e(c,a,0,Xr,cr,Gs);const l=(m,g)=>Zo(c[m],c[m+Xr],g);function u(m){const g=(ar(cr,jo(m,Gs-.001))-cr)*Jo,_=Hl(g),p=g-_,d=_*Xr;return[l(d,p),l(d+1,p),l(d+2,p),l(d+3,p)]}function f(m,g,_,p){const d=-m[g+1];if(d>=Gs||d<cr)return!1;const x=(d-cr)*Jo,S=Hl(x),M=x-S,L=S*Xr,y=l(L,M),C=l(L+1,M),w=A0(m[g]),E=m[g]<0?-1:1,v=l(L+2,M)+p,T=l(L+3,M)+p;if(w>y+v)return!1;const F=(w-y)/v,I=(m[g+2]-C)/T,D=F*F+I*I;if(D>=.99999)return!1;const O=1/ac(ar(D,1e-12));if(D<1e-10)m[g+2]=C+T;else if(y+F*v*O<0){const A=T*ac(ar(0,1-((w-y)/v)**2));m[g+2]=C+(I<0?-1:1)*A}else m[g]=E*(y+F*v*O),m[g+2]=C+I*T*O;return!0}function h(m){const g=[];for(let _=0;_<a.length-1;_++){const p=a[_][0],d=a[_+1][0],x=Math.ceil((d-p)/(p<71?.75:2.1));for(let S=0;S<x;S++)g.push(Zo(p,d,S/x))}g.push(153.1);for(const _ of[-1,1])m.loft(g,32,(p,d)=>{const[x,S,M,L]=u(p),y=w0(-jo(1,x/M)),C=(d*2-1)*y,w=R0(C),E=C0(C),v=1-.08*ar(0,-w)*Ko((p-143)/4),T=ar(0,x+M*w*v),F=(1-.27*(1-Ko(T/7)))*(1-.11*Ko((p-149)/4));return[T,-p,S-L*E,F]},_,!1)}return{leg:u,project:f,build:h}}const{abs:rs,min:ju,max:Sn,cos:In,sin:Hn,PI:Ei,sqrt:xi}=Math,Qn=(n,t,e)=>ju(e,Sn(t,n)),Zn=(n,t,e)=>n+(t-n)*e,xe=n=>{const t=Qn(n,0,1);return t*t*(3-2*t)},Jn=4,Bi=-32,Qo=155,gi=8,Oe=(n,t,e)=>n[t]+e*(n[t+gi]-n[t]);function ta(n,t,e,i=8,r=-32,s=155){for(let o=1;o<t[0].length;o++){const a=t.slice(1).map((u,f)=>(u[o]-t[f][o])/(u[0]-t[f][0])),c=t.map((u,f)=>{if(f===0)return a[0];if(f===t.length-1)return a[f-1];const h=a[f-1],m=a[f];return h*m<=0?0:2*h*m/(h+m)});let l=0;for(let u=0;u<=(s-r)*Jn;u++){const f=u/Jn+r;for(;l<t.length-2&&t[l+1][0]<f;)l++;const h=t[l],m=t[l+1],g=m[0]-h[0],_=Qn((f-h[0])/g,0,1),p=1-_;n[u*i+e+o-1]=h[o]*(1+2*_)*p*p+m[o]*(1+2*p)*_*_+g*_*p*(p*c[l]-_*c[l+1])}}}function L0(n){const t=.687+(n-100)*.00135,e=((1-t)/(1+t))**2,i=n/(Ei*(1+t)*(1+3*e/(10+xi(4-3*e))));return[i,i*t]}function Ku(n){return(1+xe((n-65)/14))*Ei*.5}function Zu(n){return 1.8*xe((n-79)/30)}function br(n,t){return .29*xe((n-61)/8)*(t-6.25)}function Ju(n,t,e,i){const r=Number.isFinite(n)?Qn(n,66,165):100,[s,o]=L0(r),a=r/100,c=20.5+(r-100)*.175,l=1+.065*(a-1),u=1+.32*(a-1),f=1+.49*(a-1),h=1+.23*(a-1),m=i==="pants",g=Qn(t||r*.825,48,182),_=Qn(e||r+1,60,200),[p,d]=m||Number.isFinite(e)?oo(_,.763):[18.35+(a-1)*13.1,13.66+(a-1)*11.3],[x,S]=m||Number.isFinite(t)?oo(g,.727):[15.4+(a-1)*(a>1?18.75:11.9),10.9+(a-1)*(a>1?15.3:8.9)],M=m?D0(p,d,ta):null,L=new Float32Array((1+(Qo-Bi)*Jn)*gi),C=[...[[-31,.035,.04,0],[-30.75,1.94,2.36,0],[-30,3.95,4.78,.08],[-28.5,5.82,7.16,.13],[-26.4,7.02,8.78,.12],[-24.1,7.65,9.6,.12],[-21.2,7.85,9.92,.19],[-18.6,7.74,9.92,.41],[-16.4,7.44,9.77,.7],[-14.2,7.03,9.26,1.03],[-12,6.45,8.78,1.41],[-10.6,6.02,8.39,1.65],[-9.65,5.78,8.03,1.74],[-8.95,5.64,7.59,1.61],[-8.2,5.55,6.98,1.12]].map(([A,B,U,G])=>[A,B*l,U*l,G]),[-7,5.51*u,6.23*u,.26],[-5.35,5.49*u,5.77*u,-.36],[-2.5,5.7*u,5.86*u,-.48],[-.6,6.18*u,6.17*u,-.22],[0,6.7*u,6.46*u,-.2],[.75,9.56*u,6.88*u,-.25],[2.2,c*.79,7.75*u,-.51],[3.8,c*.94,7.93*u+.098*o,-.65],[6,c*.975,6.3*u+.31*o,-.68],[11,Zn(c*.93,s,.42),o*.93,-.31],[19,s,o,.54],[23,s*.995,o*.99,.71],[31,Zn(s,x,.47),Zn(o,S,.63),.44],[38,Zn(s,x,.87),Zn(o,S,.94),.21],[42,x,S,.02],[44.5,x+.26,S+.35,-.1],[45,x+.58,S+.67,-.14],[48,x+.87,S+.91,-.32],[52,Zn(x+.8,p,.46),Zn(S+.85,d,.43),-.52],[61,p,d,-.9],[66,p+.47,d-.05,-.94],[72,p+.9,d*.945,-.7],[79,p+1.15,d*.827,-.03],[88,p+1.38,d*.76,.59],[102,p+1.07,d*.687,1.47],[113,p+.48,d*.633,1.65],[120,p+.56,d*.644,1.04],[130,p+.71,d*.642,-.03],[140,p+.59,d*.617,-.63],[148,p+.62,d*.62,-.64],[155,p+.68,d*.65,-.25]];if(m)for(const A of C)A[0]===52?A[0]=50.8:A[0]>=61&&(A[0]-=61-cs);ta(L,C,0);for(let A=(65-Bi)*Jn;A<L.length/gi;A++){const B=A/Jn+Bi,U=A*gi;L[U+7]=L[U]-(L[U]-Zu(B))/(1-In(Ku(B)))}const w=c+8.5*f,E=w+6*h,v=m?Sn(0,p+7.2-E):0,T=E+v,F=[[1.75,.778*c,-.21,0,0],[2.5,.855*c,-.2,2.75*f,3.6*f],[3.75,.946*c,-.12,4.97*f,5.18*f],[5,c,0,5.68*f,5.96*f],[9.5,c+1.31*f,.12,5.96*f,6.12*f],[14,c+2.64*f,.23,5.72*f,5.91*f],[19,c+3.92*f,.11,5.39*f,5.63*f],[24,c+5.3*f,-.5,5.23*f,5.53*f],[30,c+6.96*f,-.87,4.76*f,4.91*f],[36,w,-1,4.34*f,4.5*f],[40,w+1.17*h,-.73,4.47*f,4.72*f],[44,w+2.28*h,.03,4.35*f,4.53*f],[50,w+3.7*h,1.67,3.81*f,3.96*f],[57,T-1*h,3.68,3.01*h,3.38*h],[62,T,5,2.66*h,3.24*h],[64,T+.19,5.47,2.48*h,3.62*h],[68,T+.25,6.14,2.24*h,4.13*h],[71,T,6.4,1.96*h,4*h],[73,T-.42,6.47,1.68*h,3.53*h],[76,T-1.71*h,6.68,1.88*h,3.92*h],[77,T-2.27*h,6.72,1.78*h,3.86*h],[79,T-2.81*h,7.19,1.17*h,3.06*h],[79.75,T-2.95*h,7.46,.97*h,2.53*h],[80.75,T-3*h,7.46,0,0]];if(v)for(const A of F)A[0]<57&&(A[1]+=v*xe((A[0]-12)/45));ta(L,F,3);function I(A){const B=Qn(-A,-31,Qo-.01),U=(B-Bi)*Jn,G=Math.floor(U)*gi,H=U-Math.floor(U);return[Oe(L,G,H),Oe(L,G+1,H),Oe(L,G+2,H)]}function D(A,B=1){const U=5+Qn(A,0,1)*57,G=(U-Bi)*Jn,H=Math.floor(G)*gi+3,J=G-Math.floor(G);return[B*Oe(L,H,J),-U,Oe(L,H+1,J),Oe(L,H+3,J)]}function O(A,B,U=0,G=.35){const H=-A[B+1],J=M&&H>=cs,ft=J&&M.project(A,B,U,G);if(J&&H>=80.75)return ft;if(H<-31||H>=Qo||!Number.isFinite(H))return!1;const dt=(H-Bi)*Jn,k=Math.floor(dt),W=dt-k,ct=k*gi;let j=A[B],Z=A[B+2];const ut=j<0?-1:j>0?1:U===-1?-1:1,ht=Oe(L,ct+7,W),lt=m?0:xe((H-42)/1.5)*(.36+.12*xe((49.5-H)/1.5)),gt=Oe(L,ct,W)+G+lt-ht,Ct=Oe(L,ct+2,W),z=Oe(L,ct+1,W)+G+lt,kt=Sn(0,rs(j)-ht)/gt,It=(Z-Ct)/z;let Ft=!!ft;if(!J&&kt*kt+It*It<.99998){const Mt=xi(kt*kt+It*It);Mt<1e-6?Z=Ct+z:(kt>0&&(j=ut*(ht+kt*gt/Mt)),Z=Ct+(Z-Ct)/Mt),Ft=!0}if(H>1.75&&H<80.75){const Mt=xe((H-63)/5)*xe((75.5-H)/2)*h,Ut=ut*(Oe(L,ct+3,W)-Mt*1.01),At=Oe(L,ct+4,W)+Mt*.94;if(rs(j-Ut)<8.5*f+G){const N=xe((H-72)/3)*xe((80.75-H)/1.75)*h,b=Oe(L,ct+5,W)+G+Mt*1.47+N*.28,X=Oe(L,ct+6,W)+G+Mt*1.86+N*.54,V=(j+ut*br(H,Z)-Ut)/b,rt=(Z-At)/X,Y=V*V+rt*rt;if(Y<.99998){if(Y<1e-12)Z=At+X,j=Ut-ut*br(H,Z);else{const nt=1/xi(Y);Z=At+rt*X*nt,j=Ut+V*b*nt-ut*br(H,Z)}Ft=!0;const at=(Sn(0,rs(j)-ht)/gt)**2;if(!J&&at<1&&at+((Z-Ct)/z)**2<.99998){const nt=X*xi(Sn(0,1-((j-Ut)/b)**2)),vt=z*xi(1-at),pt=Sn(At+nt,Ct+vt),tt=ju(At-nt,Ct-vt);Z=pt-Z<Z-tt?pt:tt}}}}return Ft?(A[B]=j,A[B+2]=Z,!0):!1}return{profile:{chest:r,shoulder:c,arm:D,section:I,project:O,waist:g,hip:_,leg:M==null?void 0:M.leg},body:C,arms:F,data:L,wrist:T,wristSize:h,lower:M}}function U0(n=100,t,e,i){return Ju(n,t,e,i).profile}function Qu(){const n=[],t=[],e=[];function i(o,a,c,l){n.push(o,a,c),t.push(l,l,l)}function r(o,a,c,l=1,u=!0){const f=n.length/3,h=u?a:a+1,m=l>0?(g,_,p)=>e.push(g,_,p):(g,_,p)=>e.push(g,p,_);for(let g=0;g<o.length;g++){const _=f+g*h;for(let p=0;p<h;p++){const[d,x,S,M=1]=c(o[g],p/a);if(i(l*d,x,S,M),!g||p>=a)continue;const L=_+p,y=_+(p+1)%h;m(L-h,L,y-h),m(y-h,L,y)}}for(const g of[!0,!1]){const _=g?f:f+h*(o.length-1);let p=0,d=0,x=0;for(let M=0;M<h;M++){const L=(_+M)*3;p+=n[L],d+=n[L+1],x+=n[L+2]}const S=n.length/3;i(p/h,d/h,x/h,t[_*3]);for(let M=0;M<a;M++){const L=_+M,y=_+(M+1)%h;g?m(S,L,y):m(S,y,L)}}}function s(o,a,c){const l=new On;l.setAttribute("position",new Vn(n,3)),l.setAttribute("color",new Vn(t,3)),l.setIndex(e),l.computeVertexNormals(),l.computeBoundingSphere();const u=new is({color:a,roughness:c,metalness:0,vertexColors:!0}),f=new An(l,u);return f.name=o,f.castShadow=!0,f.receiveShadow=!0,f}return{loft:r,mesh:s}}function ea(n,t=2){const e=[];for(let i=0;i<n.length-1;i++){const r=n[i][0],s=n[i+1][0],o=Math.max(1,Math.ceil((s-r)/t));for(let a=0;a<o;a++)e.push(Zn(r,s,a/o))}return e.push(n.at(-1)[0]),e}function I0(n,t,e,i){const r=[[-2.59,76.92,.72,.33],[-.95,79.12,.82,.16],[.79,79.94,.85,-.02],[2.51,79.34,.81,-.28]],s=[0,.09,.18,.34,.48,.63,.8,.91,.955,.98,.995,1];for(const[o,a,c,l]of r)n.loft(s,12,(u,f)=>{const h=f*2*Ei,m=Zn(70.68,a,u),g=c*i*(1.21-.36*u+.037*In(u*Ei*4))*xi(Sn(.003,1-Qn((u-.887)/.113,0,1)**2)),_=.07-.56*u-(2.49+l)*u**1.75,d=6.37+i*o*(.92+.095*u)+.63*u-.22*u*u+In(h)*g;return[e+_*i+Hn(h)*g*1.17-br(m,d),-m,d,.79+.21*xe(u/.53)]},t);n.loft(s,14,(o,a)=>{const c=a*2*Ei,l=i*(1.48-.64*o)*(.55+.45*xe(o/.26))*xi(Sn(.003,1-Qn((o-.878)/.122,0,1)**2)),u=e-i*(.18+2.28*Hn(o*1.39)+.25*o),h=6.25+i*(1.35+3.42*Hn(o*1.79))+l*In(c)*1.25,m=65.07+o*8.26;return[u+l*Hn(c)-br(m,h),-m,h,.77+.23*xe(o/.68)]},t)}function N0({profile:n,body:t,arms:e,data:i,wrist:r,wristSize:s,lower:o}){const a=Qu(),c=t.filter(([f])=>f<=(o?cs:48)),l=[...ea(c.filter(([f])=>f<=0),.56).slice(0,-1),...ea(c.filter(([f])=>f>=0),1.46)];a.loft(l,48,(f,h)=>{const[m,g,_]=n.section(-f),p=h*Ei*2,d=In(p),x=Hn(p),S=xe((f+18)/9)*xe((-f-6)/2),M=xe((f+27)/6)*xe((-f-10)/6),L=m*x*(1-.245*S*d*d*Sn(0,d)),y=S*Sn(0,d)*x*x,C=_+g*d*(1+.048*M*x*x*Sn(0,d))-3.25*y,E=1-xe((f+8.2)/2.6)*xe((2.5-f)/3)*(.12+.16*Sn(0,d))-.08*xe((f+2)/5);return[L,-f,C,E]});const u=ea(e.filter(([f])=>f<=73),2.08);u[0]=2,u.splice(-1,0,71.75,72.4,72.8);for(const f of[-1,1])a.loft(u,24,(h,m)=>{const g=(h-Bi)*Jn,_=Math.floor(g)*gi+3,p=g-Math.floor(g),d=Oe(i,_,p),x=Oe(i,_+1,p),S=Oe(i,_+2,p),M=Oe(i,_+3,p),L=m*2*Ei,y=In(L),C=Hn(L),w=h>71?xi(Sn(.04,1-((h-71)/2.08)**2)):1,E=x+M*y*w;return[d+S*C*w-br(h,E),-h,E,.86+.14*xe((h-62)/6)]},f),I0(a,f,r,s);return o?(o.build(a),a.mesh("Full dress form",11315620,.68)):a.mesh("Ivory dress form",14802132,.64)}function F0(n){const t=Qu(),e=[44,44.23,44.55,45,46.5,47,47.21,47.46,48,50,52,54,56,59,61,63,65,67,68.5,70,72,74,76,77.5,78.5,79,79.5,80.5,82,84,87,91,95,99,102,106,110,114,117,120,123,127,132,137,141,143,145,147,148,148.45];for(const i of[-1,1])t.loft(e,48,(r,s)=>{const[o,a,c]=n.section(-r),l=xe((r-65)/14),u=Ku(r),f=Zu(r),h=(o-f)/(1-In(u)),m=(2*s-1)*u,g=In(m),_=Hn(m),p=xe((r-47)/4)*xe((148-r)/3),d=r<47.46?.31-.09*In((r-44)*1.89):0,x=(.137*Hn(7*m+i*.19*Hn(s*Ei)+r*.022)+.088*In(12*m-r*.065)+.068*In(16*m+Hn(r*.16)))*p,S=Math.exp(-m*m*24),M=x*xe((1-rs(2*s-1))/.2),L=o+h*(g-1)+g*(d+M),y=c-(a+d+M)*_,C=1-xe((rs(L)-.2)/5),w=(1-.12*S-.27*C*l-.24*(r===47.46?1:0))*(.87+.13*xe((r-59)/16));return[L,-r,y,w]},i,!1);return t.mesh("Charcoal trousers",4276552,.9)}function u1(n=100,t,e,i){const r=Ju(n,t,e,i),s=new xr;return s.name="Formline dress form",s.add(N0(r)),r.lower||s.add(F0(r.profile)),{group:s,profile:r.profile}}const cc={gsm:400,widthStretch:30,lengthStretch:25,source:"https://naturesfabrics.com/products/black-heavy-organic-cotton-french-terry-fabric"},lc=n=>n.kind==="hoodie"&&n.mat===0&&n.weight===cc.gsm,f1=cc.widthStretch/cc.lengthStretch,O0={source:"https://lynka.eu/media/fitsize/en/sa_stsu797.pdf",measures:{XXS:[56.5,61,56.5],XS:[59,63,57.5],S:[61.5,68,61.5],M:[64,72,63],L:[67,74,64.5],XL:[70,76,66],XXL:[73,78,67.5],XXXL:[76,80,67.5]}},h1={source:"https://www.theiconic.co.nz/unit-central-mens-hooded-pullover-hoodie-2602555.html",wearer:{size:"L",height:185,chest:107}};function d1(n){if(!lc(n))return null;const t=O0.measures[n.size];if(!t)return null;const[e,i,r]=t,s={chest:e*2,length:i,sleeve:r};return Object.keys(s).map(o=>({field:o,reference:s[o],delta:n.dims[o]-s[o]}))}const B0=.6*(1.67+1.73)/2;function uc(n,t,e,i){const{max:r,min:s}=Math,o=[];for(let a=0;a<t.length;a+=3){const c=t[a]*3,l=t[a+1]*3,u=t[a+2]*3;if(r(n[c+1],n[l+1],n[u+1])<-45)continue;const f=e*n[c+2],h=e*n[l+2],m=e*n[u+2];if(r(f,h,m)<2)continue;const g=n[c],_=n[l],p=n[u],d=n[c+1]-i*f,x=n[l+1]-i*h,S=n[u+1]-i*m,M=_-g,L=x-d,y=p-g,C=S-d,w=M*C-L*y;Math.abs(w)<1e-6||o.push({ax:g,ay:d,az:f,dz:h-f,ez:m-f,u:M/w,v:L/w,w:y/w,h:C/w,left:s(g,_,p),right:r(g,_,p),lo:s(d,x,S),hi:r(d,x,S)})}return(a,c,l)=>{const u=c-e*l*i;let f=0;for(const h of o){if(a<h.left||a>h.right||u<h.lo||u>h.hi)continue;const m=a-h.ax,g=u-h.ay,_=m*h.h-g*h.w,p=g*h.u-m*h.v;_>=-1e-6&&p>=-1e-6&&_+p<=1.000001&&(f=r(f,h.az+_*h.dz+p*h.ez))}return f?r(0,e*l-f):0}}function z0({d:n,m:t,profile:e,xyz:i,pins:r,tri:s,xyzAt:o,paths:a,torso:c,point:l,grid:u,neckX:f,neckZ:h,chestZ:m}){const{min:g,max:_,PI:p,sin:d,cos:x}=Math,S=c[0].length,M=[],L=lt=>g(1,_(0,lt)),y=lt=>(lt=L(lt),lt*lt*(3-2*lt)),C=t.chest-e.chest,w=1-y((C-70)/20),E=y((C-24)/9)*w*y((t.hood-32)/5)*(1-y((t.hood-41)/9)),v=w*(.35+.65*y((t.chest-106)/10))*y((t.hood-27)/8)*(1-y((t.hood-44)/10)),T=lt=>y((lt-.982)/.018)*v;for(let lt=0;lt<S;lt++){const gt=T(x(lt*2*p/S));if(!gt)continue;const Ct=3*c[0][lt],z=c[1][lt],kt=c[2][lt];i[Ct+1]+=.98*gt,i[Ct+2]+=2*gt,i[3*z+2]+=1.24*gt,i[3*kt+2]+=(1.03+.36*y((124-t.chest)/8))*gt,r[z]+=(.9-r[z])*gt*.98,r[kt]+=(.84-r[kt])*gt*.98}if(E)for(let lt=3;lt<=12;lt++)for(let gt=-3;gt<=3;gt++){const Ct=c[lt][S/2+gt],z=E*y((lt-2)/4)*y((13-lt)/4)*y((4-Math.abs(gt))/3);r[Ct]+=(.55-r[Ct])*z}const F=[.46,.55,.72,1,.98,.92,.81,.96,1,.91,.8,.67,.51,.48],I=lt=>Math.exp(-lt*lt),D=2.95,O=.29,A=uc(i,s,1,D),B=uc(i,s,-1,O),U=fo(n),G=g(1.11,_(.85,1+(U.softness-1)*.62)),H=[0,0,0,0,.12,1.32,2.58,3.95,4.18,3.1,3.1,3.55,3.11,0],ft=1-y((t.hood-40)/10)*y((t.chest-e.chest-38)/26),dt=1-y((t.chest-e.chest-38)/26),k=y((t.hood*.628-.46*t.length)/13)*y((t.hem-t.chest-28)/45),W=y((33-t.hood)/11),ct=dt*y((C-13)/10)*(1-y((e.chest-109)/18)),j=dt*(1-.42*y((4-C)/21))*(1-.55*W)*(1-.4*y((e.chest-119)/25)),Z=y((t.hood-24)/10)*(1-y((t.hood-41)/9))*w,ut=_(m,e.section(-19)[1]+1),ht=(1-W)*(1-y((e.chest-114)/25));for(let lt=0;lt<S;lt++){const gt=lt*2*p/S-p,Ct=d(gt),z=x(gt),kt=c[0][(S-lt)%S],[It,Ft,Mt]=o(kt),Ut=T(-z),At=Ft-.98*Ut,N=Mt-2*Ut,b=y((.93-Math.abs(z))/.64),X=_(0,-z),V=y((z-.48)/.52),rt=y((z-.27)/.53),Y=y((.36-z)/.78),at=X**2,nt=y((.76-Math.abs(z))/.56),vt=_(4.3,5.65+(-.4+1.2*Y)*b+.08*(t.hood-38)-1.65*X**6+.23*d(3*gt)),pt=ft*G*y((z+.5)/1.09),tt=1+ft*(.054*Ct-.53*Ct*Ct),mt=t.hood*.628*V*tt*(1-.36*k),_t=5.4+.045*(t.hood-38)+W*.82+X*1.15+(ut-h+2.8)*rt,Et=2.32*(V*V),bt=d(6*gt+.5)*.22,Rt=[[0,0],[.34,vt*.58],[.74,vt*.88],[1.42,vt],[2.36,vt-.28],[_t*.57,vt*.78+bt-.12*mt],[_t*.79,vt*.59+bt-.24*mt],[_t*.94,vt*.33-.43*mt+bt],[_t-.38*Et,vt*.07-.74*mt],[_t-.35-Et,-.55-mt],[_t-1.65-Et,-.74-mt],[_t-2.58-.61*Et,-.4-mt*.56],[g(_t-3.1,_t*.68),.84-.19*mt],[g(_t-3.45,1.46+1.23*X),.82]];M.push(Rt.map(([Pt,P],K)=>{if(K===0)return kt;const Q=(1.1+(.6+1.3*Y)*b)*y((K-3)/5)*y((14-K)/2),xt=y((K-1)/3)*y((14-K)/3)*pt*(.65+(1.23*V+1.18*b)*y((8-K)/3)),yt=ft*V*g(.97,G)*H[K],wt=y((-P-8)/11),Wt=ft*V*G*y((K-3)/3)*y((13-K)/4)*(1-.77*wt),ue=9*gt-.126*P-.36,Vt=1.01*x(ue)+.38*x(14*gt+.071*P-.82),ae=.126*rt*y((K-3)/3)+.19*V*y((K-6)/3),ie=y((K-1)/7)*y((14-K)/5),qt=at*(Ct+.18-.32*ie),oe=at*Math.exp(-2.8*Math.abs(qt)),ge=y(K/2.6)*y((14-K)/2.2),Te=ht*y((11-K)/3),sn=X**6*Te*y((K-2)/2),Re=sn*I(11.2*qt),Ne=sn*I(7*(qt+.15)),Be=Te*at*y(K/3)*y((9-K)/3),ze=I((K-3.5)/2.52)*(1.35*I((Ct+.38)/.36)+1.81*I((Ct-.52)/.41)),$e=I((K-5.8+.93*Ct)/1),je=I((Math.abs(Ct)-.259)/.14)*I((K-7)/1.15),un=Pt+Te*ge*(2.35*oe+1.1*X**5)*y((10-K)/6)+.37*Ne-.37*Re+Be*(.54*ze-.31*$e-.18*je),Ke=It+Ct*un*(1-ft*ae*y((13-K)/2)),fn=4*_(0,U.skin)*X*y((K-9)/3),R=y((14-K)/3)*(1-y(X/.55)+y((X-.88)/.09)),$=ht*_(R,y((11-K)/3)),it=.42*g(1,e.chest/90)*ht*ht*y((X-.46)/.21)*y((.88-X)/.13)*y((K-9)/2)*y((13-K)/2),st=$*((P+Q+.45*y((K-1)/2))*(.47*oe+.21*nt)+.1*oe*Pt+.66*ge*y((.2-Math.abs(z))/.21)),q=At+P+Q+fn+.45*y((K-1)/2)-.2*d(K*.45)*V-xt+.86*W*X*y((K-3)/4)*y((14-K)/2)-st+it+.28*Ne-.27*Re+Be*(ze-.23*$e),Tt=N-z*un+yt+Wt*Vt,Dt=dt*y((X-.84)/.12)*X**2*ht*y((K-2)/5)*y((13-K)/3)*.84,Ot=Dt?Dt*(1-.26*y((123-t.chest)/8))*g(1,_(0,A(Ke,q,Tt)-.17))*(1+.07*ct*I((K-9.1)/1.74)):0,Nt=j*y((z-.61)/.34)*y((6-q)/10),Gt=I((K-6.7+2.1*Ct)/1.07)*I((Ct-.3)/.42)+.87*I((K-7.1-3.1*Ct)/1.2)*I((Ct+.46)/.35),Xt=.39-.53*ct*y((z-.91)/.08)*I((K-10)/1.6)+.69*y((K-10)/2)+.48*y((19-t.chest+e.chest)/13)+.41*y((10-K)/3)+.59*Gt,Bt=Nt?Nt*(.66+.29*y((z-.876)/.106))*ft*(1-.51*y((t.hood-39)/12))*_(0,B(Ke,q,Tt)-Xt):0,Kt=F[K]*(1-.48*Re-.22*Be*je+.08*Gt),fe=.63*y((e.chest-100)/7)*X*y((K-9)/2)*y((13-K)/2),ce=Ke,Ce=q+fe-D*Ot-O*Bt,ee=Tt-Ot+Bt,Ht=(y((z-.579)/.17)+.12*I((z-.606)/.028))*y((1.03-z)/.135)*Z,hn=.56+.32*y((t.shoulder-64)/14)+.28*I((K-11.5)/1.13)+.69*y((128-t.chest)/24),Qt=Ht&&K>8&&K<13?Ht*y((K-8)/2)*y((13-K)/2)*g(1.77+.6*I((z-.605)/.061),_(0,B(ce,Ce,ee)-hn)):0,ke=y((X-.6)/.23)*y((1-X)/.1)*Z*ht,dn=ke*y((K-4)/5)*y((13-K)/3),Ae=E*y((z-.82)/.12)*I((K-9.92)/1.82),Bn=ce+Math.sign(Ct)*dn*1.14,he=Ce+dn*.21,Ze=ee+dn*.19,wn=ke&&K>6&&K<12?ke*(1-.39*y(K-10))*y((K-6)/2)*y((12-K)/2)*_(0,A(Bn,he,Ze)-.27):0;return l(Bn,he-O*Qt-D*wn,Ze+Qt-wn,K===1||K>=12?.91:K<4?.54:.27-.26*Ae,2,Kt)}))}M.push(M[0]),u(M,2,()=>"hood"),a.push({ids:M.slice(0,-1).map(lt=>lt[3]),type:"edge",closed:!0},{ids:M[S/2],type:"edge",closed:!0}),a.push({ids:M.slice(0,-1).map(lt=>lt[10]),type:"edge",closed:!0});for(const lt of[S/2-2,S/2+2])a.push({ids:M[lt].slice(10),type:"edge",closed:!1});return M}const{PI:Kn,cos:bn,sin:re,abs:Je,max:Zt,min:we,hypot:Vl,pow:qr}=Math,lr=Kn*2,_e=(n,t,e)=>n+(t-n)*e,zi=n=>we(1,Zt(n,0)),zt=n=>(n=zi(n),n*n*(3-2*n)),ur=(n,t)=>Array.from({length:n},(e,i)=>t(i)),Ws=48,fr=32,He=n=>(1-n*n)*Math.exp(-.5*n*n),tf=n=>n.kind==="hoodie"&&n.mat===0?zt(((n.weight||360)-280)/115):0,Gl=[[2.69,-.31],[1.96,-2.02],[2.26,.76],[1.43,0],[1.1,0],[.84,0],[.65,0]];function k0(n,t){const e=n.dims,i=n.kind==="tee",r=i||n.kind==="sweater",s=i?2:e.band,o=[],a=[],c=[],l=[],u=[],f=[],h=[],m=[],g=[];function _(V,rt,Y,at,nt,vt=1,pt=0){const tt=a.length;return o.push(V,rt,Y),a.push(at),c.push(nt),h.push(vt),m.push(pt),tt}const p=V=>o.slice(V*3,V*3+3),d=(V,rt,Y)=>{var nt,vt,pt;const at=V[0].length;for(let tt=0;tt<V.length;tt++)for(let mt=0;mt<at;mt++){const _t=V[tt][mt],St=(mt+1)%at,Et=(mt+2)%at;if(_t<0)continue;const bt=V[tt][St],Rt=(nt=V[tt+1])==null?void 0:nt[mt],Pt=(vt=V[tt+1])==null?void 0:vt[St];if(bt>=0&&!(rt===2?tt===V.length-1:tt===0&&rt)&&l.push([_t,bt,"stretch"]),Rt>=0&&l.push([_t,Rt,"stretch"]),bt>=0&&Rt>=0&&Pt>=0){l.push([_t,Pt,"shear"],[bt,Rt,"shear"]),rt===-1?u.push(_t,bt,Rt,bt,Pt,Rt):!rt&&tt===Z-1&&mt%24>=8&&mt%24<12?u.push(_t,Rt,Pt,_t,Pt,bt):u.push(_t,Rt,bt,bt,Rt,Pt);const P=Y(tt,mt);f.push(P,P)}bt>=0&&V[tt][Et]>=0&&l.push([_t,V[tt][Et],"bend"]),Rt>=0&&((pt=V[tt+2])==null?void 0:pt[mt])>=0&&l.push([_t,V[tt+2][mt],"bend"])}};function x(V,rt,Y,at,nt=!1){if(at)for(let vt=0;vt<V[0].length;vt++){const pt=nt?at*bn((vt-5)*lr/fr)**4:at;let tt=3*V[rt][vt],mt=3*V[rt+1][vt],_t=o[tt],St=o[tt+2];for(let Et=rt+2;Et<=Y;Et++){const bt=3*V[Et][vt],Rt=zi((o[tt+1]-o[mt+1])/Zt(.01,o[tt+1]-o[bt+1])),Pt=o[mt],P=o[mt+2];o[mt]=_e(Pt,_e(_t,o[bt],Rt),pt),nt||(o[mt+2]=_e(P,_e(St,o[bt+2],Rt),pt)),tt=mt,mt=bt,_t=Pt,St=P}}}const S=e.chest-t.chest,M=zi((S+4)/31),L=i?we(e.chest,e.hem)-t.chest:S,y=M*(1-zt((L-(i?35:28))/22)),C=fo(n),w=C.softness,E=tf(n),v=zt((L+3)/23)*zt((e.length-s-42)/18)*(1-zt((Je(e.chest-e.hem)-15)/57)),T=E*v,F=T*zt((e.hem-t.chest)/19),I=w*v,D=i?0:w*(.33+.67*v)*zt((e.length-e.band-32)/27),O=Zt(13.9,e.chest*.133,t.section(-19)[1]+1.68),A=Zt(t.shoulder+2.6,we(e.shoulder*.5,t.shoulder+10)),B=Zt(0,e.shoulder*.5-A),U=3.9+Zt(-1.5,(e.shoulder*.5-t.shoulder-4)*.38)+.22*B,G=Zt(U+8,24.4,we(e.length*.43,24+(e.chest-120)*.106,i?U+e.sleeve*.82:1/0)),H=Zt(t.arm(.17,1)[3]+.7,we(O*.72,14.2)),J=t.arm(zi((G-5)/57),1),ft=J[0]-J[3]-.88,dt=V=>{const rt=t.arm(zi((-V-5)/57),1);return rt[0]-rt[3]-.95-1.6*zt((-V-25)/12)},k=i?e.band:2.45,W=r?Zt(7.2,.5*e.neck)+k*.72:Zt(8.75,t.section(0)[0]+1.25),ct=r?Zt(8,.43*e.neck)+k*.57:Zt(8.4,t.section(0)[1]+1.1);function j(V){const[rt,Y,at]=t.section(V[1]-.38),nt=Vl(V[0]/(rt+.61),(V[2]-at)/(Y+.61));return nt<1&&(V[0]/=nt,V[2]=at+(V[2]-at)/nt),V}const Z=4,ut=10,ht=26,lt=29;function gt(V,rt){const Y=bn(V),at=re(V),nt=_e(ft,A,(Y+1)*.5)-at*at*2.35;return[rt*nt,_e(-G,-U,(Y+1)*.5),-H*at+.15]}const Ct=i?zt((S-7)/5):0,z=zt((S+7)/13)*(1-zt((S-25)/23)),kt=i?_e(.68,.16,Ct):.77,It=i?_e(1.39,1.06,Ct):2.25,Ft=9*2.54,Ut=zt((e.length-s-G-14)/21)*z*(i?.62:r?1.68:2.05+1.36*zt(S/Ft)+T*B0),At=ur(lt+1,V=>ur(Ws,rt=>{const Y=lr*rt/Ws,at=re(Y),nt=bn(Y),vt=rt<=24?rt-12:36-rt,pt=Je(vt),tt=rt<=24?1:-1;if(V>Z&&V<ut&&pt<5)return-1;const mt=r?.37-5.95*Zt(0,nt)**1.5-1.7*we(0,nt)**2:1.15-Zt(0,nt)*6.1+we(nt,0)*.22,_t=[at*W,mt,nt*ct-.15];r&&j(_t);let St,Et=.01,bt=1,Rt=0;function Pt(P){const K=(P-Z)/(ut-Z);if(pt<=5){const Wt=pt===5?Math.sign(vt)*(5+P-Z):P===Z?vt:vt>=0?16-vt:-16-vt;return gt(Wt*lr/fr,tt)}const[Q,et,xt]=gt(Math.sign(vt)*(5+P-Z)*lr/fr,tt),yt=(12-pt)/7,wt=O*(.84+.16*zt(K))+.4;return[Q*re(yt*1.11)/re(1.11),_e(_e(-10.4,-G,K),et,yt*yt),_e(nt>0?wt:-wt+.9,xt,yt*yt)]}if(V<=Z){const P=V/Z,K=Pt(Z);if(St=_t.map((Q,et)=>_e(Q,K[et],P)),St[1]+=re(P*Kn)*(r?.79+.23*Je(at):1.25+Je(at)*.6),St[2]+=re(P*Kn)*nt*2,V>0){const Q=et=>{const xt=Je(et[0])/t.shoulder;return .89-1.8*Zt(0,xt-.48)-.087*et[2]**2-12*Zt(0,xt-1.09)};St[1]=Zt(St[1],Q(St)),!r&&V===Z-1&&nt<0&&pt>=5&&(St[1]=Zt(St[1],Q(K)+1.56))}Et=V===0?1:V===1?.58:V===2?.24:V===3?.14:.07,bt=.76+.24*P}else if(V<=ut)St=Pt(V),Et=.035,bt=1-.21*qr(Je(at),5);else{const P=we(1,(V-ut)/(ht-ut)),K=Zt(0,(V-ht)/(lt-ht)),Q=_e(e.chest,e.hem,zt((P-.1)/.86)),et=1-.026*re(P*Kn)+.007*re(P*Kn*3),xt=.027*at+.017*re(3*Y+.58),yt=_e(zt((P-.77+K*.13)/.31),zt((P-.78+K*.105+xt)/.258),T),wt=i?et:et*(1-(.128+.025*F)*yt),Wt=Q*.182*wt,ue=Q*.133*wt,ae=(.17+.95*M)*w*(.44*re(5*Y+1.2*P)+.31*bn(7*Y-.5+2.5*P)+.14*re(9*Y+3.3*P)),ie=.38*re(Y*3+P*10+.76*re(Y*3))+.29*re(Y*2-P*14),qt=i?.18:.76,oe=(P+.61*Je(at)-.72+.024*at)*7.4,ge=y*w*at*at*(1-oe*oe)*Math.exp(-.61*oe*oe),Te=at+(.044+.14*C.skew)*re(4.4*P+nt)+.032*nt,sn=I*zt((P-.03)/.56)*(.89*He((Te-.58+.13*P)/(.203*C.spacing))+1.07*He((Te+.41+.22*P)/(.218*C.spacing))-.38*He((Te-.05)/.19)),Re=P-.84+.086*at+.113*at*at+.044*nt,Ne=D*(.65+.38*at*at)*He(Re/(.113*Zt(1,C.spacing))),Be=1-qt*zt((P-.82+K*.08)/.23),ze=1-T*(.58*at**4+.38*nt**8*zt((P-.57)/.26)),$e=(P+.94*Je(at)-.94+.067*at)/(.151*C.spacing),je=at-.048*re(4*P+.35)-.074*nt,un=T&&T*w*nt*nt*zt(P/.22)*(-.72*He($e)*zt((Je(at)-.22)/.33)+.58*He((je-.52+.23*P)/.23)*zt(P/.5)-.64*He((je+.48-.13*P)/.18)*zt(P/.49)),Ke=P-.82+.087*at+.055*at*at-.035*nt,fn=T&&T*(.46+.68*at*at)*He(Ke/.126),$=(F&&F*zt((P-.54)/.32)*(1-zt((P-.91)/.09))*(.41*re(9*Y-2.9*P+.81*bn(3*Y))+.15*re(14*Y+5.1*P))*(1-.52*at**4))+(ae*(1.05-.25*P-v*(.34-.03*P))+ie*(.24+.72*P*P-v*(.07+.17*P*P))*w+(.74+.38*v)*ge+sn*(.67+.33*nt*nt)*(1-.64*T)+Ne*(1-.74*T)+fn+un)*Be*ze,it=_e(-G,-e.length+s+Ut,P)-K*s,q=(F&&F*zt((P-.55)/.4)*(.31*re(5*Y-.39)+.67*bn(3*Y+1.8*P)-.33*at)*(1-.59*K))-.54*fn-.34*un+(.15*bn(2*Y)+.42*re(3*Y+.8)+.23*re(6*Y+P*4))*(1-.63*K)+(.51-1.02*nt*nt+.26*at)*P*(i?I:.84*D),[Tt,Dt]=t.section(it),Ot=we(Zt(Tt+.37,Wt+$),dt(it)+.13*$),Nt=Zt(0,Wt+$-Ot),Gt=[Ot*at,it+q,.32+(Zt(Dt+.37,ue+$)+Nt*(.18+.2*re(Y*2)**2))*nt],Xt=Pt(ut);St=Gt.map((Bt,Kt)=>_e(Xt[Kt],Bt,Kt===1?we(1,P*5):zt(P*4.5))),Et=.009+K*.026,bt=1-.17*qr(Je(at),4)*(1-P)+.02*bn(4*Y),V>=ht&&(bt=V===ht?i?.87:.7:i?.97:.87,Rt=i?0:1)}if(V>Z&&V<22&&z>0){const[P,K,Q]=t.section(St[1]),et=K*Math.sqrt(Zt(0,1-(St[0]/(P+.54))**2))+.56,xt=Zt(0,Math.sign(nt)*(St[2]-Q)-et),yt=zt((V-Z)/5)*zt((pt-5+Zt(0,V-ut))/2),wt=(nt>0?kt:It)*z;St[2]-=nt*yt*zt((22-V)/7)*we(wt,xt*(i?.72:.83))}return _(...St,Et,0,bt,Rt)}));x(At,ht-5,ht+1,.69*F),d(At,0,(V,rt)=>V<4?"shoulder":V<13?"chest":V>=ht&&!i?"band":V>=ht-3?"hem":"length"),g.push({ids:At[ht],type:i?"seam":"rib",closed:!0},{ids:At[lt],type:"edge",closed:!0});const N=[];for(const V of[-1,1]){const rt=ur(fr,Pt=>{const P=Pt-5;let K,Q;return P<=5?(K=Z,Q=P):P<=11?(K=Z+(P-5),Q=5):P<=21?(K=ut,Q=16-P):(K=ut-(P-21),Q=-5),At[K][V===1?12+Q:36-Q]}),Y=i?9:18,at=i?11:21,nt=[rt],vt=Zt(0,we(8,U+e.sleeve-64.7)),pt=U+e.sleeve-(i?1.11:3.2)-.62*vt,tt=Zt(i?4.45:.82,G+s+(i?6:12)-pt),mt=Zt(1,we(2.55,(pt-s-U-12)/Zt(1,G-U-tt))),_t=Zt(6.4,we(10.8,e.chest*.036+3.7)),St=E*zt((S-2)/21)*zt((e.sleeve-s-27)/21),Et=St*w*zt((pt-s-34)/15),bt=St*zt((U+e.sleeve-51)/13)*(1-zt((e.cuff-11)/6)),Rt=zt((U+e.sleeve-50)/14);for(let Pt=1;Pt<=at;Pt++){const P=we(1,Pt/Y),K=Zt(0,(Pt-Y)/(at-Y)),Q=zt((P-.76)/.24),et=Et*zt((P-.17)/.19)*(1-zt((P-.72)/.19)),xt=St*zt((P+.04)/.22)*(1-zt((P-.825)/.193)),yt=xt*zt((P-.11)/.27)*(1-zt((P-.59)/.27)),wt=xt*(.79+1.52*re(Kn*(P+.08))),Wt=bt&&bt*(1-zt((P-.85)/.15))*He((P-.8+.035*V)/.22),ue=_e(zt((Pt-Y+2.7)/4.1),zt((Pt-Y+1.79)/2.47),bt),Vt=bt*zt((P-.905)/.095)*(1-.45*K)*.22;nt.push(ur(fr,ae=>{const ie=(ae-5)*lr/fr,qt=bn(ie),oe=re(ie),ge=p(rt[ae]),Te=i?_e(ge[1],-pt+s-(1-qt)*.5*tt,P)-s*K:_e(-U,-pt+s,P)-s*K-(1-qt)*_e((G-U)/2,tt*.5,1-qr(1-P,mt)),sn=zi((-Te-5)/57),[Re,,Ne,Be]=t.arm(sn,V),ze=_e(_t,i?e.cuff/Kn+.37:e.cuff*.54+.8,zt(P*.96)),$e=zt((-Te-62)/6),je=i?Zt(Be+.71,ze):_e(Zt(Be+.85,ze),Zt(Be+.55+$e*1.1,e.cuff/Kn+.43)+.06*(e.cuff-10),zi(ue)),un=(.28+.18*P)*re((i?5:12)*P+2*ie+.45*re(2*ie))+.13*re((i?7:16)*P+3*ie),Ke=(P-.56+.059*qt+.038*oe)*8,fn=.5-.5*oe,R=i?0:.66*fn*He((Ke+.34*V)/C.spacing),$=(.59+.16*V*oe+.035*vt)*Rt*He((P-.824+.076*qt-.046*oe-.024*V)/.105),it=i?.44*v*zt((e.sleeve-13)/9)*oe*oe*He((qt-.26+.24*P+.13*V)/.43):0,st=zt((.41-oe)/1.17),q=(-Te-36.1+(4.1+1.9*V)*qt+.65*oe+1.54*V)/(4.35*C.spacing),Tt=et&&et*st*zt((qt+.93)/.61)*(.79*He(q+1.24)-.41*He(q)+(.41-.11*V)*He(q-1.56)),Dt=et&&-et*oe*oe*He((qt-.18+.37*P+.21*V)/.45)*.44,Ot=w*((i?.32-.05*v:.88)*(.32*re(3*ie+P*4)+.23*bn(5*ie-3*P)+un)+it+(R*(1-.87*St)+$)*zt((qt+1)/.68)),Nt=je+Tt+Dt+(Ot*(1-Q*(i?.55:.85))+.24*re(Kn*P))*(1-zt(K)),Gt=zt((P-.41)/.4),Xt=zt((.28-qt)/1.22)*(1-Gt),Bt=_e(Nt,we(Nt,Be+.55),Xt),Kt=Je(Re)+.55+.36*(1-Gt)-$e*1.22,fe=(P-.905+(.075+.031*V)*qt+.023*oe+.035*V)/.085,ce=bt&&bt*(1-zt((P-.91)/.09))*zt((qt+.44)/.88)*(.72+.24*w)*He(fe)*(1-.89*qt*qt),Ce=bt&&bt*zt((P-.65)/.22)*(1-zt((P-.912)/.088))*(.27*re(6*ie-3*P+.4*V)+.19*re(4*ie+8*P+.6*V)),Ht=Wt*(.53+.21*qt)*qt+yt*(.38+.14*V)*qt**4+(Ce-Vt)*qt+wt*(.5+.5*qt)**2+ce*qt,hn=Nt+.5*Xt-.38*xt+ce+Ce-Vt+yt*(.69+.33*oe),Qt=bt&&bt*zt((P-.71)/.23)*(.34*re(2*ie-.5*V)+.18*bn(3*ie+.76)+.43*oe*V-.53*V)*(1-.64*K),ke=[V*(Kt+Bt*qt+Ht-.38*xt*qt**4*(Nt-je)),Te+Qt+.32*Tt+(i?.11:.34)*re(3*ie+P*9)*(1-K),Ne-hn*oe+.16+$e*.95],dn=1-qr(1-we(1,P*2.95),1.8),Ae=ke.map((wn,Ge)=>Ge===1?_e(ge[Ge],wn,we(1,.58+dn)):_e(ge[Ge],wn,i?zt(P*1.23):dn)),Bn=dt(Ae[1])+1.28*we(1,Pt/2)+.75*(1+qt),he=zt((.22-qt)/.61)*we(1,Pt/1.4);Ae[0]=V*_e(Je(Ae[0]),Zt(Bn,Je(Ae[0])),he);const Ze=1-.17*qr(Zt(0,-qt),2)*(1-P*.5);return _(...Ae,.012+.045*Q,V,Ze*(Pt===Y?i?.9:.69:Pt>Y?i?.96:.86:1),Pt>=Y&&!i?1:0)}))}for(let Pt=1;Pt<=9;Pt++){const P=V===1?12+Pt-5:36-(Pt-5),K=[...At.slice(2,4).map(wt=>wt[P]),...nt.slice(0,5).map(wt=>wt[Pt])],Q=zt((5-Je(Pt-5))/4),et=K.map(p);for(let wt=0;wt<3;wt++){const Wt=et.map(Vt=>Vt.slice()),ue=(Vt,ae)=>Vl(Wt[Vt][0]-Wt[ae][0],Wt[Vt][1]-Wt[ae][1],Wt[Vt][2]-Wt[ae][2]);for(let Vt=1;Vt<K.length-1;Vt++){const ae=ue(Vt,Vt-1),ie=ue(Vt,Vt+1),qt=ae/Zt(.001,ae+ie),oe=Q*(Vt===2?.77:Vt<=3?.59:.31);for(let ge=0;ge<3;ge++)et[Vt][ge]=_e(Wt[Vt][ge],_e(Wt[Vt-1][ge],Wt[Vt+1][ge],qt),oe)}}const xt=zt((t.shoulder+8.6-Je(et[2][0]))/3.5);et[1][0]+=V*Q*(.19+xt*1.26),et[1][1]+=.38*Q,et[2][0]+=V*Q*xt*.75,et[2][1]-=Q*xt*.5;for(let wt=3;wt<=5;wt++)et[wt][0]+=V*Q*(wt===3?1.38:wt===4?1.16:.63);const yt=E*Q*zt((A-t.shoulder-4)/4);if(yt)for(let wt=0;wt<K.length;wt++)et[wt][0]+=Gl[wt][0]*yt*V,et[wt][1]+=Gl[wt][1]*yt;for(let wt=0;wt<K.length;wt++)for(let Wt=0;Wt<3;Wt++)o[3*K[wt]+Wt]=et[wt][Wt]}x(nt,1,Y-3,.76*St,!0),x(nt,Y-5,Y+1,.67*bt);for(let Pt=0;Pt<2;Pt++)x(nt,Y-8,Y,.76*bt,!0);d(nt,V,Pt=>Pt>=Y?"cuff":"sleeve"),N.push(nt);for(const[Pt,P]of[[0,"seam"],[Y,i?"seam":"rib"],[at,"edge"]])g.push({ids:nt[Pt],closed:!0,type:P})}const b=[];if(r){const V=ur(3,rt=>ur(Ws,Y=>{const at=1-rt/3,[nt,vt,pt]=p(At[0][Y]),tt=bn(Y*lr/Ws),mt=k*(.75-.5*Zt(0,tt)),_t=nt*(1-at*k*.72/W),St=pt*(1-at*mt/ct),Et=vt+at*k*(.14+.69*Zt(0,tt)**1.25-.15*we(0,tt));return _(...j([_t,Et,St]),.81,0,rt===0?.93:rt===1?1:.91,1)}));b.push(...V,At[0]),d(b,2,rt=>i&&rt>0?"band":"neck"),g.push({ids:b[0],type:"edge",closed:!0},{ids:At[0],type:"rib",closed:!0})}const X=r?[]:z0({d:n,m:e,profile:t,xyz:o,xyzAt:p,pins:a,tri:u,paths:g,torso:At,point:_,grid:d,neckX:W,neckZ:ct,chestZ:O});return{rest:new Float32Array(o),pins:new Float32Array(a),regions:new Int8Array(c),links:l,tri:new Uint16Array(u),fields:f,tone:h,rib:m,torso:At,sleeves:N,hood:X,paths:g,collar:b,kind:n.kind||"hoodie"}}const{sin:mi,cos:Yr,min:mr,max:Ee,abs:ts,PI:Ii}=Math,Le=(n,t,e)=>n+(t-n)*e,fc=n=>Ee(0,mr(1,n)),de=n=>(n=fc(n),n*n*(3-2*n)),$r=(n,t)=>Ee(n,t)+.35*Ee(0,1-ts(n-t)/1.4)**2,Ni=n=>(1-n*n)*Math.exp(-.5*n*n),jr=(n,t)=>Array.from({length:n},(e,i)=>t(i));function H0(n,t){const e=t!=null&&t.leg?t:U0(n.body,n.bodyWaist,n.bodyHip,"pants"),i=n.dims,r=[],s=[],o=[],a=[],c=[],l=[],u=[],f=[],h=[];function m(pt,tt,mt,_t,St,Et=1,bt=0){const Rt=s.length;return r.push(pt,-tt,mt),s.push(_t),o.push(St),f.push(Et),h.push(bt),Rt}function g(pt,tt,mt){var St,Et;const _t=pt[0].length;for(let bt=0;bt<pt.length;bt++)for(let Rt=0;Rt<_t;Rt++){const Pt=(Rt+1)%_t,P=pt[bt][Rt],K=pt[bt][Pt],Q=(St=pt[bt+1])==null?void 0:St[Rt],et=(Et=pt[bt+1])==null?void 0:Et[Pt];if((!tt||bt>0)&&a.push([P,K,"stretch"],[P,pt[bt][(Rt+2)%_t],"bend"]),Q!=null){a.push([P,Q,"stretch"],[P,et,"shear"],[K,Q,"shear"]),tt<0?c.push(P,K,Q,K,et,Q):c.push(P,Q,K,K,Q,et);const xt=mt(bt,Rt);l.push(xt,xt)}pt[bt+2]&&a.push([P,pt[bt+2][Rt],"bend"])}}const _=48,p=36,d=3,x=10,S=16,M=29,L=8.35,y=1.78*Math.tanh(Ee(0,e.waist-i.waist)/30),C=1.53*Math.tanh(Ee(0,e.hip+5-i.hip)/30),w=Ee(40,68.8+L-i.rise-.48*Ee(0,28-i.rise))-y,E=68.8+.82*Ee(0,i.rise-36.4)-C,v=mr(E-5.8,Ee(cs+1.5,w+i.band+5.6)),T=E+i.inseam,F=Ee(0,T-144),I=T-.82*F,D=1.65*Math.tanh(F/4)*(1-.75*de((i.opening-40)/20)),O=de((i.waist-e.waist+4)/12),A=[.88,.96,.83,.91,1.11,1.16,1][hu(n.mat)],B=fo(n),U=Ee(.64,mr(1.36,(1-(n.weight-300)/670)*A*(.45+.55*B.softness))),G=de((i.hip-e.hip+2)/18),H=3.65-.62*G,J=Math.tanh(F/4.5)*(1-.45*de((i.opening-35)/25)),[ft,dt]=oo(i.waist,.727),[k,W]=oo(i.hip,.763),[ct,j]=e.section(-w),[Z,ut]=e.section(-v),ht=Ee(ft,ct+.43),lt=Ee(dt,j+.42),gt=Ee(k,Z+.74),Ct=Ee(W,ut+.73),z=jr(S+1,pt=>jr(_,tt=>{const mt=tt<=_/2?1:-1,St=((tt<=_/2?tt:_-tt)-12)/12,Et=pt<=d?0:de((pt-d)/(x-d)),bt=fc((pt-x)/(S-x)),Rt=de(bt),Pt=St*Ii*(.5+.22*Rt),P=Yr(Pt),K=-mi(Pt),Q=pt<=d?w+i.band*pt/d:pt<=x?Le(w+i.band,v,(pt-d)/(x-d)):Le(v,E,bt)-(St<0?H:3.65)*Rt*St*St,et=de((Q-w-.32*i.band)/(v-w-.32*i.band)),xt=Le(ht,gt,et),yt=Le(lt,Ct,et),[wt,Wt,ue]=e.section(-Q),[Vt,ae,ie,qt]=e.leg(Q),oe=Ee(Vt+ie+.78,i.thigh*.304),ge=Ii*(.5+.22*Rt),Te=Le($r(xt,wt+.64),oe,Rt)*(P-Yr(ge))/(1-Yr(ge)),sn=Le($r(yt,Wt+.63),Ee(i.thigh*.173,qt+1),Rt),Re=ts(St),Ne=St<0,Be=de((pt-d+.5)/3)*(1-de((bt-.12)/.88)),ze=Ni((Re-.61+mt*.026+.074*Et-.025*bt)/.126),$e=O*.62*(1-Et)*de((pt-1)/3)*mi(8*Pt+.28*mt),je=Be*(.4+.77*G)*(Ne?1:.52)*ze,un=Ni((bt+.66*Re-.91+.046*mt)/.24)*mi(Ii*Re)*Et,Ke=U*($e+je+un*(Ne?.47:.37)*(.38+.62*G)),fn=Ne?St*St*(Rt*(1.5+.7*G)-.75*Et*(1-Rt)):0,R=1-(pt===d?.21:0)-.06*(1-Et)-.12*Rt*St**4;return m(mt*Ee(0,Te+Ke*P*(1-St*St)),Q+.06*Et*mi(Pt*4),Le(ue,ae,Rt)+(sn+Ke+fn)*K,pt===0?1:pt<=d?.54:pt<6?.11:.028,3,R,pt<=d?1:0)}));g(z,0,(pt,tt)=>pt<d?"band":pt<d+3?"waist":pt>S-4||tt===0||tt===_-1?"rise":"hip");const kt=(pt,tt="seam",mt=!1)=>u.push({ids:pt,type:tt,closed:mt});kt(z[0],"edge",!0),kt(z[d],"rib",!0);for(const pt of[0,24])kt(z.slice(d).map(tt=>tt[pt]));const It=z[S][24],Ft=z[S][0],Mt=[It,...jr(p-25,pt=>{const tt=(pt+1)/(p-24),mt=Le(r[It*3+2],r[Ft*3+2],tt);return m(0,E-(tt>.5?H:3.65)*(1-2*tt)**2,mt,.085,3,.74)}),Ft];for(let pt=1;pt<Mt.length;pt++)a.push([Mt[pt-1],Mt[pt],"seam"]),pt>1&&a.push([Mt[pt-2],Mt[pt],"bend"]);const[Ut]=e.leg(101),[At]=e.leg(136),N=pt=>{const[,,tt,mt]=e.leg(pt);return Ii*(3*(tt+mt)-Math.sqrt((3*tt+mt)*(tt+3*mt)))},b=i.thigh-N(74),V=Le(i.knee,i.opening,.25)-N(114),rt=.25*de((b-3)/3)+.09*de((b-6)/4),Y=.57*de((V-3.5)/4)+1.28*de((V-7.5)/5),at=pt=>-rt*de((pt-69)/10)*de((102-pt)/10)+Y*de((pt-102)/12)*de((144-pt)/13)*de((I-pt)/9),nt=[];for(const pt of[-1,1]){const tt=[...jr(25,_t=>z[S][(_+pt*_t)%_]),...Mt.slice(1,-1)],mt=[tt];for(let _t=1;_t<=M;_t++){const St=_t/M,Et=de((St-.05)/.37),bt=_t<=13?Le(i.thigh,i.knee,de(_t/13)+.107*mi(Ii*_t/13)**2):Le(i.knee,i.opening,(_t-13)/(M-13));mt.push(jr(p,et=>{const xt=(et-12)*Ii*2/p,yt=Yr(xt),wt=-mi(xt),Wt=pt*.34,ue=mr(104,Le(E,I,.55)),Vt=_t<=13?Le(E,ue,_t/13):_t<M?Le(ue,I-1.95,(_t-13)/(M-14)):I,ae=tt[et]*3,ie=de(_t/5),qt=Vt+(-r[ae+1]-E)*(1-ie)+(.11*mi(3*xt+pt)+.04*Yr(7*xt))*St-D*de((St-.8)/.2)*Ee(0,wt)**2,[oe,ge,Te,sn]=e.leg(qt),Re=fc((bt-2*Ii*(Te+sn)*.5+2)/18),Ne=$r(Te+.72,bt*.151),Be=$r(sn+.74,bt*.166),ze=Et*Re*.72,$e=Le(oe,Le(Ut,At,de((qt-92)/52)),ze),je=Le(ge,.62-.86*de((qt-93)/42),ze*(1-de((qt-136)/10))),un=$r($e,Ne+.86+.32*Et),Ke=yt+.11*mi(5*St+Wt)+pt*.055,fn=de((St-.02)/.27)*ts(wt)**20,R=Ni((Ke-.49)/.29)-.64*Ni((Ke+.48)/.32),$=(.35+.77*Re)*R*(.54+.46*ts(wt))*(1-.42*Et*(1-Re)),it=(qt-104+yt*4.6+pt*1.8)/4.85,st=(.33+.54*(1-Re))*(.56+.44*Ee(0,-wt))*Ni(it),q=Ni((St-.14-.045*yt+pt*.021)/.071)*(.34+.45*Re)*ts(wt),Tt=Ee(0,wt),Dt=Ni((I-qt-8.7+3.95*yt-pt*1.3)/3.65),Ot=J*(.73+.9*Tt)*Dt*de((St-.62)/.17),Nt=U*(.33*fn+$+q+st+Ot),Gt=Ee(.68,un+(Ne+Nt)*yt),Xt=je+at(qt)+(Be+Nt)*wt,Bt=1-(1-mr(1,_t/6))**2,Kt=(1-.2*Ee(0,-yt)**3)*(1-(_t===M-1?.14:0))*(1+.047*fn);return m(Le(r[ae],pt*Gt,Bt),qt,Le(r[ae+2],Xt,Bt),.009+.046*(1-ie),4*pt,Kt)}));const Rt=mt[_t];let Pt=0,P=0,K=0;for(let et=0;et<p;et++){const xt=Rt[et]*3,yt=Rt[(et+1)%p]*3;P+=r[xt],K+=r[xt+2],Pt+=Math.hypot(r[xt]-r[yt],r[xt+2]-r[yt+2])}const Q=de(_t/3)*de((M-_t)/3)*mr(.084,Ee(0,1-bt/Pt));for(const et of Rt){const xt=3*et;r[xt]+=Q*(P/p-r[xt]),r[xt+2]+=Q*(K/p-r[xt+2])}}g(mt,pt,_t=>_t<6?"thigh":_t===6||_t===7?"inseam":_t<17?"knee":_t<M-4?"inseam":"opening"),kt(mt[M-1],"seam",!0),kt(mt[M],"edge",!0),kt([...z.slice(d).map(_t=>_t[pt>0?12:36]),...mt.slice(1).map(_t=>_t[12])]),kt(mt.map(_t=>_t[30])),nt.push(mt)}const vt={band:z[2][0],waist:z[0][3],hip:z[10][5],rise:z[14][0],thigh:nt[1][4][3],knee:nt[1][13][3],inseam:nt[1][20][34],opening:nt[1][M][3]};return{kind:"pants",rest:new Float32Array(r),pins:new Float32Array(s),regions:new Int8Array(o),links:a,tri:new Uint16Array(c),fields:l,tone:f,rib:h,seat:z,legs:nt,paths:u,anchors:vt,sleeves:[],torso:z,hood:[]}}function p1(n,t){return n.kind==="pants"?H0(n,t):k0(n,t)}const hc=n=>+n.toFixed(3),ef=(n,t,e)=>Math.max(t,Math.min(e,n)),Fn=(n,t)=>[n[0]+t[0],n[1]+t[1]],Ss=(n,t)=>[n[0]-t[0],n[1]-t[1]],ri=(n,t)=>[n[0]*t,n[1]*t],ls=(n,t=[0,0])=>Math.hypot(...Ss(n,t)),nf=n=>ri(n,1/(ls(n)||1)),rf=(n,t,e)=>Fn(n,ri(Ss(t,n),e)),na=n=>n.map(hc).join(","),Xs=(n,t)=>Array.isArray(t)&&t.length===2&&t.every(Number.isFinite)?Fn(n,t):n,dc=n=>n.slice(1).reduce((t,e,i)=>t+ls(e,n[i]),0);function Wl(n,t,e){if(!e)return[n,t];const[i,r]=e;return Array.from({length:41},(s,o)=>{const a=o/40,c=1-a;return Fn(Fn(ri(n,c*c*c),ri(i,3*c*c*a)),Fn(ri(r,3*c*a*a),ri(t,a*a*a)))})}function V0(n,t){let e=ef(t,0,1)*dc(n);for(let i=1;i<n.length;i++){const r=n[i-1],s=n[i],o=ls(r,s);if(e<=o||i===n.length-1){const a=nf(Ss(s,r));return{p:rf(r,s,e/(o||1)),n:[a[1],-a[0]]}}e-=o}}function sf(n,t){const e=n.map((o,a)=>{const[c,l]=nf(Ss(n[(a+1)%n.length],o));return[l,-c]}),i=n.map((o,a)=>{const c=e[(a+n.length-1)%n.length],l=e[a],u=Math.max(.35,1+c[0]*l[0]+c[1]*l[1]);return Fn(o,ri(Fn(l,c),t/u))}),r=Math.abs(t)*5;let s=0;for(let o=0;o<i.length&&s<128;o++){const a=i.length,c=i[o],l=i[(o+1)%a],u=l[0]-c[0],f=l[1]-c[1];let h=0;for(let m=2;m<=Math.min(96,a-2);m++){const g=(o+m)%a,_=i[g],p=i[(g+1)%a];if(h+=ls(_,i[(g+a-1)%a]),h>r)break;const d=p[0]-_[0],x=p[1]-_[1],S=u*x-f*d;if(Math.abs(S)<1e-10)continue;const M=_[0]-c[0],L=_[1]-c[1],y=(M*x-L*d)/S,C=(M*f-L*u)/S;if(y<0||C<0||y>1||C>1)continue;const w=rf(c,l,y);g>o?i.splice(o+1,m,w):(i.splice(o+1),i.splice(0,g+1,w)),s++,o=-1;break}}return i.filter((o,a)=>ls(o,i[(a+1)%i.length])>1e-5)}function Xl(n){const{chest:t,length:e,sleeve:i,shoulder:r,neck:s,depth:o,armhole:a,hem:c}=n,l=s/2,u=t/4,f=r/2,h=c/4,m=n.allowance===!1?0:ef(+n.seam||0,0,10),g={};function _(H,J,ft,dt,k,W,ct){var kt,It,Ft;const j=((It=(kt=n.edits)==null?void 0:kt.pieces)==null?void 0:It[H])||{},Z=Xs(k,j.offset),ut=J.map((Mt,Ut)=>{var At;return Xs(Mt,(At=j.nodes)==null?void 0:At[Ut])}),ht=ut.map((Mt,Ut)=>{var V;const At=(Ut+1)%J.length,N=ut[At],b=(V=ft[Ut])==null?void 0:V.map((rt,Y)=>{var at,nt;return Xs(Xs(rt,(at=j.nodes)==null?void 0:at[Y?At:Ut]),(nt=j.handles)==null?void 0:nt[Ut+"."+Y])}),X=Wl(Mt,N,b);return{a:Mt,b:N,ctrl:b,pts:X,length:dc(X),d:"M"+na(Mt)+(b?" C"+b.map(na).join(" "):" L")+" "+na(N)}}),lt=ht.flatMap(Mt=>Mt.pts.slice(0,-1)),gt=m?sf(lt,m):lt,Ct=ht.map((Mt,Ut)=>Ut?Mt.d.slice(Mt.d.indexOf(" ")):Mt.d).join("")+"Z";for(const Mt of((Ft=n.edits)==null?void 0:Ft.notches)||[])Mt.id===H&&ht[Mt.i]&&dt.push([Mt.i,Mt.f]);const z=dt.map(([Mt,Ut])=>{const{p:At,n:N}=V0(ht[Mt].pts,Ut);return[Fn(At,ri(N,m+.12)),Ss(At,ri(N,.65))]});return g[H]={id:H,xy:Z,grain:W,center:ct,coords:ut,edges:ht,outline:lt,cut:gt,d:Ct,marks:z,seam:m},g[H]}const p=Math.max(h,u,f),d=13;function x(H){const J=H?o:2.5,ft=H?3.5:2.1,dt=n.style==="boxy"?0:1.2,k=[[-l,0],[0,J],[l,0],[f,3.5],[u,a],[h,e],[-h,e],[-u,a],[-f,3.5]],W={0:[[-l,J*.5523],[-l*.5523,J]],1:[[l*.5523,J],[l,J*.5523]],3:[[f-.7,3.5+(a-3.5)*.37],[Math.min(u,f)-ft,a-2.8]],4:[[u-dt*.55,a+(e-a)*.44],[h-dt,e-(e-a)*.29]],6:[[-h+dt,e-(e-a)*.29],[-u+dt*.55,a+(e-a)*.44]],7:[[-Math.min(u,f)+ft,a-2.8],[-f+.7,3.5+(a-3.5)*.37]]},ct=[[3,.65],[7,.35],[4,.56],[6,.44]];return H||ct.push([3,.7],[7,.3]),_(H?"front":"back",k,W,ct,[(H?-1:1)*(p+d/2),0],[[0,J+6],[0,e-6]],[0,(J+e)/2])}const S=x(!0),M=x(!1),L=Math.min(a*.51,i*.64);function y(H,J){const ft=W=>[[0,0],[J*W*.52,0],[J*W*.6,L*.89],[J*W,L]];let dt=2,k=H+1;for(let W=0;W<23;W++){const ct=(dt+k)/2,[j,Z,ut,ht]=ft(ct);dc(Wl(j,ht,[Z,ut]))>H?k=ct:dt=ct}return ft((dt+k)/2)}const[,C,w,E]=y(S.edges[3].length,-1),[,v,T,F]=y(M.edges[3].length,1),I=n.style==="long"?.49:.88,D=(F[0]-E[0])*(1-I)*.5,O=.89*(S.edges[0].length+S.edges[1].length+M.edges[0].length+M.edges[1].length),A=e+18,B=Math.max(p+d/2,(F[0]+O/2+10)/2);_("sleeve",[[0,0],F,[F[0]-D,i],[E[0]+D,i],E],{0:[v,T],4:[w,C]},[[0,.65],[0,.7],[4,.35],[2,.5]],[-B,A],[[0,3],[0,i-2]],[0,i*.55]);const U=O/2,G=5;return _("collar",[[-U,0],[U,0],[U,G],[-U,G]],{},[[0,.25],[0,.5],[0,.75],[2,.5]],[B,A+Math.min(10,i*.4)-2.5],[[-U+2,G/2],[U-2,G/2]],[0,G+6]),g}function G0(n){const t=Object.values(n).flatMap(r=>r.cut.map(s=>Fn(s,r.xy))),e=t.map(r=>r[0]),i=t.map(r=>r[1]);return[Math.min(...e),Math.min(...i),Math.max(...e),Math.max(...i)]}function of(n,t){var e;return(((e=n.edits)==null?void 0:e.lines)||[]).map(i=>{var s;const r=((s=t[i.id])==null?void 0:s.xy)||[0,0];return[Fn(i.a,r),Fn(i.b,r)]})}function W0(n,t){const e=G0(n);for(const[i,r]of of(t,n).flat())e[0]=Math.min(e[0],i),e[1]=Math.min(e[1],r),e[2]=Math.max(e[2],i),e[3]=Math.max(e[3],r);return e}function X0(n,t){var o;const[e,,,i]=W0(t,n),r=[999,"Formline - units: mm - scale 1:1",0,"SECTION",2,"HEADER",9,"$ACADVER",1,"AC1009",9,"$MEASUREMENT",70,1,0,"ENDSEC",0,"SECTION",2,"ENTITIES"];function s(a,c,l=[0,0],u=!1){r.push(0,"POLYLINE",8,a,66,1,10,0,20,0,30,0,70,+u);for(const[f,h]of c)r.push(0,"VERTEX",8,a,10,hc(10*(l[0]+f-e)),20,hc(10*(i-l[1]-h)),30,0);r.push(0,"SEQEND",8,a)}for(const a of Object.values(t)){const c=a.id.toUpperCase();s(c+"_CUT",a.cut,a.xy,!0),a.seam&&s(c+"_STITCH",a.outline,a.xy,!0),s(c+"_GRAIN",a.grain,a.xy);for(const l of a.marks)s(c+"_NOTCH",l,a.xy)}for(const a of of(n,t))s("CONSTRUCTION",a);for(const[a,c]of(((o=n.edits)==null?void 0:o.seams)||[]).entries())for(const l of c){const u=t[l.id];s("SEAM_PAIR_"+(a+1),u.edges[l.i].pts,u.xy)}return r.push(0,"ENDSEC",0,"EOF",""),r.join(`\r
`)}const{max:ql,min:q0,hypot:Y0,sqrt:$0}=Math;function hr(n,t,e,i){return Array.from({length:33},(r,s)=>{const o=s/32,a=1-o;return[0,1].map(c=>n[c]*a*a*a+3*t[c]*o*a*a+3*e[c]*a*o*o+i[c]*o*o*o)})}function Yl(n){let t=0;for(let e=1;e<n.length;e++)t+=Y0(n[e][0]-n[e-1][0],n[e][1]-n[e-1][1]);return t}function $l(n,t,e,i){for(let r=0;r<32;r++){const s=(n+t)/2;i(s)>e?t=s:n=s}return(n+t)/2}const ia=(...n)=>n.flatMap((t,e)=>e?t.slice(1):t);function j0(n,t){const e=n.hip/4,i=n.thigh/2,r=n.knee/2,s=n.opening/2,o=Math.max(n.waist,n.hip)/4,a=18-n.band,c=n.rise-n.band,l=q0(ql(3.4,e*.15),.7*(c-a)),u=1.6,f=i-u-l,h=f-e,m=f-o-.75,g=[f,a],_=[m+o,0],p=3.1,d=[m+$0(o**2-p**2),-p],x=(H,J,ft)=>ia(hr(H,[H[0],.32*a],[f,.62*a],g),hr(g,[f,a+(ft-a)*.5523],[f+J*.4477,ft],[f+J,ft])),S=$l(a+.1,c,c,H=>Yl(x(_,l,H))),M=x(_,l,S),L=x(d,l+2*u,S),y=(i-r)/2,C=(i-s)/2;function w(H,J,ft=0){const dt=S+.48*H,k=S+H,W=[J?0:i+ft,S],ct=[J?y:y+r+ft,dt],j=[J?C:C+s+ft,k];return ia(hr(W,[W[0]+.36*(ct[0]-W[0]),S+.13*H],[ct[0],dt-.11*H],ct),hr(ct,[ct[0],dt+.12*H],[j[0],k-.15*H],j))}const E=$l(n.inseam*.1,n.inseam,n.inseam,H=>Yl(w(H,!1))),v=S+.48*E,T=S+E,F=ia(hr([m,0],[m,.39*a],[h,.71*a],[h,a]),hr([h,a],[h,a+.34*(S-a)],[0,S-.28*(S-a)],[0,S]),w(E,!0)),I={};for(const H of[!0,!1]){const J=H?"pantFront":"pantBack",ft=H?-u:u,dt=w(E,!1,ft),k=H?M:L,W=[[m,0],...k,...dt.slice(1),...F.slice(1).reverse()],ct=[[m,0],k[0],g,dt[0],dt[32],dt[64],F[128],F[96],F[64],F[32]],j=[],Z=(Ct,z,kt)=>j.push([[Ct-kt*(t+.12),z],[Ct+kt*.65,z]]);Z(h,a,1),Z(y,v,1),Z(dt[32][0],v,-1),H||(Z(y,v+1.1,1),Z(dt[32][0],v+1.1,-1));const ut=i/2+ft*.5,ht=S+E*.27,lt=dt.findIndex(([,Ct])=>Ct>=ht),gt=dt[lt][0]-F[F.length-dt.length+lt][0];I[J]={id:J,coords:ct,outline:W,marks:j,labelWidth:gt,center:[ut,ht],grain:[[ut,S+1.8],[ut,T-3]],centerSeam:k,inner:dt,outer:F,guides:[[[h,a],g],[dt[32],F[96]]]}}const D=2*o,O=2*n.band,A=[[0,0],[D,0],[D,O],[0,O]];I.waistband={id:"waistband",coords:A,outline:A,marks:[[[D/2,-t],[D/2,.65]],[[D/2,O+t],[D/2,O-.65]]],grain:[[D*.05,O/2],[D*.95,O/2]],center:[D/2,O/2],guides:[[[0,O/2],[D,O/2]]]};const B=n.waist,U=ql(1,n.band-.5),G=[[0,0],[B,0],[B,U],[0,U]];return I.elastic={id:"elastic",coords:G,outline:G,marks:[],cut:[[-t,0],[B+t,0],[B+t,U],[-t,U]],grain:[[B*.06,U/2],[B*.94,U/2]],center:[B/2,U/2]},I}const Mi=(n,t,e)=>Math.max(t,Math.min(n,e)),ra=n=>n.slice(1).reduce((t,[e,i],r)=>t+Math.hypot(e-n[r][0],i-n[r][1]),0);function Mr(n,t,e,i){return Array.from({length:33},(r,s)=>{const o=s/32,a=1-o;return[0,1].map(c=>a*a*a*n[c]+3*o*a*a*t[c]+3*o*o*a*e[c]+o*o*o*i[c])})}function K0(n){const t=n.map(a=>a[0]),e=n.map(a=>a[1]),i=Math.min(...t),r=Math.min(...e),s=Math.max(...t),o=Math.max(...e);return{l:i,t:r,r:s,b:o,w:s-i,h:o-r}}function Z0(n,t,e){const i=n+t,r=p=>Mr([p,.91*e],[p*.79,e*.84],[p*.44,e*.96],[0,e]);let s=0,o=i;for(let p=0;p<25;p++){const d=(s+o)/2;ra(r(d))>i?o=d:s=d}const a=(s+o)/2,c=r(a),l=[[0,e],[.5*a,0],[1.06*a,e*.11],[a,.91*e]],u=[...Mr(l[0],[-.03*a,e*.61],[-.19*a,0],l[1]).slice(0,-1),...Mr(l[1],[.72*a,0],[.9*a,.02*e],l[2]).slice(0,-1),...Mr(l[2],[a*.93,e*.46],[a*.92,e*.62],l[3]).slice(0,-1),...c.slice(0,-1)];let f=0,h=n;for(;f<c.length-2;){const p=ra([c[f],c[f+1]]);if(h<=p)break;h-=p,f++}const m=c[f],g=c[f+1],_=m.map((p,d)=>p+h*(g[d]-p)/ra([m,g]));return{id:"hood",coords:l,outline:u,grain:[[a*.5,e*.14],[a*.5,e*.78]],center:[a*.5,e*.46],notch:_}}function J0(n){const t=.57*n,e=[[n*.21,0],[n*.79,0],[n,t*.68],[n,t],[0,t],[0,t*.68]],i=[e[0],...Mr(e[1],[.82*n,.24*t],[.87*n,.52*t],e[2]),e[3],e[4],...Mr(e[5],[.13*n,.52*t],[.18*n,.24*t],e[0]).slice(0,-1)];return{id:"pocket",coords:e,outline:i,grain:[[n/2,.14*t],[n/2,.86*t]],center:[n/2,t*.53]}}function sa(n,t,e){const i=[[0,0],[t,0],[t,e],[0,e]];return{id:n,coords:i,outline:i,grain:[[t*.07,e*.5],[t*.93,e*.5]],center:[t/2,e/2],marks:[[[t/2,0],[t/2,1]],[[t/2,e],[t/2,e-1]]]}}function m1(n){if(n.kind==="pants")return["pantFront","pantBack","waistband"];const t=["front","back","sleeve"];return n.kind==="tee"?[...t,"neckband"]:n.kind==="sweater"?[...t,"neckband","band"]:[...t,"hood",...n.pocket?["pocket"]:[],"band"]}function Q0(n){return{front:$t("Front","前片"),back:$t("Back","后片"),sleeve:$t("Sleeve × 2","袖片 × 2"),hood:$t("Hood × 4","帽片 × 4"),pocket:$t("Pocket","袋鼠兜"),hem:$t("Hem rib","下摆罗纹"),cuff:$t("Cuff × 2","袖口 × 2"),band:$t("Ribbing","罗纹"),neckband:$t("Neckband","领罗纹"),pantFront:$t("Front leg × 2","前裤片 × 2"),pantBack:$t("Back leg × 2","后裤片 × 2"),waistband:$t("Waistband × 2","腰头 × 2"),elastic:$t("Waist elastic","腰松紧带")}[n]||""}const jl={front:"length",back:"shoulder",sleeve:"sleeve",hood:"hood",pocket:"pocket",hem:"band",cuff:"cuff",band:"band",neckband:"neck",pantFront:"hip",pantBack:"inseam",waistband:"band",elastic:"waist"},pc=n=>["hem","cuff","neckband","waistband","elastic"].includes(n);function Kl(n,t){for(const e of Object.values(n))e.marks??(e.marks=[]),e.seam=t,e.cut??(e.cut=t?sf(e.outline,t):e.outline),e.key=["cuff","hem"].includes(e.id)?"band":e.id==="elastic"?"waistband":e.id,e.box=K0(e.cut)}function Zl(n,t,e=11){const i=(a,c)=>a.reduce((l,u)=>l+c(u),e*(a.length-1)),r=t.map(a=>a.map(c=>{const l=c.map(u=>n[u]);return{items:l,w:Math.max(...l.map(u=>u.box.w)),h:i(l,u=>u.box.h)}})),s=Math.max(...r.map(a=>i(a,c=>c.w)));let o=0;for(const a of r){let c=(s-i(a,u=>u.w))/2;const l=Math.max(...a.map(u=>u.h));for(const u of a){let f=o+(l-u.h)/2;for(const h of u.items)h.xy=[c+(u.w-h.box.w)/2-h.box.l,f-h.box.t],f+=h.box.h+e;c+=u.w+e}o+=l+e}return{pieces:n,width:s,height:o-e}}function af(n){var Z;const t=Number(n.seam??1);if(n.kind==="pants"){const ut=j0(n.dims,t);return Kl(ut,t),Zl(ut,[[["pantFront"],["pantBack"]],[["waistband","elastic"]]])}const{length:e,chest:i,hem:r=i,shoulder:s,sleeve:o,cuff:a,hood:c,pocket:l,band:u,neck:f}=n.dims,h=n.kind==="tee",m=h||n.kind==="sweater",g=h?e:e-u,_=h?o:o-u,p={style:"boxy",length:g,chest:i,hem:r,shoulder:s,sleeve:_,neck:m?f:Mi(i*.185,18,27),depth:m?Mi(f*.43,6,11):Mi(i*.08,8,12),armhole:Math.min(g*.68,Mi(i*(h?.211:.235),h?17:21,36))},d=Xl(p).sleeve.coords,x=(2*a*(h?1:1.28)-(d[2][0]-d[3][0]))/2,S={pieces:{sleeve:{nodes:{2:[x,0],3:[-x,0]}}}},{front:M,back:L,sleeve:y,collar:C}=Xl({...p,seam:t,edits:S}),w={front:M,back:L,sleeve:y};if(m){const ut=h?u:2,ht=C.edges[0].length;w.neckband=sa("neckband",ht,2*ut);for(const lt of[.25,.75])w.neckband.marks.push([[ht*lt,-t],[ht*lt,.65]])}else{const ut=Z0(M.edges[0].length,L.edges[0].length,c),[ht,lt]=ut.notch;ut.marks=[[[ht,lt+t+.12],[ht,lt-.8]]],w.hood=ut,n.pocket&&(w.pocket=J0(l))}if(h||(w.cuff=sa("cuff",2*a,2*u),w.hem=sa("hem",r*.86,2*u)),Kl(w,t),m){const ut=[[["front"],["back"]],[["sleeve"],h?["neckband"]:["neckband","cuff"]]];return h||ut.push([["hem"]]),Zl(w,ut)}const E=w.hood,v=11,T=M.box,F=L.box,I=y.box,D=E.box,O=(Z=w.pocket)==null?void 0:Z.box,A=w.cuff.box,B=w.hem.box,U=T.w+v+F.w,G=Math.max(A.w,(O==null?void 0:O.w)??0),H=I.w+v+D.w+v+G,J=Math.max(U,H,B.w),ft=Math.max(T.h,F.h)+v,dt=Math.max(I.h,D.h,A.h+(O?v+O.h:0));function k(ut,ht,lt){ut.xy=[ht-ut.box.l,lt-ut.box.t]}k(M,(J-U)/2,0),k(L,(J-U)/2+T.w+v,0);const W=(J-H)/4;k(y,W,ft+(dt-I.h)*.5),k(E,I.w+v+W*2,ft+(dt-D.h)*.5);const ct=J-W-G/2,j=ft+(dt-A.h-(O?v+O.h:0))*.5;return O&&k(w.pocket,ct-O.w/2,j),k(w.cuff,ct-A.w/2,j+(O?v+O.h:0)),k(w.hem,(J-B.w)/2,ft+dt+v),{pieces:w,width:J,height:ft+dt+v+B.h}}function g1(n){const{pieces:t,height:e}=af(n),i={front:$t("FRONT X1","前片 X1"),back:$t("BACK X1","后片 X1"),sleeve:$t("SLEEVE X2 MIRROR","袖片 X2 镜像"),hood:$t("HOOD X4 (2 PAIRS)","帽片 X4 两对"),pocket:$t("KANGAROO POCKET X1","袋鼠兜 X1"),cuff:$t("CUFF X2 FOLD","袖口 X2 对折"),hem:$t("HEM RIB X1 FOLD","下摆罗纹 X1 对折"),neckband:$t("NECKBAND X1 FOLD","领罗纹 X1 对折"),pantFront:$t("FRONT LEG X2 MIRROR","前裤片 X2 镜像"),pantBack:$t("BACK LEG X2 MIRROR","后裤片 X2 镜像"),waistband:$t("WAISTBAND X2 FOLD","腰头 X2 对折"),elastic:$t("ELASTIC X1 VERIFY TENSION","腰松紧带 X1 复核回弹")},r=[],s=n.size||"M";function o(c,l,u,f){const h=c.replace(/[^\x20-\x7E]/g,m=>"\\U+"+m.charCodeAt(0).toString(16).toUpperCase().padStart(4,"0"));r.push(0,"TEXT",8,"DRAFT_NOTES",10,Number(l.toFixed(3)),20,Number(u.toFixed(3)),30,0,40,f,1,h)}o("FORMLINE     US "+s+"     "+$t("DRAFT / NOT FOR CUTTING","参考纸样 / 不可直接裁剪")+"     1:1 mm",0,-30,13);for(const c of Object.values(t)){const l=i[c.id],[u,f]=c.center,h=Math.min(10,(c.box.w-2*c.seam)*8/l.length,c.box.h*4);o(l,10*(u+c.xy[0])-h*.34*l.length,10*(e-f-c.xy[1])-h*.5,h)}const a=[];for(const c of Object.values(t))for(const[l,u]of c.guides||[])a.push({id:c.id,a:l,b:u});return X0({edits:{lines:a}},t).replace("Formline - units:","Formline DRAFT / NOT FOR CUTTING - size "+s+" - units:").replace(`9\r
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
EOF`)}const Tr="#ea562c",oa="#303338",ao=(n,t=500)=>t+" "+n+'px "Inter","PingFang SC","Microsoft YaHei",sans-serif';function t_(n,t,e,i,r,s,o){const a=s*(s/o<2?5:2);n.lineWidth=.68*o;const c=(l,u)=>(l%u+u)%u;for(const[l,u]of[[a,"#f0f1f2"],[a*5,"#e5e8eb"]]){n.beginPath(),n.strokeStyle=u;for(let f=c(i,l);f<t;f+=l)n.moveTo(f,0),n.lineTo(f,e);for(let f=c(r,l);f<e;f+=l)n.moveTo(0,f),n.lineTo(t,f);n.stroke()}}function e_(n,t,e){const{length:i,chest:r,hem:s=r,shoulder:o,sleeve:a,cuff:c,hood:l,pocket:u,band:f,neck:h,waist:m,rise:g,inseam:_}=t.dims,p=$t("Panel","净片"),d=t.kind==="tee";if(t.kind==="pants"){const x=(M,L,y)=>["level",e.coords[M][0],e.coords[L][0],y,[M,L],e.coords[M][1]],S=e.id==="pantFront";switch(n){case"hip":return x(9,2,$t("¼ hip","¼ 臀围"));case"thigh":return x(8,3,S?$t("Front thigh","前片横裆"):$t("Back thigh","后片横裆"));case"knee":return x(7,4,S?$t("Front knee","前片膝宽"):$t("Back knee","后片膝宽"));case"opening":return x(6,5,S?$t("Front hem","前裤脚宽"):$t("Back hem","后裤脚宽"));case"rise":return["seam",0,g-f,$t("Front rise excl. band","净前浪不含腰头"),[1,2,3],e.centerSeam];case"inseam":return["seam",0,_,$t("Inseam","内长"),[3,4,5],e.inner];case"waist":return["below",0,m,$t("Relaxed","松量"),[0,1]];case"band":return["left",0,2*f,$t("2× band","双倍腰头高"),[0,3]]}return}switch(n){case"length":return["left",0,d?i:i-f,p,[0,2,5,6]];case"neck":return["above",-h/2,h/2,$t("Neck","领宽"),[0,2]];case"shoulder":return["above",-o/2,o/2,$t("Shoulder","肩宽"),[3,8]];case"chest":return["above",-r/4,r/4,$t("½ chest","半胸围"),[4,7]];case"hem":return["below",-s/4,s/4,$t("½ hem","半下摆围"),[5,6]];case"sleeve":return["left",0,d?a:a-f,p,[0,2,3]];case"hood":return["left",0,l,$t("Height","帽高"),[0,1]];case"pocket":return["below",0,u,"",[3,4]];case"cuff":return d?["below",e.coords[3][0],e.coords[2][0],$t("2× cuff","双倍口宽"),[2,3]]:["below",0,2*c,$t("2× cuff","双倍口宽"),[0,1,2,3]];case"band":return["left",0,2*f,$t("2× rib","双倍罗纹高"),[0,3]]}}function n_(n,t,e,i,r){const[s,o,a,c]=r,l=t.box;if(s==="seam"){const M=r[5];n.save(),n.lineWidth=2.8*i,n.strokeStyle=Tr,n.beginPath(),M.forEach(([C,w],E)=>E?n.lineTo(C*e,w*e):n.moveTo(C*e,w*e)),n.stroke();const L=(M.at(-1)[1]+M[0][1])*.5;n.translate(l.r*e+11*i,Math.max(80*i,L*e)),n.rotate(-Math.PI/2),n.font=ao(11*i,600),n.textAlign="center",n.textBaseline="middle",n.fillStyle=Tr,n.strokeStyle="#fff",n.lineWidth=3*i;const y=c+" "+Oc(a-o)+" "+Bc();n.strokeText(y,0,0),n.fillText(y,0,0),n.restore();return}const u=s!=="left",f=s==="below"?1:-1,h=u?(o+a)*e/2:l.l*e-12*i,m=s==="level"?r[5]*e:u?(s==="above"?l.t:l.b)*e+f*12*i:(o+a)*e/2,g=(a-o)*e/2;n.save(),n.translate(h,m),u||n.rotate(-Math.PI/2),n.strokeStyle=n.fillStyle=Tr,n.lineWidth=.95*i,n.font=ao(12*i,600),n.textAlign="center",n.textBaseline="middle";const _=(c?c+" ":"")+Oc(a-o)+" "+Bc(),p=n.measureText(_).width/2+4*i,d=p<g-6*i;n.beginPath();for(const M of[-1,1])n.moveTo(M*g,-f*8*i),n.lineTo(M*g,f*3*i),g>5*i&&(n.moveTo(M*(g-4*i),-2*i),n.lineTo(M*g,0),n.lineTo(M*(g-4*i),2*i)),n.moveTo(M*g,0),n.lineTo(M*(d?p:0),0);n.stroke();let x=0,S=d?0:f*8*i;!d&&!u&&pc(t.id)&&(n.rotate(Math.PI/2),x=(l.l+l.r)*.5*e-h,S=l.t*e-m-10*i),n.strokeStyle="#fff",n.lineWidth=3*i,n.strokeText(_,x,S),n.fillText(_,x,S),n.restore()}function i_(n,t,e,i,r,s){var S;n.save(),n.translate(t.xy[0]*e,t.xy[1]*e),n.lineJoin="round",n.lineCap="round";const o=(M,L=!1)=>{n.beginPath(),M.forEach(([y,C],w)=>w?n.lineTo(y*e,C*e):n.moveTo(y*e,C*e)),L&&n.closePath()},a=r?Tr:oa;if(n.strokeStyle=a,n.fillStyle=r?"#fff2e9":"#fff",n.lineWidth=(r?1.75:1.1)*i,o(t.cut,!0),n.fill(),n.stroke(),t.seam&&(n.lineWidth=.82*i,n.setLineDash([3*i,2.7*i]),o(t.outline,!0),n.stroke(),n.setLineDash([])),(S=t.guides)!=null&&S.length){n.save(),n.globalAlpha=.5,n.strokeStyle=a,n.setLineDash([4*i,4*i]);for(const M of t.guides)o(M),n.stroke();n.restore()}n.lineWidth=1.22*i;for(const M of t.marks)o(M),n.stroke();const[c,l]=t.center.map(M=>M*e),u=Q0(t.id),f=!pc(t.id),[h,m]=t.grain.map(M=>M.map(L=>L*e)),g=Math.min(13.5*i,Math.max(9.5*i,(t.box.h-2*t.seam)*e*.65));n.font=ao(g,550);const _=t.labelWidth??t.box.w-2*t.seam,p=g*Math.min(1,_*e*.85/n.measureText(u).width);n.font=ao(p,550),n.textAlign="center",n.textBaseline="middle",n.fillStyle=oa;const d=f?p*.5+7*i:n.measureText(u).width/2+7*i;if((f?Math.min(l-h[1],m[1]-l):Math.min(c-h[0],m[0]-c))>d+7*i){n.lineWidth=.9*i,n.strokeStyle=oa,n.beginPath();for(const[M,[L,y]]of[h,m].entries()){const C=M?-1:1;n.moveTo(f?c:c-C*d,f?l-C*d:l),n.lineTo(L,y);for(const w of[-1,1])n.moveTo(L,y),n.lineTo(L+(f?w*2:C*4)*i,y+(f?C*4:w*2)*i)}n.stroke()}if(pc(t.id)&&(n.lineWidth=3*i,n.strokeStyle=r?"#fff2e9":"#fff",n.strokeText(u,c,l)),n.fillText(u,c,l),r){n.lineWidth=1.45*i,n.fillStyle="#fff",n.strokeStyle=Tr;for(const[M,[L,y]]of t.coords.entries())n.fillStyle=s!=null&&s[4].includes(M)?Tr:"#fff",n.beginPath(),n.arc(L*e,y*e,2.55*i,0,Math.PI*2),n.fill(),n.stroke();s&&n_(n,t,e,i,s)}n.restore()}function r_(n,t,e){let i=!1;for(let r=0,s=n.length-1;r<n.length;s=r++){const o=n[r],a=n[s];o[1]>e!=a[1]>e&&t<(a[0]-o[0])*(e-o[1])/(a[1]-o[1])+o[0]&&(i=!i)}return i}function _1(n,t,e="none",i=1,r=!0,s=!0,o={},a){const c=n.getContext("2d"),l=n.width,u=n.height;if(!l||!u||!c)return null;const{pieces:f,width:h,height:m}=af(t),g=Math.min(l/450,u/510),_=30*g;i=Mi(Number(i)||1,.25,10);const p=Math.min((l-2*_)/h,(u-2*_)/m)*i,d=Math.max(l*.2,(p*h+2*_-l)/2),x=Math.max(u*.2,(p*m+2*_-u)/2),S={x:Mi(o.x||0,-d,d),y:Mi(o.y||0,-x,x)},M=(l-h*p)/2+S.x,L=(u-m*p)/2+S.y;c.save(),c.setTransform(1,0,0,1,0,0),c.fillStyle="#fff",c.fillRect(0,0,l,u),s&&t_(c,l,u,M,L,p,g),c.translate(M,L);const y=Object.values(f),C=["front","back"].includes(e)?e:"front",w=e==="pantBack"?"pantBack":"pantFront",E=t.kind==="pants"?{waist:"elastic",hip:w,thigh:w,knee:w,opening:w,rise:"pantFront",inseam:w,band:"waistband"}:{length:C,shoulder:C,chest:C,hem:C,sleeve:"sleeve",hood:"hood",neck:C,pocket:"pocket",cuff:t.kind==="tee"?"sleeve":"cuff",band:t.kind==="tee"?"neckband":"hem"},v=f[E[a]];for(const D of y){const O=e===D.key||D===v,A=v?D===v?a:null:jl[D.id],B=r&&O&&A?e_(A,t,D):null;i_(c,D,p,g*Mi(i,.55,1.22),O,B)}c.restore();const T=(D,O)=>y.find(A=>r_(A.cut,(D-M)/p-A.xy[0],(O-L)/p-A.xy[1]));function F(D,O,A=T(D,O)){if(!A)return;const B=(D-M)/p-A.xy[0],U=(O-L)/p-A.xy[1];if(A===f.pantFront||A===f.pantBack){const[,,,G,H,J]=A.coords;if(U>J[1]-7)return"opening";if(Math.abs(U-H[1])<6)return"knee";if(Math.abs(U-G[1])<3)return"thigh";if(Math.abs(U-A.coords[2][1])<3)return"hip";if(U<G[1]&&B>A.coords[2][0]-5&&A===f.pantFront)return"rise";if(U>G[1]+5&&B>A.center[0])return"inseam";if(U<5)return"waist"}if(A===f.neckband&&t.kind==="tee")return"band";if(A===f.sleeve&&t.kind==="tee"&&U>=t.dims.sleeve-4)return"cuff";if(A===f.front||A===f.back){const G=Math.abs(B);if(t.dims.neck&&G<t.dims.neck/2+1&&U<A.coords[1][1]+4)return"neck";const[H,J,ft]=A.coords.slice(3,6);if(U<=H[1]+6&&G>=H[0]*.45)return"shoulder";if(U>=ft[1]-Math.min(6,(ft[1]-J[1])*.45))return"hem";if(Math.abs(U-J[1])<=6&&G>=J[0]*.5)return"chest"}return jl[A.id]}function I(D,O){const A=T(D,O);if(!A)return;const B=F(D,O,A),U=!["length","sleeve","hood","band","rise","inseam"].includes(B),G=(D-M)/p-A.xy[0]<A.center[0]-.01,H=(O-L)/p-A.xy[1]<A.center[1]-.01;return{piece:A.key,field:B,scale:p,dx:U?G?-1:1:0,dy:U?0:H&&["band","hood"].includes(B)?-1:1}}return{shift:S,pick:(D,O)=>{var A;return(A=T(D,O))==null?void 0:A.key},field:F,resizePoint:I}}const{PI:Jl,sin:s_,cos:o_,sqrt:co,min:Dc,max:kn,abs:Ur}=Math,Ye=(n,t,e)=>n+e*(t-n),Lc=n=>Dc(1,kn(0,n)),ye=n=>(n=Lc(n),n*n*(3-2*n)),aa=(n,t)=>{const e=t-n;return n+.5*(e+co(e*e+.64))},ca=new Map;function cf(n){return ca.has(n)||ca.set(n,Array.from({length:n},(t,e)=>[o_(2*Jl*e/n),s_(2*Jl*e/n)])),ca.get(n)}function lo(n,t,e){const i=t.length,r=cf(i);for(let s=0;s<3;s++){let o=0,a=0,c=0;for(let l=0;l<i;l++){const u=n[t[l]*3+s];o+=u,a+=r[l][0]*u,c+=r[l][1]*u}for(let l=0;l<i;l++){const u=t[l]*3+s;n[u]=Ye(n[u],(o+2*(a*r[l][0]+c*r[l][1]))/i,e)}}}function uo(n,t,e,i){for(let r=0;r<i;r++)for(let s=0;s<t[0].length;s++){let o=t[e][s]*3,a=n[o],c=n[o+1],l=n[o+2];for(let u=e+1;u<t.length-1;u++){const f=t[u][s]*3,h=t[u+1][s]*3;if(f<0||h<0)continue;const m=Lc((c-n[f+1])/kn(.001,c-n[h+1])),g=n[f],_=n[f+2];n[f]=Ye(g,Ye(a,n[h],m),.62),n[f+2]=Ye(_,Ye(l,n[h+2],m),.62),a=g,c=n[f+1],l=_}}}function a_(n,t,e,i){const r=i.dims,s=i.kind==="tee",o=t.torso,a=o[0].length,c=e.section(-19),l=e.section(-61),u=o.length-1;for(let f=10;f<=u;f++){const h=o[f],m=Lc((f-10)/16),g=Ye(r.chest,r.hem,ye((m-.1)/.85)),_=s?0:ye((f-23)/4);f>11&&lo(n,h,.98*ye((f-11)/3));for(let p=0;p<a;p++){const d=3*h[p],x=-n[d+1],[S,M,L]=e.section(-x),[y,C]=cf(a)[p],w=ye((x-20)/41),E=ye((x-20)/9)*ye((63-x)/10),v=Ye(S,Ye(c[0],l[0],w),E*.62),T=Ye(M,Ye(c[1],l[1],w),E*.62),F=aa(S+.66,Ye(v+.55,g*.184,.52)-_*.77),I=aa(M+.66,Ye(T+.55,g*.132,.5)-_*.67),D=e.arm((x-5)/57),O=D[0]-D[3]-1.26,A=C*Dc(F,O),B=L+y*I,U=ye((f-9)/5);n[d]=Ye(n[d],A,U),n[d+2]=Ye(n[d+2],B,U)}}uo(n,o,10,3);for(const f of t.sleeves){for(let h=1;h<f.length;h++){const m=f[h],g=ye((h-1)/(s?5:6));lo(n,m,.99*g);for(const _ of m){const p=_*3,d=t.regions[_],[x,,S,M]=e.arm((-n[p+1]-5)/57,d),L=n[p]-x,y=n[p+2]-S,C=co(L*L+y*y),w=M+.78,E=aa(w,.6*C+.4*w),v=Ye(1,E/kn(.1,C),g*.9);n[p]=x+L*v,n[p+2]=S+y*v}}uo(n,f,1,4)}}function c_(n,t,e){for(let i=0;i<t.seat.length;i++){const r=t.seat[i],s=ye((t.seat.length-1-i)/5);lo(n,r,.97*s);for(const o of r){const a=o*3,[c,l,u]=e.section(n[a+1]),f=n[a]/(c+.68),h=(n[a+2]-u)/(l+.68),m=1-.28*s*kn(0,1-1/kn(.1,co(f*f+h*h)));n[a]*=m,n[a+2]=u+(n[a+2]-u)*m}}uo(n,t.seat,0,2);for(const i of t.legs){for(let r=1;r<i.length;r++){const s=i[r],o=ye(r/5);lo(n,s,.99*o);for(const a of s){const c=a*3,[l,u,f,h]=e.leg(-n[c+1]),m=n[c]<0?-1:1,g=(Ur(n[c])-l)/(f+.68),_=(n[c+2]-u)/(h+.68),p=1-.4*o*kn(0,1-1/kn(.1,co(g*g+_*_)));n[c]=m*kn(.32,l+(Ur(n[c])-l)*p),n[c+2]=u+(n[c+2]-u)*p}}uo(n,i,0,4)}}function l_(n,t,e){const i=new Float32Array(n.length),r=new Uint8Array(n.length/3),s=[];for(const[a,c,l]of t.links)l!=="stretch"||t.regions[a]===2||t.regions[c]===2||n[3*a+1]<-38&&n[3*c+1]<-38||(s.push(a*3,c*3),r[a]++,r[c]++);const o=new Float32Array(r.length);for(let a=0;a<r.length;a++){const c=3*a,l=n[c+1];if(r[a]<4||t.pins[a]>.6)continue;const u=ye((Ur(n[c])-9)/7),f=ye((-l-2)/8),h=t.kind==="hoodie"&&n[c+2]<0?ye((-l-22)/9):f;o[a]=.74*kn(u,h)*ye((l+34)/9)}for(let a=0;a<12;a++){if((a===2||a===5||a===7)&&lf(n,t.regions,e),a===8)for(let c=0;c<o.length;c++){const l=c*3;o[c]*=.66*ye((Ur(n[l])-13)/9)*ye((n[l+1]+17)/9)}i.fill(0);for(let c=0;c<s.length;c+=2){const l=s[c],u=s[c+1];for(let f=0;f<3;f++)i[l+f]+=n[u+f],i[u+f]+=n[l+f]}for(let c=0;c<r.length;c++)if(o[c])for(let l=c*3;l<c*3+3;l++)n[l]=Ye(n[l],i[l]/r[c],o[c])}}function u_(n,t){for(const e of t.sleeves)for(let i=1;i<10;i++){const r=[0,1,2,3].map(f=>3*e[f][i]),[s,o,a,c]=r,l=Math.sign(n[s]),u=ye((l*(2*n[o]-n[s]-n[a])-.4)/3.7)*ye((5-Ur(i-5))/3);n[s]+=l*.67*u,n[s+1]+=.32*u,n[o]-=l*.49*u,n[o+1]-=.32*u,n[a]+=l*.73*u,n[c]+=l*.44*u}}function lf(n,t,e,i=1){const r=new Float32Array(3);for(let s=0;s<n.length;s+=3){if(t[s/3]===2)continue;const o=t[s/3],a=n[s],c=n[s+1],l=n[s+2],u=ye((c+12)/7),f=ye((Ur(a)-15)/6)*u*i,h=.43+.26*u+.75*f,m=c-.6*u-.74*f;n[s+1]=m;const g=e.project(n,s,o,h);if(n[s+1]=c,!g||!u||c>1.5)continue;let _=(n[s]-a)**2+(n[s+2]-l)**2;const p=.125;for(let d=p;d*d<_&&d<=5;d+=p){r[0]=a,r[1]=m+d,r[2]=l,e.project(r,0,o,h);const x=(r[0]-a)**2+d*d+(r[2]-l)**2;x>=_||(_=x,n[s]=r[0],n[s+1]=c+d,n[s+2]=r[2])}}}function v1(n,t,e,i=n.rest,r){const o=r instanceof Float32Array&&r.length===i.length&&r.buffer!==n.rest.buffer&&r.buffer!==i.buffer?r:new Float32Array(i.length);if(o.set(i),e.kind==="pants"?c_(o,n,t):(a_(o,n,t,e),l_(o,n,t),u_(o,n)),lf(o,n.regions,t,.68),!n.hood.length)return o;const a=n.tri.subarray(0,n.fields.indexOf("hood")*3),c=2.5,l=uc(o,a,1,c);for(const u of n.hood.slice(0,-1)){const f=3*u[0],h=3*u[10],m=l(o[h]+o[f]-i[f],o[h+1]+o[f+1]-i[f+1],o[h+2]+o[f+2]-i[f+2]),g=ye((i[f+2]-3)/4)*ye((m-.25)/.45),_=.74+.16*ye((m-.65)/.4);for(let p=1;p<u.length;p++){const d=3*u[p];for(let x=0;x<3;x++)o[d+x]+=o[f+x]-i[f+x];if(g&&p>4){const x=l(o[d],o[d+1],o[d+2]),S=g*ye((p-4)/4)*ye((14-p)/4)*Dc(1.33,_*kn(0,x-.21));o[d+1]-=c*S,o[d+2]-=S}t.project(o,d,2,.58)}}return o}const{abs:Ir,max:Qs,min:f_}=Math,Uc=n=>{var t;return["hoodie","sweater"].includes(n.kind)&&["zip","halfZip"].includes((t=n.design)==null?void 0:t.closure)},Nr=n=>{var t;return((t=n.design)==null?void 0:t.panel)||"plain"},us=n=>Nr(n)!=="plain"||Uc(n);function h_(n,t){const e=n.userData;e.secondary??(e.secondary=new te),e.secondary.set(vf(t)),e.tailoringEnabled&&(e.tailoringEnabled.value=us(t)?1:0)}function mc(n){const t=new Se(new Float32Array(n.attributes.position.count*4),4);return n.setAttribute("tailoring",t),t}function Ic(n){var i;const e=((i=n.design)==null?void 0:i.closure)==="halfZip"?n.dims.length*.4:n.dims.length+2;return(r,s,o,a,c)=>{const l=s*4;r[l+1]=Ir(o),r[l+2]=c,r[l+3]=e-a}}const uf=(n,t,e,i,r)=>{if(Nr(n)==="stripe")return 3-Ir(e-.33*n.dims.length);if(Nr(n)==="raglan"){const s=(n.dims.neck||17)*.5;return Ir(t)-s-(i-s)*Qs(0,e/r)}return-5};function Nc(n,t){const e=n.attributes.tailoring;e.needsUpdate=!0;const i=e.array;if(n.userData.detailed=us(t),!n.userData.detailed)return null;for(let r=0;r<i.length;r+=4)i[r]=-5,i[r+1]=8,i[r+2]=-6,i[r+3]=-6;return i}function Ql(n,t,e,i){e[4*n[i]]=2;for(const r of[-1,1]){let s=0;for(let o=i+r;s<3&&o>=0&&o<n.length;o+=r){const a=n[o]*3,c=n[o-r]*3;s+=Math.hypot(t[a]-t[c],t[a+1]-t[c+1],t[a+2]-t[c+2]),e[4*n[o]]=2-s}}}function d_(n,t,e){var h;const i=Nc(n,e);if(!i)return;const r=t.rest,s=Nr(e);if(e.kind==="pants"){if(s==="contrast")for(let m=0;m<=3;m++)for(const g of t.seat[m])i[4*g]=m===3?0:2;if(s==="stripe"){for(const m of t.seat.slice(3))for(const g of[12,36])Ql(m,r,i,g);for(const m of t.legs)for(const g of m.slice(1))Ql(g,r,i,12)}return}const o=t.torso,a=-r[o[0][0]*3+1],c=-r[o.at(-1)[0]*3+1],l=e.dims.length/Qs(c,1),u=Uc(e)?Ic(e):null,f=Qs(18,-r[o[10][0]*3+1]);for(const m of o)for(let g=0;g<m.length;g++){const _=m[g];if(_<0)continue;const p=r[_*3],d=-r[_*3+1];i[4*_]=uf(e,p,d*l,Ir(r[o[10][7]*3]),f*l),u&&(g<=5||g>=43)&&u(i,_,p,d*l,d-a)}if(u&&((h=t.collar)!=null&&h.length))for(const m of t.collar)for(let g=0;g<m.length;g++){if(g>5&&g<43)continue;const _=m[g],p=-r[_*3+1];u(i,_,r[_*3],p*l,p-a+1.5)}for(const m of t.sleeves){const g=s==="raglan";for(const _ of m[0])g?i[4*_]=Qs(0,i[4*_]):s==="contrast"?i[4*_]=0:s==="stripe"&&(i[4*_]=f_(0,i[4*_]));if(g||s==="contrast")for(const _ of m.slice(1))for(const p of _)i[4*p]=3}}function tu(n,t){const e=Nc(n,t);if(!e)return;const i=n.attributes.flatPos.array,r=Ic(t),s=t.dims.length-t.dims.band-.57*t.dims.pocket;for(let o=0;o<i.length/3;o++){const a=s+i[o*3+1];Nr(t)==="stripe"&&(e[o*4]=3-Ir(a-.33*t.dims.length)),t.design.closure==="zip"&&r(e,o,i[o*3],a,a)}}function x1(n,t,e){if(!us(e))return;mc(n);const i=Nc(n,e),r=Nr(e),s=n.attributes.flatPos.array,{name:o}=t,a=t.X*2+1,c=Uc(e)?Ic(e):null,l=e.dims;for(let u=0;u<s.length/3;u++){const f=s[u*3],h=s[u*3+1];if(e.kind==="pants"){if(o.startsWith("waistband"))r==="contrast"&&(i[4*u]=2);else if(r==="stripe"){const m=(u-u%a+a-1)*3;i[4*u]=2-Math.hypot(f-s[m],h-s[m+1])}}else if(o==="front"||o==="back")i[4*u]=uf(e,f,h,l.chest*.25,24),c&&o==="front"&&c(i,u,f,h,h-s[t.X*3+1]+(e.kind==="sweater"?1.5:0));else if(o.includes("sleeve"))(r==="contrast"||r==="raglan")&&(i[4*u]=2);else if(c&&(o==="front hem"||o==="front collar")){const m=f-s[(a-1)*3]*.5,g=o==="front hem"?l.length-l.band+h:h;c(i,u,m,g,g)}else if(o==="pocket"){const m=l.length-l.band-.57*l.pocket+h;r==="stripe"&&(i[u*4]=3-Ir(m-.33*l.length)),e.design.closure==="zip"&&c(i,u,f,m,m)}}}const{ceil:p_,cos:eu,floor:m_,hypot:ff,max:ti,min:gr,PI:la,sin:dr}=Math,qe=10,Gi=.38,_r=65,nu=[22,20],pr=[[.55,-.08,.48],[.55,.08,.51],[.5,.145,1.32],[.39,.145,.85],[.35,.095,.47],[.34,.015,.13],[.23,.015,.045]],ua=[[0,.31,.48],[.06,.335,1.3],[.17,.33,.75],[.24,.31,.42],[.32,.336,.9],[1.37,.328,.62],[1.45,.326,1.33],[1.5,.275,.48],[1.5,.03,.28]];function g_(n,t,e,i,r){if(n.visible===!1)return;const s=n.geometry||n,o=s.attributes.position.array,a=s.index.array,c=gr(...t),l=ti(...t);for(let u=0;u<a.length;u+=3){const f=a[u]*3,h=a[u+1]*3,m=a[u+2]*3,g=r*o[f],_=r*o[h],p=r*o[m],d=gr(g,_,p),x=ti(g,_,p);if(d>l||x<c)continue;const S=o[f+1],M=o[h+1],L=o[m+1],y=ti(1,p_((e-ti(S,M,L))/Gi)),C=gr(_r-1,m_((e-gr(S,M,L))/Gi));if(y>C)continue;const w=_-g,E=M-S,v=p-g,T=L-S,F=w*T-E*v;if(Math.abs(F)<1e-7)continue;const I=o[h+2]-o[f+2],D=o[m+2]-o[f+2],O=gr(.85,.39*ff(1,(T*I-E*D)/F,(w*D-v*I)/F));for(let A=y;A<=C;A++){if(t[A]<d||t[A]>x)continue;const B=t[A]-g,U=e-A*Gi-S,G=(B*T-U*v)/F,H=(U*w-B*E)/F;if(G<-1e-4||H<-1e-4||G+H>1.0001)continue;const J=r*((1-G-H)*o[f+2]+G*o[h+2]+H*o[m+2]);i[A]=ti(i[A],J+O)}}}function __(n,t,e=!1){const i=new On,r=[],s=44,o=pr.length+s+ua.length,a=2*o*qe,c=new Float32Array(a*3),l=new Float32Array(a*3),u=new Se(c,3).setUsage(Ac),f=new Se(l,3);for(let D=0;D<2;D++)for(let O=0;O<o-1;O++)if(O!==pr.length-1)for(let A=0;A<qe;A++){const B=(D*o+O)*qe,U=B+A,G=B+(A+1)%qe;r.push(U,G,U+qe,U+qe,G,G+qe)}i.setAttribute("position",u),i.setAttribute("color",f),i.setIndex(new xs(r,1));const h=new An(i,new is({side:Mn,vertexColors:!0,roughness:.65}));h.name="Hood drawcords",h.castShadow=h.receiveShadow=!0,h.frustumCulled=!1;function m(D){const O=new te(7895162),A=D.clone().multiplyScalar(D.g>.45?.82:1.7);for(let B=0;B<2;B++)for(let U=0;U<o;U++){const G=U<pr.length?pr[U]:ua[U-pr.length-s],H=G?O:A;for(let J=0;J<qe;J++){const ft=G?G[2]:.95+.14*dr(J*la*4/qe-U*2.1);f.setXYZ((B*o+U)*qe+J,H.r*ft,H.g*ft,H.b*ft)}}f.needsUpdate=!0}const g=new ot,_=new ot,p=new ot,d=new ot,x=new ot,S=new ot,M=new ot,L=Array.from({length:qe},(D,O)=>eu(2*la*O/qe)),y=Array.from({length:qe},(D,O)=>dr(2*la*O/qe)),C=new Float32Array(_r),w=C.slice(),E=C.slice(),v=C.slice(),T=Array.from({length:s+1},()=>new ot);function F(D,O,A,B){x.set(1,0,0).addScaledVector(A,-A.x).normalize(),S.crossVectors(A,x);for(let U=0;U<qe;U++){const G=(D*qe+U)*3,H=L[U]*B,J=y[U]*B;c[G]=O.x+H*x.x+J*S.x,c[G+1]=O.y+H*x.y+J*S.y,c[G+2]=O.z+H*x.z+J*S.z}}function I(){const D=n[1][0].attributes.position.getX(n[1][1])>=n[0][0].attributes.position.getX(n[0][1])?1:-1;for(let O=0;O<2;O++){const[A,B]=n[O],U=O?1:-1;g.fromBufferAttribute(A.attributes.position,B),_.fromBufferAttribute(A.attributes.normal,B),_.z*D<0&&_.negate(),_.z=D*ti(.41,D*_.z),_.normalize();let G=O*o;for(const[j,Z]of pr)M.copy(g).addScaledVector(_,Z),F(G++,M,_,j);const H=e?1.78:.13;d.set(0,-1,-D*H).normalize();const J=ti(-1,gr(1,d.dot(_))),ft=Math.acos(J),dt=.71;d.addScaledVector(_,-J).normalize(),T[0].copy(g);for(let j=1;j<=5;j++){const Z=ft*(j-1)/4;T[j].copy(g).addScaledVector(_,.38+dt*dr(Z)).addScaledVector(d,dt*(1-eu(Z)))}M.copy(T[5]);const k=D*M.x,W=M.y,ct=D*M.z;for(let j=0;j<_r;j++){const Z=j*Gi/nu[O];C[j]=k+U*Z*((e?2.25:1.35)+.64*dr(Z*4.8+U*.54))+.38*dr(3.1*Z),E[j]=ct-H*j*Gi}for(const j of t)g_(j,C,W,E,D);w.set(E);for(let j=0;j<13;j++)for(let Z=1;Z<_r-1;Z++)w[Z]=ti(E[Z],.5*(w[Z-1]+w[Z+1]));v[0]=.38+8*dt*dr(ft/8);for(let j=1;j<_r;j++)v[j]=v[j-1]+ff(C[j]-C[j-1],Gi,w[j]-w[j-1]);for(let j=6,Z=1;j<=s;j++){const ut=v[0]+(nu[O]-1.5-v[0])*(j-5)/(s-5);for(;Z<_r-1&&v[Z]<ut;)Z++;const ht=(ut-v[Z-1])/(v[Z]-v[Z-1]);T[j].set(D*(C[Z-1]+ht*(C[Z]-C[Z-1])),W-Gi*(Z-1+ht),D*(w[Z-1]+ht*(w[Z]-w[Z-1])))}p.copy(T[s]);for(let j=0;j<s;j++)d.subVectors(T[j+1],T[ti(0,j-1)]).normalize(),F(G++,T[j],d,.3);d.subVectors(p,T[s-2]).normalize();for(const[j,Z]of ua)M.copy(p).addScaledVector(d,j),F(G++,M,d,Z)}u.needsUpdate=!0,i.computeVertexNormals()}return{mesh:h,update:I,style:m}}const{min:gn,max:Dn,sin:fa,cos:iu,PI:qs,floor:v_,sqrt:ha,abs:da}=Math;function x_(){const i=new Float32Array(1395),r=new Uint8Array(1395),s=new Int32Array(3*1395).fill(-1),o=v=>Math.exp(-v*v),a=[],c=[];let l=1395;function u(v,T,F){s[F]=l++,a.push(v),c.push(T)}for(let v=0;v<31;v++)for(let T=0;T<45;T++){const F=v*45+T;T+1<45&&u(F,F+1,F*3),v+1<31&&u(F,F+45,F*3+1),T+1<45&&v+1<31&&u(F+1,F+45,F*3+2)}const f=new Float32Array(l-1395),h=new Float32Array(1395*2),m=new Float32Array(1395),g=new Float32Array(l*3),_=new Float32Array(l*3),p=new Float32Array(l),d=[],x=[];for(let v=0;v<1395;v++)h[2*v]=v%45/2-11,h[2*v+1]=10+v_(v/45)/2;function S(v,T,F,I,D,O){const A=r[v],B=r[T],U=r[F];if(A+B+U===3){x.push(v,T,F);return}!A&&!B&&!U||(d.length=0,A&&d.push(v),A!==B&&d.push(s[I]),B&&d.push(T),B!==U&&d.push(s[D]),U&&d.push(F),U!==A&&d.push(s[O]),x.push(d[0],d[1],d[2]),d.length===4&&x.push(d[0],d[2],d[3]))}let M,L,y,C;function w(v,T,F=35,I=!1){if(v===M&&T===L&&F===y&&I===C)return!1;M=v,L=T,y=F,C=I,x.length=0;for(let D=0;D<1395;D++){const O=h[2*D+1],A=h[2*D],B=Dn(0,gn(1,1-(24.94-O)/T)),U=gn(1,B/.69),G=v*(.58+.42*U*(.42+.58*U)),H=gn(O-(24.94-T),24.94-O,G-da(A));_[3*D]=A*F/(2*v),_[3*D+1]=B*F*.57,p[D]=Dn(0,gn(gn(B,1-B)*F*.57,(G-da(A))*F/(2*v))),i[D]=H,r[D]=+(H>0);const J=A/G;m[D]=.33+fa(qs*B)*(.53+.096*iu(J*qs)+.1*iu(J*7));const ft=.79+.21*gn(1,Dn(0,H/.38));if(!I){g.fill(ft,3*D,3*D+3);continue}const dt=Dn(0,(G-da(A))*F/(2*v)),k=fa(qs*U),W=o((dt-.66)/.91)*k,ct=o((dt-2.1)/1.18)*k,j=o((B-.65+.047*dt-.023*J)/.084)*o((dt-2)/3.6),Z=fa(qs*B)*(.45+.21*gn(1,dt/5));m[D]=Dn(.31,.33+Z+.41*W-.21*ct+.17*j);const ut=o(dt/1.8)*(o((B-.69)/.046)+o(B/.052));g.fill(.62+.39*gn(1,Dn(0,H/.49))+.15*W-.16*ct-.18*ut,3*D,3*D+3)}for(let D=0;D<a.length;D++){const O=a[D],A=c[D],B=i[O],U=i[A];f[D]=r[O]===r[A]?.5:Dn(.003,gn(.997,B/(B-U)));for(let G=0;G<2;G++)_[(1395+D)*3+G]=_[3*O+G]*(1-f[D])+_[3*A+G]*f[D];g.fill(I?.62:.79,(1395+D)*3,(1395+D+1)*3)}for(let D=0;D+1<31;D++)for(let O=0;O+1<45;O++){const A=D*45+O,B=A+1,U=A+45;S(A,U,B,3*A+1,3*A+2,3*A),S(B,U,U+1,3*A+2,3*U,3*B+1)}return!0}function E(v,T){for(let F=0;F<1395;F++)T(v,3*F,h[F*2+1],h[F*2],m[F]);for(let F=0;F<f.length;F++){const I=3*a[F],D=3*c[F],O=3*(1395+F),A=f[F];v[O]=v[I]+A*(v[D]-v[I]),v[O+1]=v[I+1]+A*(v[D+1]-v[I+1]),v[O+2]=v[I+2]+A*(v[D+2]-v[I+2])}}return{ids:x,count:l,colors:g,render:E,resize:w,flat:_,sewing:p}}function M_(){const n=[],t=[],e=new Map;function i(s,o){const a=[];for(let c=0;c<s.length;c++){const[l,u]=s[c],[f,h]=s[(c+1)%s.length],m=o(l,u),g=o(f,h);m>=0&&a.push([l,u]),m*g<0&&a.push([l+(f-l)*m/(m-g),u+(h-u)*m/(m-g)])}return a}for(let s=0;s<3;s++){const o=7.9+.4*s;for(let a=7;a<=8;a++)for(let c=2;c<=3;c++)for(const l of[1,-1]){let u=[[2.68,o],[2.68,o+.24],[3.75-s*.33,o+.24],[4-s*.33,o]];for(const h of[m=>m-c,m=>c+1-m,(m,g)=>g-a,(m,g)=>a+1-g,(m,g)=>l*(a+c+1-g-m)])u=i(u,h);if(u.length<3)continue;const f=u.map(([h,m])=>{const g=Math.round(h*1e6)+"/"+Math.round(m*1e6);return e.has(g)||(e.set(g,n.length/2),n.push(h,m)),e.get(g)});for(let h=2;h<u.length;h++){const m=f[0],g=f[h-1],_=f[h];m!==g&&m!==_&&g!==_&&t.push(m,g,_)}}}function r(s,o){for(let a=0;a<n.length;a+=2)o(s,3*a/2,n[a+1],n[a],.11)}return{ids:t,count:n.length/2,render:r}}function S_({torso:n,tri:t}){var h,m,g;const e=new Uint8Array(n.length*48);for(let _=7;_<=25;_++)for(let p=-11;p<=11;p++){const d=n[_][(p+48)%48];d>=0&&(e[d]=1)}const i=[],r=Array.from(e,()=>[]);for(let _=0;_<t.length;_+=3){const p=t[_],d=t[_+1],x=t[_+2];if(!e[p]&&!e[d]&&!e[x])continue;const S=i.length;i.push(3*p,3*d,3*x),(h=r[p])==null||h.push(S),(m=r[d])==null||m.push(S),(g=r[x])==null||g.push(S)}const s=r.map((_,p)=>e[p]?{id:p*3,ring:_}:null).filter(Boolean),o=new Float32Array(i.length),a=new Float32Array(i.length),c=new Float32Array(e.length*3),l=new Float32Array(e.length*3),u=l.slice();function f(_,p){for(const{id:d,ring:x}of s){let S=_[d];for(const M of x)for(let L=M;L<M+3;L++)e[i[L]/3]&&(S=gn(S,_[i[L]]*1.6+.02));p[d]=S}}return function(p,d){for(let x=0;x<i.length;x+=3){const S=i[x],M=i[x+1],L=i[x+2],y=p[M]-p[S],C=p[M+1]-p[S+1],w=p[M+2]-p[S+2],E=p[L]-p[S],v=p[L+1]-p[S+1],T=p[L+2]-p[S+2],F=C*T-w*v,I=w*E-y*T,D=y*v-C*E,O=ha(F*F+I*I+D*D),A=1/Dn(1e-12,O);o[x]=F*A,o[x+1]=I*A,o[x+2]=D*A,a[x]=O/ha(Dn(1e-12,y*y+C*C+w*w,E*E+v*v+T*T,(y-E)**2+(C-v)**2+(w-T)**2))}for(const{id:x,ring:S}of s){let E=function(v,T,F){const I=1/Dn(1e-12,ha(v*v+T*T+F*F));v*=I,T*=I,F*=I;let D=1;for(let O=0;O<S.length;O++){const A=S[O];if(D=gn(D,o[A]*v+o[A+1]*T+o[A+2]*F),D<=C)return}M=v,L=T,y=F,C=D},M=0,L=0,y=0,C=-1/0,w=1/0;for(const v of S)w=gn(w,a[v]);if(E(d[x],d[x+1],d[x+2]),C<.42)for(let v=0;v<S.length;v++){const T=S[v],F=o[T],I=o[T+1],D=o[T+2];for(let O=0;O<v;O++){const A=S[O],B=o[A],U=o[A+1],G=o[A+2];E(F+B,I+U,D+G);for(let H=0;H<O;H++){const J=S[H],ft=o[J]-F,dt=o[J+1]-I,k=o[J+2]-D,W=(U-I)*k-(G-D)*dt,ct=(G-D)*ft-(B-F)*k,j=(B-F)*dt-(U-I)*ft,Z=W*F+ct*I+j*D<0?-1:1;E(W*Z,ct*Z,j*Z)}}}c[x]=M,c[x+1]=L,c[x+2]=y,l[x]=C<.015?0:gn(1,.65*w*C*Dn(.12,C))}f(l,u),f(u,l);for(const{id:x}of s){const S=l[x];c[x]*=S,c[x+1]*=S,c[x+2]*=S}return c}}const{abs:fs,min:ss,max:_i,sqrt:pa,cos:_o,sin:Wi,PI:hs,exp:y_}=Math,ne=n=>y_(-n*n),Me=n=>(n=_i(0,ss(1,n)),n*n*(3-2*n)),Yt=n=>.54*ne(n+1.24)-ne(n);function E_(n,t,e,i){const r=n==="tee",s=n==="sweater",o=t*hs/24,a=Wi(o),c=_o(o),l=Math.asin(a)*24/hs,u=fs(l),f=Yt((e-15.6+.93*u+.16*l*c-.05*(u-5)**2)/1.12)*ne((u-5.8)/2.42),h=Yt((e-19.2+.92*u-.88*a)/1.16)*ne((u-6.7)/3),{spacing:m,skew:g}=i,_=(.32+g)*Wi(.31*e+c)+.44*c,p=Yt((l-3.44-_-.103*(e-17))/(.86*m))*ne((e-20.5)/7.4)+.91*Yt((l+4.65+.17*(e-19)-.74*c)/(1.04*m))*ne((e-19.6)/6.8),d=r?.65*Yt((l+1.1-.24*(e-21))/.85)*ne((e-25)/5):Yt((e-23.7+.3*l+.053*l*l-.67*c)/(s?1.08:1.38))*ne((l-2.6)/4.8)+.87*Yt((e-23.8-.17*l-.66*c)/.96)*ne((l+5.7)/3.7),x=r?.36*Yt((l-1.03+.14*(e-18)+.3*c)/.77)*ne((e-20.3)/5.7):.4*Yt((e-21.6-.38*l+.09*l*l+g*c)/(.86*m))*ne((l+2)/3.35),S=.27*Yt((e-10.35+.6*u-.77*a)/(m*.92))*ne((u-4.7)/2.2),M=Yt((e-19.6+1.26*c+.64*a)/1.34)*ne((u-9)/3),L=i.terry&&i.terry*(.49*Yt((e-18.7+1.04*u-.047*(u-5)**2+.81*a)*1.23)*ne((u-5.6)/2.58)+.59*Yt((u-6.8+.164*(e-17)+.7*a+.4*c)/(.78*m))*ne((e-18.1)/5.5)+.42*Yt((l+2.38+.22*(e-16)-.19*c)/(.8*m))*ne((e-16)/3.65)+.58*Yt((e-23.4+.29*l+.021*l*l+.57*c)/(.91*m))*ne((l+4.65)/3.67)+.56*Yt((u-6.75-.34*(e-23)+.47*a)/.64)*ne((e-23)/2.65)+.73*Yt((e-23.8-.6*a+.37*l+.054*l*l-.27*c)/.78)*ne((l+6.8)/2.5)+.79*Yt((e-24.7+.83*a+.03*(l-5)**2-.41*c)/.69)*ne((l-6)/2.6)+.61*Yt((e-19.1-.52*l-.63*a+.53*c)/.74)*ne((l-6.65)/2.2)+.31*Yt((l-.98-.195*e-.011*(e-15)**2+.41*c)/.96)*ne((e-12.4)/4.82)+.31*Yt((e-16.2-.73*l-.018*l*l+.35*c)/.79)*ne((l+4.22)/3.2)+.45*Yt((e-24.3-.08*l+.39*c+.24*Wi(.71*l))/.72)*ne((l-3.8)/4.2));return Me((e-5)/3)*Me(((r?29:26)-e)/2.6)*((S+(.38+.078*a)*f+(.39-.098*a)*h+(r?.7:.64)*p+.62*d+x+L)*Me((12-u)/4.8)+.35*M)}function b_(n,t,e,i,r){const s=(t-5)*hs/16,o=_o(s),a=-Wi(s);if(n==="tee"){const g=Yt((e-4.65+2.64*o+.36*i+.4*a)/1.12),_=Yt((o-.41+.079*e+.13*i)/.28)*ne((e-5.3)/3.5);return(.29*g+.21*_)*a*a*Me(e/3)*Me((9-e)/2.5)}const c=r.spacing,l=Yt((e-9.85+1.84*o-.52*a+.48*i)/(1.01*c))+.69*Yt((e-11.9-.92*o+.55*a+.27*i)/(.93*c)),u=Yt((e-15.42-1.15*o+.61*a-.49*i)/(.93*c)),f=Yt((e-13.6+1.49*o-.38*i)/(.87*c))*ne((o-.16)/.8),h=Yt((o+.15-.074*e+.11*i)/.39)*ne((e-5.8)/3.5),m=r.terry&&r.terry*(.44*Yt((e-10.4+1.35*o-.25*a+.6*i)/(.76*c))*Me((a+.51)/1.39)+.46*Yt((o+.24-.046*e+.15*i)/.23)*ne((e-5.1)/3.2)*a*a+.39*Yt((e-4.6+1.1*o-.37*i+.82*a)/.73)*Me((.67-o)/1.31)+.47*Yt((o-.27+.16*i+.06*(e-6))/.19)*ne((e-5)/2.6)*a*a+.57*Yt((e-7.7+.25*i+(2.4+.92*i)*o+.8*a)/.82)*ne((o+.32)/.54)*a*a+.74*Yt((e-13.7-(1.73-.35*i)*o+.36*a+.74*i)/(.72*c))*Me((.95-o)/1.03)+.47*Yt((e-15+1.47*o+.3*a-.54*i)/.74)*Me((o+.4)/.67)*a*a+.85*Yt((e-16.8+2.08*o+.67*a-.42*i)/(.67*c))*Me((o+.7)/.97)+.61*Yt((o-.34+.11*(e-16)-.11*i)/.21)*ne((e-16.6)/1.42)*a*a+.87*Yt((o+.43-.09*(e-15)+.08*i)/.22)*ne((e-16.6)/1.8)*a*a);return Me((e-1)/3)*Me((18-e)/1.9)*((.31+.15*a)*l+.51*u+.24*f+.32*h*a*a+m)}function T_(n,t){const e=n*hs/24,i=_o(e),r=Wi(e),s=Yt((fs(r)-.57+.037*(t-7)+.05*r)/.134),o=Yt((t-13.4+3.8*fs(r)-.47*r)/1.12);return Me((t-3)/2.3)*Me((16-t)/3)*(.26*s*ne((t-6.4)/3.6)+.27*o*i*i)}function A_(n,t,e){const i=(n-12)*hs/18,r=_o(i),s=-Wi(i),o=Yt((t-3.2+1.48*r-.36*e)/1.03)*s*s,a=Yt((r-.35+.12*Wi(t*.39+e))/.26)*ne((t-15)/10)*s*s,c=Yt((t-13.75-2.06*r+.41*e)/1.18)+.6*Yt((t-11.7+.83*r-.43*s+.52*e)/1.08),l=Yt((t-25.7+1.89*r-.31*e)/1.13)+.68*Yt((t-23.4-1.54*r-.53*s)/1.34);return Me(t/2.7)*Me((29-t)/2.6)*(.36*o+.47*a+(.41-.18*s)*c+(.56+.15*s)*l)}function w_(n,t){const e=n.attributes.position.count,i=n.index.array,r=new On,s=new Map,o=[],a=[],c=[],l=new Uint8Array(e),u=(_,p,d)=>{for(let x=p;x<d;x++)for(const S of _[x])S>=0&&(l[S]=1)};if(t.kind==="pants"){u(t.seat,4,16);for(const _ of t.legs)u(_,1,29)}else{u(t.torso,6,t.kind==="tee"?29:26);for(const _ of t.sleeves)u(_,1,t.kind==="tee"?9:18)}function f(_,p){if(!l[_]&&!l[p])return-1;const d=ss(_,p)*e+_i(_,p);if(s.has(d))return s.get(d);const x=e+o.length/2;return s.set(d,x),o.push(_,p),x}for(let _=0;_<i.length;_+=3){const p=i[_],d=i[_+1],x=i[_+2],S=f(p,d),M=f(d,x),L=f(p,x);for(S<0&&M<0&&L<0?a.push(p,d,x):S<0?a.push(x,L,M,L,p,d,L,d,M):M<0?a.push(p,S,L,S,d,x,S,x,L):L<0?a.push(d,M,S,M,x,p,M,p,S):a.push(p,S,L,S,d,M,L,M,x,S,M,L);c.length<a.length/3;)c.push(_/3)}const h=e+o.length/2;r.setIndex(a),r.userData.sourceFaces=new Uint32Array(c);for(const[_,p]of Object.entries(n.attributes)){const d=new Se(new Float32Array(h*p.itemSize),p.itemSize);r.setAttribute(_,d.setUsage(Ac))}const m=new Uint32Array(o);function g(_){const p=r.attributes[_],d=p.itemSize,x=p.array,S=n.attributes[_].array;x.set(S);for(let M=0,L=S.length;M<m.length;M+=2){const y=m[M]*d,C=m[M+1]*d;for(let w=0;w<d;w++)x[L++]=.5*(S[y+w]+S[C+w])}p.needsUpdate=!0}return{g:r,edges:m,interpolate:g,size:e,count:h}}function R_(n,t){const{g:e,edges:i,interpolate:r,size:s,count:o}=w_(t,n),{kind:a}=n,c=a==="pants",l=[],u=[],f=new Float32Array(3*o),h=new Int32Array(s*4),m=new Float32Array(6*s),g=new Float32Array(o),_=new Float32Array(o),p=a==="hoodie"?new Float32Array(s):null;function d(v,T,F=0){var O,A;const I=v[0].length,D=l.length;l.push({shape:T,n:I});for(let B=F;B<v.length;B++)for(let U=0;U<I;U++){const G=v[B][U];if(G<0)continue;u[G]={u:U,v:B,panel:D};const H=(J,ft)=>h[G*4+J]=3*(ft>=0?ft:G);H(0,v[B][(U+I-1)%I]),H(1,v[B][(U+1)%I]),H(2,(O=v[B-1])==null?void 0:O[U]),H(3,(A=v[B+1])==null?void 0:A[U])}}let x;c?d(n.seat,T_):d(n.torso,(v,T)=>E_(a,v,T,x));for(const[v,T]of(c?n.legs:n.sleeves).entries()){const F=v*2-1;d(T,(I,D)=>c?A_(I,D,F):b_(a,I,D,F,x),1)}function S(v){if(!((x==null?void 0:x.spacing)===v.spacing&&(x==null?void 0:x.skew)===v.skew&&(x==null?void 0:x.terry)===v.terry)){x=v;for(let T=0;T<o;T++){const F=2*(T-s),I=u[F<0?T:i[F]],D=u[F<0?T:i[F+1]];if(!I||!D||I.panel!==D.panel)continue;const{shape:O,n:A}=l[I.panel],B=(I.u+D.u+(fs(I.u-D.u)>A/2?A:0))/2,U=(I.v+D.v)/2,G=3*T,H=.18;f[G]=(O(B+H,U)-O(B-H,U))/(2*H),f[G+1]=(O(B,U+H)-O(B,U-H))/(2*H),f[G+2]=ss(0,O(B,U)),_[T]=c&&I.panel&&U>20?Me((U-20)/3):v.terry*(I.panel?Me((U-11)/4):-Me((U-17)/6))}}}r("ribs");const M=new Float32Array(3*o);r("color"),M.set(e.attributes.color.array);const L=new Float32Array(2*s),y=new Float32Array(s);function C(v,T,F){const I=v[F]-v[T],D=v[F+1]-v[T+1],O=v[F+2]-v[T+2];return pa(I*I+D*D+O*O)}function w(v,T,F){if(F&&!e.attributes.chestPanel){const H=new Float32Array(s);for(const J of n.torso)for(let ft=0;ft<=8;ft++)J[ft]>=0&&(H[J[ft]]=1);t.setAttribute("chestPanel",new Se(H,1)),e.setAttribute("chestPanel",new Se(new Float32Array(o),1)),r("chestPanel")}if(e.attributes.tailoring&&e.userData.detailed&&r("tailoring"),T){r("flatPos"),e.attributes.sewing&&r("sewing");for(let H=0;H<L.length;H++)L[H]=C(T.rest,h[H*2],h[H*2+1])}const I=v.dims,D=fo(v);D.terry=p?tf(v):0,S(D);const O=c?I.hip-v.bodyHip:I.chest-v.body,B=(.42+.68*Me((O+4)/(c?16:25)))*D.depth,U=c?Me((I.inseam-73)/6):D.terry?.39+.94*Me((I.sleeve-43)/16)*(1-Me((I.cuff-10)/7)):0,G=D.terry?.44+.56*Me((I.hem-v.body+2)/25)*Me((I.length-I.band-41)/22):1;for(let H=0;H<o;H++){const J=_[H];g[H]=B*(1-fs(J)*(1-(J<0?G:U)))}}function E(v=!1){r("position"),r("normal");const T=t.attributes.position.array,F=e.attributes.normal.array,I=e.attributes.color.array;if(v){for(let A=0;A<o;A++){const B=A*3;I[B]=I[B+1]=I[B+2]=M[B]}e.attributes.color.needsUpdate=!0,e.boundingSphere=t.boundingSphere;return}const D=x.terry,O=t.attributes.normal.array;for(let A=0;A<L.length;A++){const B=h[A*2],U=h[A*2+1],G=C(T,B,U);if(D){const dt=3*(A>>1),k=O[dt]*(T[B]+T[U]-2*T[dt])+O[dt+1]*(T[B+1]+T[U+1]-2*T[dt+1])+O[dt+2]*(T[B+2]+T[U+2]-2*T[dt+2]),W=B===U||B===dt||U===dt?0:k/_i(1,G);A%2===0?p[A>>1]=W:p[A>>1]=D*ss(.15,_i(-.038,.62*(p[A>>1]+W)))}const H=G/_i(.001,L[A]),J=Me((H-.28)/.5)*_i(.08,ss(1.55,1+4*(1-H)));A%2===0?y[A/2]=.5*J:y[(A-1)/2]+=.5*J;const ft=2*J/_i(1,G*G);for(let dt=0;dt<3;dt++)m[A*3+dt]=(T[U+dt]-T[B+dt])*ft}for(let A=0;A<o;A++){const B=A*3,U=2*(A-s),G=U<0?A:i[U],H=U<0?A:i[U+1],J=6*G,ft=6*H,dt=.5*g[A]*f[B],k=.5*g[A]*f[B+1];let W=F[B],ct=F[B+1],j=F[B+2];const Z=dt*(m[J]+m[ft])+k*(m[J+3]+m[ft+3]),ut=dt*(m[J+1]+m[ft+1])+k*(m[J+4]+m[ft+4]),ht=dt*(m[J+2]+m[ft+2])+k*(m[J+5]+m[ft+5]),lt=W*Z+ct*ut+j*ht,gt=1/pa(1+2.6*(Z*Z+ut*ut+ht*ht));W-=(Z-W*lt)*gt,ct-=(ut-ct*lt)*gt,j-=(ht-j*lt)*gt;const Ct=1/pa(W*W+ct*ct+j*j+1e-16);F[B]=W*Ct,F[B+1]=ct*Ct,F[B+2]=j*Ct;const z=(.19+.04*D)*(y[G]+y[H])*g[A]*f[B+2]*gt,kt=D?.5*(p[G]+p[H]):0;I[B]=I[B+1]=I[B+2]=M[B]*_i(.56,1+z-kt)}e.attributes.color.needsUpdate=!0,e.boundingSphere=t.boundingSphere}return{g:e,style:w,update:E}}const C_=n=>n&&typeof n.id=="string"&&n.id.length>0&&Number.isInteger(n.width)&&n.width>0&&n.width<=96&&Number.isInteger(n.height)&&n.height>0&&n.height<=96&&n.pixels instanceof Uint8Array&&n.pixels.length===n.width*n.height*4,to=Float32Array.from({length:256},(n,t)=>{const e=t/255;return e<=.04045?e/12.92:((e+.055)/1.055)**2.4}),P_=n=>Math.round(255*(n<=.0031308?12.92*n:1.055*n**(1/2.4)-.055));function D_({pixels:n,width:t,height:e}){const i=t+2,r=e+2,s=new Uint8Array(4*i*r);for(let a=0,c=0;a<e;a++)for(let l=0;l<t;l++,c+=4){const u=4*((a+1)*i+l+1),f=n[c+3]/255;for(let h=0;h<3;h++)s[u+h]=P_(to[n[c+h]]*f);s[u+3]=n[c+3]}const o=new Yu(s,i,r);return o.colorSpace=vn,o.flipY=!1,o.magFilter=Tn,o.minFilter=ei,o.generateMipmaps=!0,o.needsUpdate=!0,o}const L_=`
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
`;function U_(n){const t={value:null},e=new be;let i,r;function s(){var c;(c=t.value)==null||c.dispose(),t.value=null,i=r=void 0}n.addEventListener("dispose",s);function o(c){var m;const l=c.artwork,u=c.kind!=="pants"&&!!C_(l);if(u!==!!t.value&&(n.needsUpdate=!0),!u)return s(),!1;(l.id!==i||l.pixels!==r||l.width+2!==t.value.image.width)&&(s(),t.value=D_(l),i=l.id,r=l.pixels);const f=Math.min(5/l.width,7/l.height),h=((m=c.design)==null?void 0:m.panel)==="stripe"?.33*c.dims.length-4.5-f*l.height/2:.32*c.dims.length;return e.set(.34*c.dims.chest/4,h,1/(f*(l.width+2)),1/(f*(l.height+2))),!0}function a(c){c.uniforms.markMap=t,c.uniforms.markPlacement={value:e},t.value&&(c.vertexShader=`attribute float chestPanel; varying float isChest;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 isChest=chestPanel;`),c.fragmentShader=`uniform sampler2D markMap; uniform vec4 markPlacement; varying float isChest;
`+c.fragmentShader.replace("#include <lights_physical_fragment>",L_+`
#include <lights_physical_fragment>`))}return{map:t,placement:e,update:o,compile:a}}function I_(n,t,e,i){const r=n.placement,{width:s,height:o,data:a}=n.map.value.image,c=((t-r.x)*r.z+.5)*s-.5,l=((-e-r.y)*r.w+.5)*o-.5;if(c<0||l<0||c>=s-1||l>=o-1)return!1;const u=Math.floor(c),f=Math.floor(l),h=c-u,m=l-f;i.fill(0);for(let g=0;g<2;g++)for(let _=0;_<2;_++){const p=4*((f+g)*s+u+_),d=(_?h:1-h)*(g?m:1-m);i[0]+=d*to[a[p]],i[1]+=d*to[a[p+1]],i[2]+=d*to[a[p+2]],i[3]+=d*a[p+3]/255}return!0}function N_(){const t=new Uint8Array(65536);let e=1709;for(let o=0;o<t.length;o+=4)e=Math.imul(e,1664525)+1013904223>>>0,t[o+2]=e>>>24;const i=o=>Math.round(127.5*(1+Math.max(-1,Math.min(1,o)))),r=Math.PI*2;for(let o=0;o<128;o++)for(let a=0;a<128;a++){const c=4*(o*128+a),l=(a+.5)/128,u=(o+.5)/128,f=16*l%1-.5,h=20*u,m=Math.cos(r*(h-1.22*Math.abs(f)));t[c]=i(.6*m-.24*Math.cos(2*r*f)+.16*Math.cos(r*f)),t[c+1]=i(.78*Math.cos(r*32*(l+u))+.22*Math.cos(r*32*(l-u)));let g=0;for(let _=-3;_<=3;_++)g+=t[4*(o*128+(a+_+128)%128)+2]-127.5;t[c+3]=i(g/340)}const s=new Yu(t,128,128);return s.wrapS=s.wrapT=io,s.magFilter=Tn,s.minFilter=ei,s.generateMipmaps=!0,s.needsUpdate=!0,s}const ru=[[6.4,.016,.135,0,.217,.066],[5.1,.011,.08,0,.08,.012],[7.2,.021,.046,0,.132,.034],[9,.019,.035,0,.15,.134],[4.8,.01,.088,0,.085,.023],[11.6,.026,.217,0,.119,.056],[8.6,.009,0,.119,.075,.016]],F_=`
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
`,O_=`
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
`,B_=`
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
`;function z_(n,t){const e=n.userData.secondary=new te,i=n.userData.tailoringEnabled={value:0},r=new le,s=new be,o=new ot,a={value:0};t==="hoodie"&&(n.defines={...n.defines,HOODIE_FACE:1});const c={tee:4,sweater:5,pants:6}[t]??0;n.userData.setTextile=(f,h=!1)=>{a.value=h?1:0;const m=xf(f)||ru[f]||ru[c],{plain:g=0,ridge:_=0,grid:p=0}=du(f);o.set(g,_,p),r.fromArray(m),s.fromArray(m,2)},n.userData.setTextile(c);const l=n.userData.artwork=U_(n);n.customProgramCacheKey=()=>l.map.value?t+"-print":t;let u;return n.addEventListener("dispose",()=>{u==null||u.dispose(),u=null}),n.onBeforeCompile=f=>{u??(u=N_()),f.uniforms.contrastYarn={value:e},f.uniforms.tailoringEnabled=i,f.uniforms.fibreMap={value:u},f.uniforms.terryTrim=a,f.uniforms.fibreParams={value:r},f.uniforms.fibreContrast={value:s},f.uniforms.weaveDetail={value:o};const h=`varying vec4 finishAt; varying vec3 yarn; varying vec4 ribData; varying float seamDistance;
`;f.vertexShader="attribute vec4 tailoring; attribute vec3 flatPos; attribute vec4 ribs; attribute float sewing; "+h+f.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 finishAt=tailoring;yarn=flatPos;ribData=ribs;seamDistance=sewing;`),f.fragmentShader="uniform vec3 contrastYarn; uniform float tailoringEnabled; uniform float terryTrim; uniform sampler2D fibreMap; uniform vec2 fibreParams; uniform vec4 fibreContrast; uniform vec3 weaveDetail; "+h+f.fragmentShader.replace("#include <lights_physical_fragment>",F_+O_+`
#include <lights_physical_fragment>`).replace("#include <opaque_fragment>",B_+`
#include <opaque_fragment>`),l.compile(f)},n}const{floor:ma,sin:hf,cos:df,PI:k_,min:es,max:os,hypot:pf}=Math,gc=k_*2,H_=(n,t)=>Array.from({length:n},(e,i)=>t(i)),Kr=(n,t,e)=>{const i=new An(n,t);return i.name=e,i.frustumCulled=!1,i.castShadow=i.receiveShadow=!0,i};function eo(n,t,e){const i=new On,r=new Se(new Float32Array(n*3),3);return r.setUsage(Ac),i.setAttribute("position",r),e&&i.setAttribute("color",new Vn(e,3)),i.setIndex(new xs(t,1)),i}function no(n){n.attributes.position.needsUpdate=!0,n.computeVertexNormals(),n.computeBoundingSphere()}function V_(n){const t=[],e=[];let r=0;const s=n.paths.map(l=>{const u=r,f=l.ids.length;r+=f*5;for(let h=0;h<f;h++)for(let m=0;m<5;m++){const g=m===0?1.18:m===1||m===4?.91:.72;if(e.push(g,g,g),!l.closed&&h===f-1)continue;const _=u+h*5,p=u+(h+1)%f*5,d=(m+1)%5;t.push(_+m,p+m,_+d,_+d,p+m,p+d)}return{...l,start:u,n:f,r:l.type==="seam"?.115:l.type==="rib"?.16:.19}}),o=eo(r,t,e),a=o.attributes.position.array;function c(l,u){for(const{start:f,ids:h,n:m,r:g,closed:_}of s)for(let p=0;p<m;p++){const d=h[_?(p+m-1)%m:os(0,p-1)]*3,x=h[_?(p+1)%m:es(m-1,p+1)]*3,S=h[p]*3,M=u[S],L=u[S+1],y=u[S+2],C=l[x]-l[d],w=l[x+1]-l[d+1],E=l[x+2]-l[d+2],v=L*E-y*w,T=y*C-M*E,F=M*w-L*C,I=1/os(.001,pf(v,T,F));for(let D=0;D<5;D++){const O=(f+p*5+D)*3,A=D*gc/5,B=g*(df(A)+.18),U=g*hf(A)*I;a[O]=l[S]+B*M+U*v,a[O+1]=l[S+1]+B*L+U*T,a[O+2]=l[S+2]+B*y+U*F}}no(o)}return{g:o,update:c}}function M1(n,t){const e=new xr,i=t.kind||"hoodie",r=i==="pants",s=n.tone.flatMap(k=>[k,k,k]),o=z_(new is({side:Mn,vertexColors:!0,roughness:.94}),i),a=new is({side:Mn,vertexColors:!0,roughness:.94}),c=new is({side:Mn,roughness:.65}),l=eo(n.pins.length,n.tri,s);l.setAttribute("flatPos",new Se(n.rest.slice(),3));const u=new Float32Array(n.pins.length);l.setAttribute("sewing",new Se(u,1));const f=new Float32Array(n.pins.length*4),h=(k,W)=>{for(let ct=0;ct<k.length;ct++){const j=k[ct],Z=gc*ct/k.length;f[j*4]=n.rib[j],f[j*4+1]=df(Z),f[j*4+2]=hf(Z),f[j*4+3]=W}};if(r)for(const k of n.seat.slice(0,5))h(k,168);else{for(const k of n.torso.slice(24))h(k,190);for(const k of n.sleeves)for(const W of k.slice(16))h(W,44);for(const k of n.collar||[])h(k,84)}l.setAttribute("ribs",new Se(f,4));const m=Kr(l,o,{tee:"T-shirt",hoodie:"Hoodie",sweater:"Sweater",pants:"Pants"}[i]);l.setAttribute("normal",new Se(new Float32Array(n.rest.length),3)),mc(l);const g=R_(n,l),_=Kr(g.g,o,m.name);m.visible=!1,m.name+=" hit surface";const p=V_(n),d=Kr(p.g,a,"Stitching"),x=i==="hoodie"?x_():null,S=M_(),M=i==="hoodie"?S_(n):null;let L;const y=Kr(eo((x==null?void 0:x.count)||0,[],x==null?void 0:x.colors),o,"Kangaroo pocket");if(x){const k=y.geometry;k.setAttribute("flatPos",new Se(x.flat,3)),k.setAttribute("sewing",new Se(x.sewing,1)),k.setAttribute("ribs",new Se(new Float32Array(x.count*4),4)),mc(k),k.userData.flatPanel=!0}const C=Kr(eo(S.count,S.ids),c,"Embroidery");e.add(m,_,d,y,C);const w=i==="hoodie"?__([2,n.hood.length-3].map(k=>[l,n.hood[k][7]]),[l,y]):null;w&&e.add(w.mesh);let E=t.dims,v=lc(t),T=t;const F=n.fields,I=l.attributes.position.array,D=H_(n.pins.length,()=>[]);for(let[k,W,ct]of n.links)ct==="stretch"&&(D[k].push(W*3),D[W].push(k*3));function O(k){Mf(o.color,k),h_(o,k),w==null||w.style(o.color),a.color.copy(o.color).multiplyScalar(.88),Sf(c.color,o.color)}function A(k,W){var j;T=k,O(k),w&&(w.mesh.visible=((j=k.design)==null?void 0:j.cord)!==!1),d_(l,W||n,k),g.g.userData.detailed=us(k),x&&tu(y.geometry,k),v=lc(k),g.g.userData.fabricIndex=k.mat,y.geometry.userData.fabricIndex=k.mat,o.userData.setTextile(k.mat,v),g.g.userData.terryTrim=y.geometry.userData.terryTrim=v,y.visible=i==="hoodie"&&!!k.pocket;const ct=o.userData.artwork.update(k);if(ct&&x&&!y.geometry.attributes.chestPanel&&y.geometry.setAttribute("chestPanel",new Se(new Float32Array(x.count),1)),C.visible=!r&&!ct&&!!k.embroidery,W){u.fill(5);for(const{ids:Z}of W.paths)for(const ut of Z)u[ut]=0;for(let Z=0;Z<D.length;Z++){const ut=Z*3,ht=W.rest;if(u[Z])for(const lt of D[Z])u[lt/3]||(u[Z]=es(u[Z],pf(ht[ut]-ht[lt],ht[ut+1]-ht[lt+1],ht[ut+2]-ht[lt+2])))}E=k.dims,l.attributes.flatPos.array.set(W.rest),l.attributes.flatPos.needsUpdate=!0}g.style(k,W,ct)}A(t,n);function B(k,W,ct,j,Z){const ut=n.torso,ht=es(25,os(4,ct)),lt=ma(ht),gt=ht-lt,Ct=j+48,z=ma(Ct)%48,kt=(z+1)%48,It=Ct-ma(Ct),Ft=ut[lt][z]*3,Mt=ut[lt][kt]*3,Ut=ut[lt+1][z]*3,At=ut[lt+1][kt]*3,N=It+gt>1,b=N?At:Ft,X=N?It+gt-1:1-It-gt,V=N?1-gt:It,rt=N?1-It:gt,Y=L||l.attributes.normal.array;for(let at=0;at<3;at++){const nt=Y[b+at]*X+Y[Mt+at]*V+Y[Ut+at]*rt;k[W+at]=I[b+at]*X+I[Mt+at]*V+I[Ut+at]*rt+nt*Z}}let U=t.dims.pocket,G=t.dims.length,H=t.dims.hem;const J=new Float32Array(I.length);function ft(){const k=l.attributes.normal.array;J.set(k);for(let W=0;W<D.length;W++){const ct=W*3,j=D[W],Z=J[ct],ut=J[ct+1],ht=J[ct+2];let lt=Z,gt=ut,Ct=ht;for(let kt=0;kt<j.length;kt++){const It=j[kt],Ft=J[It],Mt=J[It+1],Ut=J[It+2],At=.225*os(0,Z*Ft+ut*Mt+ht*Ut)**2;lt+=At*Ft,gt+=At*Mt,Ct+=At*Ut}const z=1/Math.sqrt(lt*lt+gt*gt+Ct*Ct+1e-20);k[ct]=lt*z,k[ct+1]=gt*z,k[ct+2]=Ct*z}l.attributes.normal.needsUpdate=!0}function dt(k,W,ct=!1,j=!1){I.set(k),no(l),ft(),j&&ft(),g.update(j),p.update(I,l.attributes.normal.array);const Z=E;if(M&&(y.visible||C.visible)&&(L=M(I,l.attributes.normal.array)),y.visible){const ut=ct?1:.31;U+=(Z.pocket-U)*ut,G+=(Z.length-G)*ut,H+=(Z.hem-H)*ut;const ht=es(1.35,U/(H*.326))*48/gc,lt=es(14.8,16*.57*U/os(13,G-Z.band-24)),gt=y.geometry;x.resize(ht,lt,U,v)&&(us(T)&&tu(gt,T),gt.attributes.flatPos.needsUpdate=gt.attributes.sewing.needsUpdate=!0,gt.index.count===x.ids.length?(gt.index.array.set(x.ids),gt.index.needsUpdate=!0):(gt.dispose(),gt.setIndex(new xs(x.ids,1))),gt.attributes.color.array.set(x.colors),gt.attributes.color.needsUpdate=!0),x.render(gt.attributes.position.array,B),no(gt)}C.visible&&(S.render(C.geometry.attributes.position.array,B),no(C.geometry)),w!=null&&w.mesh.visible&&w.update()}return{group:e,main:m,cloth:_,pocket:y,fields:F,recolor:O,style:A,update:dt}}const{abs:_n,max:pe,min:De,floor:Fr,sqrt:ds,sin:ga,cos:an,atan2:G_}=Math,Qe=2*Math.PI,_a=[];function W_(n){const[t,e,i,r,s,o]=pu(n),{plain:a=0,ridge:c=0,grid:l=0}=du(n),u=[];let f=n+83143;function h(){return f=Math.imul(f,1664525)+1013904223>>>0,f/2147483648-1}const m=256,g=new Float32Array(m*m);for(let x=0;x<g.length;x++)g[x]=h();const _=(x,S)=>g[(x&255)+((S&255)<<8)],p=new Float32Array(g.length);for(let x=0,S=0;x<m;x++)for(let M=0;M<m;M++,S++){const L=M/m,y=x/m,C=L*32+.046*ga(9*Qe*y)+.019*an(27*Qe*y),w=y*40+.06*ga(4*Qe*L)+.03*ga(14*Qe*L),E=C-Fr(C)-.5,T=.61*an(Qe*(w-1.23*_n(E)))+.29*an(Qe*E)-.25*an(2*Qe*E),F=.81*an(Qe*64*(L+y))+.19*an(Qe*64*(L-y));let I=0;for(let A=-7;A<=7;A++)I+=_(M+A,x);const D=.67*_(M,x)+.27*_(M+1,x)+.25*_(M,x-1);let O=i*T+r*F+s*D+o*I*.26;a&&(O+=a*an(Qe*48*L)*an(Qe*48*y)),c&&(O+=c*an(Qe*40*L)),l&&(O+=l*(an(Qe*16*L)+an(Qe*16*y))),p[S]=O}let d=p;for(let x=m;x>=2;x>>=1){u.push({tile:d,mask:x-1,size:x,scale:x/(2*t)});const S=new Float32Array(x*x/4);for(let M=0,L=0;M<x;M+=2)for(let y=0;y<x;y+=2){const C=M*x+y;S[L++]=(d[C]+d[C+1]+d[C+x]+d[C+x+1])*.25}d=S}return{nap:e,sizes:u}}function Zr(n,t,e){const{tile:i,size:r,mask:s,scale:o}=n,a=t*o,c=e*o,l=Fr(a),u=Fr(c),f=a-l,h=c-u,m=l&s,g=l+1&s,_=(u&s)*r,p=(u+1&s)*r;return(i[_+m]*(1-f)+i[_+g]*f)*(1-h)+(i[p+m]*(1-f)+i[p+g]*f)*h}function X_(n,t){var M,L,y,C,w,E,v;const{color:e,flatPos:i,position:r,normal:s,ribs:o}=n.attributes,a=n.userData.fabricIndex,c=Number.isInteger(a)&&pu(a)?a:0,{nap:l,sizes:u}=_a[c]??(_a[c]=W_(c)),f=t.vertexColors&&(e==null?void 0:e.array),h=(i||r).array,m=s==null?void 0:s.array,g=(i==null?void 0:i.itemSize)||3,_=t.color,p=1+.16*pe(0,1-pe(_.r,_.g,_.b)*4),d=n.userData.detailed?(M=n.attributes.tailoring)==null?void 0:M.array:null,x=(L=n.attributes.chestPanel)==null?void 0:L.array,S=x&&((w=(C=(y=t.userData)==null?void 0:y.artwork)==null?void 0:C.map)!=null&&w.value)?t.userData.artwork:null;return{mark:S,chest:x,ink:S?new Float32Array(4):null,tailoring:d,secondary:(E=t.userData)==null?void 0:E.secondary,sizes:u,nap:l,terry:c===0,trim:n.userData.terryTrim,c:f,sewing:(v=n.attributes.sewing)==null?void 0:v.array,step:(e==null?void 0:e.itemSize)||3,p:h,stride:g,n:m,ribs:o==null?void 0:o.array,flat:g===2||n.userData.flatPanel,red:_.r*p,green:_.g*p,blue:_.b*p,grid:u[0],coarse:u[0],blend:0,ribFilter:0}}function q_(n,t,e,i,r,s,o,a){const{p:c,stride:l,ribs:u,sizes:f}=n;let h=0;for(let E=0;E<(n.flat?2:3);E++){const v=c[l*e+E]-c[l*t+E],T=c[l*i+E]-c[l*t+E],F=v*r+T*s,I=v*o+T*a;h+=F*F+I*I}const m=f[0].scale*ds(.5*h),g=De(f.length-1,pe(0,Math.log2(m)-.18)),_=Fr(g);if(n.tailoring&&(n.pitch=m/f[0].scale),n.grid=f[_],n.coarse=f[De(f.length-1,_+1)],n.blend=g-_,n.ribFilter=n.pairFilter=0,!u||(t*=4,e*=4,i*=4,pe(u[t],u[e],u[i])<.15))return;const d=u[t+1]+u[e+1]+u[i+1],x=u[t+2]+u[e+2]+u[i+2],S=(u[e+2]-u[t+2])*d-(u[e+1]-u[t+1])*x,M=(u[i+2]-u[t+2])*d-(u[i+1]-u[t+1])*x,L=S*r+M*s,y=S*o+M*a,C=pe(u[t+3],u[e+3],u[i+3]),w=ds(L*L+y*y)*C*3/(Qe*pe(.01,d*d+x*x));n.ribFilter=De(1,pe(0,(.31-w)*6)),n.pairFilter=De(1,pe(0,(.19-w)*12))}const Y_=n=>n<.69?n:1-.0961/(n-.38),_c=new Float32Array(16385);for(let n=0;n<_c.length;n++){const t=Y_(n/8192);_c[n]=255*(t<=.0031308?12.92*t:1.055*t**(1/2.4)-.055)}const va=n=>_c[pe(0,De(16384,n*8192+.5|0))];function $_(n,t,e,i,r,s,o,a,c,l,u,f){const{p:h,stride:m,n:g,ribs:_,grid:p,coarse:d,blend:x}=n,S=1-o-a,M=i*m,L=r*m,y=s*m,C=h[M]*S+h[L]*o+h[y]*a,w=h[M+1]*S+h[L+1]*o+h[y+1]*a;let E=Zr(p,C,w);if(x>.015&&(E+=(Zr(d,C,w)-E)*x),!n.flat&&g){const ht=g[M]*S+g[L]*o+g[y]*a,lt=g[M+1]*S+g[L+1]*o+g[y+1]*a,gt=h[M+2]*S+h[L+2]*o+h[y+2]*a;_n(ht)>.12&&(E+=(Zr(p,gt,w)-E)*ht*ht),_n(lt)>.12&&(E+=(Zr(p,C,gt)-E)*lt*lt)}if(n.terry&&(E+=.29*Zr(n.sizes[1],.287*C+.014*w,.41*w-.002*C)),n.ribFilter>0){const ht=4*i,lt=4*r,gt=4*s,Ct=_[ht]*S+_[lt]*o+_[gt]*a;if(Ct>.22){const z=_[ht+1]*S+_[lt+1]*o+_[gt+1]*a,kt=_[ht+2]*S+_[lt+2]*o+_[gt+2]*a,It=pe(_[ht+3],_[lt+3],_[gt+3]),Ft=an(G_(kt,z)*It-.4),Mt=n.trim?.238*Ft-.164*(2*Ft*Ft-1)*n.pairFilter:.305*Ft-.072*(2*Ft*Ft-1);E+=n.ribFilter*De(1,(Ct-.22)*1.55)*(Mt-.44*E)}}const v=1/ds(pe(1e-4,c*c+l*l+u*u));c*=v,l*=v,u*=v;const T=-.607*c+.66*l+.443*u,F=pe(0,.83*c+.12*l+.544*u),I=pe(0,_n(c)*.77+l*.42-u*.46),D=pe(0,T+.12)/1.12,O=(.188+.076*l+.217*F+.396*I*I)*(1-.31*f)+1.19*D*(1-.89*f),A=1-De(1,_n(u)),B=pe(0,-.39*c+.412*l+.822*u),U=B*B*B,G=n.terry?.038+1.36*A*A+.47*U*U*(1+.4*E):.06+1.2*A*A+.33*U*U,H=n.nap*G*(.25+.75*O)*(1-.57*f);if(n.sewing){const ht=n.sewing,lt=S*ht[i]+o*ht[r]+a*ht[s];if(n.trim&&lt<1.11&&(E+=.41*pe(0,1-_n(lt-.77)/.123)-.27*pe(0,1-_n(lt-.88)/.18)),lt<.65){const gt=pe(0,1-_n(lt-.34)/.124),Ct=pe(0,1-_n(lt-.42)/.18);E+=.53*gt-.37*Ct-.39*pe(0,1-lt/.2)}}const J=1+E;let ft=n.red,dt=n.green,k=n.blue;const W=n.tailoring;if(W){const ht=4*i,lt=4*r,gt=4*s,Ct=W[ht]*S+W[lt]*o+W[gt]*a,z=De(.42,pe(.055,.59*n.pitch));if(Ct>-z){const It=De(1,.5+.5*Ct/z),Ft=n.secondary;ft+=(Ft.r-ft)*It,dt+=(Ft.g-dt)*It,k+=(Ft.b-k)*It}const kt=W[ht+1]*S+W[lt+1]*o+W[gt+1]*a;if(kt<1.5){const It=W[ht+2]*S+W[lt+2]*o+W[gt+2]*a,Ft=W[ht+3]*S+W[lt+3]*o+W[gt+3]*a;if(De(It,Ft)>=-.002){const Mt=1-.74*De(1,pe(0,.5+(.81-kt)*.5/z)),Ut=De(1,pe(0,.5+(.29-kt)*.5/z)),At=.28+.13*an(It*19.63)*De(1,pe(0,(.24-n.pitch)/.16)),N=De(1,pe(0,.5+(.5-kt)*.5/z))*De(1,pe(0,(1.36-_n(It-1.62))/.23)),b=At*Ut*(1-N)+(.32+.21*an(7.5*kt))*N,X=Mt*(1-Ut)*(1-N);ft=ft*X+b,dt=dt*X+b,k=k*X+b}}}if(n.mark&&!n.back){const{chest:ht,ink:lt,mark:gt}=n;ht[i]*S+ht[r]*o+ht[s]*a>.99&&I_(gt,C,n.flat?-w:w,lt)&&(ft=ft*(1-lt[3])+lt[0],dt=dt*(1-lt[3])+lt[1],k=k*(1-lt[3])+lt[2])}let ct=J*(ft*O+H),j=J*(dt*O+H),Z=J*(k*O+H);const ut=n.c;ut&&(i*=n.step,r*=n.step,s*=n.step,ct*=ut[i]*S+ut[r]*o+ut[s]*a,j*=ut[i+1]*S+ut[r+1]*o+ut[s+1]*a,Z*=ut[i+2]*S+ut[r+2]*o+ut[s+2]*a),t[e]=va(ct),t[e+1]=va(j),t[e+2]=va(Z)}function su(n,t,e,i){const r=(n-t)*i;return r/ds(r*r+e*e)*pe(0,1-_n(r)*.105)}function j_(n,t,e,i,r){const s=[];function o(a,c,l){const u=Math.round(a/r),f=Math.round(c/r);if(!u&&!f)return;const h=ds(u*u+f*f)*r;s.push({dx:_n(u),dy:_n(f),offset:f*t+u,r:h,weight:l})}return o(.2,0,.13),o(0,.2,.13),o(.36,.36,.096),o(-.36,.36,.096),o(1.12,.25,.089),o(-.25,1.12,.089),o(1.75,2.12,.081),o(-2.12,1.75,.081),(a,c,l)=>{const u=n[a],f=De(c*2,t-1-c*2),h=De(l*2,e-1-l*2);let m=0;for(let g=0;g<s.length;g++){const{dx:_,dy:p,offset:d,r:x,weight:S}=s[g];if(f<_||h<p||!Number.isFinite(n[a+d])||!Number.isFinite(n[a-d]))continue;const M=su(u,n[a+d],x,i)+su(u,n[a-d],x,i);m+=S*pe(0,M-.095)}return 1-De(.48,m)}}function ou(n,t,e,i,r){const s=1/(2*r+1);for(let o=0;o<i;o++){const a=o*e;let c=0;for(let l=0;l<De(e,r);l++)c+=n[a+l];for(let l=0;l<e;l++)l+r<e&&(c+=n[a+l+r]),l>r&&(c-=n[a+l-r-1]),t[l*i+o]=c*s}}function au(n,t,e,i,r){const s=n.slice();for(let o=0;o<3;o++)ou(s,r,t,e,i),ou(r,s,e,t,i);return s}function cu(n,t,e,i,r){const s=Fr(i),o=Fr(r),a=i-s,c=r-o,l=o*t+s;return s<0||o<0||s>=t-1||o>=e-1?0:(n[l]*(1-a)+n[l+1]*a)*(1-c)+(n[l+t]*(1-a)+n[l+t+1]*a)*c}function K_(n,t,e,i){const r=Math.ceil(t/2),s=Math.ceil(e/2),o=new Float32Array(r*s),a=new Float32Array(r*s);for(let f=0,h=3;f<e;f++)for(let m=0;m<t;m++,h+=4)o[(f>>1)*r+(m>>1)]+=n[h]/1020;const c=De(1/(2*i),r/32,s/32),l=au(o,r,s,pe(1,Math.round(.35*c)),a),u=au(o,r,s,pe(1,Math.round(1.31*c)),a);for(let f=0,h=0;f<e;f++)for(let m=0;m<t;m++,h+=4){const g=n[h+3]/255;if(g===1)continue;const _=m*.5-.25,p=f*.5-.25,x=(.265*cu(l,r,s,_-.21*c,p-.28*c)+.178*cu(u,r,s,_-.79*c,p-.94*c))*(1-g);if(x<.00196)continue;const S=g+x;n[h]=(n[h]*g+33*x)/S,n[h+1]=(n[h+1]*g+29*x)/S,n[h+2]=(n[h+2]*g+33*x)/S,n[h+3]=S*255}}const{abs:mf,ceil:lu,floor:uu,max:en,min:xn,round:bi,sqrt:Ar}=Math,vc=new Float32Array(8193);for(let n=0;n<vc.length;n++){const t=n/8192;vc[n]=255*(t<=.0031308?12.92*t:1.055*t**(1/2.4)-.055)}const xa=n=>vc[xn(8192,en(0,bi(n*8192)))],nn=448,Z_=new me().set(.59,0,.807,0,.532,.752,-.389,0,.607,-.66,-.443,0,0,0,0,1),J_=new me().set(.864,0,.503,0,.252,.866,-.432,0,.435,-.5,-.748,0,0,0,0,1);function Q_(n,t,e){const i=t.array,r=e.elements,s=nn/190,o=nn*.5-.5;for(let a=0,c=0;a<i.length;a+=3,c+=6){const l=i[a],u=i[a+1],f=i[a+2];n[c]=o+s*(r[0]*l+r[4]*u+r[8]*f+r[12]),n[c+1]=o+s*(r[1]*l+r[5]*u+r[9]*f+r[13]),n[c+2]=r[2]*l+r[6]*u+r[10]*f+r[14]}}function t1(n,t,e,i){if(i<.07)return 0;const r=bi(n[t]),s=bi(n[t+1]);if(r<6||s<6||r>=nn-6||s>=nn-6)return 0;const o=r+s*nn,a=n[t+2]-.2,c=a-.58/i,l=a-1.32/i,u=a-3.15/i,f=nn,h=(e[o]<c)*2+(e[o-1]<l)+(e[o+1]<l)+(e[o-f]<l)+(e[o+f]<l),m=(e[o-3-f]<u)+(e[o+3+f]<u)+(e[o+1-3*f]<u)+(e[o-1+3*f]<u),g=(e[o-4+4*f]<u)+(e[o+4-4*f]<u)+(e[o+4+4*f]<u)+(e[o-4-4*f]<u);return(h*.075+m*.075+g*.0625)*xn(1,(i-.07)*4)}const ns=[];let gf=0;for(let n=-8;n<=8;n++)for(let t=-8;t<=8;t++){const e=Ar(t*t+n*n);if(e>8||e>2&&(t+n)%2)continue;const i=1/(1+.13*e*e);ns.push(n*nn+t,(e+.55)*190/nn,i),gf+=i}function e1(n,t,e,i){if(i<.07)return 0;const r=bi(n[t]),s=bi(n[t+1]);if(r<8||s<8||r>=nn-8||s>=nn-8)return 0;const o=r+s*nn,a=n[t+2]-.2,c=Ar(en(0,1-i*i))/i;let l=0;for(let u=0;u<ns.length;u+=3){const f=ns[u+1],h=a-e[o+ns[u]]-f*c;h>0&&(l+=xn(1,h/(.47+1.05*f))*ns[u+2])}return l*xn(.76,(i-.07)*4)/gf}function n1(n,t,e,i,r,s,o,a,c,l,u,f){const{position:h,normal:m,color:g}=t.attributes,_=h.array,p=m==null?void 0:m.array,d=e.vertexColors&&(g==null?void 0:g.array),x=i.elements,S=r.elements,M=e.color,L=M.r,y=M.g,C=M.b,E=.008+.034*(1-(e.roughness??.85)),v=!e.isMeshBasicMaterial,T=e.polygonOffset?e.polygonOffsetUnits*1e-6:0,F=(s-1)*.5,I=(o-1)*.5;for(let D=0,O=0,A=0;D<_.length;D+=3,O+=9,A+=(g==null?void 0:g.itemSize)||3){const B=_[D],U=_[D+1],G=_[D+2];n[O]=F+(x[0]*B+x[4]*U+x[8]*G+x[12])*s*.5,n[O+1]=I-(x[1]*B+x[5]*U+x[9]*G+x[13])*o*.5,n[O+2]=x[2]*B+x[6]*U+x[10]*G+x[14]+T;let H=0,J=0,ft=1;if(v&&p){const dt=p[D],k=p[D+1],W=p[D+2];H=S[0]*dt+S[3]*k+S[6]*W,J=S[1]*dt+S[4]*k+S[7]*W,ft=S[2]*dt+S[5]*k+S[8]*W;const ct=1/(Ar(H*H+J*J+ft*ft)||1);H*=ct,J*=ct,ft*=ct}if(l){const dt=-(u[2]*H+u[6]*J+u[10]*ft);n[O+3]=H,n[O+4]=J,n[O+5]=ft,n[O+6]=a?f(a,D*2,c,dt):0,n[O+7]=a?f(a,D*2,c,-dt):0;continue}for(let dt=O+3;dt<=O+6;dt+=3){let k=1,W=0;if(v){const ct=en(0,-.607*H+.66*J+.443*ft),j=en(0,.83*H+.12*J+.544*ft),Z=en(0,mf(H)*.77+J*.42-ft*.46),ut=a?f(a,D*2,c,ct):0;k=(.27+.095*J+.24*j+.39*Z*Z)*(1-.19*ut)+.84*ct*(1-.83*ut);const ht=en(0,-.357*H+.389*J+.849*ft),lt=ht*ht,gt=lt*lt;W=(E*gt*gt*lt+.017*Z*Z*Z)*(1-.65*ut)}n[dt]=xa((L*k+W)*(d?d[A]:1)),n[dt+1]=xa((y*k+W)*(d?d[A+1]:1)),n[dt+2]=xa((C*k+W)*(d?d[A+2]:1)),H=-H,J=-J,ft=-ft}}}function fu(n,t,e,i,r,s,o,a,c,l){const u=s?9:6;for(let f=e;f+2<i;f+=3){let h=(t?t[f]:f)*u,m=(t?t[f+1]:f+1)*u,g=(t?t[f+2]:f+2)*u,_=!1;if(n[h+1]>n[m+1]){const Ut=h;h=m,m=Ut,_=!_}if(n[m+1]>n[g+1]){const Ut=m;m=g,g=Ut,_=!_}if(n[h+1]>n[m+1]){const Ut=h;h=m,m=Ut,_=!_}const p=n[h],d=n[h+1],x=n[m+1],S=n[g+1],M=en(0,lu(d)),L=xn(a-1,uu(S));if(M>L)continue;const y=n[m]-p,C=x-d,w=n[g]-p,E=S-d,v=y*E-w*C;if(!(mf(v)>1e-7))continue;const T=n[h+2],F=n[m+2]-T,I=n[g+2]-T,D=s&&v>0!==_;l!=null&&l.mark&&(l.back=D);const O=D&&!l?6:3,A=n[h+O],B=n[h+O+1],U=n[h+O+2],G=n[m+O]-A,H=n[m+O+1]-B,J=n[m+O+2]-U,ft=n[g+O]-A,dt=n[g+O+1]-B,k=n[g+O+2]-U,W=w/E,ct=C?y/C:0,j=E===C?0:(w-y)/(E-C),Z=E/v,ut=-C/v,ht=-w/v,lt=y/v,gt=F*Z+I*ut,Ct=F*ht+I*lt,z=h/9,kt=m/9,It=g/9,Ft=D?-1:1,Mt=D?7:6;l&&q_(l,z,kt,It,Z,ut,ht,lt);for(let Ut=M;Ut<=L;Ut++){const At=Ut-d,N=p+At*W,b=Ut<x||x===S?p+At*ct:n[m]+(Ut-x)*j,X=en(0,lu(xn(N,b)-1e-6)),V=xn(o-1,uu(en(N,b)+1e-6));if(X>V)continue;const rt=X-p;let Y=T+rt*gt+At*Ct;if(!s){for(let vt=Ut*o+X,pt=Ut*o+V;vt<=pt;vt++,Y+=gt)Y<r[vt]&&(r[vt]=Y);continue}let at=rt*Z+At*ht,nt=rt*ut+At*lt;for(let vt=Ut*o+X,pt=Ut*o+V;vt<=pt;vt++,Y+=gt,at+=Z,nt+=ut){if(Y>r[vt]||Y<-1||Y>1)continue;r[vt]=Y;const tt=vt*4;if(l){const mt=n[h+Mt]*(1-at-nt)+n[m+Mt]*at+n[g+Mt]*nt;$_(l,s,tt,z,kt,It,at,nt,Ft*(A+at*G+nt*ft),Ft*(B+at*H+nt*dt),Ft*(U+at*J+nt*k),mt),s[tt+3]=c;continue}s[tt]=A+at*G+nt*ft,s[tt+1]=B+at*H+nt*dt,s[tt+2]=U+at*J+nt*k,s[tt+3]=c}}}}function i1(n,t,e,i,r){const s=e*8;for(let o=0,a=0;o<i;o++)for(let c=0,l=o*2*s;c<e;c++,l+=8,a+=4){const u=n[l+3],f=n[l+7],h=n[l+s+3],m=n[l+s+7],g=u+f+h+m;if(g===0)continue;const _=r&&g===1020?r(l/4,c,o):1;for(let p=0;p<3;p++){const d=l+p;t[a+p]=_*(u*n[d]+f*n[d+4]+h*n[d+s]+m*n[d+s+4])/g}t[a+3]=g/4}}function S1(n,{antialias:t=!1,backdrop:e=!1}={}){const i=n.getContext("2d",{alpha:!0});if(!i)throw new Error("Canvas 2D unavailable");let r,s,o,a,c,l,u=new Float32Array(0);const f=new me,h=new me,m=new jt,g=new me,_=new me,p=new me().makeTranslation(0,25,0),d=e&&t?J_:Z_,x=new WeakMap,S=new Float32Array(nn*nn);function M(w,E,v=!1){w=en(1,w),E=en(1,E);const T=t?xn(1,Ar(145e4/(w*E))):v?xn(1,Ar(27e4/(w*E))):xn(en(1.2,globalThis.devicePixelRatio||1),1.7,Ar(59e4/(w*E))),F=en(1,bi(w*T)),I=en(1,bi(E*T));r&&n.width===F&&n.height===I||(n.width=F,n.height=I,r=i.createImageData(F,I),a=t?2*F:F,c=t?2*I:I,s=t?new Uint8ClampedArray(a*c*4):r.data,o=new Float32Array(a*c))}function L(w,E,v,T,F){var B,U,G,H;if(!(E!=null&&E.visible)||!E.color||E.isShadowMaterial||E.opacity<=0||T<=v)return;const I=w.attributes.position.count*9;I>u.length&&(u=new Float32Array(I));const D=((G=(U=(B=E.userData)==null?void 0:B.artwork)==null?void 0:U.map)==null?void 0:G.value)&&w.attributes.chestPanel,O=(t||w.userData.detailed||D)&&!E.isMeshBasicMaterial&&(w.attributes.flatPos||Number.isInteger(w.userData.fabricIndex))?X_(w,E):null;O&&(l=!0),n1(u,w,E,h,m,a,c,F,S,O,d.elements,t?e1:t1);const A=E.transparent?bi(255*E.opacity):255;fu(u,(H=w.index)==null?void 0:H.array,v,T,o,s,a,c,A,O)}function y(w,E){if(r){if(l=!1,s.fill(0),o.fill(1/0),w.updateMatrixWorld(),E.updateMatrixWorld(),S.fill(1/0),g.copy(E.matrixWorldInverse).setPosition(0,0,0).multiply(p).premultiply(d),w.traverseVisible(v=>{var D,O,A,B;if(!v.isMesh||v.userData.skipSoftware||!v.layers.test(E.layers)||!(v.castShadow||v.receiveShadow))return;const T=v.geometry,F=T.attributes.position;if(!F||((D=v.material)==null?void 0:D.visible)===!1||(O=v.material)!=null&&O.isShadowMaterial)return;let I=x.get(v);if((!I||I.length<F.count*6)&&(I=new Float32Array(F.count*6),x.set(v,I)),Q_(I,F,_.multiplyMatrices(g,v.matrixWorld)),v.castShadow){const U=T.drawRange.start,G=xn(U+T.drawRange.count,((A=T.index)==null?void 0:A.count)??F.count);fu(I,(B=T.index)==null?void 0:B.array,U,G,S,null,nn,nn,255)}}),w.traverseVisible(v=>{var A;if(!v.isMesh||v.userData.skipSoftware||!v.layers.test(E.layers))return;const T=v.geometry,F=v.material;if(!T.attributes.position)return;f.multiplyMatrices(E.matrixWorldInverse,v.matrixWorld),h.multiplyMatrices(E.projectionMatrix,f),m.getNormalMatrix(f);const I=T.drawRange.start,D=xn(I+T.drawRange.count,((A=T.index)==null?void 0:A.count)??T.attributes.position.count),O=v.receiveShadow?x.get(v):null;if(Array.isArray(F))for(const B of T.groups)L(T,F[B.materialIndex],en(I,B.start),xn(D,B.start+B.count),O);else L(T,F,I,D,O)}),t){r.data.fill(0);const v=E.isOrthographicCamera?(E.top-E.bottom)/E.zoom/c:0,T=l&&v>0?j_(o,a,c,(E.far-E.near)/2,v):null;i1(s,r.data,n.width,n.height,T),e&&T&&K_(r.data,n.width,n.height,2*v)}i.putImageData(r,0,0)}}function C(){s=r=o=null,u=new Float32Array(0),n.width=n.height=1}return{setSize:M,render:y,dispose:C}}export{M_ as A,Se as B,h_ as C,c1 as D,Vn as F,a1 as H,is as M,Hu as O,Af as P,l1 as R,o1 as S,ot as V,s1 as W,Q0 as a,jl as b,g1 as c,_1 as d,u1 as e,fo as f,p1 as g,M1 as h,lc as i,v1 as j,d1 as k,af as l,cc as m,O0 as n,h1 as o,m1 as p,Ef as q,Mn as r,S1 as s,f1 as t,U_ as u,x1 as v,An as w,__ as x,_s as y,On as z};
