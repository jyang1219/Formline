import FitWorker from './fit.worker.js?worker&inline'
import {createSolver} from './solver.js'
import {fitTargets} from './fit-targets.js'
import {allSizes,forSize} from '../model.js'
const input=({kind,dims,body,bodyHip,bodyWaist,mat,weight})=>({kind,dims,body,bodyHip,bodyWaist,mat,weight})
function otherSizes(d){
 const distance=size=>Math.abs(allSizes.indexOf(size)-allSizes.indexOf(d.size))
 return allSizes.filter(s=>s!==d.size).sort((a,b)=>distance(a)-distance(b)).map(s=>forSize(d,s).dims)
}
// Keep only the latest measurement and pull targets. A slow device can never
// build up a queue of stale slider events. Rotate and zoom remain independent.
export function stream(spec,profile,d,onFrame){
 let worker,local,busy=false,revision=0,buffer=null,pending=input(d),grab,dead=false
 const fit=fitTargets()
 let positions=new Float32Array(spec.rest),ready=false
 function fallback(){
  worker?.terminate();worker=null;busy=false
  if(dead)return
  spec=fit(d,profile)
  local=createSolver(spec,profile,d)
  if(grab)local.grab(...grab)
  positions=local.positions;ready=true
  onFrame(Number.MAX_VALUE,0,spec.rest)
 }
 function dispatch(){
  if(dead||!worker||busy)return
  busy=true
  try{
   // Send the other cuts only on startup. Include any size-specific
   // adjustments, while keeping the mannequin fixed.
   const sizes=revision===0&&pending&&d.base&&d.kind==='hoodie'?otherSizes(d):undefined
   worker.postMessage({d:pending,revision,grab,buffer,sizes},buffer?[buffer]:[])
   pending=null;buffer=null
  }catch{fallback()}
 }
 try{
  worker=new FitWorker()
  worker.onerror=e=>{e.preventDefault();fallback()}
  worker.onmessage=({data})=>{
   if(dead||!worker)return
   busy=false
   buffer=positions.buffer
   positions=data.positions;ready=true
   // A superseded pose is still a valid intermediate physics sample.
   // Don't roll back the rendered garment's rest map or allow it to sleep.
   const current=data.revision===revision
   onFrame(current?data.peak:Infinity,data.ms,current?data.rest:undefined)
   // Start the latest waiting edit as soon as the previous solve finishes.
   // Never wait another full paint interval or queue a series of old edits.
   if(pending)dispatch()
  }
 }catch{local=createSolver(spec,profile,d);positions=local.positions}
 return {
  get ready(){return ready||!!local},
  get threaded(){return !!worker},
  get positions(){return positions},
  step(){
   if(dead||busy)return
   if(local){
    const t=performance.now(),peak=local.step(1/60)
    onFrame(peak,performance.now()-t);return
   }
   dispatch()
  },
  grab(i,xyz){grab=[i,xyz];local?.grab(i,xyz)},
  retarget(p,next){
   profile=p;d=next
   pending=input(d);revision++
   if(local){
    spec=fit(d,profile)
    local.retarget(spec,p,d)
    return spec.rest
   }
   // Overlap solver work with UI updates before the next paint.
   dispatch()
  },
  dispose(){dead=true;worker?.terminate()}
 }
}
