import test from 'node:test'
import assert from 'node:assert/strict'
import {adjustSize,allSizes,create,forSize,kinds} from '../src/model.js'
import {bodyProfile} from '../src/fit3d/body.js'
import {garmentSpec} from '../src/fit3d/garment.js'
import {fittedPositions} from '../src/fit3d/fitted.js'

const profile=d=>bodyProfile(d.body,d.bodyWaist,d.bodyHip,d.kind)
function checkProfile(kind,d){
 const form=profile(d),spec=garmentSpec(d,form),rest=spec.rest.slice()
 const p=fittedPositions(spec,form,d)
 const tag=kind+' '+d.size
 assert.ok(p instanceof Float32Array)
 assert.deepEqual(spec.rest,rest)
 assert.equal(p.length,rest.length)
 assert.ok(p.every(Number.isFinite))
 const probe=new Float32Array(3)
 for(let i=0;i<p.length;i+=3){
  probe[0]=p[i];probe[1]=p[i+1];probe[2]=p[i+2]
  if(form.project(probe,0,spec.regions[i/3],0))assert.fail(tag+' embedded vertex '+i/3)
 }
 // Inspect chordal clearance too, especially over the shoulder cap,
 // which has a much tighter radius than the panels below it.
 for(let i=0;i<spec.tri.length;i+=3){
  const a=3*spec.tri[i],b=3*spec.tri[i+1],c=3*spec.tri[i+2]
  for(let k=0;k<3;k++)probe[k]=(p[a+k]+p[b+k]+p[c+k])/3
  if(form.project(probe,0,0,0))assert.fail(tag+' embedded face '+i/3)
 }
 return {p,spec}
}

// Third differences detect ripples independently of a shifted waistline
// or the increasing circumference of a larger size.
function roughness(p,row){
 let sum=0
 for(let i=0;i<row.length;i++)for(let k=0;k<3;k++){
  const at=j=>p[3*row[(i+j)%row.length]+k]
  sum+=(at(0)-3*at(1)+3*at(2)-at(3))**2
 }
 return sum
}

test('Smooth matching fits remain clear at vertices and triangle centres in all eight sizes',()=>{
 for(const kind of kinds){
  const base=create('','','M',kind)
  for(const size of allSizes){
   const {p,spec}=checkProfile(kind,forSize(base,size))
   const ring=kind==='pants'?spec.legs[1][18]:spec.torso[21]
   assert.ok(roughness(p,ring)<roughness(spec.rest,ring),kind+' '+size+' retains ripples')
  }
 }
})

test('Smooth garment panels react to per-size adjustments without resizing the form or changing adjacent sizes',()=>{
 for(const kind of kinds){
  const d=create('','','M',kind),form=profile(d)
  const spec=garmentSpec(d,form)
  const before=fittedPositions(spec,form,d)
  const target=new Float32Array(before.length)
  for(const field of kind==='pants'?['hip','thigh','inseam','opening']:['chest','hem','sleeve','length']){
   const after=adjustSize(d,field,d.dims[field]+1)
   const next=garmentSpec(after,form)
   assert.equal(fittedPositions(next,form,after,next.rest,target),target)
   const maxChange=target.reduce((max,v,i)=>Math.max(max,Math.abs(v-before[i])),0)
   assert.ok(maxChange>.01,kind+' '+field+' failed to respond')
   assert.equal(after.body,d.body)
   assert.deepEqual(forSize(after,'L').dims,forSize(d,'L').dims)
  }
 }
})
