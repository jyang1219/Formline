import {roseIndex} from '../src/design/rose.js'
import {tryOn} from '../src/routes.js'
import {asksForPrint,chestPrint} from '../src/design/chestPrint.js'
import test from 'node:test'
import assert from 'node:assert/strict'
import {create,adjustSize,kinds,stylesFor} from '../src/model.js'
import {beginDesign,choices,selection} from '../src/design/choices.js'
import {frameFor,synthesize} from '../src/design/appearance.js'
import {photoRequest} from '../src/design/diffusion.js'
import {designBrief} from '../src/design/brief.js'
import {projectData,projectFile,readProject} from '../src/projectFile.js'
import {studioSettings} from '../src/studio.js'

test('Selection in a later batch survives file export, grading edits and restoration for all four types',async()=>{
 for(const kind of kinds){
  const first=beginDesign(create(stylesFor(kind)[0].text,'','L'),237)
  assert.deepEqual(selection(first),{seed:237,index:0})
  const options=choices(first,237,4)
  assert.deepEqual(options.map(d=>selection(d).index),[4,5,6,7])
  const cut=options[3],key=kind==='pants'?'hip':'chest'
  const edited=adjustSize(cut,key,cut.dims[key]+1.5)
  const restored=await readProject(projectFile(edited))
  assert.deepEqual(selection(restored),{seed:237,index:7})
  const group=choices(restored,237,4)
  assert.equal(group[3],restored)
  assert.deepEqual(group[3].dims,edited.dims)
  assert.deepEqual(group.slice(0,3).map(o=>o.dims),options.slice(0,3).map(o=>o.dims))
  assert.ok(choices(restored,237,60).every(d=>d.design.index<=63))
 }
})

test('Photos, previews and file validation respond to a custom secondary dye',()=>{
 const d=beginDesign(create('black hoodie with red raglan sleeves'),28)
 const dyed={...d,design:{...d.design,accent:'#0055AA'}}
 const photo=p=>photoRequest(p,'front',designBrief(p)).key
 assert.notEqual(photo(dyed),photo(d))
 assert.equal(studioSettings({...dyed,studioMode:'reference'}).reference,false)
 for(const invalid of [{index:64},{seed:0},{closure:'xx'},{panel:'xx'},{accent:'#012'},{cord:null}]){
  assert.throws(()=>projectData({...d,design:{...d.design,...invalid}}))
 }
 const sheet={alpha:new Uint8Array(1254**2).fill(255),lum:new Uint8Array(1254**2).fill(110)}
 const flat=p=>synthesize(sheet,p,false,frameFor([p]),140).data
 const a=flat(d),b=flat(dyed)
 assert.ok(b.some((channel,i)=>channel!==a[i]))
 assert.ok(b.every((channel,i)=>i%4!==3||channel===a[i]))
})

test('Artwork color stays in the image prompt without overriding the garment dye',()=>{
 for(const brief of ['blue trousers with an embroidered pink heart','藏蓝色裤子，粉色爱心图案']){
  const d=beginDesign(create(brief),3)
  assert.equal(d.color,2)
  assert.equal(d.colorHex,undefined)
  const red={...d,matchDye:true,colorHex:'#DA2811'}
  const prompt=photoRequest(red,'front',designBrief(red)).prompt
  assert.match(prompt,/pink heart|粉色爱心/)
  assert.match(prompt,/#DA2811/)
 }
})


test('Transfer a small high-contrast breast emblem, excluding full-width stripes, drawcords and plain cloth',()=>{
 const garment=beginDesign(create('Black hoodie with an embroidered red rose at the left chest'),500)
 assert.ok(asksForPrint(garment))
 assert.ok(!asksForPrint({...garment,brief:'Black hoodie, no embroidery'}))
 const w=512,h=512,data=new Uint8ClampedArray(w*h*4)
 function fill(x,y,width,height,r,g,b){
  for(let j=y;j<y+height;j++)for(let i=x;i<x+width;i++)data.set([r,g,b,255],4*(j*w+i))
 }
 fill(0,0,w,h,20,22,24)
 assert.equal(chestPrint(data,w,h),null)
 fill(0,163,512,22,252,250,230)
 fill(289,120,5,100,215,212,210)
 assert.equal(chestPrint(data,w,h),null)
 fill(318,208,19,20,189,37,48)
 const graphic=chestPrint(data,w,h)
 assert.deepEqual([graphic.width,graphic.height],[23,24])
 assert.equal(graphic.pixels[3],0)
 const red=(6*graphic.width+6)*4
 assert.deepEqual([...graphic.pixels.slice(red,red+4)],[189,37,48,255])
})

test('The shared collection matches only exact front photos, never edits, new batches or ordinary projects',()=>{
 const original=tryOn('#collection/rose')
 assert.equal(original.dims.chest,128.5)
 const {seed}=selection(original)
 for(const [i,d] of choices(original,seed).entries()){
  const key=(p,face='front')=>photoRequest(p,face,designBrief(p),i).key
  assert.equal(roseIndex(d,key(d)),i)
  assert.equal(roseIndex(d,key(d,'back')),-1)
  for(const change of [{colorHex:'#00AA99'},{mat:4},{weight:375},{brief:'A different hoodie'}]){
   const edit={...d,...change}
   assert.equal(roseIndex(edit,key(edit)),-1)
  }
  assert.equal(roseIndex({...d,design:{...d.design,seed:55}},key(d)),-1)
 }
})
