import test from 'node:test'
import assert from 'node:assert/strict'
import {create,forSize} from '../src/model.js'
import {designArtwork} from '../src/design/motifs.js'
import {productPose,withArtwork} from '../src/fit3d/product.js'
import {drapeKey,photoKey,garmentPhoto} from '../src/fit3d/snapshot.js'
import {renderPhoto} from '../src/fit3d/frame.js'

function sample(kind='hoodie'){
 return {...create('','','M',kind),brief:'Embroidered red heart on left chest',
  embroidery:kind==='hoodie',colorHex:'#19191A',design:{seed:741,index:2,panel:'plain'}}
}

test('Changing the motif invalidates Studio photographs without invalidating settled cloth',()=>{
 const d=sample(),artwork=designArtwork(d)
 const next={...d,brief:'Embroidered blue star on left chest'}
 assert.ok(artwork)
 assert.equal(drapeKey(d),drapeKey(next))
 for(const view of [0,1,2,3,4]){
  const key=data=>photoKey(data,view,'4:5')
  assert.notEqual(key(d),key(next))
  assert.notEqual(key(d),key({...d,embroidery:false}))
  assert.equal(key(d),key({...next,artwork}))
  assert.equal(key(d),key(structuredClone(withArtwork(d))))
 }
 assert.equal(withArtwork(forSize({...d,mat:1,colorHex:'#EEEFED'},'XXL')).artwork,artwork)
 assert.equal(withArtwork({...d,embroidery:false}).artwork,null)
 assert.equal(withArtwork(sample('pants')).artwork,null)
 assert.ok(!('artwork' in d))
})

test('Product photography binds the exact chest print to the front piece only',()=>{
 for(const kind of ['hoodie','tee','sweater']){
  const d=sample(kind),artwork=designArtwork(d)
  d.design.panel='stripe'
  const {scene}=productPose(d)
  const front=scene.getObjectByName('front')
  const {placement,map}=front.material.userData.artwork
  assert.equal(map.value.image.width,artwork.width+2)
  assert.equal(map.value.image.height,artwork.height+2)
  assert.equal(placement.x,.34*d.dims.chest/4)
  assert.ok(placement.y<.33*d.dims.length-4.5)
  assert.equal(scene.getObjectByName('Embroidery'),undefined)
  assert.deepEqual(scene.children.filter(o=>o.geometry?.attributes.chestPanel).map(o=>o.name),['front'])
  assert.ok(front.geometry.attributes.chestPanel.array.every(v=>v===1))
  front.material.dispose()
 }
})

function canvas(){
 const target={getContext:()=>({
  createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),
  putImageData:image=>{target.data=image.data},
  createLinearGradient:()=>({addColorStop(){}}),fillRect(){}
 })}
 return target
}
function ink({width,data},blank){
 let red=0,blue=0,redY=0,blueY=0
 for(let i=0;i<data.length;i+=4){
  // Lips and ears have red pigment too. Count only pixels affected by
  // the artwork, comparing the exact same view on an unprinted blank.
  if(blank&&data[i]===blank.data[i]&&data[i+1]===blank.data[i+1]&&data[i+2]===blank.data[i+2])continue
  const y=Math.floor(i/(4*width)),r=data[i],g=data[i+1],b=data[i+2]
  if(r>g+75&&r>b+75){red++;redY+=y}
  if(b>g+75&&b>r+75){blue++;blueY+=y}
 }
 return {red,blue,redY:redY/red,blueY:blueY/blue}
}

test('Queued product and fitted views preserve the selected ink, orientation and supplied artwork',async t=>{
 const previous=globalThis.document
 t.after(()=>{if(previous)globalThis.document=previous;else delete globalThis.document})
 globalThis.document={createElement:canvas}
 const d=sample(),pixels=new Uint8Array(16*16*4)
 for(let i=0;i<256;i++)pixels.set(i<128?[255,0,0,255]:[0,0,255,255],4*i)
 const override={...d,artwork:{id:'top-red-bottom-blue',width:16,height:16,pixels}}
 const plain={...d,embroidery:false}
 const front=await renderPhoto(plain,0,'4:5',canvas(),true)
 for(const view of [4,0]){
  const [heart,patch]=await Promise.all([d,override].map(data=>garmentPhoto(data,view,'4:5',true)))
  const blank=view===0?front:null
  assert.ok(ink(heart,blank).red>60)
  assert.equal(ink(heart,blank).blue,0)
  const colors=ink(patch,blank)
  assert.ok(colors.red>60&&colors.blue>60&&colors.redY<colors.blueY)
 }
 const back=await garmentPhoto(override,2,'4:5',true)
 const plainBack=await renderPhoto(plain,2,'4:5',canvas(),true)
 assert.ok(back.data.every((v,i)=>v===plainBack.data[i]))
 const direct=ink(await renderPhoto({...d,brief:'Embroidered blue heart on left chest'},0,'4:5',canvas(),true),front)
 assert.ok(direct.blue>60&&direct.red===0)
})
