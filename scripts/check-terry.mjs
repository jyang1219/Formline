// Compare flat specifications with paths through the settled shell. The
// sources report different landmarks. A missing chest is never inferred
// from the wearer's height or weight. No fit is a measured 3D scan.
import {create,adjustSize,sample} from '../src/model.js'
import {bodyProfile} from '../src/fit3d/body.js'
import {garmentSpec} from '../src/fit3d/garment.js'
import {createSolver} from '../src/fit3d/solver.js'
import {minimalTerry,relaxedTerry,centralTerry} from '../src/fit3d/terry.js'
import {clothInspector} from './intersections.js'
const round=x=>+x.toFixed(2)
function check(label,ref){
 const {wearer,measures,source}=ref,size=wearer?.size??'M'
 let d=create(sample,'',size)
 const inputs=measures?.[size]||{}
 for(const [k,v] of Object.entries(inputs))d=adjustSize(d,k,v)
 if(wearer?.chest)d={...d,body:wearer.chest}
 const profile=bodyProfile(d.body,d.bodyWaist,d.bodyHip,d.kind)
 const spec=garmentSpec(d,profile),solver=createSolver(spec,profile,d)
 for(let step=0;step<68;step++)solver.step(1/60)
 const p=solver.positions
 const path=ids=>{
  let length=0
  for(let i=1;i<ids.length;i++){
   const a=ids[i-1]*3,b=ids[i]*3
   length+=Math.hypot(p[a]-p[b],p[a+1]-p[b+1],p[a+2]-p[b+2])
  }
  return length
 }
 const faces=Array.from({length:spec.tri.length/3},(_,i)=>Array.from(spec.tri.subarray(i*3,i*3+3)))
 const cross=clothInspector(faces,spec.pins.map(x=>1-x)).inspect(p)
 if(cross.count||cross.limited||cross.degenerate.length||!p.every(Number.isFinite))
  throw new Error('Invalid drape for '+label+' ('+cross.count+' crossings)')
 const ring=spec.torso[11]
 const chest=path([...ring,ring[0]]),back=path(spec.torso.map(r=>r[24]))
 const arms=spec.sleeves.map(arm=>path(arm.map(r=>r[5])))
 const sleeve=(arms[0]+arms[1])*.5
 const solved={chest,length:back,sleeve}
 const result={label,source,size,publishedBody:wearer,flatInputsCm:inputs,formChestCm:round(d.body),
  chestSource:wearer?.chest?'published':'US preset',easeCm:round(d.dims.chest-d.body)}
 for(const field in solved){
  const target=d.dims[field]
  result[field]={flatCm:round(target),pathCm:round(solved[field]),differenceCm:round(solved[field]-target)}
 }
 return result
}
console.log(JSON.stringify([
 check('Formline FT-400',{}),
 check('Ninepine Relaxed Serif',relaxedTerry),
 check('Konna Minimal, brushed',minimalTerry),
 check('UNIT Central wearer, Formline cut',centralTerry)
],null,2))
