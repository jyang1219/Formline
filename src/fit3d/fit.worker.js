import {bodyProfile} from './body.js'
import {garmentSpec} from './garment.js'
import {createSolver} from './solver.js'
let solver
self.onmessage=({data:{d,grab,revision,buffer}})=>{
 const start=performance.now()
 let rest
 if(d){
  const profile=bodyProfile(d.body,d.bodyWaist,d.bodyHip,d.kind)
  const spec=garmentSpec(d,profile)
  if(solver){solver.retarget(spec,profile,d);rest=spec.rest.slice()}
  else solver=createSolver(spec,profile,d)
 }
 if(grab)solver.grab(...grab)
 const peak=solver.step(1/60)
 const positions=buffer?new Float32Array(buffer):new Float32Array(solver.positions.length)
 positions.set(solver.positions)
 self.postMessage({positions,peak,revision,rest,ms:performance.now()-start},rest?[positions.buffer,rest.buffer]:[positions.buffer])
}
