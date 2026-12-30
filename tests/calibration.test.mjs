import test from 'node:test'
import assert from 'node:assert/strict'
import {swatch,fabricResponse} from '../src/fit3d/calibration.js'
import {create,stylesFor} from '../src/model.js'
import {bodyProfile} from '../src/fit3d/body.js'
import {garmentSpec} from '../src/fit3d/garment.js'
import {garmentSurface} from '../src/fit3d/surface.js'
import {createSolver} from '../src/fit3d/solver.js'
import {clothInspector} from '../scripts/intersections.js'

test('Cusick anchors preserve measured units and clamp the reference at both ends',()=>{
 assert.equal(swatch(4,146).dc,40.1)
 assert.equal(swatch(4,211).height,26.66)
 assert.equal(swatch(4,276).folds,7.29)
 assert.deepEqual(swatch(4,190).ids,['K-19','K-10'])
 assert.ok(Math.abs(swatch(4,190).mm-(.51+.01*44/65))<1e-9)
 assert.deepEqual(swatch(0,400),swatch(0,389))
 assert.deepEqual(swatch(6,130),swatch(6,255))
 assert.equal(swatch(5,330).ids[0],'K-43')
 for(let mat=0;mat<7;mat++)for(const weight of [125,190,330,400,600]){
  const r=fabricResponse({mat,weight})
  assert.ok(Object.values(r).every(Number.isFinite))
  assert.ok(r.grain>=1&&r.grain<2)
  assert.ok(Math.abs(r.skin)<.067)
 }
 assert.ok(fabricResponse({mat:5,weight:330}).grain>1)
 assert.ok(fabricResponse({mat:4,weight:220}).compliance>fabricResponse({mat:6,weight:220}).compliance)
})

test('Changing the swatch refreshes fold samples and physics without invalidating a project',()=>{
 const d=create(stylesFor('tee')[0].text)
 const body=bodyProfile(d.body,d.bodyWaist,d.bodyHip,d.kind)
 const spec=garmentSpec(d,body),outfit=garmentSurface(spec,d)
 const copy=structuredClone(d)
 const sim=createSolver(spec,body,d)
 const replacement={...d,mat:2,weight:324}
 const next=garmentSpec(replacement,body)
 const light=outfit.cloth.geometry.attributes.normal
 outfit.update(spec.rest,body)
 const initial=light.array.slice()
 outfit.style(replacement,next)
 outfit.update(spec.rest,body)
 assert.ok(initial.some((n,i)=>Math.abs(n-light.array[i])>.05))
 outfit.style(d,spec)
 outfit.update(spec.rest,body)
 assert.deepEqual(light.array,initial)
 // Equal rest pose here isolates the solver from the pattern change.
 const other=createSolver(spec,body,replacement)
 for(let i=0;i<10;i++){sim.step();other.step()}
 assert.ok(sim.positions.some((v,i)=>Math.abs(v-other.positions[i])>.01))
 assert.deepEqual(d,copy)
})

test('The inner return of a heavy fleece hood clears the shoulder on an oversized form',()=>{
 const d={...create(stylesFor('hoodie')[0].text),body:141.605,weight:460,mat:3}
 Object.assign(d.dims,{hood:55,chest:70,hem:70,shoulder:87,length:110})
 const body=bodyProfile(d.body,d.bodyWaist,d.bodyHip,d.kind)
 const spec=garmentSpec(d,body),sim=createSolver(spec,body,d)
 const tri=Array.from({length:spec.tri.length/3},(_,i)=>[...spec.tri.subarray(i*3,i*3+3)])
 const {inspect}=clothInspector(tri,spec.pins.map(x=>1-x))
 assert.equal(inspect(sim.positions).count,0)
 for(let i=0;i<8;i++)sim.step()
 assert.equal(inspect(sim.positions).count,0)
})
