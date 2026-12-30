import {garmentSpec} from './garment.js'
import {prepareFitMetric} from './solver.js'

// Pocket width changes the attached appliqué only. The live solver's shell
// and its pattern metrics do not include the pocket.
export function fitKey(d){
 const {pocket,...shell}=d.dims
 return JSON.stringify([d.kind,d.body,d.bodyWaist,d.bodyHip,d.mat,d.weight,shell])
}

// A worker owns one topology per garment. Retain only the typed target
// arrays for up to eight graded sizes and the last eight custom fits, so
// dragging a slider doesn't evict the size run. Positions, velocities, cloth
// contacts and constraints always belong to the running solver.
export function fitTargets(){
 const recent=new Map(),sizes=new Map()
 let template
 return (d,profile,graded=false,prepared)=>{
  const key=fitKey(d)
  const cache=graded||sizes.has(key)?sizes:recent
  let shape=sizes.get(key)||recent.get(key)
  if(shape)recent.delete(key)
  else if(prepared&&template){
   const {rest,pins,regions,key:metricKey,goal,compliance}=prepared
   shape={rest,pins,regions,fitMetric:{rest,links:template.links,key:metricKey,goal,compliance}}
  }else{
   const next=garmentSpec(d,profile)
   if(!template)template=next
   else if(!sharedLayout(template,next)){
    recent.clear()
    sizes.clear()
    template=next
   }
   const {rest,pins,regions}=next
   shape={rest,pins,regions}
   shape.fitMetric=prepareFitMetric({...template,...shape},d)
  }
  if(!cache.has(key)&&cache.size>=8)cache.delete(cache.keys().next().value)
  cache.set(key,shape)
  return {...template,...shape}
 }
}

// Only changed arrays cross the worker boundary. Transfer copies, leaving
// the bounded cut cache intact if a slider reverses direction.
export function packFit(spec){
 const {rest,pins,regions,fitMetric:{goal,compliance,key}}=spec
 return {rest:rest.slice(),pins:pins.slice(),regions:regions.slice(),goal:goal.slice(),compliance:compliance.slice(),key}
}
export const fitBuffers=({rest,pins,regions,goal,compliance})=>[rest.buffer,pins.buffer,regions.buffer,goal.buffer,compliance.buffer]

function sharedLayout(a,b){
 if(a.kind!==b.kind||a.tri.length!==b.tri.length||a.links.length!==b.links.length)return false
 for(let i=0;i<a.tri.length;i++)if(a.tri[i]!==b.tri[i])return false
 for(let i=0;i<a.links.length;i++){
  const x=a.links[i],y=b.links[i]
  if(x[0]!==y[0]||x[1]!==y[1]||x[2]!==y[2]||x[3]!==y[3])return false
 }
 return true
}
