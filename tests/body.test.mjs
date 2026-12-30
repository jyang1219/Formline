import test from 'node:test'
import assert from 'node:assert/strict'
import {bodyProfile,createBody} from '../src/fit3d/body.js'

const samples=[66,76.2,84.5,92,99.7,108,117.5,129.54,141.6,165]
const near=(a,b,tolerance=1e-4)=>assert.ok(Math.abs(a-b)<tolerance,a+' differs from '+b)

test('The chest section realizes the selected circumference in world centimeters',()=>{
 for(const cm of samples){
  const p=bodyProfile(cm)
  const [rx,rz,z0]=p.section(-19)
  let perimeter=0,x=0,z=rz
  for(let k=1;k<=2048;k++){
   const angle=k*Math.PI/1024
   const u=rx*Math.sin(angle),v=rz*Math.cos(angle)
   perimeter+=Math.hypot(u-x,v-z)
   x=u;z=v
  }
  near(perimeter,cm,.0001)
  near(z0,.54)
  near(p.arm(0,1)[0],p.shoulder)
  near(p.arm(1,1)[1],-62)
  for(let i=0;i<=100;i++){
   const [x,y,z,r]=p.arm(i/100,1)
   assert.deepEqual(p.arm(i/100,-1),[-x,y,z,r])
   assert.ok(x>0&&r>0)
  }
 }
 assert.equal(bodyProfile(-42).chest,66)
 assert.equal(bodyProfile(Infinity).chest,100)
 assert.equal(bodyProfile(256).chest,165)
})

test('Mannequin normals, face indices and collisions are valid across the entire size range',()=>{
 for(const cm of samples){
  const {group,profile}=createBody(cm)
  assert.equal(group.children.length,2)
  for(const part of group.children){
   const g=part.geometry
   const positions=g.attributes.position
   const p=positions.array.slice(),n=g.attributes.normal.array
   assert.equal(positions.count,g.attributes.color.count)
   assert.equal(g.index.count%3,0)
   for(const index of g.index.array)assert.ok(index<positions.count)
   for(let i=0;i<p.length;i+=3){
    near(Math.hypot(n[i],n[i+1],n[i+2]),1)
    const height=p[i+1]
    assert.ok(profile.project(p,i,0,.35),'Exposed surface vertex at chest '+cm+' / y '+height)
    assert.equal(p[i+1],height)
    assert.ok(!profile.project(p,i,0,.35),'Projection should be outside the mannequin')
   }
   g.dispose()
   part.material.dispose()
  }
 }
})

test('Overlapping torso and arm collisions are resolved in a single projection',()=>{
 let seed=983
 const rand=()=>(seed=seed*16807%2147483647)/2147483647
 const point=new Float32Array(9)
 for(const cm of samples){
  const {project}=bodyProfile(cm)
  let hits=0
  for(let i=0;i<6000;i++){
   const region=i%4-1
   point[3]=(rand()-.5)*104
   point[4]=-110+rand()*140
   point[5]=(rand()-.5)*48
   const margin=.36+rand()*.42
   if(project(point,3,region,margin)){
    hits++
    assert.equal(project(point,3,region,margin),false)
   }
   assert.ok(point.every(Number.isFinite))
   assert.equal(point[2],0)
   assert.equal(point[6],0)
  }
  assert.ok(hits>300)
 }
})
