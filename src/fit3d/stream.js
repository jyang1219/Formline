import FitWorker from './fit.worker.js?worker&inline'
import {createSolver} from './solver.js'
import {garmentSpec} from './garment.js'
const input=({kind,dims,body,bodyHip,bodyWaist,mat,weight})=>({kind,dims,body,bodyHip,bodyWaist,mat,weight})
// Keep only the latest measurement and pull targets. A slow device can never
// build up a queue of stale slider events. Rotate and zoom remain independent.
export function stream(spec,profile,d,onFrame){
 let worker,local,busy=false,revision=0,buffer=null,pending=input(d),grab,dead=false
 let positions=new Float32Array(spec.rest),ready=false
 function fallback(){
  worker?.terminate();worker=null;busy=false
  if(dead)return
  spec=garmentSpec(d,profile)
  local=createSolver(spec,profile,d)
  if(grab)local.grab(...grab)
  positions=local.positions;ready=true
  onFrame(Number.MAX_VALUE,0,spec.rest)
 }
 try{
  worker=new FitWorker()
  worker.onerror=e=>{e.preventDefault();fallback()}
  worker.onmessage=({data})=>{
   if(dead||!worker)return
   busy=false
   buffer=positions.buffer
   positions=data.positions;ready=true
   onFrame(data.revision===revision?data.peak:Infinity,data.ms,data.rest)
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
   busy=true
   try{
    worker.postMessage({d:pending,revision,grab,buffer},buffer?[buffer]:[])
    pending=null;buffer=null
   }catch{fallback()}
  },
  grab(i,xyz){grab=[i,xyz];local?.grab(i,xyz)},
  retarget(p,next){
   profile=p;d=next
   pending=input(d);revision++
   if(local){
    spec=garmentSpec(d,profile)
    local.retarget(spec,p,d)
    return spec.rest
   }
  },
  dispose(){dead=true;worker?.terminate()}
 }
}
