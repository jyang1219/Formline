import {fabricBase,fabricWeave,threadFace} from '../fabricLibrary.js'
import weights from './yarnWeights.js'

// A raster-order neural texture sampler. Each family has a learned density
// over the next texel given the local yarn detail already sampled. No source
// images or training code are needed at inference time.
const {sqrt,sin,cos,min,max,PI}=Math
const size=128,overlap=12,pad=8,stride=pad+size+overlap+1
const fade=Float32Array.from({length:overlap},(_,i)=>sin(i*PI/(2*(overlap-1))))

function sampleYarn(w,random){
 const pixels=new Float32Array(stride*stride)
 for(let y=2;y<stride-1;y++)for(let i=y*stride+2,end=(y+1)*stride-1;i<end;i++){
  const l=pixels[i-1],ll=pixels[i-2],ul=pixels[i-stride-1],up=pixels[i-stride]
  const ur=pixels[i-stride+1],uu=pixels[i-stride*2]
  let mean=w[0],spread=w[1]
  // Each hidden unit has 6 inputs, a bias and 2 output weights.
  for(let k=2;k<w.length;k+=9){
   const a=w[k]*l+w[k+1]*ll+w[k+2]*ul+w[k+3]*up+w[k+4]*ur+w[k+5]*uu+w[k+6]
   const h=a/sqrt(1+a*a)
   mean+=w[k+7]*h
   spread+=w[k+8]*h
  }
  const sigma=.85+.75*spread/sqrt(1+spread*spread)
  // Bounded, unit variance Gaussian approximation damps rare bright specks.
  const z=(random()+random()+random()+random()-2)*1.7320508075688772
  pixels[i]=max(-3.5,min(3.5,mean+sigma*z))
 }
 // Blend both axes of a larger sample with equal-power windows to keep
 // contrast steady across the wrap. The top & left pad discard warm-up.
 const start=pad*stride+pad
 for(let y=0;y<size+overlap;y++)for(let x=0;x<overlap;x++){
  const i=start+y*stride+x
  pixels[i]=pixels[i]*fade[x]+pixels[i+size]*fade[overlap-x-1]
 }
 for(let y=0;y<overlap;y++)for(let x=0;x<size;x++){
  const i=start+y*stride+x
  pixels[i]=pixels[i]*fade[y]+pixels[i+stride*size]*fade[overlap-y-1]
 }
 return pixels
}

export function yarnTexture(mat,seed=1){
 const [scale,nap,knit,twill,fibre,heather]=threadFace(mat)??threadFace(0)
 const {plain=0,ridge=0,grid=0}=fabricWeave(mat)
 let state=(seed>>>0)^Math.imul(mat+1,0x9e3779b9)
 const random=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296)
 const pixels=sampleYarn(weights[fabricBase(mat)],random)
 const table=new Float32Array(size*size)
 const a=random()*PI*2,b=random()*PI*2
 let sum=0,squares=0
 // Superpose the selected construction on the learned microtexture.
 // Integer cycles and gentle yarn wander preserve periodic boundaries.
 for(let y=0,i=0;y<size;y++){
  const v=y*PI/64,shift=.32*sin(2*v+a)+.19*cos(5*v+b)
  const slub=(random()+random()-1)*heather*3
  for(let x=0;x<size;x++){
   const u=x*PI/64
   const stitch=knit?knit*cos(32*v+sin(26*u+shift)+b):0
   const bias=twill?twill*cos(35*(u+v)+a+shift):0
   const warp=plain?plain*cos(u*40+a+shift)*cos(v*40+b):0
   const wale=ridge?ridge*cos(u*19+a+shift):0
   const check=grid?grid*(cos(u*9+a)+cos(v*9+b)):0
   const value=pixels[(y+pad)*stride+x+pad]+slub+3.5*(stitch+bias+warp+wale+check)
   table[i++]=value
   sum+=value
   squares+=value*value
  }
 }
 // Preserve dye and limit micro-contrast even on high-pile materials.
 const mean=sum/table.length
 const rms=min(.057,.026+.065*fibre+.046*heather+.025*(knit+twill+ridge+grid+plain))
 const gain=rms/sqrt(max(.0001,squares/table.length-mean*mean))
 for(let i=0;i<table.length;i++)table[i]=max(-.18,min(.18,(table[i]-mean)*gain))
 return {table,freq:64/scale,nap}
}
