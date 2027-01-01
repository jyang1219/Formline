import test from 'node:test'
import assert from 'node:assert/strict'
import {createBody} from '../src/fit3d/body.js'
import {stance} from '../src/fit3d/stance.js'
import {clothInspector} from '../scripts/intersections.js'

function components(faces,keep){
 const links=new Map()
 for(const face of faces)for(const v of face){
  if(!keep(v))continue
  if(!links.has(v))links.set(v,new Set())
  for(const u of face)if(keep(u))links.get(v).add(u)
 }
 let count=0
 while(links.size){
  const stack=[links.keys().next().value]
  while(stack.length){
   const v=stack.pop()
   if(!links.has(v))continue
   stack.push(...links.get(v))
   links.delete(v)
  }
  count++
 }
 return count
}

test('Both thumbs and all four fingers share a watertight wrist, including after posing',()=>{
 for(const chest of [66,100,165]){
  const {profile,group}=createBody(chest)
  const g=group.getObjectByName('Fitting model').geometry
  const p=g.attributes.position,index=g.index.array,faces=[]
  const wrist=profile.arm(1)[0]
  const onHand=v=>Math.abs(p.getX(v))>wrist-7.5&&p.getY(v)<-62
  const edges=new Set()
  for(let i=0;i<index.length;i+=3){
   const face=[index[i],index[i+1],index[i+2]]
   if(!face.some(onHand))continue
   faces.push(face)
   for(let j=0;j<3;j++){
    const a=face[j],b=face[(j+1)%3]
    if(!onHand(a)||!onHand(b))continue
    assert.ok(!edges.has(a*p.count+b),'Duplicate or reversed skin face')
    edges.add(a*p.count+b)
   }
  }
  for(const id of edges){
   const a=Math.floor(id/p.count),b=id%p.count
   assert.ok(edges.has(b*p.count+a),'Unstitched edge at '+a+' / '+b)
  }
  for(const side of [-1,1]){
   const hand=v=>onHand(v)&&side*p.getX(v)>0
   assert.equal(components(faces,hand),1,'All digits join the palm')
   assert.equal(components(faces,v=>hand(v)&&p.getY(v)<-74),4,'Separate fingertips')
  }
  const inspector=clothInspector(faces,new Float32Array(p.count).fill(1),4)
  assert.equal(inspector.inspect(p.array).count,0,'No finger crossings in the fitting pose')
  stance(profile).dress(group)
  assert.equal(inspector.inspect(p.array).count,0,'No finger crossings with relaxed wrists')
 }
})
