import {test} from 'node:test'
import assert from 'node:assert/strict'
import {create,sample,allSizes,forSize,adjustSize,stylesFor} from '../src/model.js'
import {bodyProfile} from '../src/fit3d/body.js'
import {garmentSpec} from '../src/fit3d/garment.js'
import {fitTargets,fitKey} from '../src/fit3d/fit-targets.js'
import {createSolver} from '../src/fit3d/solver.js'

const profile=d=>bodyProfile(d.body,d.bodyWaist,d.bodyHip,d.kind)

test('Revisiting all eight sizes reuses only the fitting targets, with distinct body, fabric and edited fits',()=>{
 const d={...create(sample),weight:400},fit=fitTargets()
 const targets=allSizes.map(size=>forSize(d,size)).map(p=>fit(p,profile(p)))
 for(const [i,size] of allSizes.entries()){
  const current=forSize(d,size),body=profile(current),again=fit(current,body)
  assert.equal(again.rest,targets[i].rest)
  assert.equal(again.links,targets[0].links)
  assert.deepEqual(again.rest,garmentSpec(current,body).rest)
 }
 const changedBody={...d,body:d.body+4}
 const chest=adjustSize(d,'chest',d.dims.chest+2)
 for(const change of [chest,changedBody,{...d,weight:320},{...d,mat:2}]){
  const p=profile(change),adjusted=fit(change,p)
  assert.notEqual(adjusted.rest,targets[3].rest)
  assert.deepEqual(adjusted.rest,garmentSpec(change,p).rest)
 }
 const small=forSize(d,'XXS')
 assert.notEqual(fit(small,profile(small)).rest,targets[0].rest)
})

test('Pocket-only changes preserve the solver shell. All graded shapes keep their exact constraints',()=>{
 const d=create(sample),body=profile(d),wider=adjustSize(d,'pocket',d.dims.pocket+2)
 assert.equal(fitKey(d),fitKey(wider))
 assert.deepEqual(garmentSpec(d,body).rest,garmentSpec(wider,body).rest)
 for(const kind of ['tee','pants','sweater','hoodie']){
  const project=create(stylesFor(kind)[0].text),fit=fitTargets()
  const small=forSize(project,'XXS')
  fit(small,profile(small))
  const next=forSize(project,'XXXL'),p=profile(next)
  const cached=fit(next,p),fresh=garmentSpec(next,p)
  for(const key of ['links','tri','pins','regions','rest'])assert.deepEqual(cached[key],fresh[key])
 }
})

test('Prepared grading survives long drags and preserves every solver position on size and local edits',()=>{
 const d=create(sample),body=profile(d),fit=fitTargets()
 const cuts=allSizes.map(size=>forSize(d,size))
 const originals=cuts.map(cut=>fit(cut,profile(cut),true))
 const a=createSolver(fit(d,body),body,d)
 const b=createSolver(garmentSpec(d,body),body,d)
 const edits=Array.from({length:12},(_,i)=>adjustSize(d,'chest',d.dims.chest+i*.5))
 for(const edit of [...edits,...cuts,{...d,weight:315},{...d,mat:2},adjustSize(d,'sleeve',58.635),d]){
  const p=profile(edit)
  a.retarget(fit(edit,p),p,edit)
  b.retarget(garmentSpec(edit,p),p,edit)
  assert.equal(a.step(1/60),b.step(1/60))
  assert.deepEqual(a.positions,b.positions)
 }
 for(const [i,cut] of cuts.entries())assert.equal(fit(cut,profile(cut)).fitMetric,originals[i].fitMetric)
})

test('Fitting runs immediately, coalesces rapid edits and presents only the latest rest frame',async t=>{
 const {registerHooks}=await import('node:module')
 if(!registerHooks)return t.skip('Node 22.15+ required to load the Vite worker stub')
 // Exercise the actual worker and solver. Control completion order while
 // using structuredClone transfers, including real buffer detachment.
 let worker
 const messages=[],frames=[],workers=[]
 const prev=Object.getOwnPropertyDescriptor(globalThis,'self')
 globalThis.self={
  postMessage(data,transfer){worker.onmessage({data:structuredClone(data,{transfer})})}
 }
 t.after(()=>{if(prev)Object.defineProperty(globalThis,'self',prev);else delete globalThis.self})
 await import('../src/fit3d/fit.worker.js')
 globalThis.FormlineTestWorker=class{
  constructor(){worker=this;workers.push(this)}
  postMessage(data,transfer=[]){messages.push({...structuredClone(data,{transfer}),sender:this})}
  terminate(){this.stopped=true}
 }
 t.after(()=>{delete globalThis.FormlineTestWorker})
 const hooks=registerHooks({load(url,ctx,next){
  if(url.endsWith('fit.worker.js?worker&inline'))return {
   shortCircuit:true,format:'module',source:'export default globalThis.FormlineTestWorker'
  }
  return next(url,ctx)
 }})
 t.after(()=>hooks.deregister())
 const {stream}=await import('../src/fit3d/stream.js')
 const d=create(sample),body=profile(d),spec=garmentSpec(d,body)
 const s=stream(spec,body,d,(peak,ms,rest)=>frames.push({peak,rest}))
 const first=forSize(d,'XS')
 const deliver=()=>self.onmessage({data:messages.shift()})
 s.retarget(profile(first),first)
 assert.equal(messages.length,1,'start before the next paint')
 deliver()
 assert.deepEqual(frames[0].rest,garmentSpec(first,profile(first)).rest)
 const firstBuffer=s.positions.buffer
 s.step()
 let last
 for(let i=0;i<40;i++){
  last=adjustSize(d,'chest',d.dims.chest+Math.sin(i)*8)
  s.retarget(body,last)
 }
 assert.equal(messages.length,1)
 deliver()
 assert.equal(messages.length,1,'send latest immediately on completion')
 assert.equal(firstBuffer.byteLength,0)
 assert.deepEqual(messages[0].d.dims,last.dims)
 s.retarget(profile(first),first)
 deliver()
 assert.equal(frames.at(-1).peak,Infinity)
 assert.equal(frames.at(-1).rest,undefined)
 assert.equal(messages.length,1)
 deliver()
 assert.equal(messages.length,0)
 assert.deepEqual(frames.at(-1).rest,frames[0].rest)
 assert.ok(Number.isFinite(frames.at(-1).peak))
 assert.ok(s.positions.every(Number.isFinite))
 s.retarget(body,last)
 s.dispose()
 const draws=frames.length
 deliver()
 assert.equal(worker.stopped,true)
 assert.equal(frames.length,draws)

 // Exercise the multicore path with independent worker module instances.
 // Force both possible completion orders and interrupt a cut with a grade.
 const prevWindow=Object.getOwnPropertyDescriptor(globalThis,'window')
 globalThis.window={navigator:{hardwareConcurrency:4}}
 t.after(()=>{if(prevWindow)Object.defineProperty(globalThis,'window',prevWindow);else delete globalThis.window})
 await import('../src/fit3d/fit.worker.js?primary')
 const primary=self.onmessage
 await import('../src/fit3d/fit.worker.js?tailor')
 const helper=self.onmessage
 const parallel=stream(spec,body,d,(peak,ms,rest)=>frames.push({peak,rest}))
 parallel.step()
 const [main,tailor]=workers.slice(1)
 function finish(sender){
  const i=messages.findIndex(m=>m.sender===sender)
  assert.notEqual(i,-1)
  const data=messages.splice(i,1)[0]
  worker=sender
  if(sender===main)primary({data})
  else helper({data})
  return data
 }
 finish(main);finish(tailor)
 const edit=i=>adjustSize(d,'chest',d.dims.chest+i)
 parallel.retarget(body,edit(1))
 parallel.retarget(body,edit(2))
 parallel.retarget(body,edit(3))
 assert.equal(messages.length,2)
 finish(tailor);finish(main)
 assert.equal(messages.length,2)
 const second=finish(main)
 assert.ok(second.prepared)
 assert.deepEqual(second.prepared.rest,garmentSpec(edit(2),body).rest)
 assert.equal(messages.length,1)
 finish(tailor);finish(main)
 assert.deepEqual(frames.at(-1).rest,garmentSpec(edit(3),body).rest)
 const reference=createSolver(spec,body,d)
 reference.step()
 for(let i=1;i<=3;i++){
  reference.retarget(garmentSpec(edit(i),body),body,edit(i))
  reference.step()
 }
 assert.deepEqual(parallel.positions,reference.positions)
 parallel.retarget(body,edit(4))
 parallel.retarget(body,edit(5))
 parallel.retarget(profile(first),first)
 finish(main);finish(main);finish(tailor)
 assert.equal(messages.length,0)
 assert.deepEqual(frames.at(-1).rest,garmentSpec(first,profile(first)).rest)
 parallel.retarget(body,d)
 parallel.retarget(body,edit(1))
 finish(main)
 tailor.onerror({preventDefault(){}})
 assert.equal(tailor.stopped,true)
 finish(main)
 assert.deepEqual(frames.at(-1).rest,garmentSpec(edit(1),body).rest)
 parallel.dispose()
 assert.equal(main.stopped,true)
 // Discard work queued on the terminated helper before creating new jobs.
 assert.ok(messages.every(m=>m.sender.stopped))
 messages.length=0

 // After four idle frames the worker has prepared US S next to the initial
 // US M. Its shape must be exactly that of a cold start for the same size.
 globalThis.window.navigator.hardwareConcurrency=1
 for(const kind of ['tee','sweater','hoodie','pants']){
  await import('../src/fit3d/fit.worker.js?warm='+kind)
  const base=create(stylesFor(kind)[0].text),p=profile(base)
  const warm=stream(garmentSpec(base,p),p,base,(peak,ms,rest)=>frames.push({peak,rest}))
  warm.step()
  const sizes=messages[0].sizes
  assert.equal(sizes.length,7)
  for(const size of allSizes.filter(s=>s!==base.size)){
   const target=forSize(base,size)
   const msg=sizes.find(x=>x.body===target.body)
   assert.equal(msg.bodyWaist,target.bodyWaist)
   assert.equal(msg.bodyHip,target.bodyHip)
   assert.deepEqual(msg.dims,target.dims)
  }
  deliver()
  for(let i=0;i<4;i++){warm.step();deliver()}
  const smaller=forSize(base,'S')
  warm.retarget(profile(smaller),smaller)
  deliver()
  assert.deepEqual(frames.at(-1).rest,garmentSpec(smaller,profile(smaller)).rest)
  warm.dispose()
 }
})
