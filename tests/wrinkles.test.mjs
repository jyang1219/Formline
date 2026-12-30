import assert from 'node:assert/strict'
import test from 'node:test'
import {Raycaster,Vector3} from '../src/native/three.module.js'
import {create,stylesFor,forSize} from '../src/model.js'
import {bodyProfile} from '../src/fit3d/body.js'
import {garmentSpec} from '../src/fit3d/garment.js'
import {garmentSurface} from '../src/fit3d/surface.js'
import {createSolver} from '../src/fit3d/solver.js'
import {clothInspector} from '../scripts/intersections.js'

for(const kind of ['tee','hoodie','sweater','pants']){
 test(kind+' lighting samples stay on solved triangles during fitting and relax under tension',()=>{
  const d=create(stylesFor(kind)[0].text)
  const body=bodyProfile(d.body,d.bodyWaist,d.bodyHip,kind)
  const spec=garmentSpec(d,body),view=garmentSurface(spec,d)
  const solver=createSolver(spec,body,d)
  const next=forSize(d,'XL'),target=garmentSpec(next,body)
  solver.retarget(target,body,next)
  view.style(next,target)
  const handle=(kind==='pants'?spec.legs:spec.sleeves)[1].at(-1)[4]
  const goal=solver.positions.slice(handle*3,handle*3+3)
  goal[1]+=16
  solver.grab(handle,goal)
  for(let i=0;i<10;i++)solver.step()
  const p=solver.positions
  view.update(p,body)
  assert.ok(view.cloth.visible)
  assert.equal(view.main.visible,false)
  const {attributes,index}=view.cloth.geometry,ix=index.array
  const pos=attributes.position.array,normal=attributes.normal.array
  assert.ok(ix.length>spec.tri.length*2&&ix.length<spec.tri.length*4)
  assert.deepEqual(pos.subarray(0,p.length),p)
  assert.deepEqual(attributes.flatPos.array.subarray(0,p.length),target.rest)
  assert.ok(normal.every(Number.isFinite))
  const parents=view.cloth.geometry.userData.sourceFaces
  const areas=new Float64Array(spec.tri.length/3)
  const point=id=>new Vector3().fromArray(pos,id*3)
  const area=(a,b,c)=>point(b).sub(point(a)).cross(point(c).sub(point(a))).length()
  for(let i=0;i<ix.length;i+=3){
   const parent=parents[i/3],j=parent*3
   const corners=spec.tri.subarray(j,j+3)
   areas[parent]+=area(ix[i],ix[i+1],ix[i+2])
   for(const id of ix.subarray(i,i+3)){
    if(corners.includes(id))continue
    assert.ok(corners.some((a,k)=>{
     const b=corners[(k+1)%3]
     for(let h=0;h<3;h++)if(pos[3*id+h]!==Math.fround(.5*(p[3*a+h]+p[3*b+h])))return false
     return true
    }))
   }
  }
  for(let i=0;i<areas.length;i++){
   const j=i*3
   assert.ok(Math.abs(area(...spec.tri.subarray(j,j+3))-areas[i])<.00012)
  }
  const ray=new Raycaster(new Vector3(kind==='pants'?11:0,kind==='pants'?-91:-35,100),new Vector3(0,0,-1))
  const hit=ray.intersectObject(view.main,false)[0]
  assert.ok(view.fields[hit.faceIndex])
  assert.ok(Math.abs(hit.distance-ray.intersectObject(view.cloth,false)[0].distance)<.0001)
  function relief(scale){
   view.update(target.rest.map(v=>v*scale),body)
   const base=view.main.geometry.attributes.normal.array
   let delta=0
   for(let i=0;i<base.length;i++)delta+=(normal[i]-base[i])**2
   return Math.sqrt(delta/base.length)
  }
  const resting=relief(1),tight=relief(1.18),compressed=relief(.9)
  assert.ok(resting>.01&&resting<.16)
  assert.ok(tight<resting*.5)
  assert.ok(compressed>resting)
  assert.equal(relief(1),resting)
 })
}

test('Wide dropped shoulders clear the back yoke on a small form with a short hood',()=>{
 const d=create(stylesFor('hoodie')[0].text,'','XXS')
 Object.assign(d.dims,{chest:70,hem:70,length:40,hood:22,shoulder:87})
 const body=bodyProfile(d.body,d.bodyWaist,d.bodyHip,d.kind)
 const spec=garmentSpec(d,body),a=createSolver(spec,body,d)
 const faces=Array.from({length:spec.tri.length/3},(_,i)=>[...spec.tri.subarray(3*i,3*i+3)])
 const {inspect}=clothInspector(faces,spec.pins.map(x=>1-x))
 assert.equal(inspect(a.positions).count,0)
 for(let i=0;i<18;i++)a.step()
 assert.equal(inspect(a.positions).count,0)
})
