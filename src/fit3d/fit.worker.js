import {bodyProfile} from './body.js'
import {fitTargets,packFit,fitBuffers} from './fit-targets.js'
import {createSolver} from './solver.js'
const fit=fitTargets()
let solver,warm,idle=0,baseline,mannequin
// Garment grading leaves the mannequin unchanged. Avoid rebuilding its
// sampled contact profile for every slider event on both threads.
function body(d){
 const {body,bodyWaist,bodyHip,kind}=d
 if(!mannequin||mannequin.body!==body||mannequin.bodyWaist!==bodyWaist||mannequin.bodyHip!==bodyHip||mannequin.kind!==kind)
  mannequin={body,bodyWaist,bodyHip,kind,profile:bodyProfile(body,bodyWaist,bodyHip,kind)}
 return mannequin.profile
}
self.onmessage=({data:{d,grab,revision,buffer,sizes,prepare,prepared}})=>{
 const start=performance.now()
 let rest
 if(d){
  const profile=body(d)
  const spec=fit(d,profile,!!sizes,prepared)
  if(prepare){
   if(prepare==='prime'){
    baseline=spec.links
    self.postMessage({primed:true})
   }else if(baseline===spec.links){
    const target=packFit(spec)
    self.postMessage({revision,target},fitBuffers(target))
   }else self.postMessage({revision})
   return
  }
  warm=sizes?{d,profile,sizes}:null
  if(solver)solver.retarget(spec,profile,d)
  else solver=createSolver(spec,profile,d)
  // A user can change size while the worker is starting. The display
  // already owns the original rest frame, but not any subsequent one.
  if(revision)rest=spec.rest.slice()
 }
 if(grab)solver.grab(...grab)
 const peak=solver.step(1/60)
 const positions=buffer?new Float32Array(buffer):new Float32Array(solver.positions.length)
 positions.set(solver.positions)
 self.postMessage({positions,peak,revision,rest,ms:performance.now()-start},rest?[positions.buffer,rest.buffer]:[positions.buffer])
 // Prepare one neighbouring size between unedited frames, after handing
 // the current frame back to the UI. Stop on first interaction.
 if(grab)warm=null
 if(warm&&!d&&++idle%4===0){
  fit({...warm.d,dims:warm.sizes.shift()},warm.profile,true)
  if(!warm.sizes.length)warm=null
 }
}
