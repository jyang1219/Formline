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
 function relief(first,last,panels=spec.sleeves){
  let sum=0
  for(const panel of panels)for(const row of panel.slice(first,last))for(const id of row){
   for(let k=3*id;k<3*id+3;k++)sum+=(normal[k]-base[k])**2
  }
  return Math.sqrt(sum)
 }
 // Keep the solved surface fixed to isolate the crease response.
 function sample(data){
  view.style(data,spec)
  view.update(spec.rest,body,true)
  return [relief(14,18),relief(4,7),relief(22,26,[spec.torso])]
 }
 const initial=sample(d),open=sample(adjustSize(d,'cuff',16))
 assert.ok(open[0]<initial[0]*.65)
 assert.equal(open[1],initial[1])
 assert.equal(open[2],initial[2])
 const snug=sample(adjustSize(d,'hem',d.body))
 assert.equal(snug[0],initial[0])
 assert.ok(snug[2]<initial[2]*.65)
 assert.deepEqual(sample({...d,color:1}),initial)
})

test('The elbow stays near the joint as the cut length changes and the ribs turn in smoothly',()=>{
 const solver=createSolver(spec,body,d)
 const pos=id=>new Vector3().fromArray(solver.positions,3*id)
 function peakTurn(line){
  const pts=line.map(pos)
  const spans=pts.slice(1).map((p,i)=>p.clone().sub(pts[i]))
  return Math.max(...spans.slice(1).map((p,i)=>p.angleTo(spans[i])*180/Math.PI))
 }
 for(const change of [-4,0,4]){
  const next=adjustSize(d,'sleeve',d.dims.sleeve+change)
  solver.retarget(garmentSpec(next,body),body,next)
  for(let i=0;i<68;i++)solver.step()
  for(const [i,arm] of spec.sleeves.entries()){
   // Find the actual hollow on the front of the settled sleeve.
   // The row carrying that hollow may change when fabric is added.
   const front=arm.slice(7,16).map(row=>pos(row[29]))
   const hinge=front.reduce((a,b)=>a.z<b.z?a:b)
   assert.ok(hinge.y< -35&&hinge.y> -42,'elbow at '+hinge.y+' cm')
   assert.ok(front[0].z-hinge.z>1.5)
   const sleeve=peakTurn(arm.slice(3,20).map(row=>row[5]))
   const waist=peakTurn(spec.torso.slice(19,29).map(row=>row[i?12:36]))
   assert.ok(sleeve<18,'sleeve turn '+sleeve)
   assert.ok(waist<25,'waist turn '+waist)
  }
 }
})
