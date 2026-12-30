import test from 'node:test'
import assert from 'node:assert/strict'
import {Vector3} from '../src/native/three.module.js'
import {adjustSize,create,forSize,stylesFor} from '../src/model.js'
import {bodyProfile} from '../src/fit3d/body.js'
import {garmentSpec} from '../src/fit3d/garment.js'
import {createSolver} from '../src/fit3d/solver.js'
import {garmentSurface} from '../src/fit3d/surface.js'

const d={...create(stylesFor('hoodie')[0].text),mat:0,weight:400,color:0}
const body=bodyProfile(d.body,d.bodyWaist,d.bodyHip,d.kind)
const spec=garmentSpec(d,body)

test('400 gsm drop shoulder rounds the cap and gathers into both ribs across adjacent grades',()=>{
 const solver=createSolver(spec,body,d)
 const pos=id=>new Vector3().fromArray(solver.positions,3*id)
 function width(row){
  const xs=row.map(id=>pos(id).x)
  return Math.max(...xs)-Math.min(...xs)
 }
 for(const size of ['M','S','L']){
  const next=forSize(d,size)
  solver.retarget(garmentSpec(next,body),body,next)
  for(let frame=0;frame<68;frame++)solver.step()
  for(const [i,arm] of spec.sleeves.entries()){
   const yoke=spec.torso.slice(0,4).map(row=>pos(row[i?12:36]))
   const line=yoke.concat(arm.slice(0,6).map(row=>pos(row[5])))
   const spans=line.slice(1).map((p,k)=>p.clone().sub(line[k]))
   for(let k=1;k<spans.length;k++){
    const turn=spans[k].angleTo(spans[k-1])*180/Math.PI
    assert.ok(turn<(size==='M'?18:22),size+' shoulder turn '+turn)
   }
   const ratio=width(arm[15])/width(arm[19])
   assert.ok(ratio>1.6&&ratio<2.1,size+' sleeve/cuff width '+ratio)
  }
  const hem=width(spec.torso[22])/width(spec.torso[27])
  assert.ok(hem>1.06&&hem<1.21,size+' shell/waistband width '+hem)
 }
})

test('Changing the cuff releases local gathers without changing the upper sleeve or dye response',()=>{
 const view=garmentSurface(spec,d)
 const normal=view.cloth.geometry.attributes.normal.array
 const base=view.main.geometry.attributes.normal.array
 function relief(first,last){
  let sum=0
  for(const arm of spec.sleeves)for(const row of arm.slice(first,last))for(const id of row){
   for(let k=3*id;k<3*id+3;k++)sum+=(normal[k]-base[k])**2
  }
  return Math.sqrt(sum)
 }
 // Keep the solved surface fixed to isolate the crease response.
 function sample(data){
  view.style(data,spec)
  view.update(spec.rest,body,true)
  return [relief(14,18),relief(4,7)]
 }
 const initial=sample(d),open=sample(adjustSize(d,'cuff',16))
 assert.ok(open[0]<initial[0]*.65)
 assert.equal(open[1],initial[1])
 assert.deepEqual(sample({...d,color:1}),initial)
})
