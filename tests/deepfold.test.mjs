import {test} from 'node:test'
import assert from 'node:assert/strict'
import {createContact} from '../src/fit3d/contact.js'
import {createSolver} from '../src/fit3d/solver.js'
import {bodyProfile} from '../src/fit3d/body.js'
import {garmentSpec} from '../src/fit3d/garment.js'
import {create,stylesFor,forSize,adjustSize,allSizes,measureBounds} from '../src/model.js'
import {clothInspector} from '../scripts/intersections.js'

function advance(before,trial,faces,inv){
 const old=new Float32Array(before),x=new Float32Array(trial)
 const ctx=createContact({tri:faces.flat(),links:[],rest:old},inv)
 ctx.solve(x,old,new Uint8Array(inv.length),.12)
 assert.ok(x.every(Number.isFinite))
 // A separate triangle intersection test samples the path between accepted
 // states, not just the two endpoints or the solver's own impact flags.
 const {inspect}=clothInspector(faces,inv)
 for(let step=0;step<=24;step++){
  const t=step/24
  const p=Float64Array.from(old,(v,k)=>v+(x[k]-v)*t)
  const result=inspect(p)
  assert.equal(result.count,0,'intersection at t='+t)
  assert.deepEqual(result.degenerate,[])
  assert.equal(result.limited,false)
 }
 return x
}

test('A panel touching a face at t=0 can slide or open, but cannot cut into it',()=>{
 const old=[-3,0,-3, 3,0,-3, 0,0,5, 0,0,0, 1,1,1, -1,1,1]
 const faces=[[0,1,2],[3,4,5]],inv=[0,0,0,1,1,1]
 for(const sign of [1,-1]){
  const start=old.map((v,k)=>k%3===1?sign*v:v)
  const trial=start.slice()
  trial[9]=.25
  trial[10]=-sign
  const x=advance(start,trial,faces,inv)
  assert.ok(x[10]*sign>.1)
  assert.equal(x[9],.25)
  trial[10]=sign*.5
  assert.deepEqual(advance(start,trial,faces,inv),new Float32Array(trial))
 }
})

test('Two crossing boundary edges keep their side even if the sweep starts at contact',()=>{
 const old=[-4,0,0, 4,0,0, 4,-1,-.4, 0,0,-3, 0,0,3, .25,1,3]
 const next=old.slice()
 next[10]=next[13]=-1
 const x=advance(old,next,[[0,1,2],[3,4,5]],[0,0,0,1,1,1])
 assert.ok(x[10]>0&&x[13]>0)
})

test('A fold cannot invert a single face through its own edge, but 3D rotation is free',()=>{
 const old=[-3,0,0, 3,0,0, 0,2,0]
 const next=[-3,0,0, 3,0,0, 0,-2,0]
 const clipped=advance(old,next,[[0,1,2]],[0,0,1])
 assert.ok(clipped[7]>0&&clipped[7]<1)
 next[8]=1
 assert.deepEqual(advance(old,next,[[0,1,2]],[0,0,1]),new Float32Array(next))
})

test('Sixteen layers under reversed differential motion stay separate and translate together',()=>{
 const layers=16
 const faces=Array.from({length:layers},(_,h)=>[3*h,3*h+1,3*h+2])
 const old=faces.flatMap((_,h)=>[-3,.14*h,-2, 3,.14*h,-2, 0,.14*h,4])
 const next=old.map((v,i)=>i%3===1&&i>=9?15-3*v:v)
 const x=advance(old,next,faces,[0,0,0,...Array(3*layers-3).fill(1)])
 assert.deepEqual(Array.from(x.slice(0,9)),old.slice(0,9))
 // All mobile sheets should actually move. Freezing a compressed stack
 // passes a static self-intersection audit but loses the stroke.
 let previous=0
 for(let k=9;k<x.length;k+=9){
  const center=(x[k+1]+x[k+4]+x[k+7])/3
  assert.ok(center>previous&&center>old[k+1]+3)
  previous=center
 }
})

test('Reversing tee sleeve and hem edits mid-grab does not trap the cuff in the sleeve',()=>{
 const d=create(stylesFor('tee')[0].text),body=bodyProfile(d.body)
 const spec=garmentSpec(d,body),solver=createSolver(spec,body,d)
 const faces=Array.from({length:spec.tri.length/3},(_,i)=>Array.from(spec.tri.subarray(3*i,3*i+3)))
 const {inspect}=clothInspector(faces,spec.pins.map(a=>1-a))
 function change(size,values){
  let design=forSize(d,size)
  for(const [field,v] of Object.entries(values))design=adjustSize(design,field,v)
  solver.retarget(garmentSpec(design,body),body,design)
 }
 function grab(id,delta){
  solver.grab(id,delta.map((v,i)=>v+solver.positions[3*id+i]))
 }
 for(let i=0;i<42;i++){
  if(i===0)change('S',{shoulder:87,hem:210,length:40})
  if(i===3)grab(spec.sleeves[1][10][0],[38.30355,-49.31177,-28.50184])
  if(i===17)change('M',{length:110,cuff:13,hem:70,sleeve:12,neck:14})
  if(i===20||i===34)solver.grab(0,null)
  if(i===24)grab(spec.sleeves[1][4][23],[11.09121,-16.41252,-48.65464])
  solver.step()
  const report=inspect(solver.positions)
  assert.equal(report.count,0,'crossing at frame '+i)
  assert.deepEqual(report.degenerate,[])
  assert.equal(report.limited,false)
 }
})

test('A last-pass body projection cannot publish a fresh cut under incompatible constraints',()=>{
 const old=new Float32Array([-3,0,-3, 3,0,-3, 0,0,5, 0,1,0])
 const trial=old.slice()
 trial[10]=-1
 const physics=createContact({tri:[0,1,2],links:[],rest:old},[0,0,0,1])
 function blocked(){trial[10]=-1}
 const accepted=physics.solve(trial,old,new Uint8Array(4),.12,blocked)
 assert.equal(accepted,false)
 assert.equal(physics.stats.rejected,1)
 assert.deepEqual(trial,old)
 physics.reset()
 trial[10]=.4
 assert.notEqual(physics.solve(trial,old,new Uint8Array(4),.12),false)
 assert.ok(trial[10]>.39&&trial[10]<.41)
 assert.equal(physics.stats.rejected,0)
})

test('A blocked full step retries at half steps without advancing the fit twice',()=>{
 const spec={rest:[-3,0,-3, 3,0,-3, 0,0,5, 0,2,0],tri:[0,1,2],links:[],pins:[1,1,1,0]}
 let remaining=0
 const body={project(x,a){
  if(a!==9||remaining<=0)return false
  remaining--
  x[10]=-1
  return true
 }}
 const solver=createSolver(spec,body)
 const reference=createSolver(spec)
 // Force one incompatible sequence, then lift it for the finer steps.
 remaining=20
 for(const s of [solver,reference]){
  s.retarget({...spec,rest:spec.rest.map((v,k)=>k%3===0?v+1:v)})
  s.step()
 }
 assert.equal(solver.contactStats.rejected,1)
 assert.ok(solver.positions[10]>0&&solver.positions[10]<2)
 assert.ok(Math.abs(solver.positions[0]-reference.positions[0])<1e-6)
 assert.ok(solver.positions[9]>0)
})

// Extended reproducible pressure audit, including the 340-frame sequence
// which previously trapped the tee cuff from frame 128 onward.
// npm run test:stress includes the 340-frame failure case. For all 2,940
// frames run FORMLINE_FOLD_STRESS=1 node --test tests/deepfold.test.mjs
const extended=process.env.FORMLINE_FOLD_STRESS==='1'
if(extended||process.env.FORMLINE_CONTACT_STRESS==='1'){
 function pressure(kind,seed,count,resize,grab,release){
  const rand=()=>((seed=Math.imul(48271,seed)>>>0)/4294967296)
  const pick=items=>items[Math.floor(rand()*items.length)]
  const d=create(stylesFor(kind)[0].text)
  const body=bodyProfile(d.body,d.bodyWaist,d.bodyHip,d.kind)
  const spec=garmentSpec(d,body),solver=createSolver(spec,body,d)
  const faces=Array.from({length:spec.tri.length/3},(_,i)=>Array.from(spec.tri.subarray(3*i,3*i+3)))
  const {inspect}=clothInspector(faces,spec.pins.map(a=>1-a))
  let rejected=0
  for(let i=0;i<count;i++){
   if(i%resize===0){
    let next=forSize(d,pick(allSizes))
    const fields=Object.keys(next.dims)
    for(let k=0;k<5;k++){
     const key=pick(fields)
     next=adjustSize(next,key,pick(measureBounds(next,key)))
    }
    solver.retarget(garmentSpec(next,body),body,next)
   }
   if(i%grab===0){
    const id=Math.floor(rand()*spec.pins.length)
    const target=Array.from(solver.positions.slice(3*id,3*id+3),v=>v+(rand()-.5)*100)
    solver.grab(id,target)
   }
   if(i%grab===release)solver.grab(0,null)
   solver.step()
   rejected+=solver.contactStats.rejected
   const result=inspect(solver.positions)
   assert.equal(result.count,0,'crossing at frame '+i)
   assert.equal(result.degenerate.length,0,'degenerate face at frame '+i)
   assert.equal(result.limited,false)
  }
  assert.equal(rejected,0,'the stress fixture must also move without rejected steps')
 }
 test('Tee sleeve and cuff under 340 frames of pressure',()=>pressure('tee',359,340,17,21,17))
 if(extended)for(const kind of ['tee','hoodie','pants','sweater'])
  test(kind+' under 650 frames of alternating limit edits and grabs',()=>pressure(kind,3533,650,11,10,9))
}
