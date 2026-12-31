import {test} from 'node:test'
import assert from 'node:assert/strict'
import {adjustSize,create,kinds,measuresFor,forSize} from '../src/model.js'
import {bodyProfile} from '../src/fit3d/body.js'
import {garmentSpec} from '../src/fit3d/garment.js'
import {garmentSurface} from '../src/fit3d/surface.js'
import {fittedPositions} from '../src/fit3d/fitted.js'

const profile=d=>bodyProfile(d.body,d.bodyWaist,d.bodyHip,d.kind)
const same=(a,b)=>a.length===b.length&&a.every((v,i)=>v===b[i])

test('Every local edit moves the rendered cloth or sewn pocket. Returning to that size restores the exact smooth surface',()=>{
 let checked=0
 for(const kind of kinds){
  const sample=create('','','M',kind)
  const surface=garmentSurface(garmentSpec(sample,profile(sample)),sample)
  let positions
  function render(d){
   const form=profile(d),spec=garmentSpec(d,form)
   positions=fittedPositions(spec,form,d,spec.rest,positions)
   surface.style(d,spec)
   surface.update(positions,form,true,true)
   const copy=o=>o.geometry.attributes.position.array.slice()
   return {panel:copy(surface.cloth),pocket:surface.pocket.visible&&copy(surface.pocket)}
  }
  const original=render(sample)
  for(const field in measuresFor(sample)){
   const adjusted=adjustSize(sample,field,sample.dims[field]+.5)
   const after=render(adjusted)
   const part=field==='pocket'?'pocket':'panel'
   const name=kind+' '+field
   assert.ok(!same(original[part],after[part]),name)
   assert.equal(adjusted.body,sample.body)
   assert.equal(adjusted.bodyHip,sample.bodyHip)
   assert.ok(after[part].every(Number.isFinite),name)
   checked++
  }
  const larger=render(forSize(sample,'XXXL'))
  assert.ok(!same(larger.panel,original.panel))
  const back=render(sample)
  assert.ok(same(original.panel,back.panel))
  if(sample.pocket)assert.ok(same(original.pocket,back.pocket))
 }
 assert.equal(checked,33)
})
