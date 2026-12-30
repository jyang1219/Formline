// Check the final, subdivided product panels, independently of the solver.
// Run the complete grade set with node scripts/check-products.mjs or repeat
// specific cases with node scripts/check-products.mjs hoodie:0:M tee:2:XL.
import {allSizes,create,forSize,kinds,stylesFor} from '../src/model.js'
import {productPose} from '../src/fit3d/product.js'
import {clothInspector} from './intersections.js'

function* catalog(){
 for(const kind of kinds){
  for(const [variant,style] of stylesFor(kind).entries()){
   for(const size of allSizes)yield {label:[kind,variant,size].join(':'),kind,variant,style,size}
  }
 }
}

function inspectProduct(scene){
 const positions=[],faces=[],parts=[],weld=new Map()
 for(const {name,geometry} of scene.children){
  // Embroidery and topstitching are decorative meshes on the shell.
  if(!geometry?.userData.flatPanel)continue
  const xyz=geometry.attributes.position,tri=geometry.index?.array
  if(!xyz?.count||xyz.itemSize!==3||!tri?.length||tri.length%3)
   throw Error(`Invalid panel geometry on ${name}`)
  const ids=new Uint32Array(xyz.count)
  for(let i=0;i<xyz.count;i++){
   const x=xyz.getX(i),y=xyz.getY(i),z=xyz.getZ(i)
   if(!Number.isFinite(x)||!Number.isFinite(y)||!Number.isFinite(z))
    throw Error(`Nonfinite vertex on ${name} at ${i} [${x}, ${y}, ${z}]`)
   // Stitch knots and their interpolated edge points match exactly. Do
   // not merge nearby vertices across narrow folds using a tolerance.
   const key=[x,y,z].join(',')
   if(!weld.has(key)){
    weld.set(key,positions.length/3)
    positions.push(x,y,z)
   }
   ids[i]=weld.get(key)
  }
  parts.push({name,start:faces.length,tri})
  for(let i=0;i<tri.length;i+=3){
   const a=ids[tri[i]],b=ids[tri[i+1]],c=ids[tri[i+2]]
   if(a==null||b==null||c==null)throw Error(`Invalid indices on ${name} at face ${i/3}`)
   faces.push([a,b,c])
  }
 }
 if(!faces.length)throw Error('No textile panels found')
 const mass=new Float32Array(weld.size).fill(1)
 const report=clothInspector(faces,mass).inspect(new Float32Array(positions))
 function describe(face){
  const {name,start,tri}=parts.findLast(part=>part.start<=face)
  const local=face-start
  return `${name} face ${local} [${tri.subarray(3*local,3*local+3)}]`
 }
 const problems=[]
 if(report.limited)problems.push('Triangle inspection stopped before covering the mesh')
 if(report.degenerate.length){
  problems.push(`${report.degenerate.length} degenerate faces`)
  problems.push(...report.degenerate.slice(0,3).map(describe))
 }
 if(report.count){
  problems.push(`${report.count} intersecting face pairs`)
  problems.push(...report.pairs.slice(0,5).map(([a,b])=>describe(a)+' vs '+describe(b)))
 }
 if(problems.length)throw Error(problems.join('\n  '))
 return faces.length
}

const cases=[...catalog()],selected=new Set(process.argv.slice(2))
for(const label of selected){
 if(!cases.some(item=>item.label===label))throw Error(`Unknown case ${label}. Expected kind:variant:size, e.g. pants:0:M`)
}
let total=0,failed=0,triangles=0
for(const {label,kind,variant,style,size} of cases){
 if(selected.size&&!selected.has(label))continue
 total++
 try{
  const d=forSize(create(style.text),size)
  if(d.kind!==kind||d.variant!==variant||d.size!==size)
   throw Error(`Preset resolved to ${d.kind}:${d.variant}:${d.size}`)
  triangles+=inspectProduct(productPose(d).scene)
 }catch(error){
  failed++
  console.error(label,error.message)
 }
}
console.log({total,failed,passed:total-failed,trianglesPassed:triangles})
process.exitCode=failed||!total?1:0
