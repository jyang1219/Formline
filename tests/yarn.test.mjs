import test from 'node:test'
import assert from 'node:assert/strict'
import {fabricBase,fabricCatalog,threadFace} from '../src/fabricLibrary.js'
import {yarnTexture} from '../src/design/yarnModel.js'
import weights from '../src/design/yarnWeights.js'

const materials=fabricCatalog(en=>en)
function measure(table){
 let sum=0,power=0,dx=0,dy=0,seamX=0,seamY=0
 for(let i=0;i<table.length;i++){
  const x=i%128,value=table[i]
  const horizontal=(value-table[x===127?i-127:i+1])**2
  const vertical=(value-table[(i+128)%table.length])**2
  sum+=value
  power+=value*value
  dx+=horizontal
  dy+=vertical
  if(x===127)seamX+=horizontal
  if(i>=table.length-128)seamY+=vertical
 }
 return {
  mean:sum/table.length,rms:Math.sqrt(power/table.length),
  corrX:1-dx/(2*power),corrY:1-dy/(2*power),
  wrapX:seamX*128/dx,wrapY:seamY*128/dy
 }
}

test('Every fabric has a learned sampler and preserves scale, nap and dye',()=>{
 for(const [mat,{code}] of materials.entries()){
  const [scale,nap]=threadFace(mat)
  const w=weights[fabricBase(mat)]
  assert.equal(w.length,2+8*9,code)
  assert.ok(w.every(Number.isFinite),code)
  const sample=yarnTexture(mat,0)
  assert.equal(sample.freq,64/scale,code)
  assert.equal(sample.nap,nap,code)
  assert.ok(sample.table instanceof Float32Array)
  assert.equal(sample.table.length,128*128)
  assert.ok(sample.table.every(v=>Math.abs(v)<.181),code)
  const {mean,rms}=measure(sample.table)
  assert.ok(Math.abs(mean)<.0001,code)
  assert.ok(rms>.03&&rms<.06,code)
 }
})

test('A seed reproduces the same yarn, including zero, while a new seed generates different detail',()=>{
 for(let mat=0;mat<weights.length;mat++){
  const a=yarnTexture(mat,0).table
  const b=yarnTexture(mat,1).table
  assert.deepEqual(yarnTexture(mat,0).table,a)
  const dot=a.reduce((s,v,i)=>s+v*b[i],0)
  assert.ok(Math.abs(dot/(a.length*measure(a).rms*measure(b).rms))<.55)
 }
})

test('Wrapping does not introduce a hard seam or a strip of blurred fibres',()=>{
 for(const [mat,{code}] of materials.entries()){
  let x=0,y=0
  for(let seed=0;seed<4;seed++){
   const {wrapX,wrapY}=measure(yarnTexture(mat,seed).table)
   x+=wrapX/4
   y+=wrapY/4
  }
  assert.ok(x>.65&&x<1.35&&y>.65&&y<1.35,code)
 }
})

test('Distinct learned yarn directions survive synthesis',()=>{
 const terry=measure(yarnTexture(0,702).table)
 const doubleKnit=measure(yarnTexture(1,702).table)
 const jersey=measure(yarnTexture(4,702).table)
 assert.ok(terry.corrX>.35&&terry.corrY>.35)
 assert.ok(doubleKnit.corrY-doubleKnit.corrX>.4)
 assert.ok(jersey.corrX-jersey.corrY>.2)
})
