import test from 'node:test'
import assert from 'node:assert/strict'
import {Vector3} from '../src/native/three.module.js'
import {create,forSize,stylesFor} from '../src/model.js'
import {bodyProfile} from '../src/fit3d/body.js'
import {garmentSpec} from '../src/fit3d/garment.js'
import {garmentSurface} from '../src/fit3d/surface.js'
import {productPose} from '../src/fit3d/product.js'

const d={...create(stylesFor('hoodie')[0].text),weight:400,mat:0,color:0}
const body=bodyProfile(d.body,d.bodyWaist,d.bodyHip,d.kind)
const close=(a,b,eps=.001)=>assert.ok(Math.abs(a-b)<eps,a+' vs '+b)
const cord=group=>group.getObjectByName('Hood drawcords').geometry.attributes

function measure(group){
 const {position,normal}=cord(group)
 assert.ok(position.array.every(Number.isFinite)&&normal.array.every(Number.isFinite))
 // Each end has ten-sided sections, beginning with seven eyelet rings.
 const sections=position.count/20
 return [0,1].map(side=>{
  const vertex=(k,j)=>new Vector3().fromBufferAttribute(position,(side*sections+k)*10+j)
  const centre=k=>vertex(k,0).lerp(vertex(k,5),.5)
  const anchor=centre(7)
  close(vertex(0,0).distanceTo(vertex(0,5)),1.1)
  close(vertex(4,0).distanceTo(vertex(4,5)),.7)
  close(vertex(21,0).distanceTo(vertex(21,5)),.6)
  close(centre(sections-9).distanceTo(centre(sections-1)),1.5)
  let arc=0
  for(let k=8;k<sections;k++)arc+=centre(k).distanceTo(centre(k-1))
  close(arc,side?20:22,.16)
  assert.ok(centre(sections-1).y<anchor.y-10)
  return anchor
 })
}
test('Hood eyelets and fixed-length drawcords follow grade, dye and local cloth motion',()=>{
 const view=garmentSurface(garmentSpec(d,body),d)
 for(const size of ['XXS','M','XXXL']){
  const next=forSize(d,size),spec=garmentSpec(next,body)
  view.style(next,spec)
  view.update(spec.rest,body,true)
  const anchors=measure(view.group)
  const p=spec.rest.slice()
  for(const [i,row] of [2,spec.hood.length-3].entries()){
   const j=spec.hood[row][7]*3
   close(anchors[i].distanceTo(new Vector3().fromArray(p,j)),0)
   p[j+2]+=.7
  }
  view.update(p,body,true)
  measure(view.group).forEach((a,i)=>close(a.z-anchors[i].z,.7))
 }
 const {color}=cord(view.group),before=color.array.slice()
 view.style({...d,color:1})
 assert.notDeepEqual(color.array,before)
 assert.deepEqual(color.array.slice(0,210),before.slice(0,210))
})
test('Flat product and fitted hoodie share the same hardware and cord lengths',()=>{
 const [a,b]=measure(productPose(d).scene)
 assert.ok(a.x<0&&b.x>0)
 const tee=create('t-shirt')
 assert.equal(garmentSurface(garmentSpec(tee,body),tee).group.getObjectByName('Hood drawcords'),undefined)
})
