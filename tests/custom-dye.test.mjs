import test from 'node:test'
import assert from 'node:assert/strict'
import {create} from '../src/model.js'
import {bodyProfile} from '../src/fit3d/body.js'
import {garmentHex} from '../src/fit3d/dye.js'
import {fitKey} from '../src/fit3d/fit-targets.js'
import {garmentSpec} from '../src/fit3d/garment.js'
import {garmentSurface} from '../src/fit3d/surface.js'
import {productPose} from '../src/fit3d/product.js'
import {drapeKey,photoKey,garmentPhoto} from '../src/fit3d/snapshot.js'

test('Custom sRGB dye overrides a preset and only invalidates the image cache',()=>{
 const d={...create('hoodie'),color:0,colorHex:'#B332c8'}
 const same={...d,color:1,colorHex:'#b332C8'},other={...d,colorHex:'#163729'}
 assert.equal(garmentHex(d),'#B332C8')
 assert.equal(photoKey(d,4,'4:5'),photoKey(same,4,'4:5'))
 assert.notEqual(photoKey(d,4,'4:5'),photoKey(other,4,'4:5'))
 assert.equal(drapeKey(d),drapeKey(other))
 assert.equal(fitKey(d),fitKey(other))
 for(const colorHex of [null,undefined,'#bcd','#112233ff','#001122;','#Ab0g55',12,{}]){
  assert.equal(garmentHex({...d,colorHex}),'#212225')
 }
 assert.equal(garmentHex({kind:'pants',color:0}),'#303038')
 assert.equal(garmentHex({kind:'tee',color:1}),'#e9e2d6')
 assert.equal(garmentHex({kind:'sweater',color:2}),'#26344d')
})

test('Dye edits change shell, trim and cords in place on both the live and product meshes',()=>{
 const d={...create('hoodie'),pocket:true,embroidery:true,color:1,colorHex:'#5E1E32'}
 const profile=bodyProfile(d.body),spec=garmentSpec(d,profile)
 const live=garmentSurface(spec,d),product=productPose(d)
 live.update(spec.rest,profile,true)
 for(const [scene,mesh,pocket,recolor] of [
  [live.group,live.cloth,live.pocket,live.recolor],
  [product.scene,product.scene.getObjectByName('front'),product.scene.getObjectByName('pocket'),product.recolor]
 ]){
  const material=mesh.material,version=material.version
  const pos=mesh.geometry.attributes.position,xyz=pos.array.slice()
  const cord=scene.getObjectByName('Hood drawcords').geometry.attributes.color
  const rgb=cord.array.slice(),logo=scene.getObjectByName('Embroidery').material.color
  assert.equal(material.color.getHexString(),'5e1e32')
  recolor({...d,colorHex:'#317da1'})
  assert.equal(material.color.getHexString(),'317da1')
  assert.equal(pocket.material.color.getHexString(),'317da1')
  assert.notDeepEqual(cord.array,rgb)
  recolor({...d,colorHex:'#000000'})
  assert.ok(material.color.r>0&&material.color.r<.02&&logo.r>material.color.r)
  recolor({...d,color:0,colorHex:'#FFFFFF'})
  assert.ok(material.color.r>.8&&material.color.r<1&&logo.r<material.color.r)
  recolor({...d,colorHex:null})
  assert.equal(material.color.getHexString(),'e9e2d6')
  assert.equal(mesh.material,material)
  assert.equal(material.version,version)
  assert.deepEqual(pos.array,xyz)
 }
})

test('Queued product images use their own dye through the fallback renderer',async t=>{
 const original=globalThis.document
 t.after(()=>{if(original)globalThis.document=original;else delete globalThis.document})
 globalThis.document={createElement(){
  const canvas={getContext:()=>({
   createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),
   putImageData:image=>{canvas.data=image.data},
   createLinearGradient:()=>({addColorStop(){}}),fillRect(){}
  })}
  return canvas
 }}
 const d=create('T-shirt')
 const shot=colorHex=>garmentPhoto({...d,colorHex},4,'4:5',true)
 const [red,blue]=await Promise.all([shot('#C7272D'),shot('#2134D2')])
 assert.equal(await shot('#c7272d'),red)
 function dominant({data},channel){
  let count=0
  for(let i=0;i<data.length;i+=4)if(data[i+3]===255&&data[i+channel]>data[i+2-channel]+50)count++
  return count
 }
 assert.ok(dominant(red,0)>3000)
 assert.ok(dominant(blue,2)>3000)
})
