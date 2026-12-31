import test from 'node:test'
import assert from 'node:assert/strict'
import {adjustSize,create,kinds,stylesFor,forSize} from '../src/model.js'
import {frameFor,synthesize} from '../src/design/appearance.js'
import {photoRecipe} from '../src/design/recipe.js'
import {reconstruct} from '../cloud/render.js'
import {yarnTexture} from '../src/design/yarnModel.js'

// Register an asymmetric woven grid to the source atlas. Edits must move
// material in garment space, even at the instant preview's resolution.
// Fix the frame, seeds and texture, so auto-zoom cannot masquerade as an edit.
const count=1254*1254
const sheet={lum:new Uint8Array(count),alpha:new Uint8Array(count).fill(255)}
for(let i=0;i<count;i++)sheet.lum[i]=78+((i%1254)%17)*3+(Math.floor(i/1254)%13)*2
const sample=(kind,size='M')=>({...create(stylesFor(kind)[0].text,'',size),
 colorHex:'#6B7285',embroidery:false,design:{seed:7,index:0,closure:'pullover',panel:'plain',cord:false}})
const render=(d,back,frame)=>synthesize(sheet,d,back,frame,160).data
const different=(a,b)=>a.some((v,i)=>Math.abs(v-b[i])>2)

test('All 33 garment measurements move the matching flat on a half-centimetre edit',()=>{
 let seen=0
 for(const kind of kinds){
  const d=sample(kind)
  const frame=frameFor([d])
  const original=[false,true].map(back=>render(d,back,frame))
  for(const [key,value] of Object.entries(d.dims)){
   const changed=adjustSize(d,key,value+.5)
   assert.equal(changed.dims[key],value+.5)
   for(const back of [false,true]){
    const flat=render(changed,back,frame)
    const compare=different(flat,original[Number(back)])
    assert.equal(compare,!(back&&key==='pocket'),kind+' '+key+' '+(back?'back':'front'))
    const cloud=reconstruct(photoRecipe(changed,back,frameFor([changed])))
    assert.deepEqual(cloud.dims,changed.dims)
   }
   seen++
  }
 }
 assert.equal(seen,33)
})

test('A hidden pocket leaves no moving patch when its measurement changes',()=>{
 const d={...sample('hoodie'),pocket:false}
 const frame=frameFor([d]),edited=adjustSize(d,'pocket',d.dims.pocket+1)
 assert.deepEqual(render(d,false,frame),render(edited,false,frame))
})

test('Crew-neck and rib edits stay local and return with the selected size',()=>{
 for(const kind of ['tee','sweater'])for(const size of ['XXS','XXXL']){
  const d=sample(kind,size),frame=frameFor([d])
  for(const key of kind==='tee'?['neck','band']:['neck']){
   const changed=adjustSize(d,key,d.dims[key]+.75)
   const away=forSize(changed,'M')
   const restored=forSize(away,size)
   for(const back of [false,true]){
    const a=render(d,back,frame),b=render(changed,back,frame)
    const start=4*160*Math.ceil((frame.up+.31*d.dims.length)*160/frame.width)
    assert.ok(different(a.subarray(0,start),b.subarray(0,start)))
    assert.deepEqual(a.subarray(start),b.subarray(start))
    assert.deepEqual(render(restored,back,frame),b)
    const m=forSize(d,'M'),mFrame=frameFor([m])
    assert.deepEqual(render(away,back,mFrame),render(m,back,mFrame))
   }
  }
 }
})

test('Changing the size on either engine keeps the same outline and an open trouser inseam',()=>{
 for(const kind of kinds)for(const size of ['XXS','XXXL']){
  const d=sample(kind,size)
  const field=kind==='pants'?'inseam':'sleeve'
  const edited=adjustSize(d,field,d.dims[field]+1)
  const frame=frameFor([edited])
  const fast=render(edited,false,frame)
  const cloud=reconstruct(photoRecipe(edited,false,frame))
  const photo=synthesize(sheet,cloud,false,frame,160,yarnTexture).data
  for(let i=3;i<fast.length;i+=4)assert.equal(fast[i],photo[i])
  if(kind==='pants'){
   const row=Math.round((frame.up+edited.dims.rise+edited.dims.inseam*.6)*160/frame.width)
   assert.equal(fast[(row*160+80)*4+3],0)
   assert.equal(fast[(row*160+92)*4+3],255)
  }
 }
})
