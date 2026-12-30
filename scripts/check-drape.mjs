// Independent triangle tests on both the solved cloth and the actual drawing mesh.
import {clothInspector} from './intersections.js'
import {create,kinds,stylesFor,forSize,adjustSize,allSizes,measureBounds} from '../src/model.js'
import {bodyProfile} from '../src/fit3d/body.js'
import {garmentSpec} from '../src/fit3d/garment.js'
import {garmentSurface} from '../src/fit3d/surface.js'
import {createSolver} from '../src/fit3d/solver.js'

function setup(d){
 const profile=bodyProfile(d.body,d.bodyWaist,d.bodyHip,d.kind),spec=garmentSpec(d,profile)
 const surface=garmentSurface(spec,d),s=createSolver(spec,profile,d)
 const faces=Array.from({length:spec.tri.length/3},(_,i)=>Array.from(spec.tri.slice(3*i,3*i+3)))
 const inspector=clothInspector(faces,spec.pins.map(a=>1-a))
 const draw=surface.cloth.geometry
 const ix=draw.index.array,triangles=Array.from({length:ix.length/3},(_,i)=>Array.from(ix.subarray(i*3,i*3+3)))
 const visible=clothInspector(triangles,new Float32Array(draw.attributes.position.count).fill(1))
 function inspect(){
  surface.update(s.positions,profile,true)
  const shown=draw.attributes.position.array
  return [s.positions,shown].map((p,i)=>{
   const out=(i?visible:inspector).inspect(p)
   if(out.limited||out.degenerate.length)throw Error("Incomplete mesh audit or degenerate face")
   if(!p.every(Number.isFinite))throw Error('Nonfinite mesh')
   const count=out.count
   const field=id=>spec.fields[i?draw.userData.sourceFaces[id]:id]
   const types=[...new Set(out.pairs.map(([a,b])=>[field(a),field(b)].sort().join('/')))]
   const test=p.slice()
   let body=0
   // Contact regions are defined at simulation points only. Audit all
   // four visible subtriangles above, and the original body samples here.
   for(let a=0;a<s.positions.length;a+=3){
    if(profile.project(test,a,spec.regions[a/3],0)&&Math.hypot(test[a]-p[a],test[a+2]-p[a+2])>.05)body++
   }
   return {count,types,body}
  })
 }
 return {s,profile,spec,inspect,surface}
}
const combos=process.argv.includes('combos')
const grid=process.argv.includes('grid'),extreme=process.argv.includes('limits')
let total=0,failed=0
for(const kind of kinds){
 const original=create(stylesFor(kind)[0].text)
 if(grid||extreme||combos){
  function run(d,scenario){
   const {inspect}=setup(d)
   const both=inspect()
   total++
   if(both.some(o=>o.count||o.body)){
    failed++
    console.log(kind,scenario,d.size,...both.map(o=>[o.count,o.types.join(','),o.body].join(':')))
   }
  }
  if(grid)for(const v of stylesFor(kind))for(const size of allSizes){
   run(create(v.text,'',size),v.title+' same')
   run(forSize(create(v.text),size),v.title+' fixed')
  }
  if(combos)for(const v of stylesFor(kind))for(const size of ['XXS','XXXL'])for(const form of ['M',size]){
   let d=forSize(create(v.text,'',form),size)
   for(const field of Object.keys(d.dims))d=adjustSize(d,field,size==='XXS'?0:500)
   run(d,v.title+' all limits '+form)
  }
  if(extreme)for(const field of Object.keys(original.dims)){
   for(const val of measureBounds(original,field))run(adjustSize(original,field,val),field+' '+val)
  }
  continue
 }
 let d=original
 const {s,profile,spec,inspect,surface}=setup(d)
 const timings=[],stats=[0,0,0,0],types=[new Set(),new Set()]
 const handle=kind==='pants'?spec.legs[1].at(-1)[8]:kind==='hoodie'?spec.hood[24][9]:spec.sleeves[1].at(-1)[8]
 const field=kind==='pants'?'opening':kind==='hoodie'?'hood':'sleeve'
 let target
 function change(next){
  d=next
  const shape=garmentSpec(d,profile)
  s.retarget(shape,profile,d)
  surface.style(d,shape)
 }
 let corrected=0,steps=0
 for(let n=0;n<150;n++){
  if(n%6===0&&n<30)change(forSize(original,['XXS','XXXL','XS','XXL','M'][n/6]))
  if(n>=30&&n<64)change(adjustSize(original,field,original.dims[field]+7*Math.sin((n-30)*Math.PI/11)))
  if(n===70)target=s.positions.slice(handle*3,handle*3+3)
  if(n>=70&&n<109){
   const u=(n-70)/38
   s.grab(handle,[target[0]+(kind==='hoodie'?1:-1)*20*Math.sin(Math.PI*u),target[1]+30*Math.sin(Math.PI*u),target[2]+10*Math.sin(2*Math.PI*u)])
  }
  if(n===109)s.grab(handle,null)
  const start=performance.now()
  s.step(1/60)
  timings.push(performance.now()-start)
  corrected+=s.contactStats.swept
  if(s.contactStats.limited)steps++
  const both=inspect()
  total++
  if(both.some(o=>o.count||o.body))failed++
  for(const [i,{count,types:areas,body}] of both.entries()){
   stats[i]=Math.max(stats[i],count)
   stats[2+i]=Math.max(stats[2+i],body)
   areas.forEach(k=>types[i].add(k))
   if(count&&process.argv.includes('detail'))console.log(n,kind,i,count,areas)
  }
 }
 timings.sort((a,b)=>a-b)
 console.log({kind,median:timings[75].toFixed(1),p95:timings[142].toFixed(1),corrected,steps,stats,types:types.map(v=>[...v].join())})
}
console.log({total,failed})
process.exitCode=failed?1:0
