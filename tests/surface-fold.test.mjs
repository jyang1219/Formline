import test from 'node:test'
import assert from 'node:assert/strict'
import {create,stylesFor,forSize,adjustSize} from '../src/model.js'
import {createBody} from '../src/fit3d/body.js'
import {garmentSpec} from '../src/fit3d/garment.js'
import {garmentSurface} from '../src/fit3d/surface.js'
import {createSolver} from '../src/fit3d/solver.js'
import {clothInspector} from '../scripts/intersections.js'

function setup(size,thin=false){
 const base=forSize(create(stylesFor('hoodie')[0].text),size)
 const d={...(thin?{...adjustSize(base,'pocket',50),mat:4,weight:130}:base),pocket:true,embroidery:true}
 const {profile,group}=createBody(d.body,d.bodyWaist,d.bodyHip,'hoodie')
 const spec=garmentSpec(d,profile),solver=createSolver(spec,profile,d),view=garmentSurface(spec,d)
 view.update(solver.positions,profile,true)
 const trims=[view.pocket,view.group.getObjectByName('Embroidery')]
 for(const part of trims)assert.ok(part.visible&&part.geometry.index.count>0)
 return {profile,group,spec,solver,view,trims}
}

// Use actual indexed draw geometry. Include both overlays, the solved cloth,
// skin and mannequin trousers. The sewn welts intentionally straddle seams.
function audit({view,group,trims}){
 const faces=[],parts=[...trims,view.main,...group.children]
 let vertices=0,clothFaces=0
 for(const part of parts){
  const g=part.geometry,idx=g.index.array
  for(let i=0;i<idx.length;i+=3)faces.push([idx[i]+vertices,idx[i+1]+vertices,idx[i+2]+vertices])
  vertices+=g.attributes.position.count
  if(part===view.main)clothFaces=faces.length
 }
 const points=new Float32Array(vertices*3)
 const inspector=clothInspector(faces,new Float32Array(vertices).fill(1),4,clothFaces)
 return label=>{
  let offset=0
  for(const part of parts){
   const x=part.geometry.attributes.position.array
   points.set(x,offset)
   offset+=x.length
  }
  const result=inspector.inspect(points)
  assert.ok(!result.limited&&points.every(Number.isFinite),label)
  assert.equal(result.degenerate.filter(i=>i<clothFaces).length,0,label)
  assert.equal(result.count,0,label+' '+JSON.stringify(result.pairs.slice(0,3)))
 }
}

test('Pocket and embroidery rotate with their supporting triangles, including through a complete reversal',()=>{
 const {view,solver,trims}=setup('M')
 const before=trims.map(part=>part.geometry.attributes.position.array.slice())
 const rotated=solver.positions.map((v,i)=>i%3===1?v:-v)
 view.update(rotated)
 for(const [i,part] of trims.entries()){
  const p=part.geometry.attributes.position.array
  for(const id of new Set(part.geometry.index.array)){
   for(let j=3*id;j<3*id+3;j++)assert.ok(Math.abs(p[j]-(j%3===1?1:-1)*before[i][j])<1e-4)
  }
 }
})

const stress=process.env.FORMLINE_TRIM_STRESS==='1'
test('A broad pocket and embroidered strokes stay clear of the front panel and body during hard pulls',()=>{
 const moves=[[24,0,4,28,3],[24,7,-26,27,4],[24,3,-6,22,17],[20,1,21,32,-9],
  [18,4,35,-8,4],[15,3,-35,19,5],[12,0,12,-18,9],[9,2,12,-12,6],
  [8,4,-7,19,25],[8,0,18,18,6],[8,3,-15,-6,1],[21,45,20,22,-2]]
 for(const size of stress?['XXS','M','XS','L','XXXL']:['XXS']){
  const state=setup(size,true),{solver,spec,view,profile}=state
  const check=audit(state)
  let id,peak=0
  for(let i=0;i<(stress?40*moves.length:80);i++){
   if(i%40===5){
    const [r,j,u,v,w]=moves[Math.floor(i/40)]
    id=spec.torso[r][j]
    const [x,y,z]=solver.positions.slice(3*id,3*id+3)
    solver.grab(id,[x+u,y+v,z+w])
   }
   if(i%40===29)solver.grab(id,null)
   if(i)peak=Math.max(peak,solver.step())
   if(!stress&&i%3)continue
   view.update(solver.positions,profile)
   check(size+' frame '+i)
  }
  assert.ok(peak>.2,'The cloth must actually move under pressure')
 }
})
