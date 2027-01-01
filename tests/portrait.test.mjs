import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from '../src/native/three.module.js'
import {tryOn} from '../src/routes.js'
import {createBody} from '../src/fit3d/body.js'

const sizes=['XXS','XS','S','M','L','XL','XXL','XXXL']

test('The same 3D portrait follows the graded form across all 32 size and garment combinations',()=>{
 let first
 for(const kind of ['tee','hoodie','pants','sweater']){
  let lastWidth=0
  for(const size of sizes){
   const d=tryOn('#try/'+kind+'/'+size)
   const {group}=createBody(d.body,d.bodyWaist,d.bodyHip,d.kind)
   const head=group.getObjectByName('Head')
   first??=head
   assert.equal(head.geometry,first.geometry)
   assert.equal(head.material.map,first.material.map)
   const bounds=new T.Box3().setFromObject(head,true)
   const dims=bounds.getSize(new T.Vector3())
   assert.ok(dims.x>15&&dims.x<20&&dims.x>=lastWidth)
   assert.ok(dims.y>23&&dims.y<26&&dims.z>21&&dims.z<26)
   assert.ok(bounds.min.y>4&&bounds.min.y<6&&bounds.max.y<32)
   const model=new T.Box3().setFromObject(group,true)
   assert.ok(model.min.y===-154&&model.max.y===bounds.max.y)
   lastWidth=dims.x
  }
 }
})

test('Portrait contains curved, mapped facial geometry, a pair of ears and short hair',()=>{
 const {group}=createBody()
 const head=group.getObjectByName('Head')
 assert.equal(head.children.filter(c=>c.name==='Ear').length,2)
 assert.ok(head.getObjectByName('Hair'))
 head.traverse(node=>{
  const {position,normal,color,uv}=node.geometry.attributes
  for(const a of [position,normal,color]){
   assert.equal(a.count,position.count)
   assert.ok(a.array.every(Number.isFinite))
  }
  assert.ok(node.geometry.index.array.every(i=>i<position.count))
  if(node.name==='Hair')return
  assert.equal(uv.count,position.count)
  assert.ok(uv.array.every(v=>v>=0&&v<=1))
  const {image,colorSpace}=node.material.map
  assert.equal(colorSpace,T.SRGBColorSpace)
  assert.equal(image.data.length,4*image.width*image.height)
 })
 const {position:p}=head.geometry.attributes
 let nose=0,cheek=0
 for(let i=0;i<p.count;i++){
  if(Math.abs(p.getY(i)-8.8)>.4)continue
  const x=Math.abs(p.getX(i))
  if(x<.7)nose=Math.max(nose,p.getZ(i))
  if(x>3&&x<4)cheek=Math.max(cheek,p.getZ(i))
 }
 assert.ok(cheek>7&&nose>cheek+2)
})
