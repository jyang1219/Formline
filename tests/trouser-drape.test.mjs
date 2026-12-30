import assert from 'node:assert/strict'
import test from 'node:test'
import {adjustSize,create,stylesFor} from '../src/model.js'
import {bodyProfile} from '../src/fit3d/body.js'
import {pantsSpec} from '../src/fit3d/pants.js'
import {createSolver} from '../src/fit3d/solver.js'

const design=create(stylesFor('pants')[0].text)

function shoeBreak(inseam,weight){
 const d={...adjustSize(design,'inseam',inseam),weight}
 const profile=bodyProfile(d.body,d.bodyWaist,d.bodyHip,d.kind)
 const spec=pantsSpec(d,profile),sim=createSolver(spec,profile,d)
 for(let frame=0;frame<58;frame++)sim.step()
 return spec.legs.map(leg=>{
  // Sample the front grain above the hem. Measure each crest above a
  // chord through its neighbours, to discount the taper of the leg.
  const z=leg.slice(-8).map(row=>sim.positions[3*row[3]+2])
  return Math.max(...[2,3,4].map(i=>z[i]-(z[i-2]+z[i+2])/2))
 })
}

test('Trouser hems break over the instep only with surplus inseam, with softer folds in heavy twill',()=>{
 const cropped=shoeBreak(72,240),long=shoeBreak(80,240),heavy=shoeBreak(80,420)
 for(const i of [0,1]){
  assert.ok(Math.abs(cropped[i])<.35,'a cropped hem hangs straight')
  assert.ok(long[i]>.65&&long[i]<2.5,'surplus length forms a bounded fold')
  assert.ok(heavy[i]>.3&&heavy[i]<long[i]-.15,'stiffer cloth has less amplitude')
 }
})

test('Trouser front rise follows the saddle for each standard cut',()=>{
 for(const style of stylesFor('pants')){
  const d=create(style.text),s=pantsSpec(d)
  const ids=[...s.seat.map(row=>row[0]),...s.legs[0][0].slice(30).reverse()]
  const arc=ids.slice(1).reduce((sum,id,i)=>sum+Math.hypot(...[0,1,2].map(k=>
   s.rest[3*id+k]-s.rest[3*ids[i]+k])),0)
  assert.ok(Math.abs(arc-d.dims.rise)<1,style.title+' front rise measured '+arc+' cm')
 }
})
