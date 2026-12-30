import assert from 'node:assert/strict'
import test from 'node:test'
import {adjustSize,allSizes,forSize,option} from '../src/model.js'
import {bodyProfile,createBody} from '../src/fit3d/body.js'
import {garmentSpec} from '../src/fit3d/garment.js'
import {createSolver} from '../src/fit3d/solver.js'
import {garmentSurface} from '../src/fit3d/surface.js'

const kinds=['tee','sweater','pants']
const project=kind=>option('',0,'M','cm',kind)
const form=d=>bodyProfile(d.body,d.bodyWaist,d.bodyHip,d.kind)
const distance=(p,a,b)=>Math.hypot(p[3*a]-p[3*b],p[3*a+1]-p[3*b+1],p[3*a+2]-p[3*b+2])

// Check oriented edges, including shared corners of seams. Interior edges
// must have exactly two opposite uses. Only finished openings are one-sided.
function checkStitches(spec,openings){
 const n=spec.pins.length,edges=new Map()
 const key=(a,b)=>Math.min(a,b)*n+Math.max(a,b)
 for(let i=0;i<spec.tri.length;i+=3){
  for(let j=0;j<3;j++){
   const a=spec.tri[i+j],b=spec.tri[i+(j+1)%3]
   assert.ok(a<n&&b<n&&a!==b)
   assert.ok(distance(spec.rest,a,b)>.0001)
   const id=key(a,b)
   if(!edges.has(id))edges.set(id,a)
   else{
    assert.equal(edges.get(id),b,'Inconsistent seam winding')
    edges.set(id,-1)
   }
  }
 }
 for(const row of openings){
  for(let i=0;i<row.length;i++){
   const id=key(row[i],row[(i+1)%row.length])
   assert.ok(edges.get(id)>=0,'Opening unexpectedly closed')
   edges.delete(id)
  }
 }
 for(const v of edges.values())assert.equal(v,-1,'Unstitched interior edge')
}

test('Crew necks, set-in sleeves, trouser legs and the crotch have no open interior seams',()=>{
 for(const kind of kinds){
  const d=project(kind),s=garmentSpec(d,form(d))
  assert.equal(s.fields.length*3,s.tri.length)
  assert.deepEqual(new Set(s.fields),new Set(Object.keys(d.dims)))
  if(kind==='pants'){
   checkStitches(s,[s.seat[0],...s.legs.map(rows=>rows.at(-1))])
   for(const key of Object.keys(d.dims))assert.ok(s.anchors[key]>=0&&s.anchors[key]<s.pins.length)
   assert.deepEqual(new Set(s.regions),new Set([3,4,-4]))
   const [a,b]=s.legs.map(rows=>rows[0])
   assert.deepEqual(a.slice(24),b.slice(24))
   const saddle=[...s.seat.map(row=>row[0]),...a.slice(30).reverse()]
   const rise=saddle.slice(1).reduce((sum,id,i)=>sum+distance(s.rest,id,saddle[i]),0)
   assert.ok(Math.abs(rise-d.dims.rise)<1,'Measure along the curved front rise, including the waistband')
  }else{
   checkStitches(s,[s.torso.at(-1),s.collar[0],...s.sleeves.map(rows=>rows.at(-1))])
   assert.equal(s.hood.length,0)
   assert.ok(s.collar[0].every(id=>s.rib[id]===1))
   for(const arm of s.sleeves){
    for(const i of arm.at(-1)){
     assert.equal(s.rib[i],kind==='sweater'?1:0)
     assert.equal(s.rest[3*i+1]<-42,kind==='sweater')
    }
   }
  }
 }
})

test('All local measurements and size changes preserve garment connectivity on a fixed mannequin',()=>{
 for(const kind of kinds){
  const d=project(kind),body=form(d),s=garmentSpec(d,body)
  const compare=next=>{
   const pattern=garmentSpec(next,body)
   assert.deepEqual(pattern.tri,s.tri)
   assert.equal(pattern.links.length,s.links.length)
   assert.ok(pattern.rest.every(Number.isFinite))
   return pattern
  }
  for(const size of allSizes)compare(forSize(d,size))
  for(const [key,cm] of Object.entries(d.dims)){
   const pattern=compare(adjustSize(d,key,cm+2))
   assert.ok(pattern.rest.some((v,i)=>Math.abs(v-s.rest[i])>.1),kind+' '+key+' did not move')
  }
 }
})

test('The displayed positions and triangle indices remain identical to the physical mesh through a pull and resize',()=>{
 for(const kind of kinds){
  const d=project(kind),profile=form(d),s=garmentSpec(d,profile)
  const sim=createSolver(s,profile,d),view=garmentSurface(s,d)
  const next=forSize(d,'XL'),shape=garmentSpec(next,profile)
  sim.retarget(shape,profile,next)
  view.style(next,shape)
  const i=kind==='pants'?s.anchors.opening:s.sleeves[1].at(-1)[8]
  const [x,y,z]=sim.positions.slice(i*3,i*3+3)
  sim.grab(i,[x-10,y+17,z+5])
  for(let frame=0;frame<12;frame++){
   if(frame===8)sim.grab(i,null)
   sim.step(1/60)
   view.update(sim.positions,profile)
   const g=view.main.geometry
   assert.deepEqual(g.attributes.position.array,sim.positions)
   assert.deepEqual(g.index.array,s.tri)
   assert.ok(g.attributes.normal.array.every(Number.isFinite))
   assert.ok(view.group.children.filter(m=>m.visible).every(m=>m.geometry.attributes.position.array.every(Number.isFinite)))
  }
 }
})

test('The trouser form respects both body measurements and has two distinct lower-leg colliders',()=>{
 for(const [waist,hip] of [[65,78],[85,105],[121,133]]){
  const {profile:p,group}=createBody(100,waist,hip,'pants')
  assert.equal(group.children.length,1)
  assert.ok(group.children[0].geometry.attributes.normal.array.every(Number.isFinite))
  for(const [h,cm] of [[42,waist],[54,hip]]){
   const [rx,rz]=p.section(-h)
   let perimeter=0,x=rx,z=0
   for(let j=1;j<=720;j++){
    const u=j*Math.PI/360,px=rx*Math.cos(u),pz=rz*Math.sin(u)
    perimeter+=Math.hypot(px-x,pz-z)
    x=px;z=pz
   }
   assert.ok(Math.abs(perimeter-cm)<.01)
  }
  for(const h of [82,105,119,138,148]){
   const [x,z]=p.leg(h)
   assert.equal(p.project([0,-h,z],0,3,.35),false)
   for(const side of [-1,1]){
    const q=[side*x,-h,z]
    assert.equal(p.project(q,0,side*4,.35),true)
    assert.equal(p.project(q,0,side*4,.35),false)
   }
  }
 }
})

test('Small waist and hip adjustments remain responsive even below the wearer’s measured size',()=>{
 const d=project('pants'),p=form(d)
 for(const size of allSizes){
  const outfit=forSize(d,size),previous=garmentSpec(outfit,p)
  for(const key of ['waist','hip']){
   const next=garmentSpec(adjustSize(outfit,key,outfit.dims[key]+1),p)
   assert.ok(previous.rest.some((x,i)=>Math.abs(x-next.rest[i])>.03),size+' '+key+' adjustment had no effect')
  }
 }
})
