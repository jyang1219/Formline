import assert from 'node:assert/strict'
import test from 'node:test'
import {bodyProfile} from '../src/fit3d/body.js'
import {hoodieSpec} from '../src/fit3d/hoodie.js'
import {garmentSurface} from '../src/fit3d/surface.js'
import {createSolver} from '../src/fit3d/solver.js'
import {create,sample,adjustSize,measures,forSize,variations} from '../src/model.js'

test('Each measurement changes a live garment on a fixed body, including bound pocket and rib geometry',()=>{
 const d=create(sample),p=bodyProfile(d.body),m=hoodieSpec(d,p)
 for(const k of Object.keys(measures)){
  const s=createSolver(m,p,d),o=garmentSurface(m,d)
  const points=()=> (k==='pocket'?o.pocket:o.main).geometry.attributes.position.array
  for(let j=0;j<60;j++)s.step(1/60)
  o.update(s.positions,p,true)
  const before=points().slice(),next=adjustSize(d,k,d.dims[k]+2)
  const nextShape=hoodieSpec(next,p)
  assert.equal(next.body,d.body)
  assert.deepEqual(nextShape.tri,m.tri)
  o.style(next,nextShape)
  s.retarget(nextShape,p,next)
  for(let i=0;i<60;i++)s.step(1/60)
  o.update(s.positions,p,true)
  const movement=Math.max(...points().map((n,i)=>Math.abs(n-before[i])))
  assert.ok(movement>.15&&movement<4,k+' changed by '+movement+' cm')
 }
})

test('Collar, torso, sleeves and stitch geometry stay finite through extreme measurement edits',()=>{
 for(const variant of variations){
  const d=create(variant.text),profile=bodyProfile(d.body)
  for(const target of [0,500]){
   let garment=forSize(d,target?'XXXL':'XXS')
   for(const k of Object.keys(measures))garment=adjustSize(garment,k,target)
   const spec=hoodieSpec(garment,profile)
   const solver=createSolver(spec,profile,garment)
   const o=garmentSurface(spec,garment)
   for(let i=0;i<40;i++)solver.step(1/60)
   o.update(solver.positions,profile,true)
   assert.equal(o.pocket.visible,garment.pocket)
   // Exercise enabling/disabling both trims without rebuilding the cloth.
   o.style({...garment,pocket:true,embroidery:true})
   o.update(solver.positions,profile,true)
   for(const child of o.group.children){
    assert.ok(child.geometry.attributes.position.array.every(Number.isFinite))
    assert.ok(child.geometry.attributes.normal.array.every(Number.isFinite))
   }
  }
 }
})

test('Dressed shoulder edges stay outside the upper arm as sizes change on a 117 cm chest',()=>{
 const profile=bodyProfile(117),v=new Float32Array(3)
 for(const variant of variations){
  const d={...create(variant.text),body:117},m=hoodieSpec(d,profile)
  const sim=createSolver(m,profile,d),outfit=garmentSurface(m,d)
  for(const size of ['S','XXXL','M','XL']){
   const next=forSize(d,size),spec=hoodieSpec(next,profile)
   sim.retarget(spec,profile,next)
   for(let f=0;f<44;f++){
    sim.step(1/60)
    if(f!==4&&f!==43)continue
    outfit.update(sim.positions,profile)
    const g=outfit.main.geometry,p=g.attributes.position.array,idx=g.index.array
    for(let i=0;i<idx.length;i+=3){
     if(!['shoulder','sleeve'].includes(spec.fields[i/3]))continue
     for(let edge=0;edge<3;edge++){
      const a=3*idx[i+edge],b=3*idx[i+(edge+1)%3]
      for(let k=0;k<3;k++)v[k]=(p[a+k]+p[b+k])/2
      if(Math.abs(v[0])>12&&v[1]>-11)
       assert.equal(profile.project(v,0,0,0),false,'Shoulder collision on '+size+' at '+i)
     }
    }
   }
  }
 }
})
