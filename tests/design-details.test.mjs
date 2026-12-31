import test from 'node:test'
import assert from 'node:assert/strict'
import {create,allSizes,kinds,stylesFor} from '../src/model.js'
import {bodyProfile} from '../src/fit3d/body.js'
import {garmentSpec} from '../src/fit3d/garment.js'
import {garmentSurface} from '../src/fit3d/surface.js'
import {designAccent} from '../src/fit3d/designColors.js'
import {fitKey} from '../src/fit3d/fit-targets.js'
import {attachDetails,fitDetails} from '../src/fit3d/designDetails.js'
import {BufferAttribute,BufferGeometry} from '../src/native/three.module.js'
import {drapeKey,photoKey,garmentPhoto} from '../src/fit3d/snapshot.js'

const styled=(d,changes={})=>({...d,design:{seed:17,index:1,panel:'stripe',closure:'zip',cord:false,...changes}})

test('Closing, contrast and drawcord choices change the photo key without invalidating the cloth solver',()=>{
 const d=styled(create('hoodie'))
 const key=x=>photoKey(x,0,'4:5')
 assert.equal(designAccent(d),'#EAE2D2')
 assert.equal(designAccent({...d,colorHex:'#FDFDFD'}),'#28354A')
 assert.equal(designAccent(styled(d,{accent:'#aa21cd'})),'#AA21CD')
 assert.equal(designAccent(styled(d,{accent:'#abc;'})),designAccent(d))
 for(const change of [{panel:'contrast'},{panel:'raglan'},{closure:'halfZip'},{cord:true},{accent:'#0284A3'}]){
  const next=styled(d,change)
  assert.notEqual(key(d),key(next))
  assert.equal(drapeKey(d),drapeKey(next))
  assert.equal(fitKey(d),fitKey(next))
 }
 assert.equal(key(d),key(styled(d,{seed:21,index:2})))
})

test('Panel masks use pattern coordinates in cm across all four garment families and US grades',()=>{
 for(const kind of kinds)for(const size of allSizes){
  const d=styled(create(stylesFor(kind)[0].text,'',size))
  const spec=garmentSpec(d,bodyProfile(d.body,d.bodyWaist,d.bodyHip,d.kind))
  const g=new BufferGeometry()
  g.setAttribute('position',new BufferAttribute(spec.rest,3))
  const data=attachDetails(g).array
  fitDetails(g,spec,d)
  assert.ok(data.every(Number.isFinite),kind+' '+size)
  const at=id=>data[id*4]
  if(kind==='pants'){
   for(const leg of spec.legs)for(const row of leg.slice(1)){
    assert.equal(at(row[12]),2)
    assert.ok(at(row[30])<0)
   }
   fitDetails(g,spec,styled(d,{panel:'contrast'}))
   assert.ok(at(spec.seat[0][0])>0&&at(spec.seat[5][0])<0)
   continue
  }
  assert.ok(spec.torso.some(row=>at(row[0])>0))
  assert.ok(at(spec.torso.at(-1)[0])<0)
  fitDetails(g,spec,styled(d,{panel:'raglan'}))
  assert.ok(at(spec.torso[2][0])<0)
  for(const arm of spec.sleeves)assert.ok(at(arm[4][0])>0)
 }
})

test('A closed zip tracks the front and pocket while the live garment changes design and colors',()=>{
 const d=styled(create('hoodie'))
 const body=bodyProfile(d.body),spec=garmentSpec(d,body),live=garmentSurface(spec,d)
 const {cloth,pocket,group}=live
 const cords=group.getObjectByName('Hood drawcords')
 live.update(spec.rest,body,true)
 assert.equal(cords.visible,false)
 const uv=cloth.geometry.attributes.tailoring
 const center=spec.torso[18][0],back=spec.torso[18][24]
 assert.ok(uv.getY(center)<.1&&uv.getW(center)>0&&uv.getY(back)>1)
 const pg=pocket.geometry
 assert.ok(pg.index.array.some(id=>pg.attributes.tailoring.getY(id)<.1))
 const shader={vertexShader:'#include <begin_vertex>',fragmentShader:'#include <lights_physical_fragment>',uniforms:{}}
 cloth.material.onBeforeCompile(shader)
 assert.equal(shader.uniforms.tailoringEnabled.value,1)
 assert.match(shader.fragmentShader,/contrastYarn/)
 const xyz=cloth.geometry.attributes.position.array.slice()
 const snapshot=uv.array.slice()
 live.recolor(styled(d,{accent:'#6FACE5'}))
 assert.equal(shader.uniforms.contrastYarn.value.getHexString(),'6face5')
 assert.deepEqual(uv.array,snapshot)
 assert.deepEqual(cloth.geometry.attributes.position.array,xyz)
 const pull=spec.rest.slice()
 pull[3*center+2]+=2
 live.update(pull,body,true)
 assert.deepEqual(uv.array,snapshot)
 live.style(styled(d,{closure:'halfZip',cord:true}))
 assert.equal(cords.visible,true)
 assert.ok(uv.getW(center)<0&&uv.getW(spec.torso[4][0])>0)
 live.style(styled(d,{closure:'pullover',panel:'plain'}))
 assert.equal(shader.uniforms.tailoringEnabled.value,0)
 assert.equal(cloth.geometry.userData.detailed,false)
})

test('Queued product shots render the secondary yarn independently from the body dye',async t=>{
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
 const d=create('tee')
 const shot=accent=>garmentPhoto(styled(d,{panel:'raglan',closure:'pullover',accent}),4,'4:5',true)
 const [red,blue]=await Promise.all([shot('#D62028'),shot('#214DE2')])
 let same=0,changed=0
 for(let i=0;i<red.data.length;i+=4)if(red.data[i+3]===255){
  if(red.data[i]===blue.data[i])same++
  if(red.data[i]-red.data[i+2]>60&&blue.data[i+2]-blue.data[i]>60)changed++
 }
 assert.ok(same>5000)
 assert.ok(changed>1500)
})
